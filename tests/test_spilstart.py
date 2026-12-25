"""M8.6 må ikke genbruge en ældre godkendelse eller slippe en modprøve."""
import re
import unittest

from pdd.kontrol import ROOT, digest, read


class Spilstart(unittest.TestCase):
    def test_revision(self):
        old = "kontrol/foer-m86/"
        snapshot = read(old + "snapshot.json")
        self.assertEqual(snapshot["revision"], "sha256:47df97887cfb89dbf64c1a681ff6be88491c7da6effb48d28f02d18f5ba30a24")
        for item in snapshot["assets"]:
            self.assertEqual(digest(old + item["path"]), item["sha256"], item["path"])
        arch = "kontrol/foer-m87/"
        model = read(arch + "gdd.json")
        self.assertEqual(model["includes"], read(old + "gdd.json")["includes"] +
                         ["udvikling/m85/lyd.json", "gdd/spilstart.json"])
        before, now = read(old + "records.json")["records"], read(arch + "records.json")["records"]
        self.assertFalse(before.keys() & now.keys())
        rev = read(arch + "pdd/version.json")["revision"]
        for key, record in before.items():
            if key != "decision.sydhavn-m1a":
                self.assertEqual({**record, "spec_revision": rev}, now[key + "-m86"], key)
        self.assertEqual(sum(r["kind"] == "check" for r in now.values()), 133)
        self.assertEqual([r for r in now if r.startswith("decision.sydhavn")], [])
        audio = read("udvikling/m85/kontrol.json")["records"]["check.audio-m85"]
        self.assertEqual(now["check.audio-m85-m86"], {**audio, "spec_revision": rev})

    def test_spoergsmaal(self):
        ny = read("gdd.json")["questions"]
        gammel = read("kontrol/foer-m86/gdd.json")["questions"]
        self.assertEqual([k for k in gammel if ny[k]["status"] != gammel[k]["status"]], ["question.first-action"])
        valg = ny["question.first-action"]
        self.assertEqual(valg["status"], "resolved")
        decision = valg["resolution"]["decision"]
        self.assertEqual(read("udvikling/m86/valg.json"), {"trusted_decisions": [decision]})
        d = read("records.json")["records"][decision]
        self.assertEqual(d["scope"], ["action.first-action"])
        self.assertEqual(d["policy_revision"], "sha256:" + digest("kilder/spilstart.md"))

    def test_fem_handlinger(self):
        nodes = read("gdd/spilstart.json")["nodes"]
        planer = read("records.json")["records"]
        alle = set()
        for navn in ("boot", "start-menu", "intro", "tutorial", "tutorial-return"):
            self.assertEqual(nodes["action." + navn]["kind"], "action")
            cases = {k for k in nodes if k.startswith(f"scenario.{navn}.")}
            p = planer[f"check.{navn}-m86"]
            self.assertEqual(set(p["scope"]), cases | {"rule." + navn})
            self.assertIn(f"scenario.{navn}.control", p["negative_controls"])
            self.assertIn(f"scenario.{navn}.normal", cases)
            alle.update(cases)
        self.assertEqual(len(alle), 18)
        self.assertEqual(alle, {k for k, n in nodes.items() if n["kind"] == "scenario"})

    def test_dansk_indtaling(self):
        ark = read("udvikling/m86/intro.json")
        self.assertEqual(ark["model"], "eleven_v4")
        for navn, sig in ark["sha256"].items():
            self.assertEqual(digest("riget/intro/" + navn), sig, navn)
        ordliste = read("riget/intro/ord.json")
        tekst = (ROOT / "riget/intro/fortaelling.txt").read_text()
        self.assertEqual(re.findall(r"\[(.*?)\]", tekst), ["quietly", "curious", "confidently"])
        self.assertEqual(re.sub(r"\[.*?\]", "", tekst).split(), [o["word"] for o in ordliste])
        self.assertTrue(all(o["start"] <= o["end"] <= 7.811 for o in ordliste))
        self.assertTrue(all(a["end"] <= b["start"] for a, b in zip(ordliste, ordliste[1:])))
