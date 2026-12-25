"""Lokal reference for Krønikens seks opslag. Kører hverken Bevy eller en spilklient."""

import re
from pdd.kontrol import ROOT, baseline, compare, examples

FRAMES = {
    "fejde": ("Alternativ historie", "H09"),
    "harald": ("Historisk inspireret", "H01"),
    "sund": ("Spilregel", "H08"),
}


def register():
    """Læs fastlagte kombinationer fra samme tabel som udvikleren ser."""
    text = (ROOT / "regler/kroenike.md").read_text(encoding="utf-8")
    keys = {}
    for line in text.splitlines():
        if not re.match(r"^\| \[[A-Z]\d\d\]", line):
            continue
        card, age, action, subject, _ = [s.strip() for s in line.strip("|").split("|")]
        key = (action.split("`")[1], subject, int(age))
        if key in keys or card[1:4] in keys.values():
            raise ValueError(f"Tvetydig hændelse eller opslag {card}")
        keys[key] = card[1:4]
    return keys


ENTRIES = register()
AGES = {card: key[2] for key, card in ENTRIES.items()}
ALL = set(AGES) | {f"H{i:02}" for i in range(1, 13)}


def lookup(name, args, context):
    if name in ("frame", "report"):
        label, ref = FRAMES.get(args["mode"], ("Spilregel", ""))
        if name == "frame":
            return {"label": label, "reference": ref}
        if context["finished"]:
            return {"played": context["outcome"], "history": ref}
        return {"played": "", "history": ""}

    if name == "discover":
        found = set(context["seen"])
        new = ""
        if all(context[key] for key in ("own", "visible", "success", "live")):
            key = args["action"], args["subject"], args["age"]
            card = ENTRIES.get(key)
            if card and card not in found:
                found.add(card)
                new = card
        return {"new": new, "notify": bool(new) and context["offers"], "seen": sorted(found)}

    if name == "index":
        pool = set(AGES).intersection(context["seen"]) if args["mine"] else ALL
        return {"ids": sorted(card for card in pool
                              if args["topic"] in ("alle", card[0])
                              and (not args["age"] or args["age"] == AGES.get(card)))}

    known = args["id"] in ALL
    if name == "read":
        return {"question": known, "answer": known and args["reveal"]}
    if name == "source":
        return {"local": known, "external": known and args["request"] and context["online"]}
    raise ValueError(f"Ukendt handling {name}")


def evaluate(data):
    results = {}
    for row in data["cases"]:
        name = row["action"].removeprefix("action.chronicle-")
        results[row["id"]] = lookup(name, row["input"], row["context"])
    return {"revision": data["revision"], "results": results}


if __name__ == "__main__":
    from pdd.kontrol import request
    version = baseline()
    rows = examples(kroenike=True)
    errors = compare(evaluate(request(version, rows)), version, rows)
    if errors:
        raise SystemExit("\n".join(errors))
    print(f"{len(rows)} af {len(rows)} svar stemmer i den lokale reference. Ingen integreret klient afprøvet.")
