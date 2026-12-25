"""Kontrollér den byggede fil og pakken, også når et ikon er faldet ud."""
from base64 import b64encode
from pathlib import Path
import unittest
from zipfile import ZipFile

ROD = Path(__file__).resolve().parents[2]
DIST = ROD / "riget/dist"
IKON = ROD / "grafik/spilikon"
NAVN = "Danernes-Tidsalder"


def tjek_fane(html):
    head = html[:html.index(b"</head>")]
    for rel, maal in (("icon", 32), ("apple-touch-icon", 180)):
        billede = (IKON / f"{maal}.png").read_bytes()
        link = f'<link rel="{rel}" sizes="{maal}x{maal}" href="data:image/png;base64,'.encode()
        if link + b64encode(billede) + b'">' not in head:
            raise ValueError(f"Mangler indlejret {rel}")


def tjek_pakke(filer):
    for filtype, start in (("icns", b"icns"), ("ico", b"\x00\x00\x01\x00"), ("png", b"\x89PNG")):
        navn = f"{NAVN}.{filtype}"
        data = filer.get(f"Spilikon/{navn}", b"")
        if not data.startswith(start) or data != (IKON / navn).read_bytes():
            raise ValueError(f"Mangler korrekt {navn}")


class Spilikon(unittest.TestCase):
    def test_spilfil(self):
        html = (DIST / f"{NAVN}.html").read_bytes()
        tjek_fane(html)
        for sti in (b"data:,", b"32.png"):
            with self.assertRaisesRegex(ValueError, "indlejret icon"):
                tjek_fane(html.replace(b"data:image/png;base64,", sti, 1))

    def test_pakke(self):
        with ZipFile(DIST / f"{NAVN}.zip") as pakke:
            self.assertTrue(pakke.read(f"{NAVN}.html") == (DIST / f"{NAVN}.html").read_bytes())
            filer = {n: pakke.read(n) for n in pakke.namelist() if n.startswith("Spilikon/")}
        tjek_pakke(filer)
        del filer[f"Spilikon/{NAVN}.icns"]
        with self.assertRaisesRegex(ValueError, "icns"):
            tjek_pakke(filer)


if __name__ == "__main__":
    unittest.main()
