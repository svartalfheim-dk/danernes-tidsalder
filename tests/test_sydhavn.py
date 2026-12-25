"""Kontrollér opstart og sammenligning uden at tildele arbejde eller attestere spilkode."""

from copy import deepcopy
import hashlib
import json
from pathlib import Path
import tempfile
import unittest

from pdd.kontrol import ROOT, baseline, canonical, examples, read, request
from pdd.sydhavn import ekstra, udvaelg, vurder
from udvikling.__main__ import ANMODNING, KONTRAKT, SPIL, filer, gem, vaert


class Sydhavn(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.revision = baseline()
        cls.trae = udvaelg("gather", examples()) + ekstra("gather")
        cls.arbejde = udvaelg("work", examples()) + ekstra("work")

    def test_syv_faste_og_tre_supplerende_uden_facit(self):
        rows = self.trae + self.arbejde
        self.assertEqual(len({r["id"] for r in rows}), 10)
        self.assertEqual([r["id"] for r in rows if r["id"].startswith("gang.")], ["gang.8", "gang.9"])
        for row in request(self.revision, rows)["cases"]:
            self.assertEqual(set(row), {"id", "action", "input", "context"})
        with self.assertRaises(ValueError):
            udvaelg("work", [r for r in examples() if r["id"] != "work.1"])

    def test_ukendt_er_ikke_et_nulresultat(self):
        pending = {"revision": self.revision, "pending": [r["id"] for r in self.trae]}
        self.assertFalse(vurder(2, canonical(pending), self.revision, self.trae))
        for code, result in [(0, pending), (2, dict(pending, pending=[])), (1, pending),
                             (2, dict(pending, revision="forkert"))]:
            with self.assertRaises(ValueError):
                vurder(code, canonical(result), self.revision, self.trae)

    def test_afvis_ekstra_trae_og_for_tidlig_hoest(self):
        for rows, key, defect in [
            (self.trae, "gather.2", {"stock": 7, "remaining": 0, "moved": 2}),
            (self.arbejde, "gang.8", {"produced": 2, "rest": 58}),
        ]:
            # Dette er en prøve af kontrollen med kendte værdier, aldrig et svar fra motoren.
            right = {"revision": self.revision, "results": {r["id"]: r["expected"] for r in rows}}
            self.assertTrue(vurder(0, canonical(right), self.revision, rows))
            wrong = deepcopy(right)
            wrong["results"][key] = defect
            with self.assertRaisesRegex(ValueError, key):
                vurder(0, canonical(wrong), self.revision, rows)

    def test_afvis_forkert_revision_gentagelse_og_manglende_svar(self):
        result = {r["id"]: r["expected"] for r in self.trae}
        for data in [canonical({"revision": "gammel", "results": result}),
                     canonical({"revision": self.revision, "results": {}}),
                     '{"revision":"a","revision":"b","results":{}}']:
            with self.assertRaises(ValueError):
                vurder(0, data, self.revision, self.trae)

    def test_afgraensning_og_afhaengighed(self):
        plan = read(ANMODNING)
        self.assertEqual(plan["serialized"], [["package.trae", "package.arbejde"]])
        self.assertEqual([(p["id"], p["scope"], p["write_resources"]) for p in plan["packages"]], [
            ("package.trae", ["action.gather"], ["src/trae.rs"]),
            ("package.arbejde", ["action.work"], ["src/arbejde.rs"]),
        ])
        self.assertIn("src/trae.rs", plan["packages"][1]["read_resources"])
        code = read("udvikling/m1/grundlag.json")["files"]
        self.assertEqual(sorted(code), filer(plan))
        for file in filer(plan):
            self.assertTrue((SPIL / file).resolve().is_relative_to(SPIL))
            self.assertFalse((SPIL / file).is_symlink())
            self.assertTrue((SPIL / file).is_file())
        self.assertEqual(plan["base_code_revision"], "sha256:" + hashlib.sha256(canonical(code).encode()).hexdigest())
        plans = read("kontrol/foer-m86/records.json")["records"]
        ids = plan["integration"]["checks"]
        self.assertEqual(len(set(ids)), 59)
        self.assertTrue(all(plans[k]["kind"] == "check" and plans[k]["negative_controls"] for k in ids))
        self.assertTrue({"rule.gather", "rule.work", "rule.bevy", "rule.art-orders"} <=
                        {plans[k]["scope"][0] for k in ids})

    def test_kun_vaerten_kan_godkende(self):
        request_data = read(ANMODNING)
        focus = read(KONTRAKT)
        self.assertEqual(focus["codex_transport"], "app-server-files")
        self.assertEqual(focus["limits"]["max_parallel"], 1)
        self.assertEqual([p["package"] for p in focus["queue"]], [p["id"] for p in request_data["packages"]])
        policy = vaert({"request": request_data, "packages": request_data["packages"],
                        "scope": ["action.gather", "action.work"], "spec_revision": self.revision},
                       {"contract_revision": "eksperiment"}, {"files": filer(request_data)})
        self.assertEqual(policy["implementation_context"]["trusted_decisions"], [])
        self.assertNotIn("acceptance", policy)
        for id_, steps in policy["review"].items():
            argv = steps[0]["argv"]
            self.assertIn(str(ROOT / "pdd/sydhavn.py"), argv)
            self.assertNotIn("--klargoering", argv)
            self.assertEqual(argv[-2:], ["--pakke", id_.split(".")[1]])

    def test_genstart_maa_ikke_overskrive_historik(self):
        with tempfile.TemporaryDirectory() as folder:
            fil = Path(folder) / "data.json"
            data = {"række": 1}
            gem(fil, data)
            gem(fil, data)
            with self.assertRaises(ValueError):
                gem(fil, {"række": 2})
            self.assertEqual(json.loads(fil.read_text()), data)
