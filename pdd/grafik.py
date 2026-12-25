"""Sammenhold grafikbestillinger, regler, handlingskort og prøvefiler uden klient."""

from collections import Counter
import re
import struct
from xml.etree import ElementTree
import zlib

from pdd.kontrol import ROOT, baseline, read


def require(ok, message):
    if not ok:
        raise ValueError(message)


def table(text):
    return [[cell.strip() for cell in line.split("|")[1:-1]]
            for line in text.splitlines() if line.startswith("| ") and line.endswith("|")]


def families(text):
    result = {}
    groups = {}
    for block in text.split("\n## ")[1:]:
        title = block.splitlines()[0]
        anchor = re.sub(r"[^\w -]", "", title.lower()).replace(" ", "-")
        rows = table(block)[2:]
        require(rows and anchor not in groups, title)
        groups[anchor] = len(rows)
        for row in rows:
            require(len(row) == 5 and all(row), str(row))
            key, stage, name, job, test = row
            require(key not in result and stage in {"1", "2", "3", "4"}, key)
            result[key] = (name, stage, anchor, job, test)
    require(len(groups) == 12 and len(result) == 210, "Manglende gruppe eller motiv")
    require(Counter(v[1] for v in result.values()) == {"1": 38, "2": 35, "3": 96, "4": 41},
            "Kontrollér første brug")
    return result


def compare_rules(items):
    def names(group, count):
        return [items[f"{group}{i:02}"][0] for i in range(1, count + 1)]

    rules = table((ROOT / "regler/spilleregler.md").read_text())
    for width, expected in [(6, names("B", 13)), (11, names("E", 14) + names("F", 5))]:
        actual = [r[0] for r in rules if len(r) == width and r[1] in {"I", "II", "III", "IV"}]
        require(actual == expected, "Bygning, enhed eller skib afviger fra spillereglerne")
    rulers = [(r[0], r[-1]) for r in rules if len(r) == 5 and r[0] in names("P", 10)]
    require(rulers == list(zip(names("P", 10), names("V", 10))), "Hersker og vidunder passer ikke")
    projects = [(r[0], r[1]) for r in rules if re.fullmatch(r"[KTSL][1-4]", r[0])]
    require(len(projects) == 16 and all(items[k][0] == name for k, name in projects), "Projekt")
    towns = (ROOT / "kilder/kroenike/byer.md").read_text().split("## Atten steder")[1]
    require(set(names("Y", 18)) == set(re.findall(r"^\| \[([^]]+)\]", towns, re.M)), "Steder")
    chapters = list((ROOT / "kilder/kroenike").glob("*.md")) + [ROOT / "kilder/historie/laering.md"]
    found = set()
    for path in chapters:
        for code, title in re.findall(r"^## ([A-Z]\d\d) (.+)$", path.read_text(), re.M):
            key = "O-" + code
            stem = "../../" + str(path.relative_to(ROOT)) + "#" + code.lower() + "-"
            require(items[key][0].startswith(f"[{title}]({stem}") and key not in found, code)
            found.add(key)
    require(len(found) == 36 and found == {k for k in items if k.startswith("O-")}, "Opslag")


def coverage(items, text):
    model = read("gdd.json")
    nodes = dict(model["nodes"])
    for part in model["includes"]:
        nodes.update(read(part)["nodes"])
    expected = {k for k, v in nodes.items() if v["kind"] == "action"} - {"action.check-reference"}
    seen = set()
    for row in table(text):
        if not row[0].startswith("["):
            continue
        require(len(row) == 3 and row[2], str(row))
        action = row[0].split("#gdd-node-")[-1].removesuffix(")")
        require(action in expected and action not in seen, action)
        seen.add(action)
        codes = re.findall(r"\[([^]]+)\]\(katalog.md#([^)]+)\)", row[1])
        require(codes and len(codes) == row[1].count("]("), action)
        for code, anchor in codes:
            require(code in items and items[code][2] == anchor, f"{action} → {code}")
        if action.startswith("action.project-"):
            require(action.split("-")[-1].upper() in dict(codes), action)
    require(len(expected) == 122 and seen == expected, str(expected - seen))


def atlas(data, size):
    require(data[:8] == b"\x89PNG\r\n\x1a\n", "PNG-signatur")
    offset, pixels, parts = 8, bytearray(), []
    while offset < len(data):
        require(offset + 12 <= len(data), "Afkortet blok")
        length, tag = struct.unpack_from(">I4s", data, offset)
        end = offset + 8 + length
        require(end + 4 <= len(data), "Ufuldstændig PNG")
        payload = data[offset + 8:end]
        require(zlib.crc32(tag + payload) == struct.unpack_from(">I", data, end)[0], "Fejl i PNG-blok")
        parts.append(tag)
        if tag == b"IHDR":
            require(payload == struct.pack(">IIBBBBB", size * 6, size, 8, 6, 0, 0, 0),
                    "Billedark skal have seks felter og RGBA")
        if tag == b"IDAT":
            pixels.extend(payload)
        offset = end + 4
    require(parts and parts[0] == b"IHDR" and parts[-1] == b"IEND" and parts.count(b"IHDR") == 1,
            "Ufuldstændigt billedark")
    require(len(zlib.decompress(pixels)) == (6 * size * 4 + 1) * size, "Forkert antal billedpunkter")


def samples(items):
    root = ROOT / "grafik/proever"
    for index, (name, file) in enumerate(zip("Træ Mad Sten Sølv Sild Øl".split(),
                                             "trae mad sten soelv sild oel".split())):
        label, _, _, job, test = items[f"U{index+1:02}"]
        require(label == name and f"/svg/{file}.svg)" in job and test.startswith(f"Felt {index}."), name)
        svg = ElementTree.parse(root / f"svg/{file}.svg").getroot()
        require(svg.tag == "{http://www.w3.org/2000/svg}svg" and len(svg), file)
    for size in (32, 64, 128):
        atlas((root / f"atlas/ressourcer-{size}.png").read_bytes(), size)


def plans():
    graph = read("gdd/grafik.json")
    records = read("records.json")["records"]
    report = (ROOT / "kontrol/grafik.md").read_text()
    controls = [k for k, n in graph["nodes"].items() if n["kind"] == "rule"]
    require(len(controls) == 8 and len(graph["nodes"]) == 32, "Grafikregler og prøver")
    for rule in controls:
        check = records["check." + rule[5:] + "-v1-m86"]
        cases = [e["from"] for e in graph["edges"] if e["to"] == rule and e["relation"] == "verifies"]
        require(len(cases) == 3 and check["scope"] == [rule, *cases], rule)
        require(check["method"] in graph["nodes"][rule]["annotations"]["gdd.pdd"], rule)
        negative = []
        for case in cases:
            trial = graph["nodes"][case]["scenario"]
            if trial["category"] == "negative":
                negative.append(case)
            line = next((s for s in report.splitlines() if "#gdd-node-" + case + ")" in s), "")
            require(all(trial[p] in line for p in ("given", "when", "then")), case)
        require(len(negative) == 1 and negative == check["negative_controls"], rule)


def main():
    baseline()
    items = families((ROOT / "regler/grafik/katalog.md").read_text())
    compare_rules(items)
    coverage(items, (ROOT / "regler/grafik/handlinger.md").read_text())
    samples(items)
    plans()
    print("210 motivfamilier, 122 handlinger, 6 SVG, 3 billedark og 24 prøvebeskrivelser kontrolleret.")
    print("Billedstil, historisk belæg og visning i en spilklient kræver selvstændig bedømmelse.")


if __name__ == "__main__":
    main()
