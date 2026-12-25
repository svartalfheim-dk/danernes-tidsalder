"""Kontrollér opslaget af projektnavnet og en brudt henvisning i en kopi."""

import json
from pathlib import Path
import shutil
import subprocess
from tempfile import TemporaryDirectory
import unittest


ROOT = Path(__file__).resolve().parents[1]
ACTION = "action.check-reference"
SOURCE = "source.decisions"


class WikiTest(unittest.TestCase):
    def lookup(self, root, expected_exit):
        run = subprocess.run(
            ["gdd", "wiki", "gdd.json", "--source", SOURCE, "--check", "--format", "json"],
            cwd=root, capture_output=True, text=True,
        )
        self.assertEqual(run.returncode, expected_exit, run.stderr or run.stdout)
        matches = [
            link for link in json.loads(run.stdout)["links"]
            if link["kind"] == "graph-reference" and link["target"] == ACTION
        ]
        self.assertEqual(len(matches), 1)
        return matches[0]

    def test_project_name(self):
        link = self.lookup(ROOT, 0)
        self.assertEqual(link["heading"], "Projektets beslutninger / Projektnavn")
        self.assertIn("Danernes Tidsalder", link["excerpt"])

    def test_missing_heading(self):
        with TemporaryDirectory() as work:
            copy = Path(work)
            model = json.loads((ROOT / "gdd.json").read_text(encoding="utf-8"))
            assets = [s["uri"] for s in model["sources"].values() if s["normative"]]
            for path in (*model["record_files"], *model.get("includes", []), *assets,
                         "kilder/projektstart.md", model["sources"][SOURCE]["uri"]):
                (copy / path).parent.mkdir(parents=True, exist_ok=True)
                shutil.copyfile(ROOT / path, copy / path)

            refs = model["nodes"][ACTION]["source_refs"]
            ref = next(item for item in refs if item["source"] == SOURCE)
            ref["selector"]["value"] = "Projektets beslutninger / Manglende afsnit"
            (copy / "gdd.json").write_text(json.dumps(model, ensure_ascii=False), encoding="utf-8")
            self.assertEqual(self.lookup(copy, 1)["status"], "broken")


if __name__ == "__main__":
    unittest.main()
