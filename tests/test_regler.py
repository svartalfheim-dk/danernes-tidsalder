"""Versionskontrol, kontrakter og selvstændige grænseprøver for spilleregler 1."""

import copy
import json
import re
import unittest
from unittest.mock import patch

from pdd import kontrol
from pdd.katalog import catalogue
from pdd.kontrol import ROOT, baseline, canonical, compare, examples, read, request


def model_at(prefix=""):
    data = read(prefix + "gdd.json")
    for path in data["includes"]:
        part = read(prefix + path)
        assert not data["nodes"].keys() & part["nodes"].keys()
        data["nodes"].update(part["nodes"])
        data["edges"].extend(part["edges"])
    return data


def matches(spec, value):
    if value is None:
        return bool(spec.get("nullable"))
    kind = spec["type"]
    if kind == "object":
        fields = spec["properties"]
        return (type(value) is dict and set(spec["required"]) <= value.keys() <= fields.keys()
                and all(matches(fields[k], v) for k, v in value.items()))
    if kind == "array":
        return type(value) is list and all(matches(spec["items"], v) for v in value)
    if kind == "string":
        return type(value) is str and len(value) >= spec.get("min_length", 0)
    if kind == "enum":
        return value in spec["values"]
    if kind == "boolean":
        return type(value) is bool
    if kind in ("integer", "number"):
        return (type(value) in ((int,) if kind == "integer" else (int, float))
                and spec.get("minimum", value) <= value <= spec.get("maximum", value))
    raise AssertionError(f"Ukendt type {kind}")


