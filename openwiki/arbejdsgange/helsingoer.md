---
type: workflow
title: Hold Helsingør
description: Vælg landgang eller vadested, forstå belejringsuret og efterprøv anden spilbare prøve i Rust og browseren.
tags: [gameplay, rts, rust, bevy, browser, testing]
verified:
  - by: openwiki/0.9.0
    at: 2026-12-24T23:49:52.112Z
sources:
  - id: openwiki-source-f753232ccef2b139a5319ea1
    resource: repo://helsingoer/README.md
  - id: openwiki-source-bf99648630326b1b0eec5f60
    resource: repo://helsingoer/src/sekund.rs
  - id: openwiki-source-3bb5758489a35890e1a96ae4
    resource: repo://helsingoer/tests/browser.cjs
  - id: openwiki-source-2a4e6a02bef0d23260863cdb
    resource: repo://helsingoer/web/spil.js
  - id: openwiki-source-0e4154aaf7769ff671098af9
    resource: repo://kontrol/helsingoer.md
generated: { by: "codex", at: "2026-12-24T23:46:52.555Z" }
---

# Hold Helsingør

**Du vinder først, når købmanden betaler dig.** Byen kan have skiftet ejer, mens kampen fortsætter. Åbn `Hold-Helsingoer.html` i bredformat, eller følg [byggevejledningen](../../helsingoer/README.md#byg-fra-projektroden). Den første gyldige ordre starter kampen mod computeren. I højformat og kvadratiske vinduer står uret stille.

## Vælg en vej

| Vej | Første ordrer | Risiko |
| --- | --- | --- |
| Vadet | Hverv to øksekrigere og to musketerer under Hær. Brug Spejd. Når alle fem er klar, vælg Ryk frem. | Én øksekriger bærer fire mad. Falder bæreren før levering, må du sende mere. |
| Sundet | Flyt en bonde til skoven. Byg to vagtskibe og send dem mod kajen. Sæt øksekrigere i land, og brug den hjemvendte færge til mad. | Fjendens vagtskibe kan blokere kajen. To soldater og fire mad kræver hver sin tur. |

[Læs de præcise ordrer](../../helsingoer/README.md#den-første-kamp) eller begynd med [Fra skov til skib](sydhavn.md), hvis du vil øve produktionen. I Helsingør kan du trykke på lageret for at se køer og aflyse køb. Du får prisen igen, hvis arbejdet endnu ikke er begyndt.

## Når uret står stille

- **Værnet står.** Brug musketerer eller vagtskibe til at støtte øksekrigerne. Ved vadet ser spejderen, hvem der holder byen.
- **Uret er faldet til nul.** Kun øksekrigere tæller som fodfolk i prøven. Har begge sider lige mange ved torvet, forsvinder den optjente tid.
- **Uret står på 44.** Med overtal og uden proviant beholder du tiden. Send fire mad med færgen. Portionen kan bruges i samme sekund, den bliver losset.
- **Byen er din.** Sørg for mindst lige så mange vagtskibe som modstanderen ved kajen. Den neutrale købmand forsøger passage hvert 30. sekund. Et salg af sild til handelsbyen betaler seks sølv og opfylder aldrig toldmålet.

Ved [sekund 600](../../kontrol/helsingoer.md#sidste-sekund) afgøres ejerskiftet før betalingen og betalingen før fristen. Efter kampen kan du åbne [Danernes Krønike](../historie/kroenike.md) og prøve [H08 om de to årstal](../../kilder/historie/laering.md#h08-hvornår-begyndte-tolden). Kort, slag og toldsats er designvalg.

## Efterprøv en ændring

[Prøveplanen](../../helsingoer/proeve.md) forbinder [spillereglerne](../spil/regler.md) med konkrete modprøver. Bevy-kernen behandler et sekund ad gangen. Den filtrerer oplysninger om fjenden før visning, så kort og minikort får samme udsyn. [Kør Rust og browserprøven](../../helsingoer/README.md#efterprøv-kampen) med `SPOR` for at sammenligne spillerens observationer ved start og efter hvert sekund på landvejen.

[Spilkontrollen](../../kontrol/helsingoer.md) skelner mellem lokale resultater og åbne opgaver. Berøring og rotation er afprøvet i simulerede skærmstørrelser. Fysisk spiltest og samlet accept står åbne. Forskning, det fulde Danmarkskort og flere spillere ligger uden for denne kamp.
