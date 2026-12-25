"""Sammenlign svar fra en spilklient med versionens faste eksempler."""

import argparse
from hashlib import sha256
import json
from pathlib import Path
import sys


ROOT = Path(__file__).resolve().parents[1]


def canonical(obj):
    return json.dumps(obj, ensure_ascii=False, sort_keys=True, separators=(",", ":"), allow_nan=False)


def pairs(items):
    result = {}
    for key, value in items:
        if key in result:
            raise ValueError(f"Gentaget felt {key}")
        result[key] = value
    return result


def read(path):
    return json.loads((ROOT / path).read_text(encoding="utf-8"), object_pairs_hook=pairs)


def digest(path):
    return sha256((ROOT / path).read_bytes()).hexdigest()


def baseline():
    """Beregn GDD 0.3-snapshot lokalt, også hvor gdd ikke er installeret."""
    model = read("gdd.json")
    files = ["gdd.json", *model["includes"]]
    for key, src in model["sources"].items():
        if src["normative"]:
            files.append(src["uri"])
        pin = src.get("revision", {}).get("sha256")
        if pin and digest(src["uri"]) != pin:
            raise ValueError(f"Ændret kilde {key}")
    hashes = [[path, digest(path)] for path in sorted(files)]
    revision = "sha256:" + sha256(canonical(hashes).encode()).hexdigest()
    lock = read("pdd/version.json")
    if revision != lock["revision"]:
        raise ValueError("Ændret model. Sammenlign med seneste registrerede regelsæt.")
    for path, expected in lock["filer"].items():
        if digest(path) != expected:
            raise ValueError(f"Afvigelse fra den registrerede fil {path}")
    if any(v["spec_revision"] != revision for v in read("records.json")["records"].values()):
        raise ValueError("Kontrolplan for forkert model")
    return revision


def examples(kroenike=False):
    items = read("pdd/kroenike.json" if kroenike else "pdd/eksempler.json")
    if len({item["id"] for item in items}) != len(items):
        raise ValueError("Gentaget prøve-id")
    return items


def request(revision, items):
    data = [{k: row[k] for k in ("id", "action", "input", "context")} for row in items]
    return {"revision": revision, "cases": data}


def compare(response, revision, items):
    if not isinstance(response, dict) or set(response) != {"revision", "results"}:
        raise ValueError("Svaret skal indeholde revision og results")
    if response["revision"] != revision:
        raise ValueError("Svaret vedrører en anden regelversion")
    received = response["results"]
    if not isinstance(received, dict):
        raise ValueError("results skal være et objekt med ét felt pr. prøve-id")
    expected = {c["id"]: c["expected"] for c in items}
    errors = []
    for key in sorted(expected.keys() | received.keys()):
        if key not in received:
            errors.append(f"{key} mangler")
        elif key not in expected:
            errors.append(f"{key} er ukendt")
        elif canonical(expected[key]) != canonical(received[key]):
            errors.append(f"{key} kræver {canonical(expected[key])}, fik {canonical(received[key])}")
    return errors


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--kroenike", action="store_true", help="Vælg Danernes Krønike i stedet for kampens prøver")
    command = parser.add_mutually_exclusive_group()
    command.add_argument("--eksport", action="store_true", help="Skriv prøver uden facit til standardudgangen")
    command.add_argument("--svar", type=Path, help="Læs JSON med revision og results")
    args = parser.parse_args()
    try:
        version = baseline()
        rows = examples(kroenike=args.kroenike)
        if args.eksport:
            print(canonical(request(version, rows)))
        elif args.svar:
            errors = compare(read(args.svar.resolve()), version, rows)
            if errors:
                print("\n".join(errors), file=sys.stderr)
                return 1
            print(f"Alle {len(rows)} indsendte svar svarer til facit. Afsender og kørsel er ikke attesteret.")
        else:
            print(f"Regelversion {version} stemmer med de registrerede filer. {len(rows)} eksempler. Ingen spilsvar afprøvet.")
        return 0
    except (OSError, KeyError, TypeError, ValueError) as err:
        print(f"Kontrollen kunne ikke godkende grundlaget. {err}", file=sys.stderr)
        return 2


if __name__ == "__main__":
    sys.exit(main())
