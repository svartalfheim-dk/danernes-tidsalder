"""Byg det offentlige websted med samme spilfil som i den testede ZIP."""
import argparse
from hashlib import sha256
from pathlib import Path
from shutil import copyfile, copytree
from zipfile import ZipFile

SIDE = Path(__file__).resolve().parent
ROD = SIDE.parent
SPIL = "Danernes-Tidsalder-M86-spil.zip"
FILM = "Vejen-til-kronen.mp4"
SUMMER = {
    SPIL: "f26e951feceef8800943a2bc06b19e316508cd66b0582d3ca0f5c3547fc993a4",
    FILM: "dfce76550e197f80891073f63f3ca71001cd311b674c70948008f173c9d9961d",
}


def byg(filer, ud):
    for navn, kontrolsum in SUMMER.items():
        if sha256((filer / navn).read_bytes()).hexdigest() != kontrolsum:
            raise SystemExit(f"Forkert SHA-256 for {navn}. Tjek versionen inden udgivelse.")

    ud.mkdir(parents=True)
    for navn in ("index.html", "side.css", "side.js", "intro.webm"):
        copyfile(SIDE / navn, ud / navn)
    copytree(SIDE / "billeder", ud / "billeder")
    for navn in ("baeltet.webp", "cinzel.woff2", "OFL.md"):
        copyfile(ROD / "riget/intro" / navn, ud / navn)
    for navn in ("32.png", "180.png", "Danernes-Tidsalder.png"):
        copyfile(ROD / "grafik/spilikon" / navn, ud / navn)
    copyfile(ROD / "riget/assets/lyd/kyst.mp3", ud / "kyst.mp3")
    copyfile(filer / FILM, ud / FILM)
    (ud / "spil").mkdir()
    with ZipFile(filer / SPIL) as pakke:
        (ud / "spil/index.html").write_bytes(pakke.read("Danernes-Tidsalder.html"))


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("filer", type=Path, help="Mappe med udgivelsens spilpakke og film.")
    parser.add_argument("ud", type=Path, help="Ny mappe til det færdige websted.")
    args = parser.parse_args()
    byg(args.filer, args.ud)
