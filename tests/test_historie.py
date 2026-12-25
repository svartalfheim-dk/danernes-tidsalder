"""Sammenhæng mellem historienoter, opgaver og model. Ingen historisk facitliste."""

import json
from pathlib import Path
import re
import unittest


ROOT = Path(__file__).resolve().parents[1]
HISTORY = ROOT / "kilder" / "historie"


def read(path):
    return path.read_text(encoding="utf-8")


def sections(path):
    parts = read(path).split("\n## ")[1:]
    return dict(part.split("\n", 1) for part in parts)


def anchor(title):
    return re.sub(r"[^\w -]", "", title.lower()).replace(" ", "-")


class HistorieTest(unittest.TestCase):
    def test_profiles(self):
        profiles = read(ROOT / "regler" / "spilleregler.md").split("| Hersker | Start |")[1]
        rows = profiles.split("\n\n", 1)[0].splitlines()[2:]
        notes = sections(HISTORY / "personer.md")
        self.assertEqual(len(rows), 10)
        for row in rows:
            name, town, _, _, wonder = (cell.strip() for cell in row.strip("|").split("|"))
            with self.subTest(name=name):
                note = notes[name]
                self.assertIn(town.split()[0], note)
                self.assertIn(wonder, note)
                self.assertIn("**I spillet**", note)
                self.assertIn("](https://", note)

    def test_seven_mechanics(self):
        topics = sections(HISTORY / "riget.md")
        checks = read(ROOT / "kontrol" / "historie.md")
        for topic, action in (
            ("Øresundstold", "toll"), ("Leding", "levy"), ("Vinter", "ice"),
            ("Vikingetogter", "raid"), ("Bondeoprør", "revolt"),
            ("Valgkongedømme", "election"), ("Dannebrog", "dannebrog"),
        ):
            with self.subTest(topic=topic):
                self.assertIn("](https://", topics[topic])
                self.assertIn("**I spillet**", topics[topic])
                self.assertIn(f"#gdd-node-action.{action})", checks)

    def test_exercises_and_sources(self):
        notes = {(file, anchor(title)): text
                 for file in ("personer.md", "riget.md")
                 for title, text in sections(HISTORY / file).items()}
        cards = {title: text for title, text in sections(HISTORY / "laering.md").items()
                 if re.match(r"H\d+ ", title)}
        self.assertEqual([title.split()[0] for title in cards],
                         [f"H{i:02}" for i in range(1, 13)])
        rows = [line.split("|")[1:-1] for line in read(ROOT / "kontrol" / "historie.md").splitlines()
                if line.startswith("| [H")]
        self.assertEqual(len(cards), len(rows))
        model = json.loads(read(ROOT / "gdd.json"))
        nodes = model["nodes"]
        for file in model["includes"]:
            nodes.update(json.loads(read(ROOT / file))["nodes"])
        for (title, body), row in zip(cards.items(), rows):
            with self.subTest(title=title):
                self.assertEqual(len(row), 5)
                self.assertTrue(all(cell.strip() for cell in row))
                self.assertIn(f"laering.md#{anchor(title)})", row[0])
                self.assertIn("?", body.split("<details>")[0])
                self.assertRegex(body, r"(?s)<details>\s*<summary>.+?</summary>.+?</details>")
                sources = re.findall(r"\]\((\w+\.md)#([^)]+)\)", body)
                self.assertTrue(sources)
                for key in sources:
                    self.assertIn("](https://", notes[key])
                actions = re.findall(r"#gdd-node-([^)]+)\)", row[1])
                self.assertTrue(actions)
                for action in actions:
                    self.assertEqual(nodes[action]["kind"], "action")
                    self.assertIn(f"`{action}`", row[1])
