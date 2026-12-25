---
type: concept
title: Art Bible
description: Fra det første træ i Sydhavn til katalog, produktion og visuel kontrol af Danernes Tidsalder.
tags: [art, assets, grafik, bevy, historie]
verified:
  - by: openwiki/0.9.0
    at: 2026-12-25T12:31:30.260Z
sources:
  - id: openwiki-source-cd3209a93a43cf59d2b537ed
    resource: repo://gdd.json
  - id: openwiki-source-060d4a68d204f21206928c9a
    resource: repo://grafik/proever/README.md
  - id: openwiki-source-44095ae6d037688f37347bc6
    resource: repo://kilder/grafik/opdrag.md
  - id: openwiki-source-129e6280c8a175e6eea47118
    resource: repo://kontrol/grafik.md
  - id: openwiki-source-83680312d54ab5f31aeecf12
    resource: repo://records.json
  - id: openwiki-source-5adfdd4c485080c08b4e4bfd
    resource: repo://regler/art-bible.md
  - id: openwiki-source-63aa5933ca7d1e604923a15c
    resource: repo://regler/grafik/handlinger.md
  - id: openwiki-source-7bc8d966880ff306e1e0754b
    resource: repo://regler/grafik/katalog.md
  - id: openwiki-source-f737864619ed013427608e65
    resource: repo://regler/vejen-til-kronen.md
  - id: openwiki-source-5614d36ed3019266af55b5ea
    resource: repo://tests/test_vision.py
generated: { by: "codex", at: "2026-12-25T12:31:30.260Z" }
---

# Art Bible

[Alle 210 motivfamilier](katalog.md) · [122 handlinger](handlinger.md) · [Fremstilling](produktion.md) · [Prøver](kontrol.md) · [Hele stilguiden](../../regler/art-bible.md)

## Fra skov til skib

I Sydhavn skal spillet kunne besvare et lille spørgsmål. Har jeg træ nok til en færge, og er havnen klar? Start med den samme kyst vist tre gange. Vis en ledig grund, en byggeplads med fritstående pæle og en færdig havn med sammenhængende dæk. Vis derefter, at det stadig kan være for dyrt at bygge færgen.

| Sekund | Hvad bør spilleren kunne aflæse? |
| ---: | --- |
| 0–9 | Bonden går og arbejder. Der står 3 træ, indtil første levering giver 5. |
| 28–29 | Ved 11 træ mangler der ét. Efter næste levering og betaling står der 1. Fundamentet er synligt. |
| 41 | Havnen er klar. De 5 træ på lager rækker endnu ikke til færgen. |
| 53–54 | Ved 9 træ afvises købet. Ved næste levering kan 10 af 11 træ betales. Nu vises én færge i kø. |
| 64 | En færdig færge ved kajen, 1 træ på lager og 40 tilbage i skoven. |

[Forløbet som prøve](kontrol.md) indeholder separate forsøg for de to tidlige køb. [Første spilbare version](../spil/prototype.md) beskriver resten af spillet. I [M8.6](../arbejdsgange/vejen-til-kronen.md) er første ordre i introduktionen at hente træ i Fredericia. Her går lageret fra 36 til 38.

![De seks varetegn fra den første prøve](../../kilder/grafik/DT-Ressourcer.png)

## Hvad får det til at ligne Danmark?

I den første stilprøve står varmt træ, strå og tegl mod lave græskyster og dybt vand. På lang afstand skal man læse et lavt tag, et fremskudt dæk eller en stævn. Reb og plankesamlinger må vente til man zoomer ind. Sammenlign [palet og spillertegn](../../regler/art-bible.md#billedsprog-og-læsbarhed) foran skov, vand og sne i gråtoner.

Prøv et fast, skråt kamera med en hjælperude på 128 × 64 billedpunkter ved normal zoom. Brug fodsål, grund eller vandlinje som holdepunkt. [Kamerareglen](../../regler/art-bible.md#kamera-og-placering) siger hvordan overlappende mål vælges. Et tag må gerne skjule en del af gaden, men spilleren skal stadig kunne vælge sin bonde.

## Fire aldre på samme sted

| Spilalder | Beslutning ved tegnebordet |
| --- | --- |
| Vikingetid | Kig efter den lave husryg og brede forskel på fragtskib og krigsskib. |
| Tidlig middelalder | Vis handelsbod og træborg. Se efter kilder til den lokale kirkes første fase. |
| Højmiddelalder | Prøv murværk og høj port. Et bestemt tårn kræver belæg fra den pågældende tid. |
| Renæssance | Brug gavle, batterier og kanonporte. Ældre gårde kan blive stående. |

Gå fra [stedlisten](../historie/byer.md) til [byggefaserne](../historie/byggeri.md). Skeln mellem fund, rekonstruktion, symbol og alternativ historie. I [Danernes Krønike](../historie/kroenike.md) har hvert opslag et første motiv og en forklaring, som kommer frem efter spillerens valg.

## Det har vi at bygge videre på

![Den første anløbsbro med træværk og fortøjning](../../kilder/grafik/DT-Anloebsbro.png)

De [redigerbare prøver](../../grafik/proever/README.md) indeholder seks varetegn og en anløbsbro. Introen i M8.6 bruger [kameraet langs broen](../../riget/intro/README.md), den danske fortæller og spillets eget kort. Broen er en del af B04 og D08. Hele havnen kræver også landfæste, arbejde, adgang og tilstandstegn. [Begynd en bestilling](produktion.md) med de lag, der mangler.

[Mikkels opdrag](../../kilder/grafik/opdrag.md) gælder håndbogen og dens sammenhæng med [GDD og PDD](../arbejdsgange/gdd-og-pdd.md). Den visuelle retning er en arbejdsudgave. Hver variant skal gennem sin egen prøve i [Rust og Bevy](../projekt/rust-og-bevy.md).
