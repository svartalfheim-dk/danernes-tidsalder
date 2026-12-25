"""Efterprøv M8.5 som et isoleret GDD-tillæg uden at ombinde tidligere kontroller."""

import argparse
import json
from hashlib import sha256
from pathlib import Path
import shutil
import subprocess
from tempfile import TemporaryDirectory

from .kontrol import ROOT, baseline, canonical, digest, read

MAPPE = "udvikling/m85"
LYD = f"{MAPPE}/lyd.json"
BOG = "regler/audio-bible.md"


def udvidelse():
    model = read("kontrol/foer-m86/gdd.json")
    model["includes"].append(LYD)
    model["record_files"] = ["records.json"]
    model["sources"]["source.audio"] = {
        "role": "design",
        "title": "Audio Bible for Danernes Tidsalder",
        "uri": BOG,
        "format": "text/markdown",
        "normative": True,
        "revision": {"sha256": digest(BOG)},
    }
    tekst = canonical(model) + "\n"
    filer = model["includes"] + [
        s["uri"] for s in model["sources"].values() if s["normative"]
    ]
    par = [["gdd.json", sha256(tekst.encode()).hexdigest()]]
    par.extend([navn, digest(navn if navn in (BOG, LYD) else "kontrol/foer-m86/" + navn)] for navn in filer)
    revision = "sha256:" + sha256(canonical(sorted(par)).encode()).hexdigest()
    return model, tekst, revision


def kontroller_gdd(model, tekst, revision):
    if subprocess.check_output(["gdd", "--version"], text=True).strip() != "gdd 2.5.0":
        raise SystemExit("Brug GDD 2.5.0 til denne prøve.")
    with TemporaryDirectory() as midlertidig:
        rod = Path(midlertidig)
        stier = set(model["includes"]) | {s["uri"] for s in model["sources"].values()}
        for sti in stier:
            maal = rod / sti
            maal.parent.mkdir(parents=True, exist_ok=True)
            arkiv = ROOT / "kontrol/foer-m86" / sti
            shutil.copyfile(arkiv if arkiv.is_file() else ROOT / sti, maal)
        fil = rod / "gdd.json"
        fil.write_text(tekst, encoding="utf-8")
        # Bevar de tre historiske beslutninger, som spørgsmålene henviser til,
        # med deres oprindelige revision. Ingen af grundmodellens checks ombindes.
        regler = read(f"{MAPPE}/kontrol.json")
        gamle = read("kontrol/foer-m86/records.json")["records"]
        for valgpunkt in model["questions"].values():
            tidligere = valgpunkt.get("resolution", {}).get("decision")
            if tidligere:
                regler["records"][tidligere] = gamle[tidligere]
        (rod / "records.json").write_text(canonical(regler), encoding="utf-8")
        graf = read(LYD)
        valg = [x for e in graf["edges"] if e["relation"] == "constrains"
                for x in ("--scope", e["to"])]
        subprocess.run(["gdd", "diff", ROOT / "kontrol/foer-m86/gdd.json", fil, "--format", "text"], check=True)
        for kommando in (["validate", fil, "--profile", "model"],
                         ["wiki", fil, "--check"],
                         ["validate", fil, "--profile", "readiness", *valg],
                         ["pdd", fil, *valg, "--require-evidence"]):
            svar = subprocess.run(["gdd", *kommando], capture_output=True, text=True)
            if kommando[0] == "pdd" and svar.returncode in (0, 2):
                plan = json.loads(svar.stdout)
                if (plan.get("format") != "gdd-pdd/0.1" or plan["spec_revision"] != revision or
                        plan["readiness"] != "PASS" or not any(
                            krav.get("plan_id") == "check.audio-m85" for krav in plan["obligations"])):
                    raise SystemExit(svar.stdout + svar.stderr)
                print("GDD PDD", {k: plan[k] for k in ("model", "readiness", "implementation", "evidence_gate")})
                continue
            if svar.returncode:
                rapport = json.loads(svar.stdout)
                if svar.returncode == 2 and kommando[0] == "validate":
                    ukendt = [r for r in rapport["checks"] if r["result"] != "PASS"]
                    if ukendt and all(r["result"] == "UNKNOWN" and
                                      r["check_id"] == "check.revision_unresolved" and
                                      r["diagnostics"] and all(
                                          d["code"] == "REVISION_UNRESOLVED" and
                                          set(d["related_ids"]) <= gamle.keys()
                                          for d in r["diagnostics"]) for r in ukendt):
                        print(kommando[3], "UNKNOWN for historiske beslutninger",
                              [r["reason"] for r in ukendt])
                        for r in rapport["checks"]:
                            if r["dimension"] == "readiness":
                                print(r["check_id"], r["result"])
                        continue
                raise SystemExit(svar.stdout + svar.stderr)
            print("GDD", kommando[0], "OK")


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--gdd", action="store_true", help="Validér også tillægget med GDD 2.5.0")
    args = parser.parse_args()
    grundlag = baseline()
    model, tekst, revision = udvidelse()
    krav = read(f"{MAPPE}/kontrol.json")["records"]["check.audio-m85"]
    if krav["spec_revision"] != revision or set(krav["scope"]) != set(read(LYD)["nodes"]):
        raise SystemExit("Lydkrav og prøveplan tilhører forskellige versioner.")
    aktiver = read(f"{MAPPE}/lydfiler.json")
    if len(aktiver) != 12 or any(digest("riget/assets/lyd/" + fil) != h for fil, h in aktiver.items()):
        raise SystemExit("Lydfil afviger fra det vurderede klip.")
    print("Aktiv model", grundlag)
    print("Arkiveret grundlag", read("kontrol/foer-m86/snapshot.json")["revision"])
    print("Isoleret lydprøve M8.5", revision)
    print("12 lydfiler og 7 scenarier med fast revision. Kør også Rust og browserprøverne.")
    if args.gdd:
        kontroller_gdd(model, tekst, revision)


if __name__ == "__main__":
    main()
