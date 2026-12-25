---
type: workflow
title: Felttoget om Fyn
description: Før en hær fra Fredericia til tre fynske byer. Se, hvad der sker med folk, forsyninger og bygninger, når Danmarkskortet åbner et slag.
tags: [gameplay, rts, campaign, rust, bevy, browser]
verified:
  - by: openwiki/0.9.0
    at: 2026-12-25T12:31:30.260Z
sources:
  - id: openwiki-source-33ed6478c64ea09396d61547
    resource: repo://kontrol/felttoget-om-fyn.md
  - id: openwiki-source-b280dfd742ed457e5d830799
    resource: repo://riget/felttoget-om-fyn.md
  - id: openwiki-source-954ce0ad995caeece9754157
    resource: repo://riget/src/vad/felttog/by.rs
  - id: openwiki-source-7843909290fb5ff18e03577a
    resource: repo://riget/src/vad/felttog/mod.rs
  - id: openwiki-source-dd8e349270685b50a370653a
    resource: repo://riget/src/vad/felttog/rivaler/forsyning.rs
  - id: openwiki-source-70c00174bbf5d40340faa18a
    resource: repo://riget/src/vad/felttog/tests.rs
  - id: openwiki-source-3b6996f10860654620ae20e7
    resource: repo://riget/vejen-til-kronen.md
  - id: openwiki-source-fe37b3b26e9e2f002b2a1b6a
    resource: repo://riget/web/fyn.js
  - id: openwiki-source-30bb9c1231b9d51437b47f2e
    resource: repo://riget/web/magt.js
generated: { by: "codex", at: "2026-12-25T12:31:30.260Z" }
---

# Felttoget om Fyn

[Spil, byg og test](../../riget/felttoget-om-fyn.md) · [Mål før kode](../../riget/maal-m7.md) · [Plan med GDD 2.5.0](../../udvikling/m7/README.md) · [Kontrolresultater](../../kontrol/felttoget-om-fyn.md)

Vælg **Andre spil → Felttoget om Fyn** på [startskærmen](vejen-til-kronen.md). Tag Middelfart, Odense og Nyborg inden en spiltime. Åbn Fredericia, og find vagtstuen under **Folk**. Hverv to øksekrigere, og gå **Til kortet**. Når de er klar, kan du sætte kurs mod Middelfart. Med seks soldater skal du bruge fire færger. Værftet bygger den sidste for 10 træ.

## Fra landsbyen til torvet

Første fremmede by på ruten standser rejsen. Ved ankomst har hæren betalt 4 mad. Én af dine øksekrigere bærer portionen. Vælg **Før hæren** og **Tag Middelfart**. Lad eventuelt en soldat bevogte langhuset. Nedkæmp byens forsvarere, bryd værnet og hold overtal af øksekrigere ved det forsynede torv i 45 sekunder. Ved lige styrke nulstilles uret. Mangel på mad sætter det på pause.

| Hændelse | Konsekvens på Danmarkskortet |
| --- | --- |
| Byen falder | Den bliver din base. Soldaterne rejser videre med deres aktuelle liv. I den gamle by står stadig dine bygninger, bønder og tårnvagter. |
| Tilbagetog eller ti minutter uden sejr | De overlevende og færgerne kommer hjem. Du har stadig brugt varerne. Værnet beholder sin skade. Du kan forsøge igen. |
| Det aktive langhus falder, eller spiltimen udløber | Du taber felttoget. |

Læs mere om [ruter og vinter](danmarkskortet.md) og om [ordrerne på den lokale bane](slaget-ved-vadet.md). Felttoget er fri fiktion. Tryk på målbyens billede for at læse [Danernes Krønike](../historie/kroenike.md). De historiske kilder beskriver stederne. De fælles slagmarker og startopstillingen er spilvalg.

## Ét forløb med to udsnit

[Felttoget i Rust](../../riget/src/vad/felttog/mod.rs) vælger, hvad Bevy skal afvikle i det næste spilsekund. Under rejse kører rute og værft. Ellers arbejder den aktive landsby, også mens du ser kortet. Når slaget åbner, er afgangsbyen stadig bagland. [Byovergangen](../../riget/src/vad/felttog/by.rs) flytter de mobile personer og lageret eller sender dem tilbage. Først derefter kommer beretningen. En ny kvittering kan ikke fordele de samme varer eller soldater igen.

**Menu → Gem felttog** bruger en særskilt plads. **Hent kopi** giver en fil med regelversion, tid og godkendte ordrer. Ved indlæsning genskaber spillet kampen frem til det gemte sekund. Et ugyldigt forløb må ikke erstatte det åbne spil.

Siden [Et levende Danmark](et-levende-danmark.md) spiser alle folk i riget ved hvert minutskifte, også når værftet arbejder eller hæren sejler. En gammel fil beholder sit regnskab til og med det gemte sekund.

## Sådan efterprøves forbindelsen

[Rust-prøverne](../../riget/src/vad/felttog/tests.rs) sammenholder blandt andet en genindlæst kamp med originalen sekund for sekund. [Browserprøven](../../riget/tests/fyn.cjs) tager de tre byer efter 01:43, 03:24 og 05:03 med syv overlevende. En anden gennemspilning slutter med tab af langhuset. Fire bredformater er afprøvet i tre browsere. Berøring er simuleret. Se [GDD med PDD](gdd-og-pdd.md) for forskellen på udførte prøver og formel evidens.

Vælg [Striden om Lillebælt](striden-om-lillebaelt.md), hvis du også vil forsvare dit eget torv mod en hær, som en rival har uddannet. De to kampagner har hver sin gemmeplads.

[Til forsiden](../quickstart.md) · [Kampen om kronen](kampen-om-kronen.md) · [Spilleregler](../spil/regler.md)
