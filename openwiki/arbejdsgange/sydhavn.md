---
type: concept
title: Udvikling i Sydhavn
description: Spil Fra skov til skib i bredformat, gentag kontrollerne, og læs hvad der er integreret i Rust og Bevy.
tags: [udvikling, gdd, pdd, bevy, focus]
verified:
  - by: openwiki/0.9.0
    at: 2026-12-25T12:31:30.260Z
sources:
  - id: openwiki-source-cd3209a93a43cf59d2b537ed
    resource: repo://gdd.json
  - id: openwiki-source-1c6643e6bc0dc2ea8ec9e104
    resource: repo://kilder/bredformat.md
  - id: openwiki-source-592e70357f637aadf0198b20
    resource: repo://kontrol/m1a/status.md
  - id: openwiki-source-446a9a2c5dd63d1912373d1f
    resource: repo://kontrol/sydhavn.md
  - id: openwiki-source-e66c9459c0702cf939be4688
    resource: repo://pdd/README.md
  - id: openwiki-source-7230d49ce42caabd51db90b7
    resource: repo://pdd/sydhavn.py
  - id: openwiki-source-83680312d54ab5f31aeecf12
    resource: repo://records.json
  - id: openwiki-source-f737864619ed013427608e65
    resource: repo://regler/vejen-til-kronen.md
  - id: openwiki-source-d1de425bb86cc00546a718da
    resource: repo://sydhavn/README.md
  - id: openwiki-source-f76c1ce4ef8306261f200f08
    resource: repo://tests/test_sydhavn.py
  - id: openwiki-source-f9455f863c70cbb9d0d39a49
    resource: repo://udvikling/__main__.py
  - id: openwiki-source-65c60d4606c95093b48a4c28
    resource: repo://udvikling/m1/anmodning.json
  - id: openwiki-source-9a3f4f9d659e8a416e997f98
    resource: repo://udvikling/README.md
generated: { by: "codex", at: "2026-12-25T12:31:30.260Z" }
---

# Udvikling i Sydhavn

[Startvejledning](../../udvikling/README.md) · [GDD og PDD](gdd-og-pdd.md) · [Rust og Bevy](../projekt/rust-og-bevy.md) · [Den samlede scene](../grafik/kontrol.md#målepunkter-i-sydhavn)

## Spil i bredformat

Åbn `Fra-skov-til-skib.html` i en browser på pc, tablet eller smartphone. Skærmen skal være bredere end høj. Vender du skærmen undervejs, står tiden stille, til du vender tilbage til bredformat. Se [betjening og bygning fra kildekoden](../../sydhavn/README.md).

1. Send den valgte bonde til **Skov**. Vælg eventuelt endnu en bonde via et portræt.
2. Ved 12 træ kan en ledig bonde bygge **Havn**. Det tager 12 spilsekunder.
3. Bestil en **Færge** for 10 træ. Du vinder, når skibet ligger ved kajen 10 sekunder senere.

## Find næste opgave

Kør i projektets rod.

```sh
python3 -m udvikling klar
python3 -m udvikling
```

På den integrerede udgave gentager den første kommando ti svar i motoren og fire prøveforløb. Den anden viser status. [Den oprindelige journal](../../udvikling/README.md#læs-den-oprindelige-journal) beholder de oprindelige wikiuddrag. I en kildekopi uden journal kan du sammenholde filerne med slutversionen. Ingen af de to kommandoer tildeler en kodeopgave.

## Først det sidste stykke træ

En bonde kan bære to, men der er kun ét stykke tilbage i skoven. Hvis lageret begynder på 5 og ender på 7, har vi skabt træ ud af ingenting. Derfor begynder [arbejdsplanen](../../udvikling/m1/anmodning.json) med overførsel, før vi prøver, hvornår bonden er færdig.

| Arbejdspakke | Må ændre | Kontrol |
| --- | --- | --- |
| `package.trae` | [trae.rs](../../spil/src/trae.rs) | Fire faste prøver og en ekstra levering. Lageret i eksemplet skal ende på 6. |
| `package.arbejde` | [arbejde.rs](../../spil/src/arbejde.rs) | Gentag den første kontrol. Tilføj tre faste prøver og sekund 8 og 9, hvor forskellen mellem gang og arbejde bliver synlig. |

Arbejdstiden afhang af den integrerede træfunktion. Den [uafhængige kontrol](../../pdd/sydhavn.py) fangede en forkert varekode i første aflevering af skovarbejdet. Begge pakker er nu [integreret og gennemgået](../../kontrol/m1a/status.md).

## Sådan læses resultaterne

```sh
python3 -m pdd.sydhavn --klargoering
python3 -m pdd.sydhavn --pakke trae
python3 -m pdd.sydhavn --pakke arbejde
```

Klargøringen tester, om motor og kontrol kan udveksle inddata og svar. Mangler en hel gruppe funktioner, må motoren returnere `pending`. Ved afprøvning af en arbejdspakke har returværdierne denne betydning.

| Kode | Fortolkning | Næste skridt |
| --- | --- | --- |
| 0 | De valgte svar og modprøver stemmer. | Gennemgå filerne og kontrollér den aktuelle revision. |
| 1 | Kørsel eller svar er forkert. | Undersøg den konkrete afvigelse og bevar facit. |
| 2 | Der mangler en beregning. | Lad opgaven stå åben. Nul udbytte kræver et eksplicit svar. |

[Forberedelse, integration og endelig accept](../../udvikling/README.md#fra-plan-til-godkendelse) har forskellige krav. Grafen medtager også grafik og andre regler ved en samlet vurdering. En gennemført lokal prøve dokumenterer kun de prøvede situationer.

## Vejen til en spilbar færge

Første runde dækkede de to beregninger i en Bevy-verden uden vindue. [Spilprøven](../../kontrol/sydhavn.md) når hele vejen til søsætning. Med én skovarbejder tog det 64 sekunder. Med tre tog det 36. Prøven følger [Art Biblens tidsforløb](../grafik/art-bible.md#fra-skov-til-skib). [Den første spillerordre](../projekt/beslutninger.md#første-spillerhandling) i [Vejen til kronen](vejen-til-kronen.md) er siden fastlagt til træindsamling i Fredericia. Her stiger lageret fra 36 til 38 efter fire felter og fem sekunders arbejde. I Sydhavn stiger det fra 3 til 5.
