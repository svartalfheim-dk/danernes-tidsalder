"""Kontrollér også at en forkert leverance ville blive opdaget."""

import unittest

from pdd import grafik
from pdd.kontrol import ROOT, baseline, digest, read


class ArtTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.catalogue = (ROOT / "regler/grafik/katalog.md").read_text()
        cls.mapping = (ROOT / "regler/grafik/handlinger.md").read_text()
        cls.items = grafik.families(cls.catalogue)

    def test_revision_and_decisions(self):
        old = "kontrol/foer-art/"
        snapshot = read(old + "snapshot.json")
        self.assertEqual(snapshot["revision"], "sha256:f271645d7a5b4cd172063227a7f6d607934358700d5699bf8efd08d81614abcc")
        for item in snapshot["assets"]:
            path = item["path"]
            self.assertEqual(digest(old + path), item["sha256"], path)
            if path != "gdd.json":
                self.assertEqual(digest(path), item["sha256"], path)
        before, now = read(old + "gdd.json"), read("kontrol/foer-m86/gdd.json")
        for key in ("nodes", "edges"):
            self.assertEqual(before[key], now[key])
        self.assertEqual(before["includes"] + ["gdd/grafik.json"], now["includes"])
        for key, old_question in before["questions"].items():
            current = now["questions"][key]
            if old_question["status"] == "resolved":
                old_question["resolution"]["decision"] += "-art"
            self.assertEqual(current, old_question)
        previous, current = read(old + "records.json")["records"], read("kontrol/foer-m86/records.json")["records"]
        self.assertTrue(current.keys().isdisjoint(previous))
        revision = read("kontrol/foer-m86/snapshot.json")["revision"]
        for key, record in previous.items():
            self.assertEqual(current[key + "-art"], dict(record, spec_revision=revision))
        question = now["questions"]["question.art"]
        choice = current[question["resolution"]["decision"]]
        self.assertEqual(choice["scope"], question["targets"])
        self.assertEqual(choice["policy_revision"], "sha256:" + digest("kilder/grafik/opdrag.md"))
        self.assertEqual(choice["outcome"], "accepted")
        grafik.plans()

    def test_catalogue(self):
        grafik.compare_rules(self.items)
        grafik.samples(self.items)
        grafik.coverage(self.items, self.mapping)

    def test_missing_and_duplicate(self):
        without_port = "\n".join(s for s in self.catalogue.splitlines() if not s.startswith("| B04 |"))
        for bad in (without_port, self.catalogue.replace("| B04 |", "| B03 |", 1)):
            with self.assertRaises(ValueError):
                grafik.families(bad)

    def test_wrong_wonder_and_illustration(self):
        for key, other in [("V02", "V03"), ("O-H01", "O-A02"), ("F01", "F02")]:
            with self.assertRaises(ValueError):
                grafik.compare_rules({**self.items, key: self.items[other]})

    def test_wrong_action_or_reference(self):
        for before, after in [("#gdd-node-action.tick)", "#gdd-node-action.camera)"),
                              ("[B04](katalog.md#", "[B99](katalog.md#"),
                              ("[K1](katalog.md#", "[K2](katalog.md#")]:
            with self.assertRaises(ValueError):
                grafik.coverage(self.items, self.mapping.replace(before, after, 1))

    def test_icon_order_size_and_integrity(self):
        with self.assertRaises(ValueError):
            grafik.samples({**self.items, "U02": self.items["U05"]})
        data = (ROOT / "grafik/proever/atlas/ressourcer-32.png").read_bytes()
        for broken, size in [(data, 64), (data[:-1], 32), (data[:71] + bytes([data[71] ^ 1]) + data[72:], 32)]:
            with self.assertRaises(ValueError):
                grafik.atlas(broken, size)
