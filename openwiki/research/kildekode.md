---
type: concept
title: Fire åbne kodeprojekter
description: Sammenlign indsamling, forskningskøer, erfaring, erobring og synsfelt i læsbar kode. Følg links til de undersøgte funktioner.
tags: [source-code, rts, openage, freeaoe, 0ad, aoe2techtree]
verified:
  - by: openwiki/0.9.0
    at: 2026-12-24T15:52:43.783Z
sources:
  - id: openwiki-source-d96183fea08e855488f1303e
    resource: repo://kilder/research/kode.md
  - id: openwiki-source-1bc3253f5f89690904ad6468
    resource: repo://regler/spilleregler.md
generated: { by: "codex", at: "2026-12-24T15:52:43.783Z" }
---

# Fire åbne kodeprojekter

**freeaoe** og **openage** er to selvstændige forsøg på at bygge en motor til eksisterende spildata. **0 A.D.** gør det muligt at følge flere regler i et andet strategispil. **aoe2techtree** giver adgang til teknologiernes data og visning.

Gennemgået 24. december 2026. Hvert link fastholder den læste revision. Undersøgelsen følger data og funktionskald i udvalgte kildefiler. Der er ikke kørt spil eller overført grafik, kode eller spilfiler til Danernes Tidsalder. De to første projekter arbejder med egne motorer og eksisterende spildata. Det tredje er et selvstændigt RTS, og det sidste er et analyseværktøj. Ingen af dem er Microsofts originale motor.

## Fra skoven til lageret

