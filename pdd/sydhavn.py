"""Sydhavn. Uafhængig kontrol af de første pakker før integration."""

import argparse
from copy import deepcopy
import json
from pathlib import Path
import subprocess
import sys
import tempfile

if not __package__:  # Ved værtens kald med -I ligger den betroede kode uden for arbejdsfolderen.
    sys.path.insert(0, str(Path(__file__).resolve().parents[1]))

from pdd.kontrol import ROOT, baseline, canonical, compare, examples, pairs, request


PAKKER = {"trae": ("gather",), "arbejde": ("gather", "work")}
ANTAL = {"gather": 4, "work": 3}


def udvaelg(handling, alle):
    valgte = [r for r in alle if r["action"] == "action." + handling]
    ventet = {f"{handling}.{i}" for i in range(1, ANTAL[handling] + 1)}
    if {r["id"] for r in valgte} != ventet or len(valgte) != len(ventet):
        raise ValueError(f"Uventet sæt af prøver for {handling}")
    return valgte


def ekstra(handling):
    """Grænser fra regler/spilleregler.md kap. 04 og kontrol/grafik.md, sekund 8 og 9."""
    if handling == "gather":
        return [
            {"id": "skov.9", "action": "action.gather",
             "input": {"active": True, "capacity": 2}, "context": {"remaining": 60, "stock": 3},
             "expected": {"stock": 5, "remaining": 58, "moved": 2}},
        ]
    return [
        {"id": f"gang.{tid}", "action": "action.work", "input": {"resource": "træ", "workers": [1]},
         "context": {"active": aktiv, "time": tid, "remaining": 60, "slots": 3},
         "expected": {"produced": antal, "rest": rest}}
        for tid, aktiv, antal, rest in [(8, 4, 0, 60), (9, 5, 2, 58)]
    ]


def afvigelser(data, revision, proever):
    fejl = compare(data, revision, proever)
    if fejl:
        raise ValueError("\n".join(fejl))
    # Fejlkopierne kontrollerer sammenligningen uden at ændre motor eller låst facit.
    for id_, forkert in [("gather.2", {"stock": 7, "remaining": 0, "moved": 2}),
                         ("gang.8", {"produced": 2, "rest": 58})]:
        if id_ in data["results"]:
            kopi = deepcopy(data)
            kopi["results"][id_] = forkert
            fund = compare(kopi, revision, proever)
            if len(fund) != 1 or not fund[0].startswith(id_ + " "):
                raise ValueError(f"Modprøven fangede ikke fejlen i {id_}")


def vurder(kode, svar, revision, proever):
    data = json.loads(svar, object_pairs_hook=pairs)
    if kode == 2:
        if data != {"revision": revision, "pending": [r["id"] for r in proever]}:
            raise ValueError("Ugyldig eller kun delvist udført prøvegruppe")
        return False
    if kode != 0:
        raise ValueError(f"Bevy-processen sluttede med kode {kode}")
    afvigelser(data, revision, proever)
    return True


def afproev(spil, pakke, klargoering, target):
    revision = baseline()
    alle = examples()
    cargo = ["cargo", "run", "--quiet", "--locked", "--offline", "--bin", "sydhavn"]
    if target:
        cargo.extend(["--target-dir", target])
    mangler = []
    for handling in PAKKER[pakke]:
        faste = udvaelg(handling, alle)
        andre = ekstra(handling)
        proever = faste + andre
        proc = subprocess.run(cargo, input=canonical(request(revision, proever)).encode(),
                              stdout=subprocess.PIPE, cwd=spil, timeout=240)
        if vurder(proc.returncode, proc.stdout, revision, proever):
            print(f"{handling} · {len(faste)} faste svar og {len(andre)} supplerende svar stemmer.")
        else:
            mangler.append(handling)
            print(f"{handling} · UNKNOWN · reglen er endnu ikke implementeret.")
    if klargoering:
        print("Bevy og PDD kan udveksle prøver. Dette giver ingen godkendelse af spiladfærd.")
        return 0
    if mangler:
        return 2
    print("De lokale svar og kontrollerne af fejlkopierne stemmer. Samlet GDD-evidens vurderes særskilt.")
    return 0


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--pakke", choices=PAKKER, default="arbejde")
    parser.add_argument("--klargoering", action="store_true", help="Prøv forbindelsen, også før implementering")
    parser.add_argument("--vaert", action="store_true", help="Kontrollér værtens private kopi i arbejdsfolderen")
    args = parser.parse_args()
    try:
        if args.vaert:
            with tempfile.TemporaryDirectory(prefix="sydhavn-cargo-") as target:
                if not args.klargoering:
                    for command in [["test"], ["clippy", "--all-targets"]]:
                        argv = ["cargo", *command, "--offline", "--locked", "--target-dir", target]
                        if command[0] == "clippy":
                            argv.extend(["--", "-D", "warnings"])
                        subprocess.run(argv, check=True, timeout=240)
                return afproev(Path.cwd(), args.pakke, args.klargoering, target)
        return afproev(ROOT / "spil", args.pakke, args.klargoering, None)
    except (OSError, ValueError, subprocess.SubprocessError) as fejl:
        print(f"Kontrolfejl i Sydhavn. {fejl}", file=sys.stderr)
        return 1


if __name__ == "__main__":
    sys.exit(main())
