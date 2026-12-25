"""Fasthold prøver og modprøver fra M8.6 ved udvidelse af modellen."""
import unittest
from pdd.kontrol import baseline, digest, read


class Oplevelse(unittest.TestCase):
    def test_arv(self):
        old = "kontrol/foer-m87/"
        foer = read(old + "pdd/version.json")
        self.assertEqual(foer["revision"], "sha256:595abcc8c4b27b18728cbc618cda062d9ef1ea5eb74ecc339684ac8bcca27afd")
        self.assertEqual(foer["filer"]["records.json"], digest(old + "records.json"))
        rev = baseline()
        self.assertNotEqual(rev, foer["revision"])
        self.assertEqual(read("gdd.json")["includes"], read(old + "gdd.json")["includes"] + ["gdd/oplevelse.json"])
        planer = read("records.json")["records"]
        gamle = read(old + "records.json")["records"]
        self.assertEqual(planer.keys() - gamle.keys(), {"check.experience-m87"})
        for key, record in gamle.items():
            self.assertEqual(planer[key], {**record, "spec_revision": rev}, key)

    def test_daekning(self):
        n = read("gdd/oplevelse.json")["nodes"]
        p = read("records.json")["records"]["check.experience-m87"]
        self.assertEqual(set(n), set(p["scope"]))
        self.assertEqual(set(p["negative_controls"]), {k for k, v in n.items()
                         if v.get("scenario", {}).get("category") == "negative"})
        self.assertEqual(len(n) - 1, 10)
        self.assertEqual(len(p["negative_controls"]), 5)
