"""Byg det offentlige websted med samme spilfil som i den testede ZIP."""
import argparse
from base64 import b64encode
from hashlib import sha256
from pathlib import Path
from shutil import copyfile, copytree
from zipfile import ZipFile

SIDE = Path(__file__).resolve().parent
ROD = SIDE.parent
SPIL = "Danernes-Tidsalder-M871-spil.zip"
KONTROLSUM = "1a1585d60db21c91b7b6e3a3a21e979a3d26ba83b8875a67365359d493a26742"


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
        (spil / "index.html").write_bytes(spilfil)


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("filer", type=Path, help="Mappe med udgivelsens spilpakke.")
    parser.add_argument("ud", type=Path, help="Ny mappe til det færdige websted.")
    args = parser.parse_args()
    byg(args.filer, args.ud)
