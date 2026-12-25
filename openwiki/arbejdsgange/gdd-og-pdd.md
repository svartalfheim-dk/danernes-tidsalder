---
type: workflow
title: GDD og PDD
description: Følg en spilidé fra kilde til regel og se, hvordan en brudt henvisning afsløres i en kopi af projektet.
tags: [gdd, pdd, verification, workflow]
verified:
  - by: openwiki/0.9.0
    at: 2026-12-25T12:38:32.945Z
sources:
  - id: openwiki-source-8037e2358a2c4f9b2c722a11
    resource: repo://AGENTS.md
  - id: openwiki-source-cd3209a93a43cf59d2b537ed
    resource: repo://gdd.json
  - id: openwiki-source-5ba9be3a9dda2905b88ccdd4
    resource: repo://gdd/riget.json
  - id: openwiki-source-129e6280c8a175e6eea47118
    resource: repo://kontrol/grafik.md
  - id: openwiki-source-592e70357f637aadf0198b20
    resource: repo://kontrol/m1a/status.md
  - id: openwiki-source-7b7d0d441383d47f3ca27c71
    resource: repo://kontrol/spilleregler-1.md
  - id: openwiki-source-446a9a2c5dd63d1912373d1f
    resource: repo://kontrol/sydhavn.md
  - id: openwiki-source-d563a9c2d0fb8ab4e05c2cfc
    resource: repo://kontrol/vejen-til-kronen.md
  - id: openwiki-source-6ab86eb73ab5923b7dc91e1b
    resource: repo://pdd/bevyproeve.py
  - id: openwiki-source-e66c9459c0702cf939be4688
    resource: repo://pdd/README.md
  - id: openwiki-source-7230d49ce42caabd51db90b7
    resource: repo://pdd/sydhavn.py
  - id: openwiki-source-23775c3de52f3ab95a13cb8b
    resource: repo://README.md
  - id: openwiki-source-83680312d54ab5f31aeecf12
    resource: repo://records.json
  - id: openwiki-source-bbc162b08c046cab260252fb
    resource: repo://regler/kroenike.md
  - id: openwiki-source-6aaab358c2332eaa9038007e
    resource: repo://regler/rust-og-bevy.md
  - id: openwiki-source-1bc3253f5f89690904ad6468
    resource: repo://regler/spilleregler.md
  - id: openwiki-source-f737864619ed013427608e65
    resource: repo://regler/vejen-til-kronen.md
  - id: openwiki-source-f25a27bb8fbde163d5b55473
    resource: repo://tests/test_grafik.py
  - id: openwiki-source-f71bfa1fe847752fa158b804
    resource: repo://tests/test_regler.py
  - id: openwiki-source-96f27016689ce745c02f7fb8
    resource: repo://tests/test_spilstart.py
  - id: openwiki-source-5614d36ed3019266af55b5ea
    resource: repo://tests/test_vision.py
  - id: openwiki-source-2de5d3667817cad59cb1546e
    resource: repo://tests/test_wiki.py
  - id: openwiki-source-65c60d4606c95093b48a4c28
    resource: repo://udvikling/m1/anmodning.json
  - id: openwiki-source-06d9d24afd056a0d2813bc2e
    resource: repo://udvikling/m86/README.md
  - id: openwiki-source-9a3f4f9d659e8a416e997f98
    resource: repo://udvikling/README.md
generated: { by: "codex", at: "2026-12-25T12:31:30.260Z" }
---

# GDD og PDD

## Fra beslutning til regel

Tag udgangspunkt i det, spilleren kan opleve. Skriv først, hvad spilleren gør, og hvad der ændrer sig. I [spilleregler 1](../spil/regler.md) viser [den første spillerhandling][handling] beskeden »Henter træ«. Efter fem aktive arbejdssekunder går udbyttet direkte på lageret. I [Vejen til kronen](vejen-til-kronen.md) er valget truffet for introduktionen. Bonden går fire felter, og første levering løfter lageret fra 36 til 38. Bevar grundlaget i [kildenoter](kilder.md).

