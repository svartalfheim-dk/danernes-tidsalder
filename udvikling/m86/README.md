# M8.6 · Vejen til kronen

## Mål

En ny spiller skal kunne åbne en enkelt lokal fil i bredformat, forstå konflikten ved Lillebælt og få to træ leveret i Fredericia. En erfaren spiller skal kunne genoptage sit felttog direkte. Tre øvelser skal bruge samme Rust- og Bevy-regler som fri kamp og kunne forlades uden at ændre en anden kamp.

[Bestilling og afgrænsning](../../kilder/spilstart.md) · [Krav før implementering](../../regler/vejen-til-kronen.md) · [Spil](../../riget/vejen-til-kronen.md) · [Prøver](../../kontrol/vejen-til-kronen.md)

## Fra model til spil

GDD 2.5.0 læser [hovedmodellen](../../gdd.json), [spilstart](../../gdd/spilstart.json) og [M8.5-lydkravene](../m85/lyd.json). [Den tidligere model](../../kontrol/foer-m86/README.md) er bevaret. Tilføjelserne giver 37 nye noder og 85 forbindelser. I alt 622 noder og 1.367 forbindelser. Der er 122 spil- og klienthandlinger samt en særskilt kontrol af wikihenvisninger. Ni produktspørgsmål står stadig åbne.

| Handling | Tilstand og overgang | Afgørende modprøve |
| --- | --- | --- |
| [Klargør](../../gdd-graph.md#gdd-node-action.boot) | Afvent motor og billeder. Når begge er klar, vis titel og hold tiden på nul. | Fejl i kort eller motor giver forklaring og ny indlæsning. |
| [Vælg](../../gdd-graph.md#gdd-node-action.start-menu) | En gyldig, indlæselig Lillebælt-log giver førsteplads til Fortsæt. | En ødelagt fil må hverken erstatte gemningen eller starte en kamp. |
| [Se intro](../../gdd-graph.md#gdd-node-action.intro) | Eget filmur. Pause, spring over eller slut fører aldrig til et spring i spiltid. | Drej skærmen under tale. Der skal være stille, indtil afspilningen genoptages. |
| [Øv](../../gdd-graph.md#gdd-node-action.tutorial) | Levering fra det valgte individ, færdig hvervning eller sejr i Kolding udløser næste valg. | En anden bondes arbejde, en ryddet plan og en march uden resultat tæller ikke. |
| [Vend tilbage](../../gdd-graph.md#gdd-node-action.tutorial-return) | Kassér øvelsen. Gendan kamp på pause eller vis øvelsesvalg. | Sammenlign tidsstempel, lager, ordrer og gemt fil før og efter afbrydelse. |

**Første ordre.** [Mikkels valg af oplægget](../../kilder/spilstart.md) fastlægger træindsamling i den guidede begyndelse. [Beslutningen](../../gdd-graph.md#gdd-question-question.first-action) er afgrænset til introduktionen. En bonde kan være valgt på forhånd. Åbning af en menu tæller ikke. Den frie kamp beholder sit frie valg. Sydhavns prøve fra 3 til 5 træ gælder stadig i den oprindelige opstilling.

## PDD og arbejdspakke

[Versionsfil](../../pdd/version.json) · [133 kontrolplaner](../../records.json) · [Ordre](ordre.json) · [Afgrænset beslutningsgrundlag](valg.json) · [Medier](intro.json)

De 127 tidligere kontroller er sammenlignet felt for felt under nye id'er. Tilføjelserne er fem for spilstart og én for lyd. De 18 nye startscenarier og syv lydscenarier er knyttet til deres regler. De tidligere grundbeslutninger om motor, Krøniken og grafik er videreført. Den gamle accept af Sydhavns kode er forblevet i sit eget arkiv. [Regressionstesten](../../tests/test_spilstart.py) efterprøver dette.

[Inden](foer.json) og [efter](efter.json) dækker kode og aktiver i `riget/` uden Markdown. Arbejdspakken blev planlagt og verificeret før arbejdet. Ved afslutning er to nye testfiler optaget i dens filoversigt, og planen er genberegnet. Forløbet er udført lokalt uden delegering. Afgrænsningen omfatter hverken M9, netspil eller udgivelse.

Kør fra projektroden med GDD 2.5.0. Opret altid en ny plan ved ændring af kildegrundlaget.

```sh
arbejde="$(mktemp -d)"
set -- --scope action.boot --scope action.start-menu --scope action.intro --scope action.tutorial --scope action.tutorial-return --scope action.first-action
gdd validate gdd.json --profile model
gdd validate gdd.json --profile visualization --view graph.gddview
gdd wiki gdd.json --check --format text
gdd validate gdd.json --profile readiness "$@" --host-context udvikling/m86/valg.json
gdd pdd gdd.json "$@" --host-context udvikling/m86/valg.json
gdd workflow plan gdd.json --host-context udvikling/m86/valg.json --request udvikling/m86/ordre.json --output "$arbejde/plan.json"
gdd workflow verify gdd.json --host-context udvikling/m86/valg.json --plan "$arbejde/plan.json"
python3 -m pdd.kontrol
python3 -m unittest discover -s tests -v
```

**Status.** Modellen og forberedelsen består i det valgte udsnit. [Kontrolnotatet](../../kontrol/vejen-til-kronen.md) dokumenterer lokal afprøvning. GDD's formelle status for implementering og evidens er `UNKNOWN`. Kun gennemgang med den tilhørende evidens og en selvstændig accept kan flytte den videre.
