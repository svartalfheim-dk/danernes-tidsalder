"""Klargør eller læs den samme lokale GDD-journal. Starter ingen kodeagent."""

import argparse
import json
from pathlib import Path
import subprocess
import sys
import tempfile

from pdd.kontrol import ROOT, baseline, digest, read

M1 = ROOT / "udvikling/m1"
SPIL = ROOT / "spil"
LOKAL = ROOT / ".gdd/m1"
JOURNAL = LOKAL / "journal"
KONTRAKT = M1 / "focus.json"
ANMODNING = M1 / "anmodning.json"
INTEGRERET = M1 / "integreret.json"
# Den eksisterende plan indeholder de oprindelige wikiuddrag. Kun aflæsning må bruge dem.
HISTORIK = LOKAL / "grundmodel/gdd.json"
LAESEMODEL = HISTORIK if HISTORIK.is_file() else ROOT / "gdd.json"


def gdd(*cmd):
    result = subprocess.run(["gdd", *cmd], cwd=ROOT, text=True, stdout=subprocess.PIPE)
    if result.returncode:
        # GDD kan skrive fejl i en JSON-rapport på standardudgangen.
        if result.stdout:
            print(result.stdout, file=sys.stderr)
        raise ValueError(f"GDD {cmd[0]} standsede med kode {result.returncode}.")
    return json.loads(result.stdout)


def filer(anmodning):
    return sorted({navn for pakke in anmodning["packages"]
                   for felt in ("read_resources", "write_resources") for navn in pakke[felt]})


def grundlag():
    baseline()
    ordre = read(ANMODNING)
    snapshot = gdd("focus", "snapshot", "--root", SPIL, *filer(ordre))
    if snapshot != read(M1 / "grundlag.json") or snapshot["revision"] != ordre["base_code_revision"]:
        raise ValueError("Spilkoden afviger fra rundens grundlag. Bevar journalen og gennemgå ændringerne.")
    return snapshot


def er_integreret():
    """Kontrollér slutversionen særskilt. En ny journal kræver stadig startversionen."""
    baseline()
    slut = read(INTEGRERET)
    if sorted(slut["files"]) != filer(read(ANMODNING)):
        raise ValueError("Filgrænsen for Sydhavn er ændret.")
    if any(digest(SPIL / navn) != sha for navn, sha in slut["files"].items()):
        return False
    if JOURNAL.exists():
        nu = gdd("workflow", "status", LAESEMODEL, "--run", JOURNAL)
        if (nu["state"]["code_revision"] != slut["revision"]
                or read(JOURNAL / "run.json")["plan"]["revision"] != read(KONTRAKT)["plan_revision"]
                or any(p["status"] != "integrated" for p in nu["state"]["packages"].values())):
            raise ValueError("Slutversionen stemmer ikke med den lokale journal.")
    return True


def vaert(plan, visning, snapshot):
    """Forhåndskontrol kræver ingen arbejdshændelse. Der er intet registreret kørselsmandat."""
    kontrol = ROOT / "pdd/sydhavn.py"

    def test(navn, *args):
        return {"id": navn, "argv": [sys.executable, "-B", "-I", str(kontrol), "--vaert", *args],
                "timeout_seconds": 360}

    return {
        "format": "gdd-focus-local-host/0.1",
        "contract_revision": visning["contract_revision"],
        "source": str(SPIL),
        "workspace_root": str(LOKAL / "arbejde"),
        "files": list(snapshot["files"]),
        "implementation_context": {
            "implementation": plan["request"]["implementation"],
            "policy": {
                "revision": "sha256:" + digest("udvikling/__main__.py"),
                "activity": "implementation",
                "actor": "actor.lead",
                "spec_revision": plan["spec_revision"],
                "scope": plan["scope"],
                "requirement": "explicit",
                "authorities": ["actor.mikkel"],
                "basis": "Lokal klargøring af M1a. Ingen godkendelse af automatisk udførelse eller accept.",
            },
            "trusted_decisions": [],
        },
        "startup": [test("forbindelse", "--klargoering")],
        "review": {p["id"]: [test(p["id"].split(".")[1], "--pakke", p["id"].split(".")[1])]
                   for p in plan["packages"]},
    }


def gem(fil, indhold):
    if fil.exists():
        if read(fil) != indhold:
            raise ValueError(f"{fil.name} er ændret. Eksisterende opsætning bevares.")
        return
    with fil.open("x", encoding="utf-8") as f:
        json.dump(indhold, f, ensure_ascii=False, indent=2)
        f.write("\n")


