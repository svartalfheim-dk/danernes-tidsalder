"""Byg den selvstændige lokale spilfil uden server eller eksterne billedkald."""
import argparse
from base64 import b64encode
import hashlib
import json
import os
from pathlib import Path
import shutil
import subprocess
import sys
from tempfile import TemporaryDirectory
from zipfile import ZIP_DEFLATED, ZipFile

ROD = Path(__file__).resolve().parent
WEB = ROD / "web"
SPIL = "Danernes-Tidsalder.html"
IKON = ROD.parent / "grafik/spilikon"
LYDKLIP = ("kyst", "gaard", "aarer", "horn", "hug1", "hug2", "ja", "nej",
           "jern", "pil", "raad", "holdt", "tabt")


def kod(fil):
    return b64encode(fil.read_bytes()).decode("ascii")


def pak_spil(spilfil):
    """Pak kun spillet og de navngivne ikoner, aldrig gemninger fra dist."""
    arkiv = spilfil.with_suffix(".zip")
    filer = {spilfil.name: spilfil}
    for navn in ("Danernes-Tidsalder.icns", "Danernes-Tidsalder.ico",
                 "Danernes-Tidsalder.png", "Brug-ikonet.md"):
        filer["Spilikon/" + navn] = IKON / navn
    with TemporaryDirectory(dir=arkiv.parent) as mappe:
        ny = Path(mappe) / arkiv.name
        with ZipFile(ny, "w", compression=ZIP_DEFLATED) as pakke:
            for navn, sti in filer.items():
                pakke.write(sti, navn)
        ny.replace(arkiv)
    print(arkiv)


def indlejret(kode):
    # Et indlejret dokument bruger about:srcdoc. Et tomt script-src kan ikke
    # opløses relativt til denne adresse. Begge moduler indlæses via initSync.
    return kode.replace('new URL(document.currentScript.src, location.href).toString()',
                        '(document.currentScript.src || document.baseURI)')


def webkerne(d, offline):
    # Cargo indregner en lokal afhængighed uden for et workspace med dens
    # absolutte sti. Giv begge pakker relative id'er i et isoleret workspace.
    shutil.copyfile(ROD / "wasm.toml", d / "Cargo.toml")
    shutil.copyfile(ROD / "Cargo.lock", d / "Cargo.lock")
    for navn in ("spil", "riget"):
        kilde = ROD.parent / navn
        shutil.copytree(kilde / "src", d / navn / "src")
        shutil.copyfile(kilde / "Cargo.toml", d / navn / "Cargo.toml")
    env = os.environ.copy()
    if "RUSTFLAGS" not in env and "CARGO_ENCODED_RUSTFLAGS" not in env:
        cache = Path(env.get("CARGO_HOME", Path.home() / ".cargo")).resolve()
        env["CARGO_ENCODED_RUSTFLAGS"] = f"--remap-path-prefix={cache}=/cargo"
    target = ROD / "target"
    subprocess.run(["cargo", "build", "--quiet", "--locked", "--release", "--lib",
                    "-p", "danmarkskort", "--target-dir", target,
                    "--target", "wasm32-unknown-unknown", *(["--offline"] if offline else [])],
                   cwd=d, env=env, check=True)
    return target / "wasm32-unknown-unknown/release/danmarkskort.wasm"


def kontroller_lyd(mappe):
    """Kontrollér alle stemmer og effekter før spillet pakkes."""
    ark = json.loads((mappe / "klip.json").read_text(encoding="utf-8"))
    if (ark["udbyder"], ark["stemmedesign"], ark["tale"], ark["effekter"], ark["sprog"]) != (
            "ElevenLabs", "eleven_ttv_v4", "eleven_v4", "eleven_text_to_sound_v3", "da"):
        raise ValueError("Spillet kræver dansk tale og effekter fra ElevenLabs")
    for navn in (*LYDKLIP, "fortaeller"):
        data = (mappe / "klip" / (navn + ".mp3")).read_bytes()
        if hashlib.sha256(data).hexdigest() != ark["klip"][navn]["sha256"]:
            raise ValueError(f"Forkert indhold i {navn}.mp3")
    tale = ark["klip"]["fortaeller"]
    spor = ark["intro"]
    if len(spor) != 4:
        raise ValueError("Introen skal have fire replikker")
    slut = 0
    for fra, til, kilde, start, styrke in spor:
        if not (kilde == "tale" and slut <= fra < til <= 18 and styrke > 0
                and 0 <= start and start + til - fra <= tale["sekunder"] + 0.001):
            raise ValueError("Ugyldigt talespor i introen")
        slut = til
    for ordet, a, b in tale["ord"]:
        if sum(start <= a and b <= start + til - fra + 0.001
               for fra, til, _, start, _ in spor) != 1:
            raise ValueError(f"Afskåret eller gentaget ord i introen · {ordet}")


def vejledning(mappe):
    """Pak kun de registrerede replikker. Ord og Audio Tags bliver i manuskriptet."""
    ark = json.loads((mappe / "klip.json").read_text(encoding="utf-8"))
    if (ark["udbyder"], ark["model"], ark["sprog"], ark["rolle"]) != (
            "ElevenLabs", "eleven_v4", "da", "Marsken"):
        raise ValueError("Forkert indtaling til øvelserne")
    klip = {}
    for navn, info in ark["klip"].items():
        data = (mappe / "klip" / (navn + ".mp3")).read_bytes()
        if hashlib.sha256(data).hexdigest() != info["sha256"]:
            raise ValueError(f"Forkert vejledning i {navn}.mp3")
        klip[navn] = b64encode(data).decode("ascii")
    return json.dumps(klip)


