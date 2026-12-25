"""Kør de ni afgrænsede handlinger og det sidste sekund af Hold Helsingør i Bevy ECS."""

import json
import subprocess
import sys

from pdd.kontrol import ROOT, baseline, canonical, compare, examples, pairs, request

ACTIONS = {"action." + name for name in (
    "tick", "majority", "siege", "pause-siege", "capture", "transfer", "settle", "mission", "result"
)}


def selection(rows):
    subset = [row for row in rows if row["action"] in ACTIONS]
    if len(subset) != 32 or {row["action"] for row in subset} != ACTIONS:
        raise ValueError("Prøven kræver 32 eksempler for de ni fastlagte handlinger.")
    return subset


def check_run(data, revision, subset):
    # De seks svar følger tabellen i regler/rust-og-bevy.md, to oprettelsesordener pr. række.
    if not isinstance(data, dict) or set(data) != {"revision", "results", "flows", "control"}:
        raise ValueError("Bevy-prøven returnerede et ukendt format.")
    errors = compare({"revision": data["revision"], "results": data["results"]}, revision, subset)
    if errors:
        raise ValueError("\n".join(errors))
    flows = data["flows"]
    if not isinstance(flows, list) or len(flows) != 6:
        raise ValueError("Begge oprettelsesordener skal prøves i alle tre forløb.")
    for row, (owner, clock) in enumerate(((1, 0), (2, 44), (2, 0))):
        expected = {"ejer": owner, "ur": clock, "modtager": owner, "told": 2, "rest": 4, "vindere": [owner]}
        for i in (0, 1):
            actual = flows[2 * row + i]
            if canonical(actual) != canonical(expected):
                raise ValueError(f"Helsingør, række {row + 1}, orden {i + 1} kræver {expected}, fik {actual}.")
    # Den bevidste fejl skal ændre præcis modtageren. En uvirksom modprøve må aldrig tælle med.
    if canonical(data["control"]) != canonical(dict(flows[0], modtager=2)):
        raise ValueError("Modprøven viste ikke den tilsigtede fejl med told til den gamle ejer.")


def main():
    try:
        version = baseline()
        rows = examples()
        subset = selection(rows)
        cmd = ["cargo", "run", "--quiet", "--locked", "--manifest-path", str(ROOT / "pdd/bevy/Cargo.toml")]
        proc = subprocess.run(cmd, input=canonical(request(version, subset)).encode(), stdout=subprocess.PIPE,
                              cwd=ROOT, check=True)
        check_run(json.loads(proc.stdout, object_pairs_hook=pairs), version, subset)
    except (OSError, ValueError, subprocess.CalledProcessError) as err:
        print(f"Bevy-prøven fejlede. {err}", file=sys.stderr)
        return 1
    print(f"Bevy ECS · {version}")
    print(f"{len(subset)} af {len(rows)} eksempler bestod. {len(rows) - len(subset)} blev ikke kørt.")
    print("Tre slutstillinger i to oprettelsesordener stemmer. Modprøven gav told til den forkerte ejer.")
    print("Afgrænset kontrol uden grafik. Den samlede spilmotor mangler fortsat at blive verificeret.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
