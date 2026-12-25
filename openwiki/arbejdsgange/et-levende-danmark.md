---
type: workflow
title: Et levende Danmark
description: Prøv den danske rådgiver, stil ordrer i kø under pausen og efterprøv indlæsning og forsørgelse i Lillebælt.
tags: [gameplay, rts, rust, bevy, browser]
verified:
  - by: openwiki/0.9.0
    at: 2026-12-25T12:31:30.260Z
sources:
  - id: openwiki-source-45bbc8c4232b6184811bc351
    resource: repo://regler/audio-bible.md
  - id: openwiki-source-e84186ea7c2217f4a9f27374
    resource: repo://riget/et-levende-danmark.md
  - id: openwiki-source-7843909290fb5ff18e03577a
    resource: repo://riget/src/vad/felttog/mod.rs
  - id: openwiki-source-dd8e349270685b50a370653a
    resource: repo://riget/src/vad/felttog/rivaler/forsyning.rs
  - id: openwiki-source-9d5654750b59ea15e864a929
    resource: repo://riget/tests/levende.cjs
  - id: openwiki-source-3b6996f10860654620ae20e7
    resource: repo://riget/vejen-til-kronen.md
  - id: openwiki-source-6360c376b83e80134d64225c
    resource: repo://riget/web/eng.js
  - id: openwiki-source-090e129016a8c56e388a6104
    resource: repo://riget/web/liv.js
  - id: openwiki-source-e8e61ed2420e2bdf0bcb0baa
    resource: repo://udvikling/m85/README.md
generated: { by: "codex", at: "2026-12-25T12:31:30.260Z" }
---

# Et levende Danmark

M8.5 bygger videre på [Striden om Lillebælt](striden-om-lillebaelt.md). Åbn **Danernes-Tidsalder.html** i bredformat, og vælg **Spil nu** på [den nye startskærm](vejen-til-kronen.md). [Spillervejledningen](../../riget/et-levende-danmark.md) viser, hvordan man kommer direkte til scenerne fra spillepakken.

## Tre steder at lytte

- Gå til **Fredericia**, send en bonde hen til træet, og følg hugget. Brug **Stop**. Slaget og arbejdet standser sammen.
- Åbn `M85-Horn.json` og fortsæt. Tre spilsekunder senere kommer horn og rådgiver. Åbn i stedet `M85-Varsel.json` for at se den allerede kendte fare uden gentaget signal.
- I `M85-Forsvar.json` kan du vælge **Forsvar torvet** i pause og derefter fortsætte. Følg skjoldet, den spændte buestreng og bæreren med 4-tallet. Variér billedhastigheden og lydvalgene. Kolding kan stadig holde stand ved sekund 187.

**Menu → Lyd og bevægelse** lader dig ændre miljø, effekter, varsler og rådgiver hver for sig. Reduceret bevægelse forenkler visningen. Varslerne står også på skrift. Se [Audio Bible](../../regler/audio-bible.md) om replikker, arbejdsstillinger og prøver. Lydene og den fiktive danske rådgiver er skabt til spillet.

## Hvad sker der med en gammel stilling?

Den gamle log afspilles efter datidens regler frem til det gemte sekund. Fremtidige hele minutter afregnes for alle rigets folk, også på rejse. I `M8-minut.json` falder maden fra 48 til 45 ved 01:00, både i Fredericia og på march mod Kolding. En planlagt ordre koster først noget, når spillet fortsætter og ordren godkendes. Kun udførte ordrer kan genafspilles.

I `M8-pil.json` ved 02:59 bevares den afgjorte træffer i simulationen. En gammel pil tegnes og høres ikke igen. En ny pil kræver syn til begge felter. Tidsinddeling, lyd og tegninger må aldrig give ekstra skade, varer eller information om skjulte krigere.

[Se mål og modprøver](../../riget/maal-m85.md) · [GDD og PDD](../../udvikling/m85/README.md) · [Felttoget om Fyn](felttoget-om-fyn.md) · [Til starten](../quickstart.md)