def byg(maal, offline, bindgen):
    intro = ROD / "intro"
    lyd = ROD / "lyd" / "klip"
    kontroller_lyd(lyd.parent)
    if not shutil.which(bindgen):
        raise SystemExit("Installér wasm-bindgen-cli 0.2.130 eller angiv stien med --bindgen.")
    if subprocess.check_output([bindgen, "--version"], text=True).strip() != "wasm-bindgen 0.2.130":
        raise SystemExit("Brug wasm-bindgen-cli 0.2.130 som i Cargo.lock.")
    with TemporaryDirectory() as mappe:
        d = Path(mappe)
        wasm = webkerne(d, offline)
        subprocess.run([bindgen, "--target", "no-modules", "--remove-name-section",
                        "--out-dir", d, wasm], check=True)
        html = (WEB / "spil.html").read_text(encoding="utf-8")
        html = html.replace("@@CSS@@", "\n".join((WEB / sti).read_text(encoding="utf-8")
                                                 for sti in ("spil.css", "magt.css", "krone.css", "vad.css", "fyn.css", "rivaler.css", "liv.css", "start.css", "oplevelse.css")))
        html = html.replace("@@baelte@@", kod(intro / "baeltet.webp"))
        html = html.replace("@@cinzel@@", kod(intro / "cinzel.woff2"))
        html = html.replace("@@licens@@", (intro / "OFL.md").read_text())
        html = html.replace("@@scene@@", (intro / "scene.js").read_text())
        html = html.replace("@@stemme@@", kod(lyd / "fortaeller.mp3"))
        html = html.replace("@@afspiller@@", (intro / "afspiller.html").read_text())
        html = html.replace("@@bro@@", (intro / "bro.js").read_text())
        html = html.replace("@@kaj@@", kod(intro / "bro.bin"))
        html = html.replace("@@BINDGEN@@", (d / "danmarkskort.js").read_text(encoding="utf-8"))
        html = html.replace("@@WASM@@", kod(d / "danmarkskort_bg.wasm"))
        for modul in ("kort", "spil", "magt", "faner", "krone", "eng", "vad", "fyn", "rivaler", "lydvalg", "liv", "figurer", "skaerm", "start", "film", "oevelser"):
            html = html.replace("@@" + modul + "@@", (WEB / (modul + ".js")).read_text(encoding="utf-8"))
        html = html.replace("@@lyd@@", ",".join(f"{n}:'{kod(lyd / (n + '.mp3'))}'" for n in LYDKLIP))
        html = html.replace("@@vejleder@@", (WEB / "vejleder.js").read_text())
        html = html.replace("@@replikker@@", vejledning(ROD / "vejledning"))
        for navn in ("kyst", "byer", "kurver"):
            html = html.replace("@@" + navn + "@@", (ROD / "assets" / (navn + ".json")).read_text())
        kamp = ROD.parent / "helsingoer"
        with TemporaryDirectory() as bane:
            fil = Path(bane) / "Hold-Helsingoer.html"
            subprocess.run([sys.executable, kamp / "byg.py", "--ud", fil, "--bindgen", bindgen,
                            *(["--offline"] if offline else [])], check=True, stdout=subprocess.DEVNULL)
            tekst = indlejret(fil.read_text(encoding="utf-8"))
            # Terræn og skibe følger kun med én gang. Gendan billedadresserne fra hovedsiden ved åbning.
            for id_, png in (("kystland", "sundet"), ("skibe", "skibe")):
                data = "data:image/png;base64," + kod(kamp / "assets" / (png + ".png"))
                if data not in tekst:
                    raise ValueError(f"Mangler {png} i den indlejrede bane")
                tekst = tekst.replace(data, "BILLEDE-" + id_)
            html = html.replace("@@KAMP@@", b64encode(tekst.encode()).decode())
        billeder = {
            "fane": IKON / "32.png",
            "beroring": IKON / "180.png",
            "jord": ROD / "assets/jord.png",
            "kystland": kamp / "assets/sundet.png",
            "steder": ROD / "assets/steder.png",
            "vadet": ROD / "assets/vadet.png",
            "landsby": ROD / "assets/landsby.png",
            "skibe": kamp / "assets/skibe.png",
            "lager": ROD.parent / "grafik/proever/atlas/ressourcer-64.png",
        }
        for navn, sti in billeder.items():
            html = html.replace("@@png-" + navn + "@@", "data:image/png;base64," + kod(sti))
        if "@@" in html:
            raise ValueError("Udfyld alle pladsholdere")
        maal.parent.mkdir(parents=True, exist_ok=True)
        maal.write_text(indlejret(html), encoding="utf-8")
        print(maal)


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--ud", type=Path, help="Skriv kun HTML-filen på den angivne sti.")
    parser.add_argument("--offline", action="store_true")
    lokal = ROD.parent / "sydhavn" / "target/vaerktoej/bin/wasm-bindgen"
    parser.add_argument("--bindgen", default=str(lokal) if lokal.is_file() else "wasm-bindgen")
    args = parser.parse_args()
    spilfil = args.ud.resolve() if args.ud else ROD / "dist" / SPIL
    byg(spilfil, args.offline, args.bindgen)
    if not args.ud:
        pak_spil(spilfil)
