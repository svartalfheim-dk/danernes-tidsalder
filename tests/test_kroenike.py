"""Kontrollér indhold, scenarier, faste svar og uændrede kampregler."""

from copy import deepcopy
from itertools import product
import re
import unittest

from pdd.katalog import anchor
from pdd.kontrol import ROOT, baseline, canonical, compare, digest, examples, read, request
from pdd.kroenike import ALL, ENTRIES, evaluate, lookup

ARCHIVE = "kontrol/foer-kroenike/"


class KronikeTest(unittest.TestCase):
    def test_revision(self):
        old = read(ARCHIVE + "snapshot.json")
        self.assertEqual(old["revision"], "sha256:0744e8aeb198ff96ec46180c7ff7964784d1c5b0df7ee4a490684ef7300a18ef")
        for item in old["assets"]:
            path = item["path"]
            self.assertEqual(digest(ARCHIVE + path), item["sha256"], path)
            if path != "gdd.json":
                self.assertEqual(digest(path), item["sha256"], path)
        before, now = read(ARCHIVE + "gdd.json"), read("kontrol/foer-m86/gdd.json")
        for field in ("nodes", "edges"):
            self.assertEqual(before[field], now[field])
        for key, source in before["sources"].items():
            self.assertEqual(now["sources"][key], source)
        plans = read("kontrol/foer-m86/records.json")["records"]
        old_plans = read(ARCHIVE + "records.json")["records"]
        self.assertTrue(plans.keys().isdisjoint(old_plans))
        current = read("kontrol/foer-m86/snapshot.json")["revision"]
        for key, plan in old_plans.items():
            self.assertEqual(plans[key + "-kroenike-art"], dict(plan, spec_revision=current))
        choice = plans[now["questions"]["question.chronicle"]["resolution"]["decision"]]
        self.assertEqual(choice["scope"], ["component.chronicle"])
        self.assertEqual(choice["policy_revision"], "sha256:" + digest("kilder/kroenike/opdrag.md"))
        self.assertEqual(choice["outcome"], "accepted")

    def test_sources_and_map(self):
        graph = read("gdd/kroenike.json")
        actions = {edge["to"] for edge in graph["edges"]
                   if edge["from"] == "action.chronicle-discover" and edge["relation"] == "depends_on"}
        books = {}
        for file in (ROOT / "kilder/kroenike").glob("*.md"):
            for name, body in re.findall(r"^## ([A-Z]\d\d .+?)\n([\s\S]*?)(?=^## |\Z)", file.read_text(), re.M):
                self.assertNotIn(name[:3], books)
                books[name[:3]] = (name, body, file.name)
        self.assertEqual(set(books), {f"{s}0{i}" for s in "DMBSRA" for i in range(1, 5)})
        self.assertEqual(set(books), set(ENTRIES.values()))
        self.assertEqual(len(ALL), 36)
        rules = (ROOT / "regler/kroenike.md").read_text()
        for (action, subject, age), card in ENTRIES.items():
            title, body, file = books[card]
            self.assertIn(f"{file}#{anchor(title)}", rules)
            self.assertIn(f"Spilalder {('I', 'II', 'III', 'IV')[age-1]} · [`{action}`]", body)
            self.assertIn(action, actions)
            self.assertIn("](https://", body)
            for label in ("Spørgsmål", "Svar", "Belæg", "Forbehold", "I spillet"):
                self.assertEqual(body.count(f"**{label}**"), 1, title)
        towns = (ROOT / "kilder/kroenike/byer.md").read_text().split("## Atten steder")[1]
        rows = [line.split("|")[1:-1] for line in towns.splitlines() if line.startswith("| [")]
        self.assertEqual(len(rows), 18)
        self.assertTrue(all(len(row) == 5 and all(c.strip() for c in row) for row in rows))
        names = {row[0].split("[")[1].split("]")[0] for row in rows}
        routes = (ROOT / "regler/spilleregler.md").read_text().split("**Danmarkskortets bindende")[1]
        routes = routes.split("En kystknude")[0]
        self.assertEqual(len(names), 18)
        self.assertTrue(all(town in routes for town in names))

        # Én læsbar tabel pr. handling, også for de seks i kapitel 17.
        catalogue = (ROOT / "regler/handlinger.md").read_text(encoding="utf-8")
        header = "| Prøve | Før | Handling | Forventet resultat |\n| --- | --- | --- | --- |"
        self.assertEqual(catalogue.count(header), catalogue.count("\n### "))

    def test_reference_and_six_defects(self):
        version = baseline()
        rows = examples(kroenike=True)
        sent = request(version, rows)
        self.assertTrue(all("expected" not in row for row in sent["cases"]))
        data = evaluate(sent)
        self.assertEqual(compare(data, version, rows), [])
        for case, field, fault in (
            ("frame.2", "label", "Historisk begivenhed"),
            ("discover.25", "notify", True),
            ("index.2", "ids", ["A02"]),
            ("read.2", "answer", True),
            ("source.2", "external", True),
            ("report.1", "history", "Clement vandt i 1534"),
        ):
            changed = deepcopy(data)
            changed["results"]["chronicle-" + case][field] = fault
            self.assertEqual(len(compare(changed, version, rows)), 1, case)

    def test_every_event_private_and_repeatable(self):
        for (action, subject, age), card in ENTRIES.items():
            event = dict(action=action, subject=subject, age=age)
            flags = ("visible", "own", "success", "live", "offers")
            for values in product([True, False], repeat=len(flags)):
                ctx = dict(zip(flags, values), seen=[])
                original = canonical([event, ctx])
                result = lookup("discover", event, ctx)
                self.assertEqual(original, canonical([event, ctx]))
                allowed = all(values[:4])
                self.assertEqual(result["seen"], [card] if allowed else [])
                self.assertEqual(result["notify"], all(values))
                self.assertEqual(result["new"], card if allowed else "")
                again = lookup("discover", event, dict(ctx, seen=result["seen"]))
                self.assertEqual(again, dict(new="", notify=False, seen=result["seen"]))

    def test_multiple_events_and_filters(self):
        view = dict(own=True, visible=True, success=True, live=True, offers=True, seen=[])
        for subject in ("skib", "bygning", "skib"):
            result = lookup("discover", dict(action="action.repair", age=2, subject=subject), view)
            view["seen"] = result["seen"]
        self.assertEqual(view["seen"], ["A02", "S02"])
        query = dict(topic="alle", age=0, mine=True)
        self.assertEqual(lookup("index", query, view)["ids"], ["A02", "S02"])
        self.assertEqual(lookup("index", query, {"seen": []})["ids"], [])
        self.assertEqual(lookup("index", dict(query, mine=False), view)["ids"], sorted(ALL))
        for card in ALL:
            self.assertTrue(lookup("read", dict(id=card, reveal=False), {})["question"])
            self.assertEqual(lookup("source", dict(id=card, request=True), {"online": False}),
                             dict(local=True, external=False))