def klargoer():
    if er_integreret():
        subprocess.run(["cargo", "build", "--locked"], cwd=SPIL, check=True)
        subprocess.run([sys.executable, "-m", "pdd.sydhavn", "--pakke", "arbejde"],
                       cwd=ROOT, check=True)
        subprocess.run(["cargo", "test", "--locked"], cwd=ROOT / "sydhavn", check=True)
        return
    snapshot = grundlag()
    subprocess.run(["cargo", "build", "--locked"], cwd=SPIL, check=True)
    LOKAL.mkdir(parents=True, exist_ok=True)
    (LOKAL / "arbejde").mkdir(exist_ok=True)
    with tempfile.TemporaryDirectory() as d:
        ny = Path(d) / "plan.json"
        gdd("workflow", "plan", "gdd.json", "--request", ANMODNING, "--output", ny)
        plan = read(ny)
        if plan["revision"] != read(KONTRAKT)["plan_revision"]:
            raise ValueError("Planen afviger fra den gennemgåede Focus-kontrakt. Genbrug ikke en gammel aftale.")
        gdd("workflow", "verify", "gdd.json", "--plan", ny)
        gem(LOKAL / "grundlag.json", snapshot)
        gem(LOKAL / "plan.json", plan)
    if not JOURNAL.exists():
        gdd("workflow", "create", "gdd.json", "--plan", LOKAL / "plan.json", "--run", JOURNAL)
    nu = gdd("workflow", "status", "gdd.json", "--run", JOURNAL)
    if read(JOURNAL / "run.json")["plan"]["revision"] != plan["revision"]:
        raise ValueError("Journalen hører til en anden plan.")
    if nu["event_count"]:
        print("Journalen har historik. Fortsæt fra den eksisterende kørsel.")
        return
    visning = gdd("focus", "preview", "gdd.json", "--run", JOURNAL, "--contract", KONTRAKT)
    naeste = [e["brief"]["package"] for e in visning["batch"]]
    if visning["status"] != "ready" or naeste != ["package.trae"]:
        raise ValueError("Focus kunne ikke vælge træoverførslen som eneste første opgave.")
    politik = LOKAL / "forhaandskontrol.json"
    gem(politik, vaert(plan, visning, snapshot))
    print("Afprøver lokal vært, Bevy og Codex uden at tildele arbejde …", flush=True)
    pre = gdd("focus", "preflight", "gdd.json", "--run", JOURNAL, "--contract", KONTRAKT,
              "--host-policy", politik)
    if (pre["status"] != "ready" or pre["workflow_revision"] != nu["revision"]
            or pre["code_revision"] != snapshot["revision"]):
        raise ValueError("Forhåndskontrollen er ikke klar på denne revision.")
    (LOKAL / "seneste-kontrol.json").write_text(json.dumps(pre, indent=2) + "\n", encoding="utf-8")
    print("Forhåndskontrol bestået. Ingen opgaver er startet.")


def status():
    if er_integreret():
        print("Fra skov til skib · spilprøve M1 · byg med python3 sydhavn/byg.py")
        if not JOURNAL.exists():
            print("Filerne stemmer med M1a efter integration. Ingen lokal journal i denne kopi.")
            print("Se kontrol/m1a/status.md for historik og åbne punkter.")
            return
    if not JOURNAL.exists():
        raise ValueError("Lokal journal mangler. Kør python3 -m udvikling klar.")
    if LAESEMODEL == HISTORIK:
        print("Journalen vises med de oprindelige wikiuddrag. Nye planer bruger aktuel GDD.")
    nu = gdd("work", LAESEMODEL, "--run", JOURNAL)
    print(f"Sydhavn M1a · {nu['run_phase']} · journal {nu['run_revision'][7:19]}")
    if not nu["plan_current"]:
        raise ValueError("Planen passer ikke til de aktuelle regler. Undersøg den eksisterende journal.")
    pakker = {p["id"]: p for p in nu["packages"]}
    for post in read(KONTRAKT)["queue"]:
        p = pakker[post["package"]]
        trin = "tilgængelig" if p["available"] else p["phase"]
        grunde = ["venter på integration af package.trae" if grund == "Waiting for package.trae to be integrated."
                  else grund for grund in p["blockers"]]
        note = " · " + " ".join(grunde) if grunde else ""
        print(f"{p['id']} · {trin} · evidens {p['verification'] or 'ikke vurderet'}{note}")
    print("Samlet accept er bekræftet." if nu["acceptance_current"] else "Samlet accept er ikke dokumenteret.")


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("kommando", choices=["klar", "status", "foelg"], nargs="?", default="status")
    args = parser.parse_args()
    try:
        if args.kommando == "klar":
            klargoer()
        if args.kommando == "foelg":
            return subprocess.call(["gdd", "work", LAESEMODEL, "--run", JOURNAL, "--watch",
                                    "--format", "text"], cwd=ROOT)
        status()
        return 0
    except (OSError, ValueError, KeyError, subprocess.SubprocessError) as fejl:
        print(f"Kan ikke klargøre eller læse journalen. {fejl}", file=sys.stderr)
        return 1


if __name__ == "__main__":
    sys.exit(main())
