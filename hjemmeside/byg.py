"""Byg det offentlige websted med samme spilfil som i den testede ZIP."""
import argparse
from base64 import b64encode
from hashlib import sha256
import json
from pathlib import Path
from shutil import copyfile, copytree
from zipfile import ZipFile

SIDE = Path(__file__).resolve().parent
ROD = SIDE.parent
SPIL = "Danernes-Tidsalder-M872-spil.zip"
KONTROLSUM = "c59104c48cf4f54a54c8ce9e766a861df5b2de889cc3454b6b6549d36b314b44"


def byg(filer, ud):
    if sha256((filer / SPIL).read_bytes()).hexdigest() != KONTROLSUM:
        raise SystemExit(f"Forkert SHA-256 for {SPIL}. Tjek versionen inden udgivelse.")

    intro = ROD / "riget/intro"
    ikoner = ROD / "grafik/spilikon"
    ud.mkdir(parents=True)
    html = (SIDE / "index.html").read_text()
    (ud / "index.html").write_text(html.replace("@@afspiller@@", (intro / "afspiller.html").read_text()))
    for navn in ("side.css", "side.js"):
        copyfile(SIDE / navn, ud / navn)
    copytree(SIDE / "billeder", ud / "billeder")
    for navn in ("baeltet.webp", "cinzel.woff2", "OFL.md", "bro.bin", "bro.js", "scene.js"):
        copyfile(intro / navn, ud / navn)
    for navn in ("film.js", "lydvalg.js"):
        copyfile(ROD / "riget/web" / navn, ud / navn)
    for navn in ("32.png", "180.png", "Danernes-Tidsalder.png"):
        copyfile(ikoner / navn, ud / navn)
    spil = ud / "spil"
    spil.mkdir()
    copyfile(SIDE / "manifest.webmanifest", spil / "manifest.webmanifest")
    for navn in ("180.png", "192.png", "Danernes-Tidsalder.png"):
        copyfile(ikoner / navn, spil / ("512.png" if navn == "Danernes-Tidsalder.png" else navn))
    with ZipFile(filer / SPIL) as pakke:
        spilfil = pakke.read("Danernes-Tidsalder.html")
        for navn in ("film.js", "lydvalg.js", "scene.js", "bro.js", "afspiller.html"):
            sti = intro / navn if navn == "afspiller.html" else ud / navn
            if sti.read_bytes() not in spilfil:
                raise SystemExit(f"{navn} afviger fra spilpakken.")
        for navn in ("fortaeller.mp3", "kyst.mp3", "aarer.mp3"):
            optagelse = (ROD / "riget/lyd/klip" / navn).read_bytes()
            if b64encode(optagelse) not in spilfil:
                raise SystemExit(f"{navn} afviger fra spilpakken.")
            (ud / navn).write_bytes(optagelse)
        ark = json.loads((ROD / "riget/vejledning/klip.json").read_text())
        linje = next((s for s in spilfil.splitlines() if s.startswith(b"const replikker = ")), b"")
        if not linje:
            raise SystemExit("Spilpakken mangler Marskens vejledning.")
        lyd = json.loads(linje.removeprefix(b"const replikker = ").removesuffix(b";"))
        if lyd.keys() != ark["klip"].keys():
            raise SystemExit("Forkert sæt replikker til øvelserne.")
        for navn, klip in ark["klip"].items():
            data = (ROD / "riget/vejledning/klip" / (navn + ".mp3")).read_bytes()
            if sha256(data).hexdigest() != klip["sha256"] or b64encode(data).decode() != lyd[navn]:
                raise SystemExit(f"Marskens replik {navn} afviger fra spilpakken.")
        (spil / "index.html").write_bytes(spilfil)


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("filer", type=Path, help="Mappe med udgivelsens spilpakke.")
    parser.add_argument("ud", type=Path, help="Ny mappe til det færdige websted.")
    args = parser.parse_args()
    byg(args.filer, args.ud)
