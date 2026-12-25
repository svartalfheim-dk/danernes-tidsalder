---
type: concept
title: Teknologitræerne i tal
description: Find 199 teknologier i 56 civilisationstræer og se, hvordan 109 opgraderinger fører til 120 målenheder.
tags: [aoe2, research, upgrades, technology-trees]
verified:
  - by: openwiki/0.9.0
    at: 2026-12-24T14:13:14.286Z
sources:
  - id: openwiki-source-8f25369ee4718ede1dee3209
    resource: repo://kilder/research/norden.md
  - id: openwiki-source-76711dec728402348d7c8982
    resource: repo://kilder/research/teknologier.md
  - id: openwiki-source-5614d36ed3019266af55b5ea
    resource: repo://tests/test_vision.py
generated: { by: "codex", at: "2026-12-24T14:13:14.286Z" }
---

# Teknologitræerne i tal

**Sådan læser du tabellerne.** Hvis du vil vide, hvad bedre skibsbyggeri kan gøre, så slå først krigsskibsfamilier op i [fælles forskning](#fælles-og-regional-forskning). Følg teknologi 34 videre til [opgraderinger](#opgraderinger-af-enheder). Den ene beslutning omfatter tre målenheder med numrene 21, 529 og 2627. For en bestemt civilisation kan du åbne dens træ ved at klikke på navnet i [særvalgene](#to-særvalg-pr-civilisation).

**Vil du slå et nummer op?** Find [teknologien med dansk forklaring og bygning](danerne.md#87-fælles-og-regionale-teknologier) eller [enheden og dens opgradering](danerne.md#120-mål-for-opgraderinger). I eksemplet ovenfor er skibene krigsgalej, ildskib og krigsholk. [Danerne og vikingerne](danerne.md) får forskellige muligheder på det næste trin.

[Udvikling og magt](udvikling.md) · [Mekanikker og strategier](mekanikker.md) · [Sådan læses koden](kildekode.md#aoe2techtree)

## Optælling

Der er **199 forskellige teknologi-id'er** i mindst ét af 56 almindelige civilisationstræer. Heraf er 86 af typen almindelig forskning, én er regional, og 112 er særlige for civilisationerne. Udvalget omfatter den fælles spilgren mærket `base` i projektet. Den indeholder også civilisationer fra udvidelser. Det svarer hverken til de oprindelige 13 civilisationer eller til en bestemt spillers køb.

Tallene gælder [det fastholdte datasæt](https://github.com/SiegeEngineers/aoe2techtree/blob/e56728e76b7d08301fba7b18d5f16bc8554c109a/data/data.json) fra 27. oktober 2026. Jeg sammenholdt hver civilisations tilgængelige teknologier med dens egen [træfil](https://github.com/SiegeEngineers/aoe2techtree/tree/e56728e76b7d08301fba7b18d5f16bc8554c109a/data/trees) og fjernede noder markeret `NotAvailable`. De to optællinger stemmer for alle 56. Id 19 og 90 er i den overordnede teknologitabel, men falder uden for dette udvalg. En post kan være gratis eller automatisk. Tilgængelighed er derfor ikke det samme som et aktivt køb.

## Fælles og regional forskning

Id'erne gør det muligt at slå hver enkelt mulighed op i materialet. Hver af de 87 poster optræder præcis én gang. Tabellens grupper er min inddeling efter spillerens valg. Rækkefølgen i en række er ikke nødvendigvis et krav om at købe det ene før det andet. Den regionale post er 1452. Sammenhold [udtrækskoden](https://github.com/SiegeEngineers/aoe2techtree/blob/e56728e76b7d08301fba7b18d5f16bc8554c109a/scripts/generateDataFiles.py#L463-L493), [beskrivelserne](https://github.com/SiegeEngineers/aoe2techtree/blob/e56728e76b7d08301fba7b18d5f16bc8554c109a/data/locales/en/strings.json) og [den officielle flådeændring](https://www.ageofempires.com/news/a-new-naval-warfare-in-age-of-empires-ii-definitive-edition/).

| Område | Teknologi-id | Hvilket valg ændrer det? |
| --- | --- | --- |
| Tidsaldre | 101, 102, 103 | Feudal-, borg- og kejsertid åbner hver et nyt lag af muligheder. |
| Arbejdernes overlevelse | 22 | En lille tidlig investering beskytter den vigtigste arbejdskraft. |
| Bæring og gang | 213, 249 | Mere pr. tur og mindre tid på vejen. Større betydning ved lange ture. |
| Landbrug | 14, 13, 12 | Markens levetid og i et trin også bæreevne. Timing i forhold til gensåning har værdi. |
| Græsningsøkonomi | 1014, 1013, 1012 | Flere dyr på græsningsarealer giver et alternativ til markøkonomi. |
| Skovbrug | 202, 203, 221 | Hurtigere træindsamling gavner flåde, bebyggelse og marker. |
| Miner | 55, 182, 278, 279 | Guld- og stenproduktion kan effektiviseres hver for sig. |
| Fiskeri | 906, 65 | Højere udbytte pr. båd gennem tempo og lastrum. |
| Marked og allierede | 15, 23, 17, 48 | Adskil kursomkostning, afgift på hjælp og handelsrutens omløbstid. |
| Bygningers udsyn | 8, 280 | Tidligere varsling fra den infrastruktur, man alligevel bygger. |
| Informationskøb | 408 | Synlighed kan være et dyrt strategisk mål. Funktionen afhænger af spiltilstanden. |
| Nærangreb | 67, 68, 75 | Flere enhedsfamilier deler forbedring. Bred anvendelighed belønner en blandet hær. |
| Fjernangreb | 199, 200, 201 | Styrke og rækkevidde påvirker flere skytter, skibe og forsvarsværker. |
| Rustninger | 74, 76, 77, 81, 82, 80, 211, 212, 219 | Tre forskellige grene for fodfolk, ryttere og skytter kræver prioritering. |
| Infanteri | 215, 602, 875 | Tempo, angreb mod bygninger og beskyttelse mod projektiler løser forskellige problemer. |
| Rytteri | 435, 39 | Ekstra udholdenhed og fart er uafhængige investeringer. |
| Skydning | 437, 436, 1452 | Træfsikkerhed, skudtakt og særlige fordele for beredne skytter. Sidste id er regionalt. |
| Videnskab | 93, 47 | Bedre skud mod bevægelige mål og adgang til krudt er særskilte teknologivalg. |
| Byggeri | 50, 51, 54 | Holdbarhed og byggehastighed kan forbedres separat. |
| Porte og tårne | 194, 140, 63, 64 | Forstærk åbninger og mure, løft tårne gennem trin eller få adgang til en ny tårntype. |
| Fæstninger | 322, 608, 379, 380 | Fjern blind vinkel, styrk tårnild, øg borgens robusthed eller beskyt en kyst. |
| Belejring og mobilisering | 377, 321, 315 | Styrk belejring, giv arbejdere en offensiv rolle eller øg dele af produktionstempoet. |
| Religiøs rækkevidde | 230, 231, 252 | Afstand, helbred og mobilitet påvirker hvor længe en sårbar støttefigur kan fungere. |
| Omvendelse | 316, 319, 233, 438 | Flere måltyper, hurtigere genbrug og bedre udnyttelse af en gruppe. |
| Modstand og pleje | 46, 45, 439, 441 | Modstå sideskift, forhindre at fjenden overtager enheden eller forbedre heling under tag. |
| Krigsskibsfamilier | 34, 35 | Et valg kan løfte flere slags skibe på samme tid. |
| Skibsværft og skrog | 373, 374, 375, 907, 908 | Byggetid, træforbrug, beskyttelse og fart har forskellig virkning på en lang søvej. |
| Ildskibe | 909, 910 | Gevinst ved angrebet henholdsvis ved eget forlis gør afstanden til andre skibe vigtig. |

## To særvalg pr. civilisation

De 56 rækker beskriver to forskellige greb for hver civilisation. Romertallene angiver den tidsalder, hvor valget vises. Et navn åbner den undersøgte træfil. De korte beskrivelser fremhæver det strategiske greb. Alle 112 id'er er til stede. Se også [den officielle forklaring af særteknologier](https://www.ageofempires.com/learn-to-play/civilizations-game-modes-aoe2/).

| Profil | III · Borgtid | IV · Kejsertid |
| --- | --- | --- |
| [Armenians](https://github.com/SiegeEngineers/aoe2techtree/blob/e56728e76b7d08301fba7b18d5f16bc8554c109a/data/trees/ARMENIANS.json) | 922 · Søkrig på afstand | 921 · Holdbar front og feltpleje |
| [Aztecs](https://github.com/SiegeEngineers/aoe2techtree/blob/e56728e76b7d08301fba7b18d5f16bc8554c109a/data/trees/AZTECS.json) | 460 · Stærkere skærmydsler | 24 · Infanteriets slagkraft |
| [Bengalis](https://github.com/SiegeEngineers/aoe2techtree/blob/e56728e76b7d08301fba7b18d5f16bc8554c109a/data/trees/BENGALIS.json) | 833 · Angrebstempo hos tunge specialister | 834 · Flere civile og munke inden for kapaciteten |
| [Berbers](https://github.com/SiegeEngineers/aoe2techtree/blob/e56728e76b7d08301fba7b18d5f16bc8554c109a/data/trees/BERBERS.json) | 578 · Hele holdets borgproduktion | 579 · Kamelenheders restitution |
| [Bohemians](https://github.com/SiegeEngineers/aoe2techtree/blob/e56728e76b7d08301fba7b18d5f16bc8554c109a/data/trees/BOHEMIANS.json) | 784 · Mobilt krudt | 785 · Forsyn klosteret med føde frem for guld |
| [Britons](https://github.com/SiegeEngineers/aoe2techtree/blob/e56728e76b7d08301fba7b18d5f16bc8554c109a/data/trees/BRITONS.json) | 3 · Skytteafstand og tårnild | 461 · Præcision og områdeskade i belejring |
| [Bulgarians](https://github.com/SiegeEngineers/aoe2techtree/blob/e56728e76b7d08301fba7b18d5f16bc8554c109a/data/trees/BULGARIANS.json) | 685 · Hyppigere rytterangreb | 686 · Militsens nærforsvar |
| [Burgundians](https://github.com/SiegeEngineers/aoe2techtree/blob/e56728e76b7d08301fba7b18d5f16bc8554c109a/data/trees/BURGUNDIANS.json) | 754 · Biprodukt fra agerbrug | 755 · Omstil hele den nuværende arbejdsstyrke til milits |
| [Burmese](https://github.com/SiegeEngineers/aoe2techtree/blob/e56728e76b7d08301fba7b18d5f16bc8554c109a/data/trees/BURMESE.json) | 627 · Ryttere mod skytter | 626 · Pansrede elefanter |
| [Byzantines](https://github.com/SiegeEngineers/aoe2techtree/blob/e56728e76b7d08301fba7b18d5f16bc8554c109a/data/trees/BYZANTINES.json) | 464 · Rækkevidde og sprængvirkning | 61 · Skade på naboer i nærkamp |
| [Celts](https://github.com/SiegeEngineers/aoe2techtree/blob/e56728e76b7d08301fba7b18d5f16bc8554c109a/data/trees/CELTS.json) | 482 · Borg som helingszone og ildstøtte | 5 · Mere robuste belejringsvåben |
| [Chinese](https://github.com/SiegeEngineers/aoe2techtree/blob/e56728e76b7d08301fba7b18d5f16bc8554c109a/data/trees/CHINESE.json) | 462 · Stærkere forsvarsværker | 52 · Skudstyrke og ekstra projektiltype |
| [Cumans](https://github.com/SiegeEngineers/aoe2techtree/blob/e56728e76b7d08301fba7b18d5f16bc8554c109a/data/trees/CUMANS.json) | 689 · Hurtigere let rytteri i køen | 690 · Holdforstærkninger knyttet til borge |
| [Danes](https://github.com/SiegeEngineers/aoe2techtree/blob/e56728e76b7d08301fba7b18d5f16bc8554c109a/data/trees/DANES.json) | 1484 · Såret infanteri bliver farligere | 1483 · Belejring på større afstand og mod bygninger |
| [Dravidians](https://github.com/SiegeEngineers/aoe2techtree/blob/e56728e76b7d08301fba7b18d5f16bc8554c109a/data/trees/DRAVIDIANS.json) | 831 · Selvhelende elefanter | 832 · Omgå rustning i nærkamp |
| [Ethiopians](https://github.com/SiegeEngineers/aoe2techtree/blob/e56728e76b7d08301fba7b18d5f16bc8554c109a/data/trees/ETHIOPIANS.json) | 574 · Særligt værn mod ryttere | 575 · Større farezone omkring nedslag |
| [Franks](https://github.com/SiegeEngineers/aoe2techtree/blob/e56728e76b7d08301fba7b18d5f16bc8554c109a/data/trees/FRANKS.json) | 1496 · Lavere guldbehov til beredne armbrøster | 493 · Større gennemløb i staldene |
| [Georgians](https://github.com/SiegeEngineers/aoe2techtree/blob/e56728e76b7d08301fba7b18d5f16bc8554c109a/data/trees/GEORGIANS.json) | 923 · Gennemtrængende tårnild | 924 · Pladsbesparende rytteri |
| [Goths](https://github.com/SiegeEngineers/aoe2techtree/blob/e56728e76b7d08301fba7b18d5f16bc8554c109a/data/trees/GOTHS.json) | 16 · Ekstra rekrutteringssted | 457 · Hurtigere kaserner |
| [Gurjaras](https://github.com/SiegeEngineers/aoe2techtree/blob/e56728e76b7d08301fba7b18d5f16bc8554c109a/data/trees/GURJARAS.json) | 835 · Mindre pres på fødelageret | 836 · Beskyttelse af udvalgte ridedyr |
| [Hindustanis](https://github.com/SiegeEngineers/aoe2techtree/blob/e56728e76b7d08301fba7b18d5f16bc8554c109a/data/trees/HINDUSTANIS.json) | 506 · Guldstrøm og markedskurs | 507 · Krudtskytter på længere afstand |
| [Huns](https://github.com/SiegeEngineers/aoe2techtree/blob/e56728e76b7d08301fba7b18d5f16bc8554c109a/data/trees/HUNS.json) | 483 · Oplås specialenhed i stald | 21 · Svækkelse af modpartens passive indtægt og tidssejr |
| [Incas](https://github.com/SiegeEngineers/aoe2techtree/blob/e56728e76b7d08301fba7b18d5f16bc8554c109a/data/trees/INCAS.json) | 516 · Fjern skytters døde vinkel | 517 · Pansring af særlige fodfolk |
| [Italians](https://github.com/SiegeEngineers/aoe2techtree/blob/e56728e76b7d08301fba7b18d5f16bc8554c109a/data/trees/ITALIANS.json) | 499 · Billig opbygning af handelsnet | 902 · Gennemtrængende og præcise skud |
| [Japanese](https://github.com/SiegeEngineers/aoe2techtree/blob/e56728e76b7d08301fba7b18d5f16bc8554c109a/data/trees/JAPANESE.json) | 484 · Flere pile fra tårne | 59 · Kortere ophold ved flytning af tungt skyts |
| [Jurchens](https://github.com/SiegeEngineers/aoe2techtree/blob/e56728e76b7d08301fba7b18d5f16bc8554c109a/data/trees/JURCHENS.json) | 996 · Automatisk reparation af forsvar | 997 · Eksplosion ved tab |
| [Khitans](https://github.com/SiegeEngineers/aoe2techtree/blob/e56728e76b7d08301fba7b18d5f16bc8554c109a/data/trees/KHITANS.json) | 1006 · Skade tilbage til angriberen | 1007 · Ryttere heler i kamp |
| [Khmer](https://github.com/SiegeEngineers/aoe2techtree/blob/e56728e76b7d08301fba7b18d5f16bc8554c109a/data/trees/KHMER.json) | 622 · Elefantens slagkraft | 623 · Flere projektiler pr. affyring |
| [Koreans](https://github.com/SiegeEngineers/aoe2techtree/blob/e56728e76b7d08301fba7b18d5f16bc8554c109a/data/trees/KOREANS.json) | 486 · Større tårnzone | 445 · Ekstra projektiler og afstand for specialister |
| [Lithuanians](https://github.com/SiegeEngineers/aoe2techtree/blob/e56728e76b7d08301fba7b18d5f16bc8554c109a/data/trees/LITHUANIANS.json) | 691 · Større zone om bymidten | 692 · Bedre værn mod pile |
| [Magyars](https://github.com/SiegeEngineers/aoe2techtree/blob/e56728e76b7d08301fba7b18d5f16bc8554c109a/data/trees/MAGYARS.json) | 514 · Erstat guld med føde til en ryttertype | 515 · Styrk beredne skytter |
| [Malay](https://github.com/SiegeEngineers/aoe2techtree/blob/e56728e76b7d08301fba7b18d5f16bc8554c109a/data/trees/MALAY.json) | 624 · Gør havne defensive | 625 · Forsyn militsen med føde i stedet for guld |
| [Malians](https://github.com/SiegeEngineers/aoe2techtree/blob/e56728e76b7d08301fba7b18d5f16bc8554c109a/data/trees/MALIANS.json) | 576 · Bymidte skyder uden garnison | 577 · Kraftigere rytterangreb |
| [Mapuche](https://github.com/SiegeEngineers/aoe2techtree/blob/e56728e76b7d08301fba7b18d5f16bc8554c109a/data/trees/MAPUCHE.json) | 1379 · Skud igennem første mål | 1380 · Rabat på tværs af holdet |
| [Mayans](https://github.com/SiegeEngineers/aoe2techtree/blob/e56728e76b7d08301fba7b18d5f16bc8554c109a/data/trees/MAYANS.json) | 485 · En ekstra salve | 4 · Robuste specialkrigere |
| [Mongols](https://github.com/SiegeEngineers/aoe2techtree/blob/e56728e76b7d08301fba7b18d5f16bc8554c109a/data/trees/MONGOLS.json) | 487 · Bevar befolkningsplads ved tab af huse | 6 · Mobil belejring |
| [Muisca](https://github.com/SiegeEngineers/aoe2techtree/blob/e56728e76b7d08301fba7b18d5f16bc8554c109a/data/trees/MUISCA.json) | 1365 · Hurtigere fremrykning | 1366 · Forstærk slyngers rækkevidde og produktion |
| [Persians](https://github.com/SiegeEngineers/aoe2techtree/blob/e56728e76b7d08301fba7b18d5f16bc8554c109a/data/trees/PERSIANS.json) | 488 · Træ erstatter guld til bueskytter | 7 · Stærkere borge mod angreb |
| [Poles](https://github.com/SiegeEngineers/aoe2techtree/blob/e56728e76b7d08301fba7b18d5f16bc8554c109a/data/trees/POLES.json) | 782 · Billigere ridderlinje | 783 · Let rytteri rammer flere |
| [Portuguese](https://github.com/SiegeEngineers/aoe2techtree/blob/e56728e76b7d08301fba7b18d5f16bc8554c109a/data/trees/PORTUGUESE.json) | 1404 · Kortkundskab og hurtigere værfter | 573 · Krudt mod bevægelige mål |
| [Romans](https://github.com/SiegeEngineers/aoe2techtree/blob/e56728e76b7d08301fba7b18d5f16bc8554c109a/data/trees/ROMANS.json) | 883 · Salvetempo og skibsild | 884 · Masseproduktion og stormangreb |
| [Saracens](https://github.com/SiegeEngineers/aoe2techtree/blob/e56728e76b7d08301fba7b18d5f16bc8554c109a/data/trees/SARACENS.json) | 28 · Heling i et område | 454 · Tungere belejringsskud |
| [Saxons](https://github.com/SiegeEngineers/aoe2techtree/blob/e56728e76b7d08301fba7b18d5f16bc8554c109a/data/trees/SAXONS.json) | 1491 · Flere munke med længere rækkevidde | 1464 · Infanteri beskyttes ved at stå samlet |
| [Shu](https://github.com/SiegeEngineers/aoe2techtree/blob/e56728e76b7d08301fba7b18d5f16bc8554c109a/data/trees/SHU.json) | 1070 · Støtte ved nærhed mellem enheder | 1069 · Flere projektiler |
| [Sicilians](https://github.com/SiegeEngineers/aoe2techtree/blob/e56728e76b7d08301fba7b18d5f16bc8554c109a/data/trees/SICILIANS.json) | 756 · Mobilisering ved bycentre og omvendelsesværn | 757 · Riddernes forsvar |
| [Slavs](https://github.com/SiegeEngineers/aoe2techtree/blob/e56728e76b7d08301fba7b18d5f16bc8554c109a/data/trees/SLAVS.json) | 455 · Træ erstatter delvis sten i forsvar | 513 · Infanteri rammer flere |
| [Spanish](https://github.com/SiegeEngineers/aoe2techtree/blob/e56728e76b7d08301fba7b18d5f16bc8554c109a/data/trees/SPANISH.json) | 492 · Hurtigere omvendelse | 440 · Bevæbnede og mere robuste arbejdere |
| [Tatars](https://github.com/SiegeEngineers/aoe2techtree/blob/e56728e76b7d08301fba7b18d5f16bc8554c109a/data/trees/TATARS.json) | 687 · Beskyttelse af mobile enheder | 688 · Langtrækkende kastemaskiner |
| [Teutons](https://github.com/SiegeEngineers/aoe2techtree/blob/e56728e76b7d08301fba7b18d5f16bc8554c109a/data/trees/TEUTONS.json) | 489 · Nærforsvar af belejring | 11 · Borgild forstærket af garnison |
| [Tupi](https://github.com/SiegeEngineers/aoe2techtree/blob/e56728e76b7d08301fba7b18d5f16bc8554c109a/data/trees/TUPI.json) | 1392 · Hurtigere angreb for udvalgte fodfolk | 1393 · Gift fra skytter og forsvar |
| [Turks](https://github.com/SiegeEngineers/aoe2techtree/blob/e56728e76b7d08301fba7b18d5f16bc8554c109a/data/trees/TURKS.json) | 491 · Sejlivede beredne skytter | 10 · Langtrækkende artilleri til lands og til vands |
| [Varangians](https://github.com/SiegeEngineers/aoe2techtree/blob/e56728e76b7d08301fba7b18d5f16bc8554c109a/data/trees/VARANGIANS.json) | 1473 · Riddere rammer flere | 1474 · Periodisk kasteangreb |
| [Vietnamese](https://github.com/SiegeEngineers/aoe2techtree/blob/e56728e76b7d08301fba7b18d5f16bc8554c109a/data/trees/VIETNAMESE.json) | 628 · Flere livspoint til elefanter | 629 · Guld som biprodukt af træ |
| [Vikings](https://github.com/SiegeEngineers/aoe2techtree/blob/e56728e76b7d08301fba7b18d5f16bc8554c109a/data/trees/VIKINGS.json) | 463 · Infanteri mod ridedyr | 49 · Styrk buer og langskibe |
| [Wei](https://github.com/SiegeEngineers/aoe2techtree/blob/e56728e76b7d08301fba7b18d5f16bc8554c109a/data/trees/WEI.json) | 1061 · Soldater giver passiv forsyning | 1062 · Tungere nærforsvar til ryttere |
| [Wu](https://github.com/SiegeEngineers/aoe2techtree/blob/e56728e76b7d08301fba7b18d5f16bc8554c109a/data/trees/WU.json) | 1080 · Brandskade til lands og til søs | 1081 · Ekstra affyringer fra tungt skyts |

## Opgraderinger af enheder

Der er 120 målenheder med en udløsende teknologi i det undersøgte udvalg. De henviser til 109 forskellige udløsere. To af dem er samtidig i de 199 teknologi-id'er ovenfor. Foreningen rummer derfor **306 forskellige id'er** på tværs af de to registre. Det er et teknisk mål for dækning, ikke antal knapper i en kamp. Enheders id'er og teknologiers id'er har hver deres betydning.

Her står hvert id for en udløsende teknologi til venstre for pilen, efterfulgt af de enheder, opgraderingen leder til. Grupperingen bruger målenhedernes type i træerne. Den første gruppe samler alle delte udløsere, så de kun tæller én gang. [Koden for særlige flådeopgraderinger](https://github.com/SiegeEngineers/aoe2techtree/blob/e56728e76b7d08301fba7b18d5f16bc8554c109a/scripts/generateDataFiles.py#L597-L607) forklarer, hvorfor én forbedring kan få virkning flere steder.

| Type | Udløser → målenhed(er) |
| --- | --- |
| Delt mellem flere mål | 2 → 757, 887 · 34 → 21, 529, 2627 · 35 → 442, 532, 1302, 2628 · 197 → 358, 1787 · 365 → 555, 761 |
| Delt mellem flere mål | 429 → 359, 1788 · 678 → 1227, 1255 · 753 → 1659, 1661 |
| Almindelig opgradering | 96 → 422 · 98 → 6 · 100 → 24 · 207 → 77 · 209 → 283 |
| Almindelig opgradering | 217 → 473 · 218 → 474 · 222 → 75 · 237 → 492 · 239 → 542 |
| Almindelig opgradering | 244 → 528 · 254 → 546 · 255 → 548 · 257 → 550 · 264 → 567 |
| Almindelig opgradering | 265 → 569 · 320 → 588 · 428 → 441 · 905 → 527 |
| Regional enhed | 236 → 330 · 372 → 533 · 384 → 753 · 434 → 752 · 481 → 875 |
| Regional enhed | 631 → 1134 · 715 → 1372 · 838 → 1746 · 980 → 1907 · 982 → 1903 |
| Regional enhed | 1033 → 1946 · 1351 → 2552 · 1352 → 2554 · 1402 → 2588 · 1451 → 2701 |
| Regional enhed | 1454 → 2704 |
| Særlig enhed | 27 → 765 · 60 → 773 · 360 → 530 · 361 → 553 · 362 → 559 |
| Særlig enhed | 363 → 531 · 364 → 554 · 366 → 560 · 367 → 558 · 368 → 556 |
| Særlig enhed | 369 → 557 · 370 → 534 · 371 → 561 · 398 → 694 · 432 → 726 |
| Særlig enhed | 448 → 832 · 450 → 829 · 468 → 868 · 472 → 871 · 504 → 878 |
| Særlig enhed | 509 → 881 · 521 → 207 · 526 → 1813 · 563 → 1003 · 565 → 1009 |
| Særlig enhed | 567 → 1015 · 569 → 1018 · 597 → 1006 · 599 → 1012 · 615 → 1122 |
| Særlig enhed | 617 → 1125 · 619 → 1128 · 621 → 1131 · 655 → 1155 · 680 → 1230 |
| Særlig enhed | 682 → 1233 · 684 → 1236 · 751 → 1657 · 779 → 1703 · 781 → 1706 |
| Særlig enhed | 786 → 1707 · 787 → 1709 · 826 → 1737 · 828 → 1761 · 830 → 1743 |
| Særlig enhed | 840 → 1749 · 843 → 1753 · 882 → 1792 · 885 → 1793 · 918 → 1802 |
| Særlig enhed | 920 → 1805 · 991 → 1910 · 1002 → 1922 · 1036 → 1951 · 1064 → 1961 |
| Særlig enhed | 1074 → 1970 · 1364 → 2564 · 1376 → 2568 · 1378 → 2571 · 1389 → 2581 |
| Særlig enhed | 1391 → 2584 · 1401 → 2587 · 1462 → 2706 · 1472 → 2709 · 1482 → 2712 |
| Uden type i træfilen | 376 → 691 |

For at efterprøve optællingen skal man danne mængden af id'er i hvert af felterne `civs.*.Tech` og `civs.*.Unit`. For hver tilgængelig enhed med en post i `data.unit_upgrades` tælles dens `ID` som udløser. Sammenlign dernæst de to mængder af teknologier. De fælles id'er er 34 og 35. De angiver hvert sit flådetrin.

[Se træerne visuelt](https://aoe2techtree.net/). Visningen kan ændre sig efter den fastlåste version. Teknologier, der kun indgår i særlige kampagner, Chronicles, Return of Rome og brugermodifikationer, ligger uden for denne optælling.

[Kildenote med metode og udgave](../../kilder/research/teknologier.md) · [Til sidens start](#teknologitræerne-i-tal)
