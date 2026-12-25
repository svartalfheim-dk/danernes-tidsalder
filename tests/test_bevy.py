"""Beslutning, afgrænsning og modprøver for Rust og Bevy."""

from copy import deepcopy
from unittest import TestCase
from unittest.mock import patch

from pdd import kontrol
from pdd.bevyproeve import check_run, selection
from pdd.kontrol import baseline, compare, digest, examples, read

OLD = "kontrol/foer-bevy/"


class BevyTest(TestCase):
    def test_change_is_scoped(self):
        old = read(OLD + "gdd.json")
        current = read("kontrol/foer-m86/gdd.json")
        snapshot = read(OLD + "snapshot.json")
        self.assertEqual(snapshot["revision"], "sha256:60383b2bf7326c1b28f510ea34143b426c2ae2f606e3e43cfbf3a12869c6ce85")
        for item in snapshot["assets"]:
            path = item["path"]
            self.assertEqual(digest(OLD + path), item["sha256"], path)
            if path != "gdd.json":
                self.assertEqual(digest(path), item["sha256"], path)
        self.assertEqual(current["includes"], old["includes"] + ["gdd/bevy.json", "gdd/kroenike.json", "gdd/grafik.json"])
        for key in ("nodes", "questions", "sources"):
            for name, value in old[key].items():
                if name not in ("component.game", "question.platform"):
                    self.assertEqual(current[key][name], value, name)
        self.assertEqual(current["edges"], old["edges"])
        self.assertEqual(current["nodes"]["component.game"]["interfaces"], old["nodes"]["component.game"]["interfaces"])
        self.assertEqual(sum(q["status"] == "open" for q in current["questions"].values()), 10)

    def test_platform_decision_and_checks(self):
        revision = read("kontrol/foer-m86/snapshot.json")["revision"]
        model = read("kontrol/foer-m86/gdd.json")
        question = model["questions"]["question.platform"]
        self.assertEqual(question["status"], "resolved")
        records = read("kontrol/foer-m86/records.json")["records"]
        receipt = records[question["resolution"]["decision"]]
        self.assertEqual((receipt["kind"], receipt["topic"], receipt["outcome"]), ("decision", "model_change", "accepted"))
        self.assertEqual(receipt["scope"], question["targets"])
        self.assertEqual(receipt["actor"], {"id": "mikkel", "kind": "human"})
        self.assertEqual(receipt["policy_revision"], "sha256:" + digest("kilder/teknologivalg.md"))
        self.assertTrue(all(v["spec_revision"] == revision for v in records.values()))
        self.assertEqual(len([v for v in records.values() if v["kind"] == "check"]), 127)
        previous = read(OLD + "records.json")["records"]
        self.assertTrue(records.keys().isdisjoint(previous))
        for key, old in previous.items():
            current = records[key + "-bevy-kroenike-art"]
            for field in ("method", "scope", "negative_controls", "description"):
                self.assertEqual(current[field], old[field], key)
            if "simulation" in old["required_environment"]:
                self.assertEqual(set(current["required_environment"]), {"simulation", "rust", "bevy_ecs"})

    def test_bevy_rule(self):
        graph = read("gdd/bevy.json")
        nodes = graph["nodes"]
        rule = nodes["rule.bevy"]
        self.assertEqual(rule["rule"]["category"], "architecture")
        self.assertTrue(rule["rule"]["blocking"])
        plan = read("kontrol/foer-m86/records.json")["records"]["check.bevy-core-v1-kroenike-art"]
        self.assertEqual(rule["rule"]["verification"], [plan["method"]])
        self.assertEqual(set(plan["scope"]), set(nodes))
        self.assertEqual(len(plan["negative_controls"]), 4)
        claims = rule["annotations"]["gdd.pdd"][plan["method"]]["claims"]
        targets = {e["to"] for e in graph["edges"] if e["relation"] == "constrains"}
        self.assertEqual(set(claims), {"action.tick", "action.siege", "action.mission", "action.settle", "action.replay"})
        self.assertEqual(targets, set(claims) | {"component.game"})
        self.assertEqual({e["from"] for e in graph["edges"] if e["relation"] == "verifies"},
                         {"scenario.bevy." + key for key in ("headless", "order", "wrong-order", "replay")})

    def test_partial_run_and_negative_controls(self):
        # Kunstige svar tester alene, om sammenligningen kan skelne en fejl fra et korrekt svar.
        revision = baseline()
        rows = examples()
        subset = selection(rows)
        partial = {"revision": revision, "results": {row["id"]: row["expected"] for row in subset}}
        self.assertEqual(len(compare(partial, revision, rows)), 321)
        flows = [{"ejer": owner, "ur": clock, "modtager": owner, "told": 2, "rest": 4, "vindere": [owner]}
                 for owner, clock in [(1, 0), (2, 44), (2, 0)] for _ in range(2)]
        data = dict(partial, flows=flows, control=dict(flows[0], modtager=2))
        check_run(data, revision, subset)
        for key in ("modtager", "control", "missing", "revision"):
            bad = deepcopy(data)
            if key == "modtager":
                bad["flows"][1][key] = 2
            elif key == "control":
                bad[key] = flows[0]
            elif key == "missing":
                del bad["results"]["settle.1"]
            else:
                bad[key] = read(OLD + "snapshot.json")["revision"]
            with self.subTest(key=key), self.assertRaises(ValueError):
                check_run(bad, revision, subset)

    def test_drift(self):
        for file in ("kilder/teknologivalg.md", "regler/rust-og-bevy.md", "gdd/bevy.json",
                     "pdd/bevy/src/main.rs", "pdd/bevyproeve.py", "pdd/bevy/Cargo.lock"):
            with self.subTest(file=file), patch.object(kontrol, "digest", side_effect=lambda p: "0" * 64 if p == file else digest(p)):
                with self.assertRaises(ValueError):
                    baseline()