1. **Find beslutningen.** Hvilket afsnit i wikien beskriver den aftalte adfærd? Bevar vejen tilbage til den oprindelige kilde.
2. **Beskriv handlingen i GDD** (Graph-Driven Development). Knyt handlingen til afsnittet, skriv reglen og beskriv et konkret forløb med en starttilstand, en handling og et synligt resultat.
3. **Planlæg en modprøve med PDD** (Proof-Driven Development). Hvad skal gælde efter handlingen? Hvilket fejlbehæftet resultat kunne se rigtigt ud, og hvordan ville kontrollen opdage det? Skriv også, hvad kontrollen forudsætter og lader stå åbent.

## Følg en arbejdspakke

Se [Udvikling i Sydhavn](sydhavn.md). Kør `python3 -m udvikling` i projektet. I [første arbejdsrunde](../../kontrol/m1a/status.md) kunne skovarbejdet først begynde, da træoverførslen var gennemgået og integreret. Begge pakker er nu integreret. [Spilprøven](../../kontrol/sydhavn.md) viser, hvad der er efterprøvet i den samlede scene. Endelig accept står åben.

[De lokale PDD-prøver](../../pdd/README.md#sydhavn) skelner mellem en manglende funktion og en virkelig levering på nul. Ved klargøring må Bevy melde en funktion som manglende. Samme svar skal stoppe en integration.

## Hvad koster ledingen?

En spiller vil forsvare sin by. Hvis to af fire bønder forlader markerne, hvor meget falder høsten så? [Forslaget om ledingen](../spil/riget.md#ledingen) kan afprøves med fem personer og lige lange høstperioder.

| Situation | Bønder | Soldater | Høst ved to pr. bonde |
| --- | ---: | ---: | ---: |
| Før indkaldelse | 4 | 1 | 8 |
| To indkaldes | 2 | 3 | 4 |
| Alle fire indkaldes | 0 | 5 | 0 |
| Forsøg på at indkalde fem fra start | 4 | 1 | 8 |

[Reglen for ledingen][leding] bevarer antallet af personer. En beregning, der tæller to personer som både soldater og bønder, skal fejle. Det er den konkrete fejl, som `check.levy-v1-bevy-kroenike-art-m86` i [planen](../../records.json) skal kunne fange. [Hjemsendelse](../../regler/handlinger.md#hjemsendelse) har sin egen modprøve. En falden soldat må aldrig vende tilbage som bonde. Se også [udvikling og magt](../research/udvikling.md) for forskellen på en ny evne og en højere score.

## Kontrol af en henvisning

I [grafen][opslag] peger en henvisning på [projektnavnet](../projekt/beslutninger.md#projektnavn). [Reglen][regel] kræver, at den fulde sti til overskriften findes. Kontrollen forudsætter, at siden kan læses, og at hver sti er entydig.

| Prøve | Handling | Forventet resultat |
| --- | --- | --- |
| [Gyldig henvisning][normal] | Slå `Projektets beslutninger / Projektnavn` op. | Afsnittet indeholder **Danernes Tidsalder**. |
| [Manglende afsnit][modproeve] | Behold siden i en midlertidig kopi, og ret kun henvisningen til `Manglende afsnit`. | GDD melder `broken` og afslutter med kode 1. |

En kontrol, der kun ser efter filen, ville overse den anden fejl. Prøverne siger heller ikke noget om en kildes troværdighed eller om, hvordan spillet fungerer.

## Kør kontrollen

Fra projektmappen viser den første kommando [kontrolplanen](../../records.json). Den anden kører [begge prøver](../../tests/test_wiki.py).

```sh
gdd pdd gdd.json --scope action.check-reference --format text
python3 tests/test_wiki.py
```

Kør `gdd pdd gdd.json --scope action.levy --format text` for at se eksemplet med bønderne. [Kontrollerne af projektets grundlag](../../tests/test_vision.py) sammenholder oplægget med wikien, tæller mekanikker og teknologier og efterser planerne for 111 handlinger i kampen, seks i Danernes Krønike og fem i spilstarten. De kører ingen spilsimulation.

Kør `python3 -m pdd.kontrol` for at sammenholde regelversionen med handlinger, planer og de 353 eksempler. [Kontrolvejledningen](../../pdd/README.md) viser, hvordan man senere sammenholder en spiludgaves svar med forventningerne.

## Hvordan prøver man en historisk forklaring?

Åbn [Danernes Krønike](../historie/kroenike.md). I spillet kan du holde Aalborg. I [efterspillet](../../regler/kroenike.md#sammenlign-efter-kampen) skal H09 stadig fortælle om stormen i 1534. Prøv at gøre den historiske forklaring afhængig af sejren. En kontrol, som kun efterser selve sejren, vil overse fejlen.

```sh
gdd pdd gdd.json --scope component.chronicle --format text
python3 -m pdd.kontrol --kroenike
python3 -m pdd.kroenike
```

[De 64 prøver](../../pdd/README.md#danernes-krønike) undersøger bogens adfærd. Om årstallet har belæg, kræver læsning af kilderne. Om spilleren kan bruge den nye viden i en anden sag, kræver [en samtale efter spillet](../../kontrol/historie.md#sådan-efterprøves-det).

## Afprøv en fejl i Bevy

Kør `python3 -m pdd.bevyproeve` med Rust og Cargo fra projektmappen. [Motorprøven](../projekt/rust-og-bevy.md#prøven-i-helsingør) kører 32 eksempler for ni handlinger uden grafik. De resterende 321 hører til den fulde sammenligning.

I modprøven skifter byen fra B til A i samme sekund som en toldpligtig passage. Flyttes tolden foran ejerskiftet, vinder A stadig, men B får to sølv. Kontrollen skal opdage, at modtageren er forkert. [Se de tre slutstillinger](../../regler/rust-og-bevy.md#modprøver-i-helsingør) og [den tekniske kontrolplan](../../pdd/README.md#rust-og-bevy).

[M8.6 i GDD 2.5.0](../../udvikling/m86/README.md) giver 18 startscenarier, 133 kontrolplaner i den samlede graf og en [afprøvning med fem fejl i kopier](../../kontrol/vejen-til-kronen.md). Den formelle status for implementering og evidens er fortsat `UNKNOWN`.

En lokal test kan være gennemført, mens GDD stadig viser `UNKNOWN`. Planen beskriver, hvad der skal undersøges. GDD skal desuden have evidens for den relevante version, før den kan tælle som verificeret.

Se også [hvor oplæggets 14 valg og syv grænsetilfælde afprøves](../../kontrol/spilleregler-1.md). Den lokale kontrol efterregner blandt andet, om havnen og færgen kan bestilles på det angivne tidspunkt.

[Til forsiden](../quickstart.md) · [Alle kontrolkommandoer](../../README.md#kontrollér-sammenhængen)


## Når en regel skal kunne ses

Find handlingen i [den visuelle oversigt](../grafik/handlinger.md), og følg koden til [grafikkataloget](../grafik/katalog.md). Leding skal kunne kendes på personen, arbejdsstedet og styrkelisten. En bonde kan ikke på samme tid tælle som ledig arbejdskraft og indkaldt soldat.

Kør `python3 -m pdd.grafik` og [prøv fejl i kopier](../../tests/test_grafik.py). En byttet færge og fiskerbåd skal fanges i kataloget. Om spilleren kan skelne dem på vandet, kræver en [prøve i spillet](../grafik/kontrol.md). De otte grafikregler har tilsammen 24 planlagte prøver.

[handling]: ../../gdd-graph.md#gdd-node-action.first-action
[opslag]: ../../gdd-graph.md#gdd-node-action.check-reference
[regel]: ../../gdd-graph.md#gdd-node-rule.reference
[normal]: ../../gdd-graph.md#gdd-node-scenario.project-name
[modproeve]: ../../gdd-graph.md#gdd-node-scenario.missing-heading

[leding]: ../../gdd-graph.md#gdd-node-rule.levy
