"""Vejledningen skal kunne pakkes og afspilles uden en taletjeneste."""
from base64 import b64decode
import json
from pathlib import Path
import re
import shutil
from tempfile import TemporaryDirectory
import unittest

from riget.byg import ROD, vejledning


class Vejledning(unittest.TestCase):
    def test_alle_trin_har_en_dansk_replik(self):
        mappe = ROD / "vejledning"
        pakket = json.loads(vejledning(mappe))
        ark = json.loads((mappe / "klip.json").read_text(encoding="utf-8"))
        navne = ("landsby hug henter ledig igen folk find leveret "
                 "vagt hverv traener nyplan vagtplan vagtfoer pause plan betal omvalg klar "
                 "vis by flyt march vej fremme forsvar haer torv hold")
        self.assertEqual(set(pakket), set(navne.split()))
        for navn, klip in ark["klip"].items():
            with self.subTest(navn=navn):
                self.assertEqual(b64decode(pakket[navn]), (mappe / "klip" / (navn + ".mp3")).read_bytes())
                self.assertRegex(klip["manuskript"], r"^\[.+?\]")
                tekst = re.sub(r"\[.*?\]", "", klip["manuskript"])
                self.assertEqual(tekst.split(), [ordet for ordet, _, _ in klip["ord"]])
                slut = 0
                for _, a, b in klip["ord"]:
                    self.assertTrue(slut <= a < b <= klip["sekunder"])
                    slut = b

    def test_afvis_ombyttede_ordrer(self):
        with TemporaryDirectory() as rod:
            mappe = shutil.copytree(ROD / "vejledning", Path(rod) / "proeve")
            shutil.copyfile(mappe / "klip/hverv.mp3", mappe / "klip/plan.mp3")
            with self.assertRaisesRegex(ValueError, "plan.mp3"):
                vejledning(mappe)
