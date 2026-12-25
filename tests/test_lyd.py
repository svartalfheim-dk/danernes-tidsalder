"""Afvis gamle optagelser, afkortet tale og forkerte lyde i spilpakken."""
import json
import re
import shutil
from tempfile import TemporaryDirectory
import unittest
from pathlib import Path

from riget.byg import ROD, kontroller_lyd


class Lydproeve(unittest.TestCase):
    def setUp(self):
        rod = TemporaryDirectory()
        self.addCleanup(rod.cleanup)
        self.mappe = shutil.copytree(ROD / "lyd", Path(rod.name) / "proeve")
        self.fil = self.mappe / "klip.json"
        self.ark = json.loads(self.fil.read_text(encoding="utf-8"))

    def test_manuskript_og_kilder(self):
        kontroller_lyd(self.mappe)
        roller = {"fortaeller": "fortaeller", "raad": "raadgiver",
                  "holdt": "raadgiver", "tabt": "raadgiver"}
        self.assertEqual(len(self.ark["klip"]), 14)
        for navn, klip in self.ark["klip"].items():
            if navn in roller:
                self.assertEqual(klip["rolle"], roller[navn])
                self.assertRegex(klip["manuskript"], r"\[.+?\]")
                tekst = re.sub(r"\[.*?\]", "", klip["manuskript"])
                self.assertEqual(tekst.split(), [ordet for ordet, _, _ in klip["ord"]])
                slut = 0
                for _, a, b in klip["ord"]:
                    self.assertTrue(slut <= a < b <= klip["sekunder"], navn)
                    slut = b
            else:
                self.assertTrue(klip["kilder"])
                self.assertNotIn("rolle", klip)

    def test_gammel_raadgiver(self):
        shutil.copyfile(ROD / "assets/lyd/raad.mp3", self.mappe / "klip/raad.mp3")
        with self.assertRaisesRegex(ValueError, "raad.mp3"):
            kontroller_lyd(self.mappe)

    def test_beskadiget_horn(self):
        (self.mappe / "klip/horn.mp3").write_bytes(b"fejl")
        with self.assertRaisesRegex(ValueError, "horn.mp3"):
            kontroller_lyd(self.mappe)

    def test_afskaaret_stednavn(self):
        self.ark["intro"][-1][1] -= 0.3
        self.fil.write_text(json.dumps(self.ark), encoding="utf-8")
        with self.assertRaisesRegex(ValueError, "Fredericia"):
            kontroller_lyd(self.mappe)
