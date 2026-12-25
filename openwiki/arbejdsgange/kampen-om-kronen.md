---
type: workflow
title: Kampen om kronen
description: Vælg en hersker, læs rivalernes varsler, og vind et kongevalg, sælg sild eller hold fire nøglebyer i M5.
tags: [gameplay, rts, rust, bevy, browser]
verified:
  - by: openwiki/0.9.0
    at: 2026-12-25T12:38:32.945Z
sources:
  - id: openwiki-source-5b614f54db952f39f1d75d9d
    resource: repo://kontrol/kampen-om-kronen.md
  - id: openwiki-source-e0aa4237b9801aae6ea1e85c
    resource: repo://riget/kampen-om-kronen.md
  - id: openwiki-source-87deb2d8dc56fd2f6c871c23
    resource: repo://riget/src/magt/krone/aftaler.rs
  - id: openwiki-source-da3d9797ca70c6d59e6b9cc7
    resource: repo://riget/src/magt/krone/byliv.rs
  - id: openwiki-source-7cb6f3a009bea18558074597
    resource: repo://riget/src/magt/krone/handel.rs
  - id: openwiki-source-cbaacf0a6150ee3bb0aa8aef
    resource: repo://riget/src/magt/krone/mod.rs
  - id: openwiki-source-440d7998f4b2aa6075633e85
    resource: repo://riget/src/magt/mod.rs
  - id: openwiki-source-3aca3a7e5de69d8aab17eca7
    resource: repo://riget/tests/krone.cjs
  - id: openwiki-source-30bb9c1231b9d51437b47f2e
    resource: repo://riget/web/magt.js
generated: { by: "codex", at: "2026-12-25T12:38:32.945Z" }
---

# Kampen om kronen

[Spillevejledning og bygning](../../riget/kampen-om-kronen.md) · [Mål og modprøver](../../riget/maal-m5.md) · [Målte resultater](../../kontrol/kampen-om-kronen.md)

På [startskærmen](vejen-til-kronen.md) vælger du **Andre spil → Kampen om kronen** i `Danernes-Tidsalder.html` i bredformat. Harald begynder i Jelling, Svend i Roskilde, Absalon i København og Margrete i Ringsted. Du har én af kortets 18 byer. De tre andre herskere kan vinde efter de samme regler som dig. Mødet mellem herskerne er alternativ historie. Brug [Krøniken](../historie/kroenike.md) til at undersøge, hvornår stederne og personerne hører til.

## Sådan vinder du uden at erobre Helsingør

**Med Margrete** kan du lade hæren blive i Ringsted. Åbn **Kronrådet → Aftaler**, og tilbyd alle tre fred. Send hjælp til Aalborg og Roskilde under **Tinget**. Luk rådet, og lad buddene gå ud og hjem. Efter 24 sekunder kan du sende en af dem til Helsingør. Leveringen af 4 mad kan give dig den tredje stemme. Indkald til valg, og kontrollér udløbstiderne.

**Med Absalon** kan du tilbyde Svend fred, bygge fiskeri og sende de fire sild fra dit startlager ud ad to omgange i samme sekund. Sælg fra Aarhus og København. Brug næste fangst fra Nyborg. Stil 40 sølv i pant, når de tre salg er registreret. Forsvar ruten mellem Aarhus og Fredericia, og sælg igen fra alle tre havne.

Den enkelte færge skal ud og hjem. Det koster 1 sølv at leje et afsenderleje. Få en handelsaftale efter fred, hvis en rival ejer en af havnene. På ruten til Helsingør kan byens hersker modtage 2 sølv i told. Når en færge venter med last, kan du forsøge at åbne kajen eller kalde skibet hjem. Usolgte sild kommer først tilbage ved hjemkomst.

## Hvad siger varslet?

Tryk på varslet på kortet for at se, hvad du stadig kan gøre. Under **Kronen** kan du sammenligne samtidige krav. Uret står stille i rådet.

| En rival vil vinde ved at … | Følg de næste 90 sekunder |
| --- | --- |
| holde fire nøglebyer | Tag en by, så rivalen kommer ned på tre eller færre. Det nulstiller forsøget. Det kræver overtal og proviant på torvet. |
| gentage de tre salg | Se efter det manglende salg til Fredericia, Korsør eller Helsingør. Skab overtal med vagtskibe på ruten. Ved lige styrke er havnen åben. Hvis et salg mangler ved udløbet, mister rivalen pantet. |
| vinde et kongevalg | Find kandidatens støttebyer. Tilsagn kan bortfalde under angreb og ved udløb. Rivalen kan nå at genvinde flertallet. Kun gyldige tilsagn ved optællingen tæller. |

**Prøv selv som Harald.** Send en bonde i skoven. Når Absalon stiller pant, så se efter ruten fra Nyborg. I [browserprøven](../../riget/tests/krone.cjs) vandt Absalon efter 150 sekunder, hvis Harald lod stå til. Fire vagtskibe bestilt ved sekund 70, 89, 108 og 127 afskar køberen i Korsør. Det fjernede én trussel. Margrete havde stadig tre stemmer og 25 sekunder til optællingen.

## Hvad må hjælpen koste?

To udsendinge kan være væk ad gangen. De høster ingen mad under turen. Aalborg, Roskilde og Helsingør beder om mad, København beder om sild, og Odense vil have øl. Opgaven tillader turen fra nabobyen. Den første gyldige levering vinder den ledige stemme. Støtten varer 150 sekunder, for Margrete 180. Byens ejer og dens kandidat kan være to forskellige personer.

I tidlig middelalder kan et bryggeri lave en øl af to mad. Øllet kan også dæmpe uro i en af dine egne byer. Ved høj skat og mindst fire uro har du 30 sekunder til at sænke skatten eller holde fest, før der udbryder oprør. Brug **Lager** til at skelne mellem ledige og bundne varer.

## Fortsæt en kamp

**Menu → Gem kamp** deler en lokal plads med [M3 og M4](viden-og-magt.md). **Hent kopi** giver en fil, du kan åbne med **Åbn spilfil**. Brug **Fortsæt spillet**, når du er klar. De tre nye eksempler og de to tidligere gemte kampe kunne alle åbnes og vindes i Chromium.

De tre sejre er prøvet i Chromium, Firefox og WebKit. Skærmstørrelser og berøring er simuleret. Vi mangler afprøvning på fysiske enheder og en vurdering af balancen. M5 har tre kontrakter, en enkel blokade, fred, handel og første aldersskift. Den fulde [regelmodel](../spil/regler.md) beskriver yderligere udvikling. Samlet formel accept er åben.

[Til forsiden](../quickstart.md) · [Øv dig på Danmarkskortet](danmarkskortet.md) · [GDD og PDD](gdd-og-pdd.md)
