"""Dan et læsbart dansk handlingskatalog fra graf og kontrolplaner."""

from pathlib import Path
import re
from pdd.kontrol import read, ROOT


def anchor(title):
    return re.sub(r"[^\w -]", "", title.lower()).replace(" ", "-")


def catalogue():
    model = read("gdd.json")
    nodes = model["nodes"].copy()
    edges = list(model["edges"])
    for path in model["includes"]:
        part = read(path)
        nodes.update(part["nodes"])
        edges.extend(part["edges"])
    plans = {p["scope"][0]: p for p in read("records.json")["records"].values() if p["kind"] == "check"}
    actions = [(key, node) for key, node in nodes.items()
               if key.startswith("action.") and key != "action.check-reference"]
    titles = re.findall(r"^## (.+)$", (ROOT / "regler/spilleregler.md").read_text(), re.M)
    titles.extend(["17 · Danernes Krønike", "18 · Vejen til kronen"])
    owners = {e["from"]: e["to"] for e in edges if e["relation"] == "owned_by"}
    by_chapter = {}
    for key, node in actions:
        by_chapter.setdefault(node["annotations"]["danernes.version"]["chapter"], []).append(key)
    parts = ["# Handlinger og modprøver", "",
             "Læs først [spillereglerne](spilleregler.md). Find et kapitel eller søg på et id. "
             "Hvert opslag viser, hvad en kommende spiludgave skal gøre, og en fejl som kontrollen skal opdage. "
             "De talte eksempler er faste inddata med facit i [prøvesættet](../pdd/eksempler.json). "
             "Et scenarie kan omfatte flere trin end en enkelt beregning. "
             "[Danernes Krønike](kroenike.md) har [sit eget prøvesæt](../pdd/kroenike.json).", "",
             "| Kapitel | Handlinger | Regler |", "| --- | ---: | --- |"]
    for chapter in sorted(by_chapter):
        title = titles[chapter - 1]
        slug = anchor(title)
        rule_path = "vejen-til-kronen.md" if chapter == 18 else "kroenike.md" if chapter == 17 else f"spilleregler.md#{slug}"
        parts.append(f"| [{title}](#{slug}) | {len(by_chapter[chapter])} | [Læs kapitlet]({rule_path}) |")
    for chapter in sorted(by_chapter):
        parts.extend(["", "## " + titles[chapter - 1]])
        for key in by_chapter[chapter]:
            node = nodes[key]
            name = key.split(".")[1]
            rule_id = "rule." + name
            rule = nodes[rule_id]
            plan = plans[rule_id]
            con = node["contract"]
            label = node["label"]
            ids = node["annotations"]["danernes.version"]["cases"]
            deps = sorted(e["to"] for e in edges if e["from"] == key and e["relation"] == "depends_on")
            links = " · ".join(f"[{nodes[d]['label']}](../gdd-graph.md#gdd-node-{d})" for d in deps)
            parts.extend(["", "### " + label, "",
                          f"[`{key}`](../gdd-graph.md#gdd-node-{key}) · "
                          f"[Krav](../gdd-graph.md#gdd-node-{rule_id}) · {nodes[owners[key]]['label']} · "
                          f"Prøver `{ids[0]}` til `{ids[-1]}`", "",
                          rule["rule"]["statement"], ""])
            if node["behavior"] != rule["rule"]["statement"]:
                parts.extend([node["behavior"], ""])
            parts.extend(["**Forudsætning** — " + " ".join(con["preconditions"]), ""])
            if links:
                parts.extend(["**Afhænger af** — " + links, ""])
            parts += ["| Prøve | Før | Handling | Forventet resultat |", "| --- | --- | --- | --- |"]
            for sid in plan["scope"][1:]:
                s = nodes[sid]["scenario"]
                tag = {"normal": "Almindelig", "negative": "Modprøve",
                       "boundary": "Grænse", "concurrency": "Samtidig"}[s["category"]]
                if sid.endswith(".locked"):
                    tag = "Før forskning"
                parts.append(f"| [{tag}](../gdd-graph.md#gdd-node-{sid}) | {s['given']} | {s['when']} | {s['then']} |")
            defect = plan["description"].split(" Sammenlign desuden")[0]
            parts.extend(["", "**Fejl der skal fanges** — " + defect, "",
                          "[Til kapitlerne](#handlinger-og-modprøver)"])
    return "\n".join(parts) + "\n"


if __name__ == "__main__":
    (ROOT / "regler/handlinger.md").write_text(catalogue(), encoding="utf-8")
