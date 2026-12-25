# M7 med GDD 2.5.0

[Mål og PDD før kode](../../riget/maal-m7.md) · [Spillervejledning](../../riget/felttoget-om-fyn.md) · [Spilkontrol](../../kontrol/felttoget-om-fyn.md)

## Opdrag og arbejdsplan

Mikkel bad den 25. december 2026 om at forbinde Danmarkskortet med det taktiske landsbyspil. Felttoget om Fyn afprøver forbindelsen med én overfart og to marcher, hvor tabene i ét slag har betydning for det næste. Startbyen, de tre mål og de delte slagmarker er valg for denne prøve. Åbne spørgsmål i modellen er fortsat åbne.

[Arbejdsordren](ordre.json) udpeger **41 handlinger** for `package.fyn`. Planen binder dem til **72 kontrolforpligtelser** i den samme model. Flere gælder andre spilformer. Se [handlingskatalog](../../regler/handlinger.md), [kapitel 01–06, 08, 10 og 14–16](../../regler/spilleregler.md) og [PDD](../../pdd/README.md).

1. Før implementering blev status, afhængigheder, kontekst og PDD læst for de berørte handlinger. [Målet](../../riget/maal-m7.md) beskriver normalforløb, modprøver og grænser. [Før](foer.json) fastholder udgangspunktet. Arbejdsplanen blev oprettet og verificeret med GDD 2.5.0.
2. [Felttoget](../../riget/src/vad/felttog/mod.rs) vælger, hvilket system der ejer et sekund. På rejse kører rute og værft. I landsby og slag kører [landsbyens Bevy-systemer](../../riget/src/vad/mod.rs). Et slag afgøres én gang i [byovergangen](../../riget/src/vad/felttog/by.rs). [Klienten](../../riget/web/fyn.js) viser beslutninger og aflæser udfaldet.
3. [Rust](../../riget/src/vad/felttog/tests.rs) kontrollerer ordrer, betaling, tidsgrænser, genafspilning og ejerskab. [Browseren](../../riget/tests/fyn.cjs) gentager spilforløbene med mus og berøring. [Efter](efter.json) fastholder de berørte filer efter implementering.

## Hvilke skift er tilladt?

| Tilstand | Tilladt overgang | Hvad forhindrer et forkert udfald? |
| --- | --- | --- |
| Danmarkskort | Landsby eller rejse | Ledige soldater, overfart og pris kontrolleres før betaling. En igangværende bestilling spærrer afgang. |
| Landsby | Tilbage til kortet | Samme tid, lager, kø og personer. Et angreb skal bestilles fra kortet. |
| Rejse på kortet | Egen base eller slag | Første fremmede by stopper ordren. Én portion følger med fra afgang. |
| Slag | Beretning eller slut | Modellen afviser samtidige rejser. Ved sejr flyttes soldaterne. Ved tilbagetog eller lokalt tidsudløb vender de tilbage. |
| Beretning | Kort efter kvittering | Uret står stille. En ekstra kvittering afvises. |
| Slut | Ny kamp eller indlæsning | Tredje fynske by giver sejr. Tabt langhus eller udløbet spiltime giver nederlag. Den afsluttede kamp tager ingen nye ordrer. |

## Genskab planen

Kør fra projektroden. Arbejdsordrens stier er relative til `riget/`. Før og efter dækker de udpegede filer. CI, projektdokumenter og wiki ligger uden for denne filfortegnelse.

```bash
set -e
test "$(gdd --version)" = "gdd 2.5.0"
mappe=$(mktemp -d)
scope=()
for id in $(python3 -c 'import json; print(*json.load(open("udvikling/m7/ordre.json"))["packages"][0]["scope"])')
do
  scope+=(--scope "$id")
done
gdd status gdd.json "${scope[@]}" --format text
gdd impact gdd.json "${scope[@]}" --format text > "$mappe/konsekvenser"
gdd context gdd.json "${scope[@]}" > "$mappe/kontekst.json"
gdd pdd gdd.json "${scope[@]}" --format text > "$mappe/modproever"
gdd validate gdd.json "${scope[@]}" --profile readiness
gdd workflow plan gdd.json --request udvikling/m7/ordre.json --output "$mappe/plan.json"
gdd workflow verify gdd.json --plan "$mappe/plan.json"
```

| Binding | Revision |
| --- | --- |
| Regelmodel | `sha256:47df97887cfb89dbf64c1a681ff6be88491c7da6effb48d28f02d18f5ba30a24` |
| Før | `sha256:64b5392f5647b21819ed4d686c4ffa40f1864fa10c887aa22199f3f8b3de035b` |
| Plan | `sha256:b8093608d127d86fe3c2f94fdedabd0526a6ed90f5ded83ded8fdd555a992f51` |
| Efter | `sha256:8f1a60bf81bbc0aa9c7130e89ff77d7a7e3b371b96aca7f09172ab42d2b0d714` |

## Status ved levering

Den genskabte plan stemte byte for byte med planen fra før implementering. Modellen og paratheden til arbejdet fik `PASS`. Konsekvensanalysen dækkede de beskrevne forbindelser i grafen. Forbindelser under kørsel kræver selvstændige prøver. De lokale resultater står i [spilkontrollen](../../kontrol/felttoget-om-fyn.md).

De krævede kontroller og den formelle evidens står fortsat som `UNKNOWN` i GDD. Der er ikke oprettet en ny Focus-journal eller registreret automatisk evidens. Den ældre journal fra M1a og modellen med dens versionsbundne kontrolplan er bevaret.
