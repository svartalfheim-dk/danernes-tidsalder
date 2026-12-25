---
type: decisions
title: Projektets beslutninger
description: Find valget af Rust og Bevy, Danernes Krønike, Art Bible, den første ordre i introduktionen og de ni åbne spørgsmål.
tags: [decisions, scope, game-design, gdd, pdd]
verified:
  - by: openwiki/0.9.0
    at: 2026-12-25T12:31:30.260Z
sources:
  - id: openwiki-source-cd3209a93a43cf59d2b537ed
    resource: repo://gdd.json
  - id: openwiki-source-1c6643e6bc0dc2ea8ec9e104
    resource: repo://kilder/bredformat.md
  - id: openwiki-source-7c94a74015d086c2e8f510db
    resource: repo://kilder/danmarks-herredoemme.md
  - id: openwiki-source-44095ae6d037688f37347bc6
    resource: repo://kilder/grafik/opdrag.md
  - id: openwiki-source-bec5890fffbedb7284bfa8fa
    resource: repo://kilder/historie/laering.md
  - id: openwiki-source-5adc46c31b95bbcfaa351bf6
    resource: repo://kilder/kroenike/opdrag.md
  - id: openwiki-source-af12a583f8ac93fd46a67e01
    resource: repo://kilder/projektstart.md
  - id: openwiki-source-ab48d76ca5dd5cf874ea6b00
    resource: repo://kilder/regelgrundlag.md
  - id: openwiki-source-c9bf0161a2fcd913d987e5fe
    resource: repo://kilder/spilstart.md
  - id: openwiki-source-307e5a9dcfa84391ffccc83b
    resource: repo://kilder/teknologivalg.md
  - id: openwiki-source-5d59a3e6321c75b5b4ba25b2
    resource: repo://kontrol/kroenike.md
  - id: openwiki-source-7b7d0d441383d47f3ca27c71
    resource: repo://kontrol/spilleregler-1.md
  - id: openwiki-source-446a9a2c5dd63d1912373d1f
    resource: repo://kontrol/sydhavn.md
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
  - id: openwiki-source-7222d564eafd1b8ad662e60b
    resource: repo://sydhavn/proeve.md
generated: { by: "codex", at: "2026-12-25T12:31:30.260Z" }
---

# Projektets beslutninger

## Projektnavn

