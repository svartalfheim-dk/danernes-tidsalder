# M6 med GDD 2.5.0

[Mål og PDD-modprøver fra før implementeringen](../../riget/maal-m6.md) · [Spillervejledning](../../riget/slaget-ved-vadet.md) · [Udførte prøver](../../kontrol/slaget-ved-vadet.md)

## Hvad styrer arbejdet?

Opdraget den 25. december 2026 var at definere M6 som mål med GDD 2.5.0 og fortsætte til næste spilbare milepæl. Jeg afgrænsede den til et lokalt slag i tidlig middelalder. Forskning, politik, flåder og hele landskortet forbliver i de tidligere spilformer. De åbne spørgsmål i modellen er bevaret. Dette er et valg for prøven.

[Arbejdsordren](ordre.json) udpeger **33 handlinger** og pakken `package.vadet`. GDD beregnede den tilhørende kontekst og **70 kontrolforpligtelser** med versioner. De rækker ud over selve banen. Se [handlingskataloget](../../regler/handlinger.md), [kapitel 01–06 og 10](../../regler/spilleregler.md) og [versionsbindingen](../../pdd/README.md).

1. Undersøg kilder, status, konsekvenser, kontekst og PDD for det valgte omfang. Skriv normalforløb, modprøve og udeladelser. Fastfrys [det lokale udgangspunkt](foer.json).
2. Afled en ny plan fra arbejdsordren. GDD 2.5.0 kontrollerede modellen, omfanget og planen før den nye spiladfærd. Den eksisterende M1a-journal fra 2.4.0 er urørt.
3. Byg i Rust og Bevy ECS. [Ordreloggen](../../riget/src/vad/mod.rs) gengiver den samme start og de godkendte ordrer i sekundorden. [Ruter](../../riget/src/vad/vej.rs), [arbejde](../../riget/src/vad/arbejde.rs) og [kamp](../../riget/src/vad/slag.rs) er adskilt fra [betjening](../../riget/web/vad.js) og [tegning](../../riget/web/eng.js).
4. Sammenhold normalforløb og modprøver i [Rust](../../riget/src/vad/tests.rs) og [browser](../../riget/tests/vad.cjs). Bekræft tidligere spilformer. Fasthold [pakkens filer efter implementering](efter.json). Opdatér OpenWiki og kontrollér navigationen.

## Genskab planen

Kør fra projektroden. Arbejdsordrens stier er relative til `riget/`. Før og efter dækker de udpegede filer. CI, projektdokumenter og wiki ligger uden for denne filfortegnelse.

```bash
set -e
test "$(gdd --version)" = "gdd 2.5.0"
mappe=$(mktemp -d)
scope=()
for id in $(python3 -c 'import json; print(*json.load(open("udvikling/m6/ordre.json"))["packages"][0]["scope"])')
do
  scope+=(--scope "$id")
done
gdd status gdd.json "${scope[@]}" --format text
gdd impact gdd.json "${scope[@]}" --format text > "$mappe/konsekvenser"
gdd context gdd.json "${scope[@]}" > "$mappe/kontekst.json"
gdd pdd gdd.json "${scope[@]}" --format text > "$mappe/modproever"
gdd validate gdd.json "${scope[@]}" --profile readiness
gdd workflow plan gdd.json --request udvikling/m6/ordre.json --output "$mappe/plan.json"
gdd workflow verify gdd.json --plan "$mappe/plan.json"
```

| Binding | Revision |
| --- | --- |
| Regelmodel | `sha256:47df97887cfb89dbf64c1a681ff6be88491c7da6effb48d28f02d18f5ba30a24` |
| Før | `sha256:f10c686f38ca3a6e1b81607a0d7757c0451924060f1d5d942ab139a83fc5fec3` |
| Plan | `sha256:2a4c305bca626b15ae34c211759e46883048e40ef3e8de053089d42068357cb1` |
| Efter | `sha256:476a56797ba0fa1faedd7ecd5d92b1e5256bdc39357478af1da7a5867c4de791` |

## Status ved levering

Den genskabte plan stemte byte for byte med planen fra før koden. Model og parathed fik `PASS`. Konsekvensanalysen dækkede de beskrevne forbindelser i grafen. Kald under kørsel kræver særskilte prøver. De lokale resultater står i spilkontrollen. Der er ingen ny Focus-journal eller automatisk evidensregistrering i denne levering. GDD viser fortsat `UNKNOWN` for de krævede kontroller og den formelle evidens. En samlet godkendelse af alle regler kræver yderligere arbejde.