class RegelTest(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.model = model_at()
        cls.nodes = cls.model["nodes"]
        cls.cases = examples()
        cls.chronicle = examples(kroenike=True)
        cls.rules = (ROOT / "regler/spilleregler.md").read_text(encoding="utf-8")
        cls.actions = {k: v for k, v in cls.nodes.items()
                       if v["kind"] == "action" and k != "action.check-reference"
                       and v["annotations"]["danernes.version"]["chapter"] <= 17}

    def test_revision_and_original_contracts(self):
        self.assertEqual(baseline(), read("pdd/version.json")["revision"])
        self.assertEqual(read("kontrol/foer-m86/snapshot.json")["revision"], "sha256:47df97887cfb89dbf64c1a681ff6be88491c7da6effb48d28f02d18f5ba30a24")
        old = model_at("kontrol/foer-regelbog/")
        self.assertTrue(old["nodes"].keys() <= self.nodes.keys())
        self.assertTrue(set(map(canonical, old["edges"])) <= set(map(canonical, self.model["edges"])))
        for key, node in old["nodes"].items():
            if node["kind"] == "action":
                for field in ("preconditions", "postconditions"):
                    self.assertLessEqual(set(node["contract"][field]), set(self.nodes[key]["contract"][field]), key)
            if node["kind"] == "scenario":
                self.assertEqual(node["scenario"], self.nodes[key]["scenario"], key)

    def test_unannounced_drift(self):
        for path in ("regler/spilleregler.md", "pdd/eksempler.json", "gdd/overfart.json", "records.json"):
            with self.subTest(path=path):
                original = kontrol.digest
                with patch.object(kontrol, "digest", side_effect=lambda p: "0" * 64 if p == path else original(p)):
                    with self.assertRaises(ValueError):
                        baseline()

    def test_types_and_complete_coverage(self):
        self.assertEqual(len(self.cases), 353)
        self.assertEqual(len(self.chronicle), 64)
        self.assertEqual(len(self.actions), 117)
        self.assertEqual(len({r["action"] for r in self.cases}), 111)
        all_cases = self.cases + self.chronicle
        self.assertEqual(len({r["id"] for r in all_cases}), 417)
        self.assertEqual(set(self.actions), {r["action"] for r in all_cases})
        for row in all_cases:
            with self.subTest(id=row["id"]):
                con = self.actions[row["action"]]["contract"]
                for key in ("input", "context"):
                    self.assertEqual(set(row[key]), set(con[key]))
                    for field, value in row[key].items():
                        self.assertTrue(matches(con[key][field], value), field)
                self.assertTrue(matches(con["output"], row["expected"]), row)
        for aid, action in self.actions.items():
            chronicle = aid.startswith("action.chronicle-")
            rows = self.chronicle if chronicle else self.cases
            source = "source.chronicle-cases" if chronicle else "source.examples"
            pointers = [r["selector"]["value"] for r in action["source_refs"] if r["source"] == source]
            relevant = [row for row in rows if row["action"] == aid]
            self.assertGreaterEqual(len(relevant), 2)
            self.assertEqual([rows[int(p[1:])] for p in pointers], relevant)
            self.assertEqual(action["annotations"]["danernes.version"]["cases"], [r["id"] for r in relevant])
            self.assertEqual(len({canonical([r["input"], r["context"]]) for r in relevant}), len(relevant), aid)

    def test_sources_and_catalogue(self):
        self.assertEqual(catalogue(), (ROOT / "regler/handlinger.md").read_text(encoding="utf-8"))
        previous = read("kontrol/foer-m86/records.json")["records"]
        plans = {k: v for k, v in read("records.json")["records"].items()
                 if k.removesuffix("-m86") in previous and v["kind"] == "check"
                 and v["scope"][0] != "rule.bevy" and not v["scope"][0].startswith("rule.art-")}
        self.assertEqual(len(plans), 118)
        for aid, action in self.actions.items():
            name = aid.split(".", 1)[1]
            rule_id = "rule." + name
            rule = self.nodes[rule_id]
            chronicle = aid.startswith("action.chronicle-")
            plan = plans["check." + name + ("-v1-art" if chronicle else "-v1-bevy-kroenike-art") + "-m86"]
            self.assertTrue(rule["rule"]["blocking"])
            self.assertTrue(plan["negative_controls"])
            self.assertTrue({rule_id, f"scenario.{name}.normal", f"scenario.{name}.control"} <= set(plan["scope"]))
            check = rule["annotations"]["gdd.pdd"][plan["method"]]
            self.assertEqual(check["claims"][aid], list(range(len(action["contract"]["postconditions"]))))
            for risk in action["contract"]["risks"].values():
                self.assertTrue(risk["rationale"])
                if risk["relevant"]:
                    self.assertTrue(risk["scenarios"] and set(risk["scenarios"]) <= set(plan["scope"]))
            for node in [action, rule]:
                if chronicle:
                    references = [r for r in node["source_refs"] if r["source"] == "source.chronicle"]
                    self.assertTrue(references)
                    for ref in references:
                        self.assertEqual(ref["purpose"], "contract")
                        heading = ref["selector"]["value"].split(" / ")[-1]
                        self.assertIn("## " + heading + "\n", (ROOT / "regler/kroenike.md").read_text())
                    self.assertTrue(any(r["source"] == "source.chronicle-brief" for r in node["source_refs"]))
                    continue
                refs = [r for r in node["source_refs"] if r["source"] == "source.book"]
                self.assertEqual(len(refs), 1)
                self.assertEqual(refs[0]["purpose"], "contract")
                heading = refs[0]["selector"]["value"].split(" / ")[-1]
                self.assertIn("## " + heading + "\n", self.rules)
                self.assertTrue(any(r["source"] == "source.trio" for r in node["source_refs"]))

    def test_project_list(self):
        codes = re.findall(r"^\| ([KTSL][1-4]) \|", self.rules, re.M)
        self.assertCountEqual(codes, [f"{letter}{era}" for era in range(1, 5) for letter in "KTSL"])
        for code in codes:
            key = "project-" + code.lower()
            self.assertIn(f"scenario.{key}.locked", self.nodes)
            self.assertTrue(any(x["action"] == "action." + key and x["context"]["completed"] is False
                                for x in self.cases))

    def test_versioned_response_protocol(self):
        version = baseline()
        self.assertTrue(all("expected" not in row for row in request(version, self.cases)["cases"]))
        # Et kunstigt korrekt svar prøver kun kontrolløren.
        good = {"revision": version, "results": {row["id"]: row["expected"] for row in self.cases}}
        self.assertEqual(compare(good, version, self.cases), [])
        defects = {"siege.2": ("transfer", True), "breakthrough.2": ("progress", 50),
                   "load.2": ("debit", 4), "settle.2": ("duty", 2),
                   "trade-win.2": ("won", True), "promise.2": ("count", 3),
                   "pause-siege.1": ("clock", 20)}
        for key, (field, value) in defects.items():
            bad = copy.deepcopy(good)
            bad["results"][key][field] = value
            self.assertEqual(len(compare(bad, version, self.cases)), 1, key)
        bad = copy.deepcopy(good)
        bad["results"]["election.1"] = 1  # Sand er ikke tallet ét i JSON.
        del bad["results"]["study.1"]
        bad["results"]["uventet"] = False
        self.assertEqual(len(compare(bad, version, self.cases)), 3)
        with self.assertRaises(ValueError):
            compare(dict(good, revision="gammel"), version, self.cases)
        with self.assertRaises(ValueError):
            json.loads('{"id": 1, "id": 2}', object_pairs_hook=kontrol.pairs)

    def test_independent_examples(self):
        """Efterregn eksempler fra reglerne. Ingen af funktionerne er en spilmotor."""
        def siege(challenger, previous, seconds, food, majority):
            duration = seconds if majority and challenger == previous else 0
            if majority and food:
                duration += 1
            if duration >= 45:
                return dict(next=0, food=0, transfer=True)
            return dict(next=duration, food=max(0, food - 1), transfer=False)

        def pause(elapsed, clock, food, stable):
            for _ in range(elapsed):
                step = siege(1, 1, clock, food, stable)
                clock, food = step["next"], step["food"]
                if step["transfer"]:
                    return dict(clock=0, food=0, transfer=True)
            return dict(clock=clock, food=food, transfer=False)

        def load(persons, heavy, cargo, transport, free, stock, available):
            cost = {"mad": 4, "sild": 2, "ingen": 0}[cargo]
            size = persons + heavy * 2 + (2 if cost else 0)
            ok = transport and available and 0 < size <= free <= 2 and cost <= stock
            return dict(accepted=ok, used=size if ok else 0, debit=cost if ok else 0)

        def breakthrough(journey, qualifies, taken, finished, progress, active):
            fresh = qualifies and not taken and not finished
            work = 15 if active and fresh else 0
            return dict(progress=min(60, progress + work), saved=fresh and not active, taken=taken or fresh)

        def settle(trip, merchant, owner, exempt, seen, crossed, direct, priorBalance):
            paid = crossed and direct and owner not in (0, merchant) and trip not in seen and not exempt
            return dict(recipient=owner if paid else 0, duty=2 if paid else 0,
                        balance=priorBalance - (2 if paid else 0))

        def promise(time, expiry, broken, owned):
            valid = {city for city, end in zip(owned, expiry, strict=True) if city not in broken and time < end}
            return dict(valid=sorted(valid), count=len(valid))

        def trade(now, start, required, delivered, times, active):
            accepted = {pair for pair, at in zip(delivered, times, strict=True)
                        if pair in required and start < at <= min(now, start + 90)}
            closed = active and now >= start + 90
            return dict(distinct=len(accepted), won=closed and set(required) == accepted, closed=closed)

        def advance(period, completed, food, silver, busy):
            branches = {p[0] for p in completed if p[1:] == str(period) and p[0] in "KTSL"}
            m, d = {1: (60, 20), 2: (90, 40), 3: (120, 60)}.get(period, (0, 0))
            ok = not busy and m > 0 and len(branches) >= 2 and food >= m and silver >= d
            return dict(accepted=ok, paidFood=m if ok else 0, paidSilver=d if ok else 0)

        functions = {"siege": siege, "pause-siege": pause, "load": load, "settle": settle,
                     "promise": promise, "breakthrough": breakthrough, "trade-win": trade, "advance": advance}
        checked = set()
        for row in self.cases:
            name = row["action"].split(".")[1]
            if name in functions:
                checked.add(name)
                actual = functions[name](**row["input"], **row["context"])
                self.assertEqual(canonical(actual), canonical(row["expected"]), row["id"])
        self.assertEqual(checked, set(functions))

        # Grænserne 44/45 og sult prøves med både en fortsat og en afbrudt besættelse.
        for clock in range(45):
            for food in range(121):
                result = pause(60, clock, food, True)
                possible = clock + min(60, food)
                self.assertEqual(result["transfer"], possible >= 45)
                self.assertEqual(result["clock"], 0 if possible >= 45 else possible)
                self.assertEqual(siege(1, 1, clock, food, False)["next"], 0)

        # Én og samme hændelse påvirker kontrol, den forrige toldret og afstemning.
        for final_food in [0, 1]:
            changed = siege(2, 2, 44, final_food, True)["transfer"]
            owner = 2 if changed else 1
            split = settle(17, 3, owner, False, [], True, True, 6)
            self.assertEqual(split["recipient"], 2 if final_food else 1)
            self.assertEqual(split["balance"] + split["duty"], 6)
            repeat = settle(17, 3, 1, False, [17], True, True, split["balance"])
            self.assertEqual(repeat, {"recipient": 0, "duty": 0, "balance": 4})
            votes = promise(90, [91, 91, 91], [3] if split["recipient"] == 2 else [], [1, 2, 3])
            self.assertEqual(votes["count"], 2 if final_food else 3)


    def test_from_wood_to_ferry(self):
        """Efterregn et bestemt ordreforløb med værdier hentet fra de trykte tabeller."""
        def table_row(name):
            line = next(s for s in self.rules.splitlines() if s.startswith(f"| {name} |"))
            return [c.strip() for c in line.strip("|").split("|")]

        def wood_job(name):
            price, duration = table_row(name)[2:4]
            self.assertRegex(price, r"^T[0-9]+$")
            return int(price[1:]), int(duration)

        first = next(c for c in self.cases if c["id"] == "first-action.1")
        start = table_row("Fra skov til skib")[1]
        stock, source = map(int, re.findall(r"(\d+) træ", start))
        self.assertEqual((stock, source), (first["expected"]["stock"], first["context"]["wood_left"]))
        distance = int(re.search(r"skov–Sydhavn (\d+)", self.rules)[1])
        speed = int(table_row("Bonde")[9])
        step, delay = map(int, re.search(r"leverer (\d+) pr. (\d+) aktive", table_row("Træ")[1]).groups())
        port, build = wood_job("Havn")
        ship, train = wood_job("Færge")
        self.assertEqual(port, next(c["input"]["price"][0] for c in self.cases if c["id"] == "production.1"))
        self.assertEqual(ship, next(c["context"]["price"][0] for c in self.cases if c["id"] == "train.1"))
        arrived = (distance + speed - 1) // speed
        # Én skovarbejder. En anden bonde står ved byggegrunden. Stop efter ti leverancer.
        def total(at):
            return stock + min(source, max(0, at - arrived) // delay * step)

        self.assertEqual([total(t) for t in (0, 4, 8, 9)], [3, 3, 3, 5])
        begin = next(t for t in range(100) if total(t) >= port)
        order = next(t for t in range(begin + build, 100) if total(t) >= port + ship)
        self.assertEqual((begin, begin + build, order, order + train), (29, 41, 54, 64))
        self.assertEqual((total(begin) - port, total(order) - port - ship), (1, 1))
        self.assertEqual(source - (total(order) - stock), 40)
        self.assertEqual((total(begin - 1), total(order - 1) - port), (11, 9))
        report = (ROOT / "kontrol/spilleregler-1.md").read_text(encoding="utf-8")
        timeline = re.findall(r"^\| (\d+) \| [^|]+ \| (\d+) \|$", report, re.M)
        self.assertEqual([int(t) for t, _ in timeline], [0, 4, 8, 9, 29, 41, 54, 64])
        for at, balance in timeline:
            t = int(at)
            self.assertEqual(int(balance), total(min(t, order)) - port * (t >= begin) - ship * (t >= order))

    def test_map_and_trade(self):
        """Hver af de 18 byer skal kunne nås. De tre sejlsnit skal findes på kortet."""
        world = self.rules.split("| Underlag | Forbindelser |")[1].split("En kystknude")[0]
        ordered = []
        graph, sea = {}, set()
        for region, desc in re.findall(r"^\| ([^|]+?) \| ([^|]+?) \|", world, re.M):
            if region == "---":
                continue
            for path in re.findall(r"[A-ZØÅÆ]\w*(?: – [A-ZØÅÆ]\w*)+", desc):
                towns = path.split(" – ")
                for a, b in zip(towns, towns[1:]):
                    graph.setdefault(a, set()).add(b)
                    graph.setdefault(b, set()).add(a)
                    if region in ("Indre farvande", "Østersøen"):
                        sea.update((f"{a}–{b}", f"{b}–{a}"))
                ordered.extend(towns)
        towns = list(dict.fromkeys(ordered))
        visited, pending = set(), ["Jelling"]
        while pending:
            town = pending.pop()
            if town not in visited:
                visited.add(town)
                pending.extend(graph[town] - visited)
        self.assertEqual(len(towns), 18)
        self.assertEqual(visited, set(towns))
        self.assertEqual(graph["Rønne"], {"København", "Vordingborg"})
        for t in graph["Rønne"]:
            self.assertIn(f"{t}–Rønne", sea)
        routes = set(next(r for r in self.cases if r["id"] == "trade-win.1")["context"]["required"])
        self.assertEqual(len(routes), 3)
        self.assertLessEqual(routes, sea)
        for route in routes:
            self.assertIn(route.replace("–", " til "), self.rules)
        self.assertEqual(next(r for r in self.cases if r["id"] == "unite.1")["context"]["cities"],
                         list(range(1, len(towns) + 1)))

    def test_proposal_to_cases(self):
        """Spor hver sammenligning og hver ny prøve fra oplæg til regel og konkrete svar."""
        proposal = (ROOT / "kilder/tre-spil.md").read_text(encoding="utf-8")
        report = (ROOT / "kontrol/spilleregler-1.md").read_text(encoding="utf-8")
        cases = {c["id"]: c["action"] for c in self.cases}
        for heading, count in (("Hvad skal vi tage med fra hvert spil?", 14),
                               ("Nye prøver før reglerne vedtages", 7)):
            part = proposal.split("## " + heading + "\n", 1)[1].split("\n## ", 1)[0]
            questions = re.findall(r"^\| ([^|]+?) \|", part, re.M)[2:]
            self.assertEqual(len(questions), count)
            for q in questions:
                with self.subTest(topic=q):
                    rows = [s for s in report.splitlines() if s.startswith(f"| {q} |")]
                    self.assertEqual(len(rows), 1)
                    action = re.search(r"#gdd-node-(action\.[a-z0-9-]+)\)", rows[0])[1]
                    self.assertIn(action, self.actions)
                    ids = re.findall(r"\x60([a-z0-9-]+\.\d+)\x60", rows[0])
                    self.assertGreaterEqual(len(set(ids)), 2)
                    self.assertEqual({cases[c] for c in ids}, {action})


if __name__ == "__main__":
    unittest.main()
