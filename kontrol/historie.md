# Historisk formidling i kamp og efterspil

**Status, 24. december 2026.** [Mikkels mål](../kilder/historie/laering.md#opdrag-og-afgrænsning) er et lærerigt og historisk korrekt spil. Her er et forslag til formidling og afprøvning knyttet til eksisterende GDD-handlinger. [Spilleregler 1](../regler/spilleregler.md) og de versionsbundne svar i [PDD](../pdd/README.md) er uændrede. Tekstprøverne findes i Markdown. Visning i spillet, historikerens gennemgang og læringsudbyttet er endnu ikke afprøvet.

## Før spilleren vælger kamp

Vis tidsrum, sted og fortællingens præmis i samme felt som kampagnens navn. Oplysningen skal være synlig, selv hvis spilleren fravælger alle frivillige opslag. Her er et forslag til teksten for de to [nuværende kampagner](../regler/spilleregler.md#15--kampagner-computer-og-flere-spillere).

> **Haralds samling · Jelling, 900-tallet · Historisk inspireret**
>
> Kilderne peger på en strid mellem Harald Blåtand og hans søn Svend. I din kamp afgøres den ved Jelling, Odense og Roskilde. De tre mål og tidsfristen er spillets bud på, hvordan magtkampen kan spilles.

[Belæg for far og søn](../kilder/historie/personer.md#svend-tveskæg). Vis Dannebrog som et senere sagn, hvis hændelsen udløses.

> **Grevens Fejde · Aalborg, 1534 · Alternativ historie**
>
> Skipper Clement støttede Christian 2. Den 18. december indtog Johan Rantzau Aalborg for Christian 3. I denne kamp møder du i stedet Christian 4., født i 1577. Kan du holde byen og få mad til Randers?

[Belæg for stormen og for kongens fødeår](../kilder/historie/personer.md#skipper-clement). Til et senere historisk scenarie foreslås Rantzau som modstander på Christian 3.s side. Bevar forskellen mellem dokumenterede startvilkår og spillerens mulige udfald. Undersøg forsvarsværker, styrker og mål særskilt før en sådan regelændring. At udskifte kongens navn alene ville lade både leverancerne til Randers og den senere spilprofil stå uforklaret.

## Mens kampen kører

1. **Gør forskellen synlig.** Skriv fx *Sagn* ved Dannebrog, *Spilregel* ved tal og *Alternativ historie* ved en bevidst tidsblanding. Skeln med ord, også uden farver. En usikker tolkning får et forbehold ved selve påstanden.
2. **Lad spilleren vælge dybde.** Tilbyd et kort spørgsmål efter en synlig begivenhed. Gem opslaget til efter kampen. Vis forklaring, kildetype, tid, sted og henvisning ved åbning. Fortæl med egne ord. Humor fra rådgiveren mærkes som replik i spillet. Opdigtede vidner må aldrig stå som kilder.
3. **Hold læsning frivillig.** Opslaget må ikke standse en kamp, afsløre en skjult ordre eller ændre sølv, lærdom, moral, stemmer eller sejr. Gentag ikke et automatisk tilbud for samme opslag i samme kamp. Man må gerne genlæse det. Når en kilde ikke kan åbnes, er kortets tekst og kildeangivelse stadig læselige.
4. **Sammenlign efter kampen.** Eksempel ved en sejr med Clement. *Din kamp* viser de to leverancer og ejeren af Aalborg. *Den 18. december 1534* fortæller om stormen. *Hvad ved vi fra fundene?* omtaler den sandsynlige sammenhæng mellem massegraven og kampene. Ved nederlag ændres kun spillerens eget resultat.

## Tolv prøver til GDD og PDD

Hver række angiver en anledning, det spilleren skal kunne forstå, og en bevidst fejl til en modprøve. Ved implementering skal visningen have egne kontroller. Den kan ikke arve godkendelse fra en korrekt beregning i simulationen.

| Opslag | GDD | Anledning | Forventet skelnen | Fejl som skal opdages |
| --- | --- | --- | --- | --- |
| [H01](../kilder/historie/laering.md#h01-hvem-taler-gennem-stenen) | [`action.campaign`](../gdd-graph.md#gdd-node-action.campaign) | Harald når de tre målbyer. | Stenen fremsætter kongens eget udsagn. Målbyerne hører til kampen. | Gør sejren til bevis for at alle var kristne i 965. |
| [H02](../kilder/historie/laering.md#h02-hvem-høster-nu) | [`action.levy`](../gdd-graph.md#gdd-node-action.levy) | Indkald to af fire på gårdene. | Næste høst er fire mad. Bøden kan ses i brevet. | Vis fire som målt høsttab i 1085. |
| [H03](../kilder/historie/laering.md#h03-hvem-kom-først-til-havn) | [`action.wonder`](../gdd-graph.md#gdd-node-action.wonder) | Absalon opfører sit vidunder. | Bebyggelsen ved Havn er ældre end 1167. Domkirkens bygherre er usikker. | Tilskriv Absalon grundlæggelsen af både byen og den nuværende kirke uden forbehold. |
| [H04](../kilder/historie/laering.md#h04-hvilken-konge-blev-kronet) | [`action.mandate`](../gdd-graph.md#gdd-node-action.mandate) | Margrete sikrer et tilsagn. | Erik blev kronet. Unionsbrevet udtrykker også en hensigt. | Lad Margrete blive kronet som de tre rigers konge i 1397. |
| [H05](../kilder/historie/laering.md#h05-hvor-gammelt-er-sagnet) | [`action.dannebrog`](../gdd-graph.md#gdd-node-action.dannebrog) | Generobr startbyen som Harald. | Vis Sagn og tidsforskellen, også ved gensyn i en rapport. | Kald hændelsen et bekræftet vikingeslag under Dannebrog. |
| [H06](../kilder/historie/laering.md#h06-hvad-kom-der-hjem-med-skibet) | [`action.raid`](../gdd-graph.md#gdd-node-action.raid) | Togtet afregnes. | Spillets sølv kan ikke oplyse, hvordan Toke mistede sin frihed. | Giv Toke et opdigtet citat som øjenvidne. |
| [H07](../kilder/historie/laering.md#h07-hvor-blev-saltet-af) | [`action.export`](../gdd-graph.md#gdd-node-action.export) | Aflever sild hos en køber. | Rensning, salt og transport forklarer, hvordan fisk kunne sælges langt væk. | Lad læsning af kortet indføre et nyt krav om salt før salg. |
| [H08](../kilder/historie/laering.md#h08-hvornår-begyndte-tolden) | [`action.toll`](../gdd-graph.md#gdd-node-action.toll) | Første afgiftspligtige passage i Hold Helsingør. | Skeln mellem ca. 1429, 1497 og spilprisen på to sølv. | Sæt opkrævningens start til 1497 eller vis to sølv som historisk sats. |
| [H09](../kilder/historie/laering.md#h09-tre-konger-ved-aalborg) | [`action.campaign`](../gdd-graph.md#gdd-node-action.campaign) · [`action.revolt`](../gdd-graph.md#gdd-node-action.revolt) | Åbn Grevens Fejde eller læs om et oprør. | Clement støttede Christian 2. Rantzau førte Christian 3.s hær. Spillets Christian 4. er tydeligt mærket inden start. | Skriv at Christian 4. stormede Aalborg, eller forklar konflikten alene med skattesatsen. |
| [H10](../kilder/historie/laering.md#h10-hvilken-vej-tog-hæren-over-isen) | [`action.ice`](../gdd-graph.md#gdd-node-action.ice) · [`action.map`](../gdd-graph.md#gdd-node-action.map) | Vinter åbner Lillebælt på Danmarkskortet. | Den svenske hærs videre rute i 1658 gik via Langeland til Lolland. | Tegn den historiske rute som en aktiv isvej mellem Nyborg og Korsør. |
| [H11](../kilder/historie/laering.md#h11-hvad-betød-kongens-underskrift) | [`action.election`](../gdd-graph.md#gdd-node-action.election) | Spilleren indkalder til valg. | Håndfæstningen er et historisk eksempel på løfter. Tre af fem er et spilmål. | Beskriv fem faste bystemmer som kravet ved kongevalget i 1648. |
| [H12](../kilder/historie/laering.md#h12-på-hvilken-side-af-porten) | [`action.choose-ruler`](../gdd-graph.md#gdd-node-action.choose-ruler) | Vælg Leonora Christina. | Hun var fange. Ledelsen af øen og spionerne er alternativ historie. | Angiv hende som historisk borgherre på Hammershus. |

## Sådan efterprøves det

**Kilder.** Find påstanden i [personnoten](../kilder/historie/personer.md) eller [noten om riget](../kilder/historie/riget.md). Åbn den eksterne kilde ved det nævnte afsnit. Kontrollér navn, sted, år, kildetype, nærhed til begivenheden og den præcise usikkerhed. Ved strid beholdes begge læsninger, med begrundelse for formuleringen. To sider, der genfortæller samme tekst, er ikke to uafhængige vidner. Dater en faglig gennemgang og noter konkrete rettelser, når den har fundet sted.

**Dokumenter.** Kør `python3 -m unittest discover -s tests -p 'test_historie.py' -v`. Kontrollen sammenholder profiler, kildeafsnit, opgaver og handlings-id'er. Et gyldigt link kan stadig føre til en fejllæsning. Testen afgør ikke, hvilken fortolkning der er rigtig.

**Kørende spil.** Afspil samme ordrelog med opslag skjult, med et besvaret opslag og med gentagen åbning. Sammenlign tilstanden efter hvert sekund og det endelige resultat. Prøv også en hændelse uden for spillerens syn. En besked, der røber den, er en fejl, selv når simulationen er identisk. Indfør derefter hver fejloplysning i en kopi og kontrollér, at den bliver påpeget.

**Læring.** Prøv først med Helsingør. Bed spilleren afgive et bud på, hvad 1497 betyder, før svaret vises. Efter kampen vises en ny oplysning fra [Havn](../kilder/historie/personer.md#absalon). Bed spilleren forklare, om en borg omtalt i 1167 daterer den første bebyggelse. Et selvstændigt svar, der bruger sporene fra 1000-tallet og skelner mellem bygning og by, viser anvendelse af samme tanke et nyt sted. Notér ordret forklaring, behov for hjælp og eventuelle misforståelser. En rigtig dato alene er utilstrækkelig. Gentag på tværs af læseerfaring, før tekstlængde og sværhedsgrad fastlægges.