**Danernes Tidsalder** er projektets navn. Mikkel fastlagde det i [den første besked](../../kilder/projektstart.md#projektnavn) den 24. december 2026. **Danmarks Herredømme** er overskriften i [det fulde oplæg](../spil/vision.md). Det foreslår et strategispil i realtid fra vikingetid til renæssance.

[Kontrollér henvisningen til navnet][opslag]

## Arbejdsform

Mikkel valgte [OpenWiki, GDD og PDD](../../kilder/projektstart.md#arbejdsform) ved projektstarten.

- **OpenWiki** samler viden på tværs af kilder. [Kildenoter](../arbejdsgange/kilder.md) bevarer belæg og usikkerheder.
- **GDD** forbinder en aftalt handling med de afsnit, der forklarer den. Se [projektviden i grafen][viden].
- **PDD** beskriver før implementering, hvad vi skal kunne efterprøve, og hvilken fejl vi skal kunne opdage. Se [eksemplet med en brudt henvisning](../arbejdsgange/gdd-og-pdd.md#kontrol-af-en-henvisning).

## Grundlag for designet

Oplægget danner grundlag for projektets skitser og kontrolplaner. [Første spilbare version](../spil/prototype.md) afgrænser de ni foreslåede funktioner. [Kampen om Danmark](../spil/riget.md) samler idéerne til rigets udvikling. [Undersøgelsen af Age of Empires II](../research/udvikling.md) giver sammenligningsgrundlaget. [Det samlede oplæg](../spil/tre-spil.md) er videreført i [spilleregler 1](../spil/regler.md). Brug denne version som fælles grundlag for udvikling og sammenligning. Nye tal er valg til afprøvning. Bevar det hidtidige udfald ved en [regelændring](../../pdd/README.md#når-en-regel-faktisk-skal-ændres).

## Teknologivalg

Den 24. december 2026 valgte Mikkel **[Rust og Bevy](rust-og-bevy.md)** som fundament for Danernes Tidsalder. [Motorvalget][platform] er afgjort i GDD. [Kildenoten](../../kilder/teknologivalg.md) bevarer beslutningen. [Motorreglen](../../regler/rust-og-bevy.md) kræver, at den samme simulation kan køre med og uden grafik.

Browseren er fortsat en mulig udgivelsesplatform. En eventuel brug af Rune til brugerfladen er uafklaret. De åbne valg omkring spillets indhold vurderes hver for sig.

## Historie og læring

Den 24. december 2026 bad Mikkel om [grundig research i dansk historie](../../kilder/historie/laering.md#opdrag-og-afgrænsning) med et lærerigt og historisk korrekt spil som mål. Det gælder også, når spilleren får mulighed for at ændre et historisk udfald.

[De ti personer](../historie/personer.md) og [de syv danske mekanikker](../historie/riget.md) har nu kildenoter, der skelner mellem historiske oplysninger, fortolkninger, sagn og spillets egne valg. I [Danernes Krønike](../historie/kroenike.md) hører [de tolv opgaver](../historie/laering.md) til sammen med 24 nye opslag i seks emner.

Mikkel valgte [bogens navn og idé](../../kilder/kroenike/opdrag.md) den 24. december 2026. Afgørelsen er registreret som `decision.chronicle-v1-art-m86`. I [arbejdsversionen](../../regler/kroenike.md) kan man læse hele bogen fra start og se, hvilke opslag man selv har mødt i kampen. [Kampreglerne er uændrede](../../kontrol/kroenike.md). Valget omfatter hverken en bestemt læsealder, den grafiske udformning eller en faglig godkendelse.

## Grafik og Art Bible

[Mikkels opdrag](../../kilder/grafik/opdrag.md) er registreret som `decision.art-v1-m86`. [Art Biblen](../grafik/art-bible.md) samler det visuelle udtryk, [alle motiver](../grafik/katalog.md), [fremstilling](../grafik/produktion.md) og [prøver](../grafik/kontrol.md). Det er besluttet at have en fælles håndbog. Palet, kameramål og valget mellem billedark og direkte visning af modeller skal afprøves. En grafisk fortolkning af et bestemt sted er ikke i sig selv historisk dokumentation.

## Skærmformat

[Mikkel har valgt bredformat](../../kilder/bredformat.md) på pc, tablet og smartphone. I [prøven i Sydhavn](../arbejdsgange/sydhavn.md#spil-i-bredformat) venter spillet, hvis skærmen står på højkant. Den valgte bonde, byggearbejdet og en eventuel manuel pause bevares, når spilleren vender tilbage.

## Første spillerhandling

**Afgjort for introduktionen.** [Mikkel valgte M8.6](../../kilder/spilstart.md) den 25. december 2026. [Spørgsmålet i grafen][spørgsmål] er besvaret med `decision.first-action-m86`. I [Vejen til kronen](../arbejdsgange/vejen-til-kronen.md) er [den første handling][handling] at sende en ledig egen bonde i skoven. Åbn Fredericia, og tryk **Hug træ**. Bonden henter træ med det samme. Først efter fire felter og fem sekunders arbejde går lageret fra 36 til 38.

[Sydhavn](../../kontrol/sydhavn.md) har sin egen opstilling med 3 træ ved start og 5 ved første levering. Se [forløbet frem til den færdige færge](../../kontrol/spilleregler-1.md#et-forløb-fra-første-klik-til-færdig-færge). Du kan stadig selv vælge din første ordre i en fri kamp. Den formelle accept af den samlede implementering står åben.

## Andre åbne valg

De ni valg nedenfor gælder godkendelsen. Spillets beregninger i en given version skal stadig give ét bestemt resultat. Eksempelvis begynder [første udvalg](../../regler/spilleregler.md#02--start-kort-og-prøveforløb) med Harald, Svend, Absalon og Margrete. [Herskeroversigten](../../regler/spilleregler.md#13--herskere-og-vidundere) fordeler de otte oprindelige vidundere og tilføjer to fiktive.

| Emne | Hvad skal afklares? |
| --- | --- |
| Første kamp | [Omfang][scope], [fire herskere][roster] og [første kort][map]. |
| Økonomi og udvikling | [Varer og aflevering][economy], [aldersskift][ages] samt [viden og militær styrke][progression]. |
| Magt | [Erobring af byer][city], [veje til sejr][victory] og [fordeling af otte vidundere på ti herskere][wonder]. |

[Til forsiden](../quickstart.md)

[opslag]: ../../gdd-graph.md#gdd-node-action.check-reference
[viden]: ../../gdd-graph.md#gdd-node-component.knowledge
[spørgsmål]: ../../gdd-graph.md#gdd-question-question.first-action
[handling]: ../../gdd-graph.md#gdd-node-action.first-action

[roster]: ../../gdd-graph.md#gdd-question-question.roster
[platform]: ../../gdd-graph.md#gdd-question-question.platform
[map]: ../../gdd-graph.md#gdd-question-question.map
[economy]: ../../gdd-graph.md#gdd-question-question.economy
[city]: ../../gdd-graph.md#gdd-question-question.city
[victory]: ../../gdd-graph.md#gdd-question-question.victory
[ages]: ../../gdd-graph.md#gdd-question-question.ages
[wonder]: ../../gdd-graph.md#gdd-question-question.wonder
[progression]: ../../gdd-graph.md#gdd-question-question.progression
[scope]: ../../gdd-graph.md#gdd-question-question.scope
