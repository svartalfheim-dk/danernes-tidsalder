"""Gendan de to små datasæt ud fra de tre zipfiler angivet i assets/README.md."""
from pathlib import Path
import json
import re
import sys
import zipfile
import shapefile
from shapely.geometry import box, shape

ROD = Path(__file__).resolve().parent
KILDER = Path(sys.argv[1])
UDSNIT = box(6.7, 53.0, 17.0, 58.9)
KODER = ["DNK", "SWE", "DEU"]
ID = [2624886, 2615006, 2624652, 2619340, 2618528, 2621951, 2614813,
      2616933, 2615876, 2616015, 2618361, 2614764, 2614481, 2618425,
      2620473, 2610020, 2621938, 2614553]


def gem(navn, data):
    (ROD / "assets" / navn).write_text(
        json.dumps(data, ensure_ascii=False, separators=(",", ":")) + "\n", encoding="utf-8")


def ring(polygon):
    return [[round(x, 4), round(y, 4)] for x, y in polygon.simplify(.001).exterior.coords]


def lande():
    data = {}
    with shapefile.Reader(str(KILDER / "lande.zip")) as k:
        for post in k.iterShapeRecords():
            kode = post.record.ADM0_A3
            if kode in KODER:
                dele = shape(post.shape.__geo_interface__).intersection(UDSNIT).geoms
                data[kode] = [ring(p) for p in dele if p.area > .00001]
    with shapefile.Reader(str(KILDER / "smaa.zip")) as k:
        for post in k.iterShapes(bbox=(7.85, 54.25, 15.4, 57.82)):
            x, y = post.bbox[:2]
            kode = "DNK" if y < 55.7 or x < 11 else "SWE"
            data[kode].append(ring(shape(post.__geo_interface__)))
    gem("kyst.json", data)


def steder():
    med = {}
    with zipfile.ZipFile(KILDER / "dk.zip") as arkiv, arkiv.open("DK.txt") as f:
        for linje in f:
            p = linje.decode().split("\t", 6)
            if int(p[0]) in ID:
                med[int(p[0])] = (float(p[5]), float(p[4]))
    kilde = (ROD.parent / "kilder/kroenike/byer.md").read_text()
    opslag = {}
    for række in kilde.split("## Atten steder på Danmarkskortet")[1].splitlines():
        if række.startswith("| ["):
            kol = [t.strip() for t in række.split("|")[1:-1]]
            navn, link = re.match(r"\[([^\]]+)\]\(([^)]+)\)", kol[0]).groups()
            if navn == "Kolding":
                # Medtag forbeholdet fra afsnittet under tabellen i selve bykortet.
                kol[3] = kol[3].replace(
                    "Se kildeuenigheden nedenfor.",
                    "Byhistorien angiver 1248. [Museum Kolding](https://museumkolding.dk/om-staldgaarden/) "
                    "peger med forbehold på 1268.")
            opslag[navn] = dict(navn=navn, kilde=link, aldre=kol[1:])
    byer = []
    for nr, navn in zip(ID, "Aalborg Randers Aarhus Jelling Kolding Fredericia Ribe Middelfart Odense Nyborg Korsør Ringsted Roskilde København Helsingør Vordingborg Frederiksborg Rønne".split(), strict=True):
        assert len(opslag[navn]["aldre"]) == 4
        byer.append(dict(**opslag[navn], geonames=nr, sted=med[nr]))
    gem("byer.json", byer)


if __name__ == "__main__":
    lande()
    steder()