Fæld det sidste træ. Hvad sker der med det træ, arbejderen bærer? [freeaoe](#freeaoe) behandler hjemturen særskilt. [openage](#openage) adskiller de evner, der skal til for at samle og aflevere. I [0 A.D.](#0-ad) kommer der også en grænse for, hvor mange der kan arbejde ved samme kilde.

Den enkle [indsamlingsprøve][gather] i [prototypen](../spil/prototype.md#indsamling) lægger udbyttet direkte på lageret. Det er også reglen i [arbejdsversion 1](../../regler/spilleregler.md#04--arbejde-og-seks-varer). Som særskilt forsøg kan man senere afprøve en hjemtur med last. Stop arbejderen på vejen. Summen af træ ved kilden, på arbejderen og på lageret skal stadig stemme, også når to bønder når det sidste træ samtidigt. Det kan vise, om afstand og angreb på hjemvejen skaber interessante valg.

## Krav, kø og tilbagebetaling

Kan to værfter bestille den samme forbedring? [Prøven på en forskningskø][research] afviser den anden bestilling på tværs af bygninger. freeaoe viser, hvor betalingen registreres. 0 A.D. er nyttigt til at studere alternative krav og afbrydelse.

En efterfølgende prøve kan afbryde ordren lige før den bliver færdig. Kontrollér både saldoen, køpladsen og den evne, spilleren faktisk har fået. En ny afbrydelse af samme ordre må aldrig give ekstra sølv. [Version 1](../spil/regler.md) skelner mellem produktion og forskning. En produktionsordre giver hele beløbet tilbage indtil første arbejdssekund. En forskningspause bevarer arbejdet uden betaling. Se også [udvikling og magt](udvikling.md#forskningskø).

## Byer og skjulte oplysninger

En spejder forlader en fjendtlig by. Mens den ligger i tåge, skifter den ejer. 0 A.D. viser, hvordan man kan adskille verdens aktuelle tilstand fra en enkelt spillers sidste observation. Det giver to prøver til Danmarkskortet.

- Kontrollér [erobringen][capture] med og uden en forsvarer, så ejerskiftet kan begrundes.
- Kontrollér [udsynet][visibility] før og efter spejderens hjemtur. En skjult hær skal forsvinde fra spillerens oplysninger. Hvis der senere vises et bymærke i tågen, kan det vise det sidst kendte ejerskab og tidspunktet.

## freeaoe

[Sandsmarks projektbeskrivelse](https://github.com/sandsmark/freeaoe/blob/f5e46da59761868aa1814037f712f277c71b5bb3/README.md#L6-L14) betegner motoren som tidlig og forklarer behovet for originale data. Revision `f5e46da59761868aa1814037f712f277c71b5bb3` fra 21. juli 2021.

- [Indsamling og aflevering](https://github.com/sandsmark/freeaoe/blob/f5e46da59761868aa1814037f712f277c71b5bb3/src/actions/ActionGather.cpp#L35-L170). Ved tab af en kilde skelner arbejderen mellem tomme hænder og resterende last. Ved fuld last eller tom kilde kan en ny sekvens med bevægelse og aflevering startes. Kun når der er mere at hente, planlægges fortsat arbejde. [Afleveringen](https://github.com/sandsmark/freeaoe/blob/f5e46da59761868aa1814037f712f277c71b5bb3/src/actions/ActionGather.cpp#L191-L218) er en separat handling.
- [Forskningskøen](https://github.com/sandsmark/freeaoe/blob/f5e46da59761868aa1814037f712f277c71b5bb3/src/mechanics/Building.cpp#L128-L206) gennemgår de betalingspligtige poster, før ressourcer trækkes. Produktionsposten husker udgiften. [Færdiggørelse](https://github.com/sandsmark/freeaoe/blob/f5e46da59761868aa1814037f712f277c71b5bb3/src/mechanics/Building.cpp#L386-L396) og [spillerens forskningsstatus](https://github.com/sandsmark/freeaoe/blob/f5e46da59761868aa1814037f712f277c71b5bb3/src/mechanics/Player.cpp#L52-L96) er adskilt fra bestillingen.
- [Filtrering af teknologier](https://github.com/sandsmark/freeaoe/blob/f5e46da59761868aa1814037f712f277c71b5bb3/src/mechanics/Player.cpp#L469-L497) går gennem civilisationens liste, fjerner aktive teknologier og tester krav. Det er ét konkret filter. Alternativer som to bygninger eller én borg kræver særskilt undersøgelse.
- [Angrebsordren](https://github.com/sandsmark/freeaoe/blob/f5e46da59761868aa1814037f712f277c71b5bb3/src/actions/ActionAttack.cpp#L57-L139) skelner mellem en position og en enhed, opdaterer målets sted og kan fremkalde bevægelse ved både for stor og for lille afstand.
- [Udsyn](https://github.com/sandsmark/freeaoe/blob/f5e46da59761868aa1814037f712f277c71b5bb3/src/mechanics/Player.cpp#L378-L451) behandles ved opdagelse, skjul og flytning. Testidéen er at krydse samme synsgrænse i begge retninger.

## openage

[SFTtechs projektbeskrivelse](https://github.com/SFTtech/openage/blob/600a29efc622c575f92668ac98b6e09b2ef1843c/README.md#L4-L9) beskriver en selvstændig motor og eksterne spildata. Revision `600a29efc622c575f92668ac98b6e09b2ef1843c` fra 23. december 2026.

- [Aktiviteter i simuleringen](https://github.com/SFTtech/openage/blob/600a29efc622c575f92668ac98b6e09b2ef1843c/libopenage/gamestate/system/activity.cpp#L30-L142) går fra en aktuel knude til en opgave, en betingelse, en venteposition eller en afslutning. Det gør det muligt at afprøve et afbrudt forløb trin for trin.
- Konverteringskoden har adskilte beskrivelser af [indsamling](https://github.com/SFTtech/openage/blob/600a29efc622c575f92668ac98b6e09b2ef1843c/openage/convert/processor/conversion/aoc/ability_subprocessor.py#L3089-L3158), [aflevering og modtagelse](https://github.com/SFTtech/openage/blob/600a29efc622c575f92668ac98b6e09b2ef1843c/openage/convert/processor/conversion/aoc/ability_subprocessor.py#L2527-L2652) og [forskning](https://github.com/SFTtech/openage/blob/600a29efc622c575f92668ac98b6e09b2ef1843c/openage/convert/processor/conversion/aoc/ability_subprocessor.py#L4935-L4996). Beskrivelsen af en evne i konverteringen er i sig selv utilstrækkelig som dokumentation af kørende adfærd.
- [Effektbehandlingen](https://github.com/SFTtech/openage/blob/600a29efc622c575f92668ac98b6e09b2ef1843c/openage/convert/processor/conversion/aoc/tech_subprocessor.py#L120-L180) sorterer bl.a. ændringer i egenskaber, ressourcer, holdfordele, forskningspris og udskiftning af en enhedstype. [Opgraderingsgrenen](https://github.com/SFTtech/openage/blob/600a29efc622c575f92668ac98b6e09b2ef1843c/openage/convert/processor/conversion/aoc/tech_subprocessor.py#L294-L355) behandler ændringer i flere egenskaber på en enhedslinje.
- Projektets separate mekaniknoter om [markedsafstand og priser](https://github.com/SFTtech/openage/blob/600a29efc622c575f92668ac98b6e09b2ef1843c/doc/reverse_engineering/game_mechanics/market.md#L9-L75), [byggetid](https://github.com/SFTtech/openage/blob/600a29efc622c575f92668ac98b6e09b2ef1843c/doc/reverse_engineering/game_mechanics/build_speed.md#L3-L14), [højde og skadetyper](https://github.com/SFTtech/openage/blob/600a29efc622c575f92668ac98b6e09b2ef1843c/doc/reverse_engineering/game_mechanics/damage.md#L7-L45) og [projektiler](https://github.com/SFTtech/openage/blob/600a29efc622c575f92668ac98b6e09b2ef1843c/doc/reverse_engineering/game_mechanics/accuracy.md#L42-L60) er fællesskabets observationer. Spilversion og forsøg ændrer, hvad man kan slutte om DE.
- Til samme sekundære kategori hører noterne om [garnison](https://github.com/SFTtech/openage/blob/600a29efc622c575f92668ac98b6e09b2ef1843c/doc/reverse_engineering/game_mechanics/garrison.md), [byklokke](https://github.com/SFTtech/openage/blob/600a29efc622c575f92668ac98b6e09b2ef1843c/doc/reverse_engineering/game_mechanics/town_bell.md), [reparation](https://github.com/SFTtech/openage/blob/600a29efc622c575f92668ac98b6e09b2ef1843c/doc/reverse_engineering/game_mechanics/repair.md), [omvendelse](https://github.com/SFTtech/openage/blob/600a29efc622c575f92668ac98b6e09b2ef1843c/doc/reverse_engineering/game_mechanics/monk_conversion.md), [formationer](https://github.com/SFTtech/openage/blob/600a29efc622c575f92668ac98b6e09b2ef1843c/doc/reverse_engineering/game_mechanics/formations.md) og [ordrer via delmål](https://github.com/SFTtech/openage/blob/600a29efc622c575f92668ac98b6e09b2ef1843c/doc/reverse_engineering/game_mechanics/waypoints.md).

## 0 A.D.

[Wildfire Games’ offentlige spejl](https://github.com/0ad/0ad) i revision `61a3b9507d974084e6badb88a0826bd89a6d5b8b` fra 17. august 2024. Sammenligningen gælder denne konkrete kildekode.

- [Ressourcekilden](https://github.com/0ad/0ad/blob/61a3b9507d974084e6badb88a0826bd89a6d5b8b/binaries/data/mods/public/simulation/components/ResourceSupply.js#L168-L252) kan begrænse samtidige arbejdere og have faldende marginalt udbytte. [Indsamleren](https://github.com/0ad/0ad/blob/61a3b9507d974084e6badb88a0826bd89a6d5b8b/binaries/data/mods/public/simulation/components/ResourceGatherer.js#L258-L318) tager hensyn til ledig kapacitet og kildens svar. [Aflevering](https://github.com/0ad/0ad/blob/61a3b9507d974084e6badb88a0826bd89a6d5b8b/binaries/data/mods/public/simulation/components/ResourceGatherer.js#L396-L430) behandler lasten særskilt.
- [Forskningskrav](https://github.com/0ad/0ad/blob/61a3b9507d974084e6badb88a0826bd89a6d5b8b/binaries/data/mods/public/simulation/components/TechnologyManager.js#L332-L356) tillader alternative sæt. Ét komplet sæt er nok, men hvert sæt kræver alle sine betingelser. [Betaling og annullering](https://github.com/0ad/0ad/blob/61a3b9507d974084e6badb88a0826bd89a6d5b8b/binaries/data/mods/public/simulation/components/TechnologyManager.js#L24-L66) har egne trin. [Produktionskøen](https://github.com/0ad/0ad/blob/61a3b9507d974084e6badb88a0826bd89a6d5b8b/binaries/data/mods/public/simulation/components/ProductionQueue.js#L121-L154) fordeler tid til enheder og teknologier.
- [Personlig erfaring](https://github.com/0ad/0ad/blob/61a3b9507d974084e6badb88a0826bd89a6d5b8b/binaries/data/mods/public/simulation/components/Promotion.js#L57-L98) kan udløse en forfremmelse. Løkken behandler også et stort spring over flere tærskler. Det er et særskilt eksempel på erfaring pr. enhed.
- [Erobring](https://github.com/0ad/0ad/blob/61a3b9507d974084e6badb88a0826bd89a6d5b8b/binaries/data/mods/public/simulation/components/Capturable.js#L77-L133) flytter kontrolpoint. [Ejerskiftet](https://github.com/0ad/0ad/blob/61a3b9507d974084e6badb88a0826bd89a6d5b8b/binaries/data/mods/public/simulation/components/Capturable.js#L159-L194) kommer, når den hidtidige ejers andel er væk. Største andel afgør ny ejer. Garnison kan indgå i genopretningen.
- [Sigtbarhed](https://github.com/0ad/0ad/blob/61a3b9507d974084e6badb88a0826bd89a6d5b8b/binaries/data/mods/public/simulation/components/Fogging.js#L63-L108) kan oprette en kopi for den enkelte spiller. [Skift i udsyn](https://github.com/0ad/0ad/blob/61a3b9507d974084e6badb88a0826bd89a6d5b8b/binaries/data/mods/public/simulation/components/Fogging.js#L201-L221) afgør, hvornår kopien bruges. Det kan skabe en forskel mellem det sidst sete og den aktuelle verden.
- [Handel](https://github.com/0ad/0ad/blob/61a3b9507d974084e6badb88a0826bd89a6d5b8b/binaries/data/mods/public/simulation/components/Trader.js#L189-L235) tjekker det forventede marked, krediterer udbyttet fra den forrige strækning og beregner lasten til den næste. [Fordeling af indtægt](https://github.com/0ad/0ad/blob/61a3b9507d974084e6badb88a0826bd89a6d5b8b/binaries/data/mods/public/simulation/components/Trader.js#L31-L71) kan tage højde for flere markeder.

## aoe2techtree

[Projektet](https://github.com/SiegeEngineers/aoe2techtree/blob/e56728e76b7d08301fba7b18d5f16bc8554c109a/README.md#L1-L9) viser teknologitræer i en browser. Revision `e56728e76b7d08301fba7b18d5f16bc8554c109a` fra 27. oktober 2026.

- [Udtrækket](https://github.com/SiegeEngineers/aoe2techtree/blob/e56728e76b7d08301fba7b18d5f16bc8554c109a/scripts/generateDataFiles.py#L463-L493) filtrerer utilgængelige poster og registrerer opgraderingens udløsende teknologi. [Flåden](https://github.com/SiegeEngineers/aoe2techtree/blob/e56728e76b7d08301fba7b18d5f16bc8554c109a/scripts/generateDataFiles.py#L597-L607) har fælles udløsere, som behandles særskilt.
- [Trænoderne](https://github.com/SiegeEngineers/aoe2techtree/blob/e56728e76b7d08301fba7b18d5f16bc8554c109a/scripts/generateTechTreeJsons.py#L13-L56) har adskilte felter for tidsalder, bygning, type, status og forbindelse i visningen. En visuel forbindelse er ikke i sig selv et bevist krav i spillet.
- [Sprogudtrækket](https://github.com/SiegeEngineers/aoe2techtree/blob/e56728e76b7d08301fba7b18d5f16bc8554c109a/scripts/generateDataFiles.py#L174-L202) forklarer sammenhængen mellem nøgle og hjælpetekst. [De engelske felter](https://github.com/SiegeEngineers/aoe2techtree/blob/e56728e76b7d08301fba7b18d5f16bc8554c109a/data/locales/en/strings.json) er læst for at gruppere virkninger, mens antallet beregnes ud fra [hoveddata](https://github.com/SiegeEngineers/aoe2techtree/blob/e56728e76b7d08301fba7b18d5f16bc8554c109a/data/data.json) og de 56 tilhørende træfiler. Metoden og optællingen findes i [teknologinoten](teknologier.md).

[Fra kode til en spilidé](../arbejdsgange/kilder.md) · [Kildenoten](../../kilder/research/kode.md) · [Teknologier i tal](teknologier.md)

[gather]: ../../gdd-graph.md#gdd-node-action.gather
[research]: ../../gdd-graph.md#gdd-node-action.research
[capture]: ../../gdd-graph.md#gdd-node-action.capture
[visibility]: ../../gdd-graph.md#gdd-node-action.visibility
