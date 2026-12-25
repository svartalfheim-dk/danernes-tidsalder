---
type: guide
title: Fra kilde til spilidé
description: Gem præcise kildehenvisninger, sammenhold uenige kilder og skeln mellem observation, fortolkning og idé.
tags: [sources, research, game-design, knowledge]
verified:
  - by: openwiki/0.9.0
    at: 2026-12-24T17:17:58.121Z
sources:
  - id: openwiki-source-cd3209a93a43cf59d2b537ed
    resource: repo://gdd.json
  - id: openwiki-source-7c94a74015d086c2e8f510db
    resource: repo://kilder/danmarks-herredoemme.md
  - id: openwiki-source-bec5890fffbedb7284bfa8fa
    resource: repo://kilder/historie/laering.md
  - id: openwiki-source-334738e561cdd3f8b9ae3131
    resource: repo://kilder/historie/personer.md
  - id: openwiki-source-af12a583f8ac93fd46a67e01
    resource: repo://kilder/projektstart.md
  - id: openwiki-source-ab48d76ca5dd5cf874ea6b00
    resource: repo://kilder/regelgrundlag.md
  - id: openwiki-source-d96183fea08e855488f1303e
    resource: repo://kilder/research/kode.md
  - id: openwiki-source-8d32e48084d53027d2fadf6f
    resource: repo://kilder/skabelon.md
  - id: openwiki-source-307e5a9dcfa84391ffccc83b
    resource: repo://kilder/teknologivalg.md
  - id: openwiki-source-3905e12a3a05781d60bedd35
    resource: repo://kontrol/historie.md
  - id: openwiki-source-e66c9459c0702cf939be4688
    resource: repo://pdd/README.md
  - id: openwiki-source-23775c3de52f3ab95a13cb8b
    resource: repo://README.md
  - id: openwiki-source-6aaab358c2332eaa9038007e
    resource: repo://regler/rust-og-bevy.md
generated: { by: "codex", at: "2026-12-24T17:17:58.121Z" }
---

# Fra kilde til spilidé

## En kildenote

Gem en note i `kilder/` med en titel, der gør emnet let at finde igen. Kopiér gerne [skabelonen](../../kilder/skabelon.md). En kort note kan være nok, hvis læseren kan finde tilbage til kilden.

| Hvad ved vi? | Eksempel fra projektstarten |
| --- | --- |
| Hvem sagde det, og hvor? | Mikkel i [beskeden om projektnavnet](../../kilder/projektstart.md#projektnavn), 24. december 2026. |
| Hvad er fastlagt? | Projektet hedder **Danernes Tidsalder**. |
| Hvad står åbent? | Hvilken periode spillet dækker. Titlen alene kan ikke afgøre det. |

Brug samme fremgangsmåde for en bog, et kort eller en optagelse. Angiv siden, udsnittet eller tidskoden. Hvis en oplysning kun gælder et bestemt sted eller en bestemt periode, så skriv det sammen med oplysningen.

## Hvor sikker er en oplysning?

[Visionsoplægget](../spil/vision.md) foreslår eksempelvis Leonora Christina på Bornholm med spionage og politiske intriger. Det er belæg for en idé til en spillestil. En historisk påstand om hendes virke kræver sin egen kilde. [Noten om Hammershus](../../kilder/historie/personer.md#leonora-christina) viser, at hun sad fængslet på borgen i 1660–1661. [Biografien hos Lex](https://lex.dk/Leonora_Christina) kan bruges til at beskrive fangenskabet. Magten over Bornholm og spionerne hører til spillet.

For [åben kildekode](../research/kildekode.md) er det især vigtigt at skrive, hvilken version der er læst. En funktion viser et konkret bud på en regel. Et dataudtræk kan vise, at en teknologi optræder i et træ. Hvordan en hel kamp faktisk forløber, kræver flere oplysninger.

## Når kilder er uenige

Gengiv hvert udsagn ved siden af sin henvisning. Beskriv præcist, hvor de to udsagn adskiller sig. Undersøg eksempelvis, om kilderne dækker samme sted og tidsrum. Bevar begge henvisninger, også når én forklaring virker mere sandsynlig.

[Hvem påbegyndte Roskilde Domkirke?](../historie/personer.md#hvem-byggede-domkirken) er et gennemarbejdet eksempel. En ældre forklaring peger på Absalon. [Slots- og Kulturstyrelsen](https://slks.dk/omraader/kulturarv/verdensarv/roskilde-domkirke/) fremhæver nyere undersøgelser, der peger på Peder Sunesen, og tager forbehold for dateringen. Skriv forbeholdet dér, hvor spilleren ser påstanden. [Prøv at anvende samme metode på tolv andre spørgsmål](../historie/laering.md).

## Saml emnet i OpenWiki

Søg efter emnet og alternative stavemåder. Knyt noten til en eksisterende emneside eller opret en ny ved næste opdatering. Link til beslægtede emner og behold den oprindelige note som belæg for sammenfatningen.

En **spilidé** beskriver en mulighed for spilleren. Hvis idéen fører til en [beslutning](../projekt/beslutninger.md), kan du følge den videre til en [handling og dens kontrol](gdd-og-pdd.md#fra-beslutning-til-regel).

[Kildenoten om regelbogen](../../kilder/regelgrundlag.md) skelner mellem Mikkels bestilling og de tal, som er valgt for at kunne efterprøve [arbejdsversion 1](../spil/regler.md). Ved en regelændring skal både det gamle og det nye udfald kunne findes igen.

[Kildenoten om motorvalget](../../kilder/teknologivalg.md) viser, hvordan en senere beslutning afløser et tidligere forslag. Mikkel har valgt [Rust og Bevy](../projekt/rust-og-bevy.md). Browseren er fortsat en mulig udgivelsesplatform, og brugen af Rune er uafklaret.

[Til forsiden](../quickstart.md) · [Projektviden i grafen][viden]

[viden]: ../../gdd-graph.md#gdd-node-component.knowledge
