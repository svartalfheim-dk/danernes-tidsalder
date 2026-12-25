"""Kontrollér det aftalte kildemateriale, registrene og planerne uden at simulere spillet."""

from hashlib import sha256
import json
from pathlib import Path
import re
import subprocess
import unittest


ROOT = Path(__file__).resolve().parents[1]


def read(path):
    return (ROOT / path).read_text(encoding="utf-8")


class VisionTest(unittest.TestCase):
    def test_pinned_sources(self):
        for source in json.loads(read("gdd.json"))["sources"].values():
            digest = source.get("revision", {}).get("sha256")
            if digest:
                with self.subTest(path=source["uri"]):
                    self.assertEqual(sha256((ROOT / source["uri"]).read_bytes()).hexdigest(), digest)

    def test_whole_pitch(self):
        source = read("kilder/danmarks-herredoemme.md")
        page = read("openwiki/spil/vision.md")
        body = page[page.index(source.splitlines()[0]):]
        body = re.sub(r"^## ", "", body, flags=re.MULTILINE)
        body = re.sub(r"^\|[ |\-]+$", "", body, flags=re.MULTILINE)
        self.assertEqual(body.replace("|", " ").split(), source.split())

    def test_mechanics(self):
        def rows(path):
            return re.findall(r"^\| \d+ \|.*$", read(path), re.MULTILINE)
        mechanics = rows("openwiki/research/mekanikker.md")
        self.assertEqual(mechanics, rows("kilder/research/aoe2.md"))
        self.assertEqual([int(row.split("|")[1]) for row in mechanics], list(range(1, 138)))
        for row in mechanics:
            self.assertEqual(len([s for s in row.split("|") if s.strip()]), 4)

    def test_technology_registers(self):
        page = read("openwiki/research/teknologier.md")
        common, rest = page.split("## To særvalg pr. civilisation")
        unique, upgrades = rest.split("## Opgraderinger af enheder")
        shared = re.findall(r"^\| [^|]+ \| ([\d, ]+) \|", common, re.MULTILINE)
        regular = re.findall(r"\d+", ",".join(shared))
        special = re.findall(r"\| (\d+) · ", unique)
        self.assertEqual((len(regular), len(special)), (87, 112))
        technologies = set(regular + special)
        self.assertEqual(len(technologies), 199)
        links = re.findall(r"(\d+) → ([\d, ]+)", upgrades)
        triggers = {key for key, _ in links}
        targets = re.findall(r"\d+", ",".join(values for _, values in links))
        self.assertEqual((len(links), len(triggers)), (109, 109))
        self.assertEqual((len(targets), len(set(targets))), (120, 120))
        self.assertEqual(technologies & triggers, {"34", "35"})

    def test_game_plans(self):
        graph = json.loads(read("gdd.json"))
        nodes = graph["nodes"].copy()
        for path in graph["includes"]:
            nodes.update(json.loads(read(path))["nodes"])
        actions = sorted(key for key in nodes if key.startswith("action.") and
                         key != "action.check-reference")
        self.assertEqual(len(actions), 122)
        self.assertEqual(sum(a.startswith("action.chronicle-") for a in actions), 6)
        self.assertEqual(sum(nodes[a]["annotations"]["danernes.version"]["origin"] == "grundmodel"
                             for a in actions), 23)
        scopes = [arg for action in actions for arg in ("--scope", action)]
        result = subprocess.run(
            ["gdd", "pdd", "gdd.json", *scopes, "--format", "json"],
            cwd=ROOT, capture_output=True, text=True,
        )
        self.assertEqual(result.returncode, 0, result.stderr or result.stdout)
        report = json.loads(result.stdout)
        self.assertEqual(report["model"], "PASS")
        self.assertEqual(report["gaps"], [])
        plans = {p["rule"]: p for p in report["obligations"]}
        for action in actions:
            with self.subTest(action=action):
                self.assertTrue(nodes[action]["source_refs"])
                name = action.split(".", 1)[1]
                obligation = plans[f"rule.{name}"]
                self.assertIn(action, obligation["targets"])
                declared = {sid for sid in nodes if sid.startswith(f"scenario.{name}.")}
                self.assertLessEqual({f"scenario.{name}.normal", f"scenario.{name}.control"}, declared)
                self.assertEqual(set(obligation["scenarios"]), declared)
                self.assertTrue(obligation["check_revision"])
                self.assertEqual(obligation["plan"]["spec_revision"], report["spec_revision"])
                self.assertTrue(obligation["plan"]["negative_controls"])

    def test_danish_lookup(self):
        source = read("kilder/research/norden.md")
        page = read("openwiki/research/danerne.md")
        register = read("openwiki/research/teknologier.md")
        common, rest = register.split("## To særvalg pr. civilisation")
        shared = re.findall(r"^\| [^|]+ \| ([\d, ]+) \|", common, re.MULTILINE)
        expected = set(re.findall(r"\d+", ",".join(shared)))
        upgrades = {unit: trigger for trigger, targets in
                    re.findall(r"(\d+) → ([\d, ]+)", rest)
                    for unit in re.findall(r"\d+", targets)}
        extract = r"^\| [TU]\d+ \|.*$"
        rows = re.findall(extract, page, re.MULTILINE)
        self.assertEqual(rows, re.findall(extract, source, re.MULTILINE))
        entries = [row.strip("| ").split(" | ") for row in rows]
        self.assertEqual(len(entries), 207)
        self.assertEqual({row[0][1:] for row in entries if row[0][0] == "T"}, expected)
        self.assertEqual({row[0][1:]: row[2][1:] for row in entries if row[0][0] == "U"},
                         upgrades)
        for kind, counts in [("T", [56, 13, 10, 8]), ("U", [18, 5, 4, 93])]:
            labels = [r[-1] for r in entries if r[0][0] == kind]
            self.assertEqual([labels.count(label) for label in
                              ("Begge", "Danere", "Vikinger", "Andre")], counts)
