---
type: workflow
title: Saml Danmark
description: Vælg et hjemsted, kryds bælterne og følg en kamp fra én by til atten på det spilbare Danmarkskort.
tags: [gameplay, map, history, rust, bevy, browser]
verified:
  - by: openwiki/0.9.0
    at: 2026-12-25T12:31:30.260Z
sources:
  - id: openwiki-source-b1543105bd7c869c661dbe64
    resource: repo://kontrol/danmarkskort.md
  - id: openwiki-source-23775c3de52f3ab95a13cb8b
    resource: repo://README.md
  - id: openwiki-source-1bc3253f5f89690904ad6468
    resource: repo://regler/spilleregler.md
  - id: openwiki-source-b59f521d9476b0538e854b50
    resource: repo://riget/assets/README.md
  - id: openwiki-source-1cdeb6d68b901c9169e7789a
    resource: repo://riget/byg.py
  - id: openwiki-source-1abe71b71ebb5fab8b155f83
    resource: repo://riget/geografi.py
  - id: openwiki-source-e0aa4237b9801aae6ea1e85c
    resource: repo://riget/kampen-om-kronen.md
  - id: openwiki-source-0c88e48658bf2c25d00dd4f6
    resource: repo://riget/README.md
  - id: openwiki-source-e93cede923bc824546ee5022
    resource: repo://riget/slaget-ved-vadet.md
  - id: openwiki-source-925dab8374035f68829349ff
    resource: repo://riget/src/kort.rs
  - id: openwiki-source-c8ce7c7b650bedf6db96bd64
    resource: repo://riget/src/lib.rs
  - id: openwiki-source-b6e2a41cbab28b69240df7c5
    resource: repo://riget/src/tests.rs
  - id: openwiki-source-954ce0ad995caeece9754157
    resource: repo://riget/src/vad/felttog/by.rs
  - id: openwiki-source-1ce11410863687d308b7c855
    resource: repo://riget/src/vad/felttog/rivaler/tests.rs
  - id: openwiki-source-70c00174bbf5d40340faa18a
    resource: repo://riget/src/vad/felttog/tests.rs
  - id: openwiki-source-ec9063af2c532484603988e7
    resource: repo://riget/tests/browser.cjs
  - id: openwiki-source-6111479a03fbbfe8d32d6aa5
    resource: repo://riget/viden-og-magt.md
  - id: openwiki-source-7bf3fda34708be8ec2c8d98d
    resource: repo://riget/web/spil.js
generated: { by: "codex", at: "2026-12-25T12:31:30.260Z" }
---

# Saml Danmark

[Spil, byg og test](../../riget/README.md) · [Krav og modprøver](../../riget/proeve.md) · [Spilkontrol](../../kontrol/danmarkskort.md) · [Kortets kilder](../../riget/assets/README.md)

Åbn `Danernes-Tidsalder.html` i en browser i bredformat, og vælg **Andre spil → Saml Danmark**. Gå efter alle **18 byer**. Du begynder som Harald Blåtand i Jelling. Under **Menu → Ny kamp** kan du vælge mellem ti hjemsteder. Det valg starter forfra. Lukker eller genindlæser du filen, går felttoget tabt.

## Prøv to veje fra Aarhus

Vælg **Hent træ**, bestil to øksekrigere med **Hverv**, og tryk på **Mod Aarhus**, når de er klar. Hæren bruger 4 mad til et angreb. Efter kampen mod vagten og værnet skal du holde torvet med overtal og mad i 45 sekunder. En blå fane viser, at byen er din.

- **Mod Randers** kan du gå ad landevejen. Vælger du Aalborg som et fjernere mål ad landvejen, standser hæren først ved Randers, hvis byen stadig er neutral.
- **Mod Helsingør** kan du sejle direkte over Kattegat. Har du tre soldater, skal der være to færger til dem og en tredje til maden. Manglende færger bygges i afgangshavnen. Vælg lageret for at se, hvor dine skibe ligger.

Tryk på rejsetiden i sidepanelet for at sammenligne land, sø og kombinerede ruter. De 15 landveje og 11 søruter følger [Spilleregler 1](../spil/regler.md). Kun forbindelserne i [rutenettet](../../riget/src/kort.rs) giver adgang til andre byer.

## Tre overfarter

| Sted | Valg |
| --- | --- |
| Lillebælt | Mellem Fredericia og Middelfart skifter søvejen til fodvej ved 08:20 og tilbage ved 09:40 i hver ti minutters periode. Lige langt fra begge bredder kommer du tilbage til afgangsstedet. |
| Storebælt | Nyborg og Korsør har åbent vand året rundt. Sejlturen tager ti sekunder. |
| Bornholm | Kom fra København eller Vordingborg. Sejladsen til Rønne tager 24 sekunder. Ingen landvej fører derover. |

## Stederne gennem tiden

Vælg en by på kortet eller fra **Byliste**, og tryk på bogen i sidepanelet. Her kan du læse om stedet i fire tidsaldre. Prøv [Kolding](../../kilder/kroenike/byer.md#hvor-gammelt-er-koldinghus) for at se to forskellige dateringer. De 72 korte tekster ligger i spillet. De bagvedliggende netkilder kræver forbindelse.

Nutidige kyster og stedkoordinater er forenklet af hensyn til kortets læsbarhed. Et sted på kortet kan være ældre end den by, tegnet viser. Læs om [byer og landskab](../historie/byer.md) og [Danernes Krønike](../historie/kroenike.md).

## Hvad er prøvet?

[Bevy-simulationen](../../riget/src/lib.rs) kunne samle landet fra alle ti hjemsteder. [Browserprøven](../../riget/tests/browser.cjs) vandt fra Jelling i Chromium, Firefox og WebKit. Den afprøvede også skærmskift og berøring i simulerede telefon- og tabletformater. Betjening på fysiske enheder og balancen mellem startstederne mangler at blive vurderet.

I **Saml Danmark** fører du én felthær mod neutrale byvagter. Handelsstræk er markeret. Øvelsen har ingen handelssejr eller herskerbonusser. Du kan vælge [Hold Helsingør](helsingoer.md) i menuen for at møde en aktiv modstander. Danmarkskortet venter imens, og slaget slutter, når du går tilbage.

Vælg [Rivaliserende kongeriger](viden-og-magt.md) på startskærmen, hvis du vil bruge samme rutenet med to hære, en spejder og tre aktive rivaler. Der kan du også gemme kampen. I [Kampen om kronen](kampen-om-kronen.md) får de tre gule handelsruter en opgave. Sælg sild på alle tre, stil pant og gennemfør tre nye salg inden fristen for at vinde gennem handel.

I [Slaget ved vadet](slaget-ved-vadet.md) vælger du i stedet de enkelte bønder og soldater på en lokal bane med to overgange. Du starter slaget fra spilvalget.

I [Felttoget om Fyn](felttoget-om-fyn.md) begynder du i Fredericia på samme Danmarkskort. En ordre til Nyborg standser ved Middelfart, hvis byen stadig er fremmed. Her åbner slagmarken med dine egne soldater. Resultatet ændrer byen og hæren på kortet.

I [Striden om Lillebælt](striden-om-lillebaelt.md) kan en rival bruge rutenettet til at angribe dig. Følg Asgers march mod Kolding eller Sigrids sejlads til Fredericia. Et varsel giver dig tid til at flytte hæren mellem dine byer.

[Til forsiden](../quickstart.md) · [Fra skov til skib](sydhavn.md) · [GDD med PDD](gdd-og-pdd.md)
