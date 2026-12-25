---
type: workflow
title: Vejen til kronen
description: Vælg intro eller fri kamp ved Lillebælt, øv træindsamling, hvervning og forsvar, og vend sikkert tilbage til din gemning.
tags: [gameplay, tutorial, audio, animation, rust, bevy]
verified:
  - by: openwiki/0.9.0
    at: 2026-12-25T12:31:30.260Z
sources:
  - id: openwiki-source-cd3209a93a43cf59d2b537ed
    resource: repo://gdd.json
  - id: openwiki-source-d563a9c2d0fb8ab4e05c2cfc
    resource: repo://kontrol/vejen-til-kronen.md
  - id: openwiki-source-83680312d54ab5f31aeecf12
    resource: repo://records.json
  - id: openwiki-source-f737864619ed013427608e65
    resource: repo://regler/vejen-til-kronen.md
  - id: openwiki-source-7146e6619f64a2f1c03bd00a
    resource: repo://riget/intro/fortaelling.txt
  - id: openwiki-source-f5670c27b7b5ebfb52801826
    resource: repo://riget/intro/README.md
  - id: openwiki-source-a2989b3b09998e334adfd309
    resource: repo://riget/tests/startfejl.cjs
  - id: openwiki-source-3b6996f10860654620ae20e7
    resource: repo://riget/vejen-til-kronen.md
  - id: openwiki-source-fe37b3b26e9e2f002b2a1b6a
    resource: repo://riget/web/fyn.js
  - id: openwiki-source-a48bf94f2389cd228bed4804
    resource: repo://riget/web/oevelser.js
  - id: openwiki-source-3299a711bc20b346ccc38eec
    resource: repo://riget/web/start.js
  - id: openwiki-source-1abb5d7253a67265040db918
    resource: repo://udvikling/m86/intro.json
  - id: openwiki-source-06d9d24afd056a0d2813bc2e
    resource: repo://udvikling/m86/README.md
generated: { by: "codex", at: "2026-12-25T12:31:30.260Z" }
---

# Vejen til kronen

Åbn **Danernes-Tidsalder.html** i bredformat. **Se intro og begynd** fører fra kysten til den første øvelse. **Lær at spille** går direkte til alle tre øvelser. Hvis du allerede kender spillet, går **Spil nu** til et nyt [felttog ved Lillebælt](striden-om-lillebaelt.md).

**Fortsæt** står øverst, når der ligger en gyldig lokal gemning af Lillebælt. Den åbner på pause ved den viste tid. Vælg **Åbn spilfil** for en gemt JSON fra en anden udgave. Find de tidligere kampformer under **Andre spil**. [Spillevejledningen](../../riget/vejen-til-kronen.md) forklarer også, hvordan du flytter en gemning mellem enheder.

## Hvem vogter Kolding?

Den 18 sekunder lange film bruger en kameratur langs anløbsbroen fra SolidCraft og tre steder på spillets eget Danmarkskort. Fortælleren spørger, hvem der vogter Kolding, når hæren sejler mod Middelfart. Det er dit strategiske dilemma i et opdigtet felttog. De enkelte byers historie finder du i Krøniken.

[Dansk tale med ElevenLabs v4](../../riget/intro/README.md) bruger tre Audio Tags. Instruktionerne er udeladt fra underteksterne. Vælg **CC** for tekst og **Lyd og bevægelse** for lydstyrke og et roligt billede. Filmen har sit eget ur. **Spring over** stopper talen og går til samme øvelse. [Rådgiveren og hornet](et-levende-danmark.md) hører til varsler fra kampmotoren.

## Hvad får øvelsen til at gå videre?

| Øvelse | Gør dette | Se efter |
| --- | --- | --- |
| Hent træ | Åbn Fredericia, og giv den valgte bonde ordren **Hug træ**. | Efter fire felter og fem arbejdssekunder går lageret fra 36 til 38. Hvis du stopper ham, skal den samme bonde levere. |
| Hverv en kriger | Vælg **Folk → Vagtstue**. Sæt uret på pause og bestil en øksekriger. | Planen kan ryddes. Først ved fortsættelse betaler du to træ og seks mad. Vent ti spilsekunder på krigeren. |
| Forsvar Kolding | Brug varslet til at finde Kolding. Flyt hæren, vælg **Marchér**, før forsvaret og saml hæren ved torvet. | I den prøvede rute kom varslet ved sekund 81. Forsvaret begyndte ved 117. Byen holdt ved 142. Slagets faktiske udfald afgør øvelsen. |

[Beslutningen om første ordre](../projekt/beslutninger.md#første-spillerhandling) gælder introduktionen. Du bestemmer selv åbningen i en fri kamp.

## Vend tilbage uden at miste din kamp

Vælg **Menu → Lær at spille** i Lillebælt. En ventende plan skal først udføres eller ryddes. Spillet bevarer felttoget i hukommelsen og opretter en selvstændig øvestilling. **Afslut øvelse** giver dig din kamp tilbage på pause. Lukker du browseren, mister du ændringer siden sidste gemning.

[Klientens øvelser](../../riget/web/oevelser.js) læser kampmotorens resultater. [GDD og PDD](../../udvikling/m86/README.md) forbinder fem handlinger med 18 scenarier. [Spilkontrollen](../../kontrol/vejen-til-kronen.md) omfatter fire størrelser i tre browsere og fem bevidste fejl i kopier. Afprøvning med nye spillere på fysiske enheder står tilbage. GDD angiver fortsat formel implementering og evidens som `UNKNOWN`.

[Til starten](../quickstart.md)
