"""Byg den selvstændige lokale spilfil uden server eller eksterne billedkald."""
import argparse
from base64 import b64encode
import os
from pathlib import Path
import shutil
import subprocess
from tempfile import TemporaryDirectory

ROD = Path(__file__).resolve().parent
WEB = ROD / "web"
SPIL = "Fra-skov-til-skib.html"


def kod(fil):
    return b64encode(fil.read_bytes()).decode("ascii")


def webkerne(d, offline):
    # Cargo indregner en lokal afhængighed uden for et workspace med dens
    # absolutte sti. Giv begge pakker relative id'er i et isoleret workspace.
    shutil.copyfile(ROD / "wasm.toml", d / "Cargo.toml")
    shutil.copyfile(ROD / "Cargo.lock", d / "Cargo.lock")
    for navn in ("spil", "sydhavn"):
        kilde = ROD.parent / navn
        shutil.copytree(kilde / "src", d / navn / "src")
        shutil.copyfile(kilde / "Cargo.toml", d / navn / "Cargo.toml")
    env = os.environ.copy()
    if "RUSTFLAGS" not in env and "CARGO_ENCODED_RUSTFLAGS" not in env:
        cache = Path(env.get("CARGO_HOME", Path.home() / ".cargo")).resolve()
        env["CARGO_ENCODED_RUSTFLAGS"] = f"--remap-path-prefix={cache}=/cargo"
    target = ROD / "target"
    subprocess.run(["cargo", "build", "--quiet", "--locked", "--release", "--lib",
                    "-p", "sydhavn-m1", "--target-dir", target,
                    "--target", "wasm32-unknown-unknown", *(["--offline"] if offline else [])],
                   cwd=d, env=env, check=True)
    return target / "wasm32-unknown-unknown/release/sydhavn_m1.wasm"


def byg(maal, offline, bindgen):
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
        html = html.replace("@@CSS@@", (WEB / "spil.css").read_text(encoding="utf-8"))
        html = html.replace("@@BINDGEN@@", (d / "sydhavn_m1.js").read_text(encoding="utf-8"))
        html = html.replace("@@WASM@@", kod(d / "sydhavn_m1_bg.wasm"))
        for modul in ("kort", "spil"):
            html = html.replace("@@" + modul + "@@", (WEB / (modul + ".js")).read_text(encoding="utf-8"))
        billeder = {
            "fane": ROD.parent / "grafik/spilikon/32.png",
            "beroring": ROD.parent / "grafik/spilikon/180.png",
            "kort": ROD / "assets/sydhavn.png",
            "portraet": ROD / "assets/portraetter.png",
            "ikon": ROD / "assets/redskaber.png",
            "lager": ROD.parent / "grafik/proever/atlas/ressourcer-64.png",
            "bro": ROD.parent / "grafik/proever/bro/Bro-512.png",
        }
        for navn, sti in billeder.items():
            html = html.replace("@@png-" + navn + "@@", "data:image/png;base64," + kod(sti))
        if "@@" in html:
            raise ValueError("Udfyld alle pladsholdere")
        maal.parent.mkdir(parents=True, exist_ok=True)
        maal.write_text(html, encoding="utf-8")
        print(maal)


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--ud", type=Path, default=ROD / "dist" / SPIL)
    parser.add_argument("--offline", action="store_true")
    lokal = ROD / "target/vaerktoej/bin/wasm-bindgen"
    parser.add_argument("--bindgen", default=str(lokal) if lokal.is_file() else "wasm-bindgen")
    args = parser.parse_args()
    byg(args.ud.resolve(), args.offline, args.bindgen)
