---
type: concept
title: Danerne og vikingerne
description: To nordiske civilisationer i Age of Empires II. Sammenlign økonomi og flåde, og slå 87 teknologier og 120 opgraderede enheder op efter alder og bygning.
tags: [aoe2, denmark, vikings, naval, technology-trees]
verified:
  - by: openwiki/0.9.0
    at: 2026-12-24T14:13:14.286Z
sources:
  - id: openwiki-source-7c94a74015d086c2e8f510db
    resource: repo://kilder/danmarks-herredoemme.md
  - id: openwiki-source-8f25369ee4718ede1dee3209
    resource: repo://kilder/research/norden.md
  - id: openwiki-source-76711dec728402348d7c8982
    resource: repo://kilder/research/teknologier.md
  - id: openwiki-source-5614d36ed3019266af55b5ea
    resource: repo://tests/test_vision.py
generated: { by: "codex", at: "2026-12-24T14:13:14.286Z" }
---

# Danerne og vikingerne

**Hvad sker der, hvis to herskere får samme adgang til havet, men har forskellige grunde til at bruge det?** De to profiler i Age of Empires II er et godt forsøg at lære af. Danerne kan tjene på at ødelægge bygninger. Vikingerne kan få flere krigsskibe ud af det samme budget. Begge kan vælge en søkrig, men de vurderer en ubeskyttet havn forskelligt.

