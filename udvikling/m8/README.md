# M8 med GDD 2.5.0

[Mål og PDD før kode](../../riget/maal-m8.md) · [Spillervejledning](../../riget/striden-om-lillebaelt.md) · [Spilkontrol](../../kontrol/striden-om-lillebaelt.md)

## Opdrag og arbejdsplan

Den 25. december 2026 bad Mikkel om rivaler, der udvikler deres landsbyer, mobiliserer og angriber vores besiddelser på Danmarkskortet. Høvdingene, fire afgørende byer og ét slag ad gangen er valg for denne prøve. Før M8 kunne hæren i [Felttoget om Fyn](../m7/README.md) sejle til en by og angribe. Nu kan spillerens by være målet.

[Arbejdsordren](ordre.json) udpeger **44 handlinger** for `package.rivaler`. Planen rummer **74 kontrolforpligtelser**. Kapitel 01–06, 08, 10 og 14–16 i [spillereglerne](../../regler/spilleregler.md), [handlingskataloget](../../regler/handlinger.md) og [PDD](../../pdd/README.md) er grundlaget. Flere krav gælder også andre mekanikker og spilformer.

Før første kodeændring blev status, afhængigheder, kontekst og PDD gennemgået. [Målet](../../riget/maal-m8.md) beskriver normalforløb, modprøver og afgrænsning. [Før](foer.json) og [efter](efter.json) binder henholdsvis udgangspunktet og resultatet for filerne i pakken. GDD 2.5.0 oprettede og verificerede planen før arbejdet.

## Fra ordre til udfald

| Tilstand | Tilladt overgang | Kontrol og modprøve |
| --- | --- | --- |
| Landsby | Arbejde, byggeri og uddannelse | Hver rival har sin egen Bevy-verden. [Høvdingens valg](../../riget/src/vad/felttog/rivaler/raad.rs) går gennem landsbyens ordrekontrol. Ingen mobilisering uden folk og varer. |
| Klar hær | Valg af by og varsel | [Rådet](../../riget/src/vad/felttog/rivaler/mod.rs) ser offentlige faner og egne midler. Færrest tidligere angreb og derefter fast spillerorden afgør samtidige bud. En anden størrelse på en skjult hær må ikke flytte målet. |
| Varsel | Forstærkninger eller lokalt forsvar | Der kan kun være én reserveret rute for et angreb. Kontrollen afviser et angreb i den anden retning og en for sen forstærkning. En afvisning må ikke ændre lager eller ordrebog. |
| Værft og rejse | March, sejlads eller afbrudt rejse | [Kortet](../../riget/src/lib.rs) kontrollerer færger og proviant. Afsendte soldater udgår af basen. De samme id'er ankommer. |
| Forsvar | Byen holder eller falder | [Forsvaret](../../riget/src/vad/felttog/rivaler/forsvar.rs) skifter til den truede by. Tropper bliver i deres by. [Slagets systemer](../../riget/src/vad/slag.rs) tæller først efter kamp. Ved 44 sekunder er byen stadig din. |
| Angreb og generobring | Tilbagetog eller overtagelse | [Byovergangen](../../riget/src/vad/felttog/by.rs) bevarer tab. Vinder du en rivals base, overtager du det færdige byggeri. Byggekø og ufærdige anlæg overføres ikke. En besat forpost har egne overlevende. |
| Beretning og slut | Kvitter én gang eller start forfra | [Felttoget](../../riget/src/vad/felttog/mod.rs) stopper uret. Alle fire mål giver sejr. Begge startbyer tabt eller udløbet spiltime giver nederlag. Efter slut kan ingen ordre ændre udfaldet. |

Gemmeformatet `DT-47df97887cfb89db-M8-1` indeholder tid og accepterede spillerordrer. Rivalernes valg genskabes ved afspilning fra samme start. M7 har fortsat sit eget format og sin egen lokale plads. [Rust](../../riget/src/vad/felttog/rivaler/tests.rs) sammenligner også rivalernes interne landsbyer og rejser. [Browseren](../../riget/tests/rivaler.cjs) spiller med synlige knapper og aflæser spillets offentlige tilstand.

## Genskab planen

Kør fra projektroden. Arbejdsordrens stier er relative til `riget/`. Filfortegnelsen omfatter 21 mulige skrivefiler og 13 læsefiler i spillet. Dokumenter, wiki og automatiske arbejdsgange ligger udenfor.

```bash
set -e
test "$(gdd --version)" = "gdd 2.5.0"
mappe=$(mktemp -d)
scope=()
for id in $(python3 -c 'import json; print(*json.load(open("udvikling/m8/ordre.json"))["packages"][0]["scope"])')
do
  scope+=(--scope "$id")
done
gdd status gdd.json "${scope[@]}" --format text
gdd impact gdd.json "${scope[@]}" --format text > "$mappe/konsekvenser"
gdd context gdd.json "${scope[@]}" > "$mappe/kontekst.json"
gdd pdd gdd.json "${scope[@]}" --format text > "$mappe/modproever"
gdd validate gdd.json "${scope[@]}" --profile readiness
gdd workflow plan gdd.json --request udvikling/m8/ordre.json --output "$mappe/plan.json"
gdd workflow verify gdd.json --plan "$mappe/plan.json"
```

| Binding | Revision |
| --- | --- |
| Regelmodel | `sha256:47df97887cfb89dbf64c1a681ff6be88491c7da6effb48d28f02d18f5ba30a24` |
| Før | `sha256:68adeb349b1be55a0aa0c2d8abb0f05a3580986edc99454ea92d0b4a1fe82923` |
| Plan | `sha256:720269dd11e45a8b0f5c1f0d6fb50583a71021133ef55fc299ecc3f57dca7ecb` |
| Efter | `sha256:0056a26f9255532ba841c5dd839da129ab32de5155046a0197ad9ecd57db0369` |

## Status ved levering

Planen blev genskabt byte for byte efter implementering. Modellen og paratheden til arbejdet fik `PASS`. Konsekvensanalysen dækker de erklærede forbindelser i grafen. De krævede kontroller og den formelle evidens står fortsat som `UNKNOWN`. De lokale prøver i [spilkontrollen](../../kontrol/striden-om-lillebaelt.md) dækker udvalgte forløb.

Der er ingen ny Focus-journal eller automatisk evidensregistrering. M1a-journalen, den versionsbundne kontrolplan og modellens åbne spørgsmål er bevaret.
