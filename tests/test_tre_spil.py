"""Kontrol af sammenligningen og dens kilder. Der køres ingen spilsimulation."""

from collections import Counter
import json
from pathlib import Path
import re
import unittest


ROOT = Path(__file__).resolve().parents[1]


def read(path):
    return (ROOT / path).read_text(encoding="utf-8")


def rows(text, first):
    return [[cell.strip() for cell in line.strip("|").split("|")]
            for line in text.splitlines() if re.match(r"^\| (?:" + first + r") \|", line)]


class TreSpilTest(unittest.TestCase):
    def test_catalogues(self):
        for name, prefix, count, width in (
            ("civilization-mekanikker", "C", 224, 3),
            ("rise-of-nations", "R", 170, 3),
            ("civilization-fremskridt", "G", 138, 3),
            ("rise-of-nations-fremskridt", "N", 24, 2),
        ):
            with self.subTest(name=name):
                source = read(f"kilder/research/{name}.md")
                page = read(f"openwiki/research/{name}.md")
                entries = rows(source, prefix + r"\d+")
                self.assertEqual(entries, rows(page, prefix + r"\d+"))
                self.assertEqual(sorted(row[0] for row in entries),
                                 [f"{prefix}{n:0{width}}" for n in range(1, count + 1)])
                for row in entries:
                    self.assertTrue(len(row) == 4 and all(row), row)

    def test_civilopedia_totals(self):
        data = read("kilder/research/civilization-fremskridt.md")
        entries = rows(data, r"G\d{3}")
        summary, body = data.split("## Oldtid")
        totals = Counter()
        targets = set()
        for key, link, trigger, group in entries:
            section = "technologies" if int(key[1:]) <= 77 else "civics"
            url = link.split("](")[1].rstrip(")")
            self.assertTrue(url.startswith(f"https://www.civilopedia.net/en-US/gathering-storm/{section}/"))
            targets.add(url)
            self.assertEqual(trigger == "Ingen angivet", group == "Intet felt")
            totals[group, section] += 1
        self.assertEqual(len(targets), 138)
        by_group = rows(summary.split("## Hvilke handlinger")[1], r"[^|]+")[2:]
        self.assertEqual(len(by_group), 12)
        for group, techs, civics, total, _ in by_group:
            self.assertEqual((totals[group, "technologies"], totals[group, "civics"]),
                             (int(techs), int(civics)), group)
            self.assertEqual(int(techs) + int(civics), int(total))
        eras = rows(summary.split("## Hvilke handlinger")[0], r"[^|]+")[2:-1]
        tables = body.split("\n## ")
        self.assertEqual((len(eras), len(tables)), (9, 9))
        for (era, *counts), table in zip(eras, tables):
            found = []
            for section in ("technologies", "civics"):
                items = [r for r in rows(table, r"G\d{3}") if f"/{section}/" in r[1]]
                found.extend((len(items), sum(r[3] != "Intet felt" for r in items)))
            self.assertEqual(found, list(map(int, counts)), era)

    def test_library(self):
        data = read("openwiki/research/rise-of-nations-fremskridt.md")
        library = rows(data, r"[1-7]")
        self.assertEqual([r[0] for r in library], list("1234567"))
        self.assertEqual(len({entry.split("**")[1] for row in library for entry in row[1:]}), 28)
        self.assertEqual(len(rows(data, r"Militær|Samfund|Handel|Videnskab")), 4)
        self.assertEqual(len(rows(data, r"[123][AB]")), 6)
        self.assertEqual([int(row[2]) for row in rows(data, "[IV]+")], [0, 2, 6, 10, 14, 18, 22, 26])

    def test_proposal(self):
        wiki = read("openwiki/spil/tre-spil.md")
        source = read("kilder/tre-spil.md")
        model = json.loads(read("gdd.json"))
        nodes = model["nodes"].copy()
        for path in model["includes"]:
            nodes.update(json.loads(read(path))["nodes"])
        # Det oprindelige oplæg dækker kun handlingerne i den arkiverede model.
        original = json.loads(read("kontrol/foer-regelbog/gdd.json"))
        prior = original["nodes"].copy()
        for path in original["includes"]:
            prior.update(json.loads(read("kontrol/foer-regelbog/" + path))["nodes"])
        actions = {key for key in prior if key.startswith("action.") and key != "action.check-reference"}
        self.assertTrue(actions <= nodes.keys())
        self.assertEqual(len(actions), 23)
        for text in (source, wiki):
            self.assertCountEqual(re.findall(r"\x60(action\.[a-z-]+)\x60", text), actions)
            comparison = text.split("## Hvad skal vi tage med fra hvert spil?")[1].split("\n## ")[0]
            choices = rows(comparison, r"[^|]+\?")
            self.assertEqual(len(choices), 14)
            parent = ROOT / ("kilder" if text == source else "openwiki/spil")
            for row in choices:
                self.assertEqual(len(row), 5)
                for column, prefix, maximum in zip(row[1:4], "ACR", (137, 224, 170)):
                    ids = re.findall(prefix + r"(\d{3})", column)
                    self.assertTrue(ids and all(0 < int(n) <= maximum for n in ids), row)
                    checked = []
                    for label, path, anchor in re.findall(r"\[([^\]]+)\]\(([^#]+)#([^)]+)\)", column):
                        chapters = (parent / path).read_text(encoding="utf-8").split("\n## ")[1:]
                        sections = {re.sub(r"[^\w -]", "", c.splitlines()[0].lower()).replace(" ", "-"): c
                                    for c in chapters}
                        for item in re.findall(prefix + r"(\d{3})", label):
                            key = str(int(item)) if prefix == "A" else prefix + item
                            self.assertIn(f"\n| {key} |", sections[anchor], label)
                            checked.append(item)
                    self.assertEqual(checked, ids)
            projects = rows(text, "Vikingetiden|Tidlig middelalder|Højmiddelalderen|Renæssancen")
            self.assertEqual(len(projects), 4)
            self.assertTrue(all(len(p) == 5 and all(c.startswith("**") for c in p[1:]) for p in projects))
        for action in actions:
            self.assertIn(f"../../gdd-graph.md#gdd-node-{action}\n", wiki)