[Forskelle i spillet](#to-forskellige-profiler) · [Overlap i tal](#hvor-meget-har-de-fælles) · [Forsøg med to herskere](#hvad-kan-vi-prøve-i-danernes-tidsalder) · [87 teknologier](#87-fælles-og-regionale-teknologier) · [120 enheder](#120-mål-for-opgraderinger) · [Metode](#sådan-kan-optællingen-efterprøves)

## To forskellige profiler

I [World’s Edges oversigt over The Viking Sagas](https://www.ageofempires.com/news/faq-the-viking-sagas/) er danerne en tilføjet civilisation. Vikingerne findes stadig og er ændret i samme forbindelse. [Opdatering 185872](https://www.ageofempires.com/news/age-of-empires-ii-definitive-edition-update-185872/) beskriver blandt andet, hvordan langskibet blev delt mellem flere profiler. Det giver en anden sammenligning end i originalspillet fra 1999.

Her sammenlignes [Danes](https://github.com/SiegeEngineers/aoe2techtree/blob/e56728e76b7d08301fba7b18d5f16bc8554c109a/data/trees/DANES.json) og [Vikings](https://github.com/SiegeEngineers/aoe2techtree/blob/e56728e76b7d08301fba7b18d5f16bc8554c109a/data/trees/VIKINGS.json) i data fra 27. oktober 2026. De trykte bonusser følger [profilernes tekster](https://github.com/SiegeEngineers/aoe2techtree/blob/e56728e76b7d08301fba7b18d5f16bc8554c109a/data/locales/en/strings.json) ved den revision. Se også [udviklernes gennemgang af danerne](https://www.ageofempires.com/news/danes-civilization-deep-dive/). Tallene beskriver den pågældende udgave.

| Hvornår mærker spilleren forskellen? | Danerne | Vikingerne |
| --- | --- | --- |
| Første investering | Arbejdere og fiskerbåde får 5 % ekstra føde ved aflevering. | Trillebør og trækvogn er gratis. Begge optræder i træet, selv om spilleren sparer den normale udgift. |
| Militær økonomi | Opgraderinger på kasernen og belejringsværkstedet koster 66 % mindre guld. Ødelagte bygninger giver bytte svarende til en fjerdedel af deres ressourcepris. | Rabatten på krigsskibe stiger fra 10 til 15 og 20 % gennem de tre sidste aldre. |
| Kamp fra kysten | Langskibe og væringegarde bevæger sig 10 % hurtigere. Jomsvikingen kan angribe bygninger og skibe med ild. | Fra feudaltiden får fodfolk 20 % mere liv. Den særlige kriger er bersærken. |
| Særvalg i borgtid | T1484 øger såret fodfolks skade. | T463 gør fodfolk farligere for ryttere og kamelenheder. |
| Særvalg i kejsertid | T1483 øger bygningsskade fra belejring og giver rækkevidde til udvalgte våben. | T49 øger angrebet for den almindelige bueskyttefamilie og langskibe. |
| Fordel for holdet | Belejringsvåben ser længere. | Havne er billigere at bygge. |

**En konkret forskel ved havnen.** Begge har T34 og T35. T34 peger i begge træer på krigsgalej, ildskib og krigsholk. T35 kan hos begge føre til galeon. Hos danerne tilkommer hurtigt ildskib, hos vikingerne karak. Eliteudgaven af langskibet følger separat via T372. En fælles teknologi kan derfor have forskellige virkninger alt efter de tilgængelige enheder. Se [den offentlige kode, der behandler flådeopgraderinger](https://github.com/SiegeEngineers/aoe2techtree/blob/e56728e76b7d08301fba7b18d5f16bc8554c109a/scripts/generateDataFiles.py#L597-L607).

## Hvor meget har de fælles?

| Register | Danerne i alt | Vikingerne i alt | Fælles | Kun hos danerne af de to | Kun hos vikingerne af de to |
| --- | ---: | ---: | ---: | ---: | ---: |
| Fælles og regional forskning | 69 | 66 | 56 | 13 | 10 |
| Særteknologier | 2 | 2 | 0 | 2 | 2 |
| Alle teknologier i profilens teknologiliste | 71 | 68 | 56 | 15 | 12 |
| Målenheder i opgraderingslisten | 23 | 22 | 18 | 5 | 4 |

Danerne og vikingerne har altså 56 teknologier til fælles i en samlet pulje på 83. For opgraderede enheder deler de 18 ud af 27. To tredjedele af mulighederne overlapper i begge registre, afrundet. Det er et mål for fælles valgmuligheder. Profilernes styrke afhænger også af priser, tidspunkt og modstander.

| Trin i træet | Danerne, teknologier | Vikingerne, teknologier | Danerne, målenheder | Vikingerne, målenheder |
| --- | ---: | ---: | ---: | ---: |
| I · Mørk tidsalder | 2 | 2 | 0 | 0 |
| II · Feudaltid | 15 | 14 | 1 | 1 |
| III · Borgtid | 32 | 31 | 8 | 8 |
| IV · Kejsertid | 22 | 21 | 14 | 13 |

Antallene viser, hvor en post ligger i træet, inklusive de særteknologier der hører til hver profil. I tredje tidsalder har de samme antal målenheder. De store forskelle i tilgængelige sluttrin bliver først synlige senere. På tværs af alle 56 profiler findes 31 af de 87 fælles og regionale teknologier i hvert eneste træ. For 19 af de 87 optræder samme teknologi i mere end én alder på tværs af træerne.

## Hvad kan vi prøve i Danernes Tidsalder?

Lad to af oplæggets herskere begynde med samme terræn, skov og flåde i hvert sit forsøg. Svend Tveskæg kan sende en besætning på togt. Absalon kan sikre en havn og beskytte gentagne handelsrejser. Brug egne regler for rejsetid, told og tab. Det er et forslag til en sammenligning, og valget af de fire første herskere står åbent.

1. Giv begge mulighed for en hurtig gevinst og for en længere indtægt. Før en første kamp med åbent vand og en anden med varsel om is.
2. Registrér første skibsordre, tidspunktet for første indtægt, mistede leverancer og hvor mange folk der er hjemme til forsvar. Lad modstanderen få mulighed for at flytte sin handelsrute.
3. Byt startsted. Hvis det alene er geografien, der afgør strategien, så justér fordelen ved togt eller handel. Hvis begge altid vælger samme vej uanset vinter og modspil, så undersøg hvad det koster at skifte.

Læs også om [vikingetogter](../spil/riget.md#vikingetogter), [Øresundstolden](../spil/riget.md#øresundstolden) og [spillerens valg ved en truet havn](udvikling.md#to-forsøg-med-samme-kyst).

**Sådan læses opslagene.** Kolonnen *Norden* sammenligner kun de to valgte profiler. *Danere* og *Vikinger* betyder, at den ene af de to har posten. *Begge* betyder, at de deler den, og *Andre* at den kun findes uden for disse to. *Profiler* tæller alle træer med posten. Flere aldre eller bygninger angiver variation på tværs af de 56 profiler. Bogstaverne T og U er tilføjet her, så tal fra to forskellige registre aldrig bliver blandet sammen.

## 87 fælles og regionale teknologier

De to særlige valg for hver civilisation står i [registret over særteknologier](teknologier.md#to-særvalg-pr-civilisation). De 87 øvrige poster står her. Tallet i første kolonne er en teknologi. De tre skift af tidsalder vises ved den alder, man forlader. Et romertal i en beskrivelse angiver et trin i en serie. Kolonnen Alder er den faktiske placering i træerne.

| Nr. | Valg eller virkning | Alder | Sted i træet | Profiler | Norden |
| --- | --- | --- | --- | ---: | --- |
| T435 | Større udholdenhed hos beredne styrker | II | Stald | 37 | Danere |
| T279 | Andet stentrin | II / III | Minelejr / Muldyrvogn / Bosættelse | 37 | Danere |
| T875 | Ekstra beskyttelse mod projektiler for udvalgt fodfolk | III | Kaserne | 25 | Danere |
| T437 | Højere skudtakt og bedre træfsikkerhed | III | Skydebane | 34 | Danere |
| T39 | Hurtigere ridedyr | III | Stald | 47 | Danere |
| T231 | Mere liv til klosterets folk | III | Kloster / Befæstet kirke | 47 | Danere |
| T316 | Omvend visse bygninger og belejringsvåben | III | Kloster / Befæstet kirke | 31 | Danere |
| T1452 | Længere rækkevidde for beredne armbrøstskytter | IV | Skydebane | 6 | Danere |
| T80 | Rytteriets rustning III | IV | Smedje | 36 | Danere |
| T233 | Hurtigere klar til ny omvendelse | IV | Kloster / Befæstet kirke | 42 | Danere |
| T438 | Kun én munk i gruppen skal hvile ved fælles omvendelse | IV | Kloster / Befæstet kirke | 46 | Danere |
| T63 | Tårnets sidste forsvarstrin | IV | Universitet | 37 | Danere |
| T373 | Mindre træ og kortere byggetid for skibe | IV | Universitet | 27 | Danere |
| T12 | Sædskifte, tredje trin i markbrug | III / IV | Mølle / Folwark / Bosættelse | 36 | Vikinger |
| T319 | Omvend modstanderens klosterenheder | III | Kloster / Befæstet kirke | 39 | Vikinger |
| T439 | Forhindr fjendens overtagelse ved tab af enheden | III | Kloster / Befæstet kirke | 32 | Vikinger |
| T54 | Kraner til hurtigere byggeri | III | Universitet | 36 | Vikinger |
| T194 | Forstærk mure og porte | III | Universitet | 43 | Vikinger |
| T909 | Ildskibets eksplosive angreb | III | Universitet | 29 | Vikinger |
| T221 | Tomandssav, tredje løft af skovbruget | III / IV | Tømmerlejr / Bosættelse | 36 | Vikinger |
| T321 | Arbejdere mod bygninger og rambukke | IV | Borg | 39 | Vikinger |
| T45 | Stærkere modstand mod omvendelse | IV | Kloster / Befæstet kirke | 50 | Vikinger |
| T51 | Arkitektur, øget holdbarhed | IV | Universitet | 30 | Vikinger |
| T906 | Liner, første fiskeritrin | I / II | Havn | 56 | Begge |
| T14 | Kumte, første løft af markudbyttet | I / II | Mølle / Folwark / Bosættelse | 55 | Begge |
| T22 | Beskyt landsbyboerne i kamp | I | Bycenter | 56 | Begge |
| T101 | Skift til feudaltid | I | Bycenter | 56 | Begge |
| T213 | Trillebør, hurtigere gang og større læs | I / II | Bycenter | 56 | Begge |
| T202 | Økser, første løft af skovbruget | I / II | Tømmerlejr / Muldyrvogn / Bosættelse | 56 | Begge |
| T55 | Hurtigere guldudvinding | I / II | Minelejr / Muldyrvogn / Bosættelse | 56 | Begge |
| T278 | Hurtigere stenbrydning | I / II | Minelejr / Muldyrvogn / Bosættelse | 56 | Begge |
| T602 | Fodfolk mod bygninger | II | Kaserne | 53 | Begge |
| T65 | Garn, andet fiskeritrin | II / III | Havn | 56 | Begge |
| T13 | Tung plov, mere føde og større bæreevne | II / III | Mølle / Folwark / Bosættelse | 55 | Begge |
| T48 | Hurtigere handel på ruten | II / III | Marked | 56 | Begge |
| T67 | Nærkamp I | II | Smedje | 56 | Begge |
| T74 | Fodfolkets rustning I | II | Smedje | 56 | Begge |
| T81 | Rytteriets rustning I | II | Smedje | 50 | Begge |
| T199 | Skudstyrke og rækkevidde I | II | Smedje | 56 | Begge |
| T211 | Skytternes rustning I | II | Smedje | 56 | Begge |
| T8 | Bygninger får længere udsyn | II | Bycenter | 56 | Begge |
| T102 | Skift til borgtid | II | Bycenter | 56 | Begge |
| T249 | Trækvogn, nyt løft af fart og last | II / III | Bycenter | 56 | Begge |
| T203 | Buesav, andet løft af skovbruget | II / III | Tømmerlejr / Muldyrvogn / Bosættelse | 56 | Begge |
| T182 | Andet guldtrin | II / III | Minelejr / Muldyrvogn / Bosættelse | 43 | Begge |
| T215 | Hurtigere fodfolk | III | Kaserne | 50 | Begge |
| T34 | Flådetrin for tre skibstyper | III | Havn | 56 | Begge |
| T23 | Mindsk afgift på hjælp til allierede | III | Marked | 56 | Begge |
| T68 | Nærkamp II | III | Smedje | 55 | Begge |
| T76 | Fodfolkets rustning II | III | Smedje | 55 | Begge |
| T82 | Rytteriets rustning II | III | Smedje | 49 | Begge |
| T200 | Skudstyrke og rækkevidde II | III | Smedje | 56 | Begge |
| T212 | Skytternes rustning II | III | Smedje | 55 | Begge |
| T46 | Grundlæggende modstand mod omvendelse | III | Kloster / Befæstet kirke | 56 | Begge |
| T252 | Hurtigere klosterenheder | III | Kloster / Befæstet kirke | 48 | Begge |
| T103 | Skift til kejsertid | III | Bycenter | 56 | Begge |
| T280 | Bygninger ser endnu længere | III | Bycenter | 56 | Begge |
| T47 | Kemi, krudt og projektiler | III / IV | Universitet | 56 | Begge |
| T50 | Stærkere murværk | III | Universitet | 53 | Begge |
| T93 | Bedre sigte mod mål i bevægelse | III | Universitet | 56 | Begge |
| T140 | Stærkere vagttårn | III | Universitet | 51 | Begge |
| T322 | Forsvar helt ind til muren | III | Universitet | 56 | Begge |
| T374 | Beskyt skibene mod projektiler I | III | Universitet | 56 | Begge |
| T377 | Belejringsvåbens rækkevidde og bygningsskade | III / IV | Universitet | 37 | Begge |
| T380 | Bedre kystforsvar mod skibe | III | Universitet | 39 | Begge |
| T908 | Skrog til højere fart I | III | Universitet | 55 | Begge |
| T35 | Næste flådetrin for de tilgængelige typer | IV | Havn | 56 | Begge |
| T315 | Hurtigere militær produktion i flere bygninger | IV | Borg | 56 | Begge |
| T379 | Befæstningers holdbarhed | IV | Borg | 39 | Begge |
| T408 | Efterretninger, afhænger af spilform | IV | Borg | 56 | Begge |
| T17 | Fjern afgift på hjælp til allierede | IV | Marked | 56 | Begge |
| T75 | Nærkamp III | IV | Smedje | 45 | Begge |
| T77 | Fodfolkets rustning III | IV | Smedje | 45 | Begge |
| T201 | Skudstyrke og rækkevidde III | IV | Smedje | 47 | Begge |
| T219 | Skytternes rustning III | IV | Smedje | 43 | Begge |
| T230 | Længere rækkevidde ved omvendelse | IV | Kloster / Befæstet kirke | 38 | Begge |
| T375 | Beskyt skibene mod projektiler II | IV | Universitet | 38 | Begge |
| T608 | Øget ildkraft fra tårne | IV | Universitet | 30 | Begge |
| T907 | Skrog til højere fart II | IV | Universitet | 43 | Begge |
| T1014 | Første udvidelse af dyreholdet | II | Mølle | 1 (Khitans) | Andre |
| T1013 | Anden udvidelse af dyreholdet | III | Mølle | 1 (Khitans) | Andre |
| T15 | Lavere omkostning ved køb og salg | III / IV | Marked | 39 | Andre |
| T436 | Forsvar og angreb mod spydfolk for rytterskytter | III / IV | Skydebane | 15 | Andre |
| T441 | Hurtigere heling under tag | III | Kloster / Befæstet kirke | 48 | Andre |
| T1012 | Tredje udvidelse af dyreholdet | IV | Mølle | 1 (Khitans) | Andre |
| T64 | Adgang til kanontårne | IV | Universitet | 18 | Andre |
| T910 | Ildskibets eksplosion ved forlis | IV | Universitet | 12 | Andre |

## 120 mål for opgraderinger

Find en enhed i anden kolonne. U står for målenheden, og T for den teknologi der giver opgraderingen. Flere U-numre kan dele samme T-nummer. Nogle tilsyneladende dubletter er samme type soldat repræsenteret ved flere bygninger. Navnene er korte danske søgeord. Søg på tallet efter U i [grunddata](https://github.com/SiegeEngineers/aoe2techtree/blob/e56728e76b7d08301fba7b18d5f16bc8554c109a/data/data.json) for at se detaljerne.

| Nr. | Opgradering | Udløses af | Alder | Sted i træet | Profiler | Norden |
| --- | --- | --- | --- | --- | ---: | --- |
| U359 | Hellebardist | T429 | III / IV | Kaserne / Bosættelse | 43 | Danere |
| U532 | Hurtigt ildskib | T35 | IV | Havn | 37 | Danere |
| U588 | Tung belejringsonager | T320 | IV | Belejringsværksted | 15 | Danere |
| U2712 | Jomsviking · elite | T1482 | IV | Borg | 1 (Danes) | Danere |
| U2701 | Tung bereden armbrøstskytte | T1451 | IV | Skydebane | 10 | Danere |
| U283 | Riddernes næste trin | T209 | III / IV | Stald | 39 | Vikinger |
| U2628 | Karak | T35 | IV | Havn | 48 | Vikinger |
| U694 | Bersærk · elite | T398 | IV | Borg | 1 (Vikings) | Vikinger |
| U492 | Fodskyttens tunge armbrøst | T237 | IV | Skydebane | 30 | Vikinger |
| U75 | Første opgradering af militsen | T222 | II | Kaserne | 52 | Begge |
| U77 | Langsværd | T207 | II / III | Kaserne | 51 | Begge |
| U358 | Pikener | T197 | II / III | Kaserne / Bosættelse | 54 | Begge |
| U473 | Tohåndssværd | T217 | III / IV | Kaserne | 49 | Begge |
| U567 | Sværdlinjens mester | T264 | III / IV | Kaserne | 39 | Begge |
| U21 | Krigsgalej | T34 | III | Havn | 56 | Begge |
| U529 | Ildskib | T34 | III | Havn | 56 | Begge |
| U2627 | Krigsholk | T34 | III | Havn | 56 | Begge |
| U422 | Forstærket rambuk | T96 | III / IV | Belejringsværksted | 51 | Begge |
| U6 | Erfarne spydkastere · elite | T98 | III | Skydebane / Bosættelse | 55 | Begge |
| U24 | Armbrøstskytte | T100 | III | Skydebane | 54 | Begge |
| U546 | Let rytteri | T254 | III | Stald | 49 | Begge |
| U2704 | Væringegarde · elite | T1454 | IV | Kaserne | 5 | Begge |
| U442 | Galeon | T35 | IV | Havn | 53 | Begge |
| U533 | Langskib · elite | T372 | IV | Havn | 4 | Begge |
| U542 | Tung skorpion | T239 | IV | Belejringsværksted | 39 | Begge |
| U548 | Tung belejringsbuk | T255 | IV | Belejringsværksted | 32 | Begge |
| U550 | Onager | T257 | IV | Belejringsværksted | 50 | Begge |
| U2588 | Champiløber | T1402 | II | Kaserne | 4 | Andre |
| U753 | Ørnekriger | T384 | III | Kaserne | 2 | Andre |
| U2552 | Champikriger | T1351 | III | Kaserne | 4 | Andre |
| U527 | Sprængskib | T905 | III | Havn | 50 | Andre |
| U474 | Tung bereden bueskytte | T218 | III / IV | Skydebane | 27 | Andre |
| U1787 | Pikener | T197 | III | Donjon | 1 (Sicilians) | Andre |
| U752 | Ørnekriger · elite | T434 | IV | Kaserne | 2 | Andre |
| U761 | Huskarl · elite | T365 | IV | Kaserne | 1 (Goths) | Andre |
| U1793 | Legionær | T885 | IV | Kaserne | 1 (Romans) | Andre |
| U1903 | Ildlanse · elite | T982 | IV | Kaserne | 5 | Andre |
| U2554 | Champikriger · elite | T1352 | IV | Kaserne | 4 | Andre |
| U2584 | Ibirapemakriger · elite | T1391 | IV | Kaserne | 1 (Tupi) | Andre |
| U2587 | Tempelvagt · elite | T1401 | IV | Kaserne / Kloster | 1 (Muisca) | Andre |
| U528 | Tungt sprængskib | T244 | IV | Havn | 25 | Andre |
| U691 | Kanongaleon · elite | T376 | IV | Havn | 20 | Andre |
| U832 | Skildpaddeskib · elite | T448 | IV | Havn | 1 (Koreans) | Andre |
| U1006 | Karavel · elite | T597 | IV | Havn | 1 (Portuguese) | Andre |
| U1302 | Drageskib | T35 | IV | Havn | 1 (Chinese) | Andre |
| U1709 | Bøhmisk haubits | T787 | IV | Belejringsværksted | 1 (Bohemians) | Andre |
| U1746 | Belejringselefant | T838 | IV | Belejringsværksted | 4 | Andre |
| U1907 | Tung raketvogn | T980 | IV | Belejringsværksted | 4 | Andre |
| U530 | Langbue · elite | T360 | IV | Borg | 1 (Britons) | Andre |
| U531 | Øksekaster · elite | T363 | IV | Borg | 1 (Franks) | Andre |
| U534 | Keltisk stormkriger · elite | T370 | IV | Borg | 1 (Celts) | Andre |
| U553 | Katafrakt · elite | T361 | IV | Borg | 1 (Byzantines) | Andre |
| U554 | Ordensridder til fods · elite | T364 | IV | Borg | 1 (Teutons) | Andre |
| U555 | Huskarl · elite | T365 | IV | Borg | 1 (Goths) | Andre |
| U556 | Mameluk · elite | T368 | IV | Borg | 1 (Saracens) | Andre |
| U557 | Janitshar · elite | T369 | IV | Borg | 1 (Turks) | Andre |
| U558 | Krigselefant · elite | T367 | IV | Borg | 1 (Persians) | Andre |
| U559 | Gentagelsesarmbrøst · elite | T362 | IV | Borg | 1 (Chinese) | Andre |
| U560 | Samuraj · elite | T366 | IV | Borg | 1 (Japanese) | Andre |
| U561 | Mongolsk mangudai · elite | T371 | IV | Borg | 1 (Mongols) | Andre |
| U726 | Jaguarkriger · elite | T432 | IV | Borg | 1 (Aztecs) | Andre |
| U757 | Hunnernes tarkan · elite | T2 | IV | Borg | 1 (Huns) | Andre |
| U765 | Fjerprydet bueskytte · elite | T27 | IV | Borg | 1 (Mayans) | Andre |
| U773 | Conquistador · elite | T60 | IV | Borg | 1 (Spanish) | Andre |
| U829 | Krigsvogn · elite | T450 | IV | Borg | 1 (Koreans) | Andre |
| U868 | Genovesisk armbrøst · elite | T468 | IV | Borg | 1 (Italians) | Andre |
| U871 | Ungarsk husar · elite | T472 | IV | Borg | 1 (Magyars) | Andre |
| U878 | Bojar · elite | T504 | IV | Borg | 1 (Slavs) | Andre |
| U881 | Inkaernes lange spyd · elite | T509 | IV | Borg | 1 (Incas) | Andre |
| U1003 | Orgelkanon · elite | T563 | IV | Borg | 1 (Portuguese) | Andre |
| U1009 | Bueskytte på kamel · elite | T565 | IV | Borg | 1 (Berbers) | Andre |
| U1015 | Malisk gbeto · elite | T567 | IV | Borg | 1 (Malians) | Andre |
| U1018 | Shotelkriger · elite | T569 | IV | Borg | 1 (Ethiopians) | Andre |
| U1122 | Ballista på elefant · elite | T615 | IV | Borg | 1 (Khmer) | Andre |
| U1125 | Karambitkriger · elite | T617 | IV | Borg | 1 (Malay) | Andre |
| U1128 | Burmesisk arambai · elite | T619 | IV | Borg | 1 (Burmese) | Andre |
| U1131 | Rattanskytte · elite | T621 | IV | Borg | 1 (Vietnamese) | Andre |
| U1227 | Bulgarsk konnik · elite | T678 | IV | Borg | 1 (Bulgarians) | Andre |
| U1230 | Keshik · elite | T680 | IV | Borg | 1 (Tatars) | Andre |
| U1233 | Kipchak · elite | T682 | IV | Borg | 1 (Cumans) | Andre |
| U1236 | Leitis · elite | T684 | IV | Borg | 1 (Lithuanians) | Andre |
| U1657 | Burgundisk lanserytter · elite | T751 | IV | Borg | 1 (Burgundians) | Andre |
| U1659 | Sergent · elite | T753 | IV | Borg | 1 (Sicilians) | Andre |
| U1703 | Polsk hammerkriger · elite | T779 | IV | Borg | 1 (Poles) | Andre |
| U1706 | Hussitervogn · elite | T781 | IV | Borg | 1 (Bohemians) | Andre |
| U1737 | Urumisværd · elite | T826 | IV | Borg | 1 (Dravidians) | Andre |
| U1743 | Chakramkaster · elite | T830 | IV | Borg | 1 (Gurjaras) | Andre |
| U1749 | Ghulam · elite | T840 | IV | Borg | 1 (Hindustanis) | Andre |
| U1761 | Stridsvogn fra Bengalen · elite | T828 | IV | Borg | 1 (Bengalis) | Andre |
| U1792 | Centurion · elite | T882 | IV | Borg | 1 (Romans) | Andre |
| U1802 | Skytte med kompositbue · elite | T918 | IV | Borg | 1 (Armenians) | Andre |
| U1805 | Georgisk monaspa · elite | T920 | IV | Borg | 1 (Georgians) | Andre |
| U1910 | Jurchenernes tunge rytter · elite | T991 | IV | Borg | 1 (Jurchens) | Andre |
| U1922 | Khitanernes liaodao · elite | T1002 | IV | Borg | 1 (Khitans) | Andre |
| U1951 | Tigerkavaleri · elite | T1036 | IV | Borg | 1 (Wei) | Andre |
| U1961 | Hvidfjersgarden · elite | T1064 | IV | Borg | 1 (Shu) | Andre |
| U1970 | Ildskytte · elite | T1074 | IV | Borg | 1 (Wu) | Andre |
| U2564 | Guechakriger · elite | T1364 | IV | Borg | 1 (Muisca) | Andre |
| U2568 | Konakriger · elite | T1376 | IV | Borg | 1 (Mapuche) | Andre |
| U2581 | Tupiernes bueskytte · elite | T1389 | IV | Borg | 1 (Tupi) | Andre |
| U2706 | Saksisk hird · elite | T1462 | IV | Borg | 1 (Saxons) | Andre |
| U2709 | Jarl · elite | T1472 | IV | Borg | 1 (Varangians) | Andre |
| U875 | Elefantbueskytte · elite | T481 | IV | Skydebane | 3 | Andre |
| U1012 | Bereden spydkaster · elite | T599 | IV | Skydebane | 1 (Berbers) | Andre |
| U1155 | Spydkasternes kejsertrin | T655 | IV | Skydebane | 1 (Vietnamese) | Andre |
| U2571 | Bolasrytter · elite | T1378 | IV | Skydebane | 1 (Mapuche) | Andre |
| U207 | Kamelrytternes kejsertrin | T521 | IV | Stald | 1 (Hindustanis) | Andre |
| U330 | Tung kamelrytter | T236 | IV | Stald | 12 | Andre |
| U441 | Husar | T428 | IV | Stald | 30 | Andre |
| U569 | Paladin | T265 | IV | Stald | 10 | Andre |
| U887 | Hunnernes tarkan · elite | T2 | IV | Stald | 1 (Huns) | Andre |
| U1134 | Slagelefant · elite | T631 | IV | Stald | 5 | Andre |
| U1372 | Stepperytter med lanse · elite | T715 | IV | Stald | 5 | Andre |
| U1707 | Vinget husar | T786 | IV | Stald | 2 | Andre |
| U1753 | Shrivamsharytter · elite | T843 | IV | Stald | 1 (Gurjaras) | Andre |
| U1813 | Persisk savar | T526 | IV | Stald | 1 (Persians) | Andre |
| U1946 | Tungt Hei Guang-rytteri | T1033 | IV | Stald | 3 | Andre |
| U1255 | Bulgarsk konnik · elite | T678 | IV | Krepost | 1 (Bulgarians) | Andre |
| U1661 | Sergent · elite | T753 | IV | Donjon | 1 (Sicilians) | Andre |
| U1788 | Hellebardist | T429 | IV | Donjon | 1 (Sicilians) | Andre |

## Sådan kan optællingen efterprøves

Brug [revisionens træfiler](https://github.com/SiegeEngineers/aoe2techtree/tree/e56728e76b7d08301fba7b18d5f16bc8554c109a/data/trees) og [hovedfilen](https://github.com/SiegeEngineers/aoe2techtree/blob/e56728e76b7d08301fba7b18d5f16bc8554c109a/data/data.json). Beskrivelserne er danske forklaringer baseret på [de engelske tekstnøgler](https://github.com/SiegeEngineers/aoe2techtree/blob/e56728e76b7d08301fba7b18d5f16bc8554c109a/data/locales/en/strings.json). Læs især profil 120211 og 120160. For teknologier og enheder anvendes navn og hjælpetekst i træet. Placeringen bygger på datafelterne. Hver af de 56 profiler er kontrolleret mod hovedfilens to mængder.

1. Gennemgå hver profils `units_techs`. Spring `node_status = NotAvailable` over. Registrér unikke kombinationer af profil, `use_type`, `node_id`, `age_id` og `building_id`.
2. Sammenlign profilens teknologi-id’er med `civs[profil].Tech`. Tag de to poster med `node_type = UniqueTech` ud af den første tabel. Behold dem i sammenligningen af samlet antal teknologier.
3. Begræns `civs[profil].Unit` til nøgler i `data.unit_upgrades`. Sammenlign med de tilsvarende enheder i træfilen. Brug opgraderingspostens `ID` som teknologinummer. Hold id’er adskilt efter type.
4. Saml hver række på tværs af profiler. Tæl en profil én gang, også ved flere bygninger. Beregn fællesmængde og forskelle for DANES og VIKINGS inden for hver type. De 112 særteknologier er alle forskellige i udvalget.

En opført enhed kan være påvirket af holdvalg, bonus eller særregler. Ved flere aldre og steder er kolonnerne to selvstændige oversigter. Slå den enkelte profil op for den præcise kombination. Eksempelvis vises trillebøren i første tidsalder hos [burgunderne](https://github.com/SiegeEngineers/aoe2techtree/blob/e56728e76b7d08301fba7b18d5f16bc8554c109a/data/trees/BURGUNDIANS.json) og i anden hos danerne og vikingerne.

[Se alle 112 særvalg](teknologier.md#to-særvalg-pr-civilisation) · [Kildenoten med datarevision](../../kilder/research/norden.md) · [Til sidens start](#danerne-og-vikingerne)
