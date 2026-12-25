# Danernes Tidsalder · Spilleregler 1

**Kampen om Danmark afgøres ved at få de rette folk og varer frem i tide.** Den samme færge kan bære to soldater, en forsyning eller en last sild. At besætte torvet, tjene på sundet og vinde købstadens tillid er tre forskellige resultater.

Dette er den gældende **arbejdsversion 1** til [bestillingen](../kilder/regelgrundlag.md). Brug [handlingskataloget](handlinger.md) til at finde hvert krav, den handling der udfører det, og et modbevis. [GDD-modellen](../gdd.json) angiver kontrakter og afhængigheder. [Prøverne](../records.json) angiver kontrolplanerne. En konflikt imellem dem skal rettes, før de berørte regler bruges.

**Status og tal.** Id'er på personer, ture, spillere og byer er positive. Nul i et numerisk id-felt betyder »ingen«. I ældre tekstfelter bruges navnet eller id som tekst og tomt ejerskab som null. En tidsangivelse i en ordre er kampens tid, aldrig maskinens ur. For allerede afgjorte hændelser angiver et beløb i en kvittering kun den nye bevægelse. Sidste saldo bevares. Et boolesk felt som »opfyldt« er resultatet fra det forudgående trin, aldrig et valg i spillerens ordre.

**Sådan læses versionen.** De fire tidsaldre, seks varer, fire grene, 16 projekter, gennemført overfart, 45 sekunders kontrol, tre varsler og de syv grænsetilfælde kommer fra [oplægget](../kilder/tre-spil.md). Mål, tider og tal dér er gjort entydige her. Øvrige værdier, kortforbindelser, enhedslister, undtagelser, prioriteringer, styrkeforhold og placeringer er nye standardvalg for version 1. De er spilfiktion og afventer spiltest. De omtales aldrig som historisk dokumentation eller som enkeltvis godkendte af Mikkel.

| Kampen begynder | Kampen afgøres |
| --- | --- |
| [01 · Tid, gyldighed og rækkefølge](#01--tid-gyldighed-og-rækkefølge) | [09 · Levering, handel og told](#09--levering-handel-og-told) |
| [02 · Start, kort og prøveforløb](#02--start-kort-og-prøveforløb) | [10 · Torv, forsyning og ejerskab](#10--torv-forsyning-og-ejerskab) |
| [03 · Ordrer, bevægelse og oplysninger](#03--ordrer-bevægelse-og-oplysninger) | [11 · Forskning, projekter og tidsaldre](#11--forskning-projekter-og-tidsaldre) |
| [04 · Arbejde og seks varer](#04--arbejde-og-seks-varer) | [12 · Aftaler, støtte og efterretning](#12--aftaler-støtte-og-efterretning) |
| [05 · Byggeri, produktion og forbedringer](#05--byggeri-produktion-og-forbedringer) | [13 · Herskere og vidundere](#13--herskere-og-vidundere) |
| [06 · Styrker, slag og reparation](#06--styrker-slag-og-reparation) | [14 · Sejr, nederlag og samtidighed](#14--sejr-nederlag-og-samtidighed) |
| [07 · Leding, skatter og hændelser](#07--leding-skatter-og-hændelser) | [15 · Kampagner, computer og flere spillere](#15--kampagner-computer-og-flere-spillere) |
| [08 · Færger, last og blokader](#08--færger-last-og-blokader) | [16 · Ændringer og kontrol](#16--ændringer-og-kontrol) |

## 01 · Tid, gyldighed og rækkefølge

Kampen starter ved t = 0. Den autoritative tid er hele sekunder. Én opdatering fører fra t til t+1. En ordre til t læses ved starten af intervallet. Alt arbejde i intervallet tæller én gang. En grænse nået ved t+1 afgøres ved **slutningen** af intervallet. Et færdigt projekt, en ny enhed eller en ny ordre fra en automatisk kø kan tidligst arbejde fra næste interval. Grafik må interpolere frit.

| Trin | Læs og afgør i denne orden | Lås før næste trin |
| --- | --- | --- |
| 1 | Brug sidste afsluttede stilling. Afvis forkert version, tid, afsender, genganger, ulovlig ordre, manglende syn, plads eller midler. Behandl tilbagekaldelser og nye ordrer i deres fælles rækkefølge. | Betaling, kø, reservation, aftale, indkaldelse og valg af mål. |
| 2 | Afgør vejr, forbindelser, rute og flytning. Registrér ankomst og krydsning med unikt id. Genberegn syn. | Positioner og en liste af mulige hændelser. |
| 3 | Beregn alle lovlige angreb ud fra samme øjeblik. Summér træffere, fjern døde og ødelagte mål. En sænket transport mister sin uafleverede last. | Overlevende, brudt forsvar, afbrudte opgaver. |
| 4 | Gennemfør arbejde, høst, byggeri, forsørgelse og losning hos overlevende. Registrér første levering, forbrug mad ved torvet, arbejd på forskning og råd. | Lagre, ankomster, leveringsbeviser, projektstatus og forsyning. |
| 5 | Beregn overtal i hver by med samme styrkeliste, opdatér ure, og overfør ejerskab samlet. | Én ejer pr. by. Ændringerne gælder allerede for trin 6. |
| 6 | Afregn hver gyldig passage, opfyld eller bryd løfter, anvend skat, uro og udløb. | Alle kandidaters gyldige stemmer og rutekvitteringer. |
| 7 | Opdatér først eksisterende sejrsforsøg, registrér derefter nye varsler med start ved t+1. Afgør alle vindere samlet. | Ét resultat, hændelseslog og næste synsbillede. Efter slut fryser spillet. |

Ved samtidige ordrer gælder stigende **spiller-id, løbenummer**. Ved uløste valg om samme ressource bruges dernæst stigende objekt-id. Id'er er positive heltal, oprettet i denne rækkefølge og aldrig genbrugt. Samme ordre-id er parret af spiller-id og løbenummer. Første afgørelse gemmes også ved afslag. Genlevering returnerer den gamle kvittering uden ny virkning. Ændret indhold under samme id afvises. Hændelser bruger kamp-id, type, afsenderobjekt, tur-id og delmål som nøgle. Spilklienter kan ikke angive ejerskab, betaling, overtal eller en færdig levering.

Alle antal, priser, afstande og intervaller er heltal. Afvis negative værdier, tomme nødvendige id'er, ukendte varianter, ugyldige poster og aritmetisk overløb før ændring. Lager må aldrig blive negativt. Ordreafslag ændrer kun log og tilbagemelding. En gruppeordre med én ulovlig deltager afvises samlet. Den første gældende grund er slut, version, tid, id, ejerskab, syn, mål, vej, krav, plads, pris. Én offentlig besked om ukendt mål dækker også et mål ingen har set.

## 02 · Start, kort og prøveforløb

**Vælg først spilform og kort, derefter hersker, modstandere og startperiode.** Vis for alle hvilke sejre, hold og særregler der er aktive. Gem konfigurationen i kampen. To spillere må hverken bruge den samme profil eller samme startby. Laveste spiller-id får første gyldige valg. Ved uenighed venter start på nyt valg. Byernes id følger bylisten i kapitel 02 fra venstre mod højre uden gentagelser. På det lille kort bruger angriberen spiller-id 1 og forsvareren 2. Personens levetid ændrer ingen periode. Ved start får alle landstyrker deres højeste liv, tom vej og klar nedkøling. Ingen tidligere betalinger, varsler, projekter, tilbud eller reserver er registreret, medmindre andet står i opstillingen. Standard er solo mod én computer på Øresund. Den lille prøve bruger identiske styrker uden herskereffekt. Det store kort starter i vikingetiden. De fire første valgbare er Harald, Svend, Absalon og Margrete. Alternativ historie åbner alle ti.

**Øresund.** Seks knudepunkter i et lokalt koordinatsystem med én afstandsenhed pr. sekund for fodfolk. Sydhavn (0,0), skov (−4,0), gård (0,4), vad (8,0), Helsingør (16,0), handelsby (0,−12). Landvejen følger skov–Sydhavn 4, gård–Sydhavn 4, Sydhavn–vad 8 og vad–Helsingør 8. Søvejen Sydhavn–Helsingør er 20, Sydhavn–handelsby 24. Tallene er spilafstande. Ingen passage går ad en tegnet genvej. Torv, forsvar, havn, gårde og lager er særskilte mål ved byknuden. Kortet er et spiludsnit, hvor Sydhavn og handelsby er funktionsnavne. Is er slået fra.

| Opsætning | Start og særregler | Afslutning |
| --- | --- | --- |
| Fra skov til skib | Sydhavn, ét langhus, fire bønder, 3 træ, 12 mad, øvrigt nul. Skov med 60 træ. Ingen fjende. Kun træ, byggeri, flåde og kamera er aktive. | Første færdige færge i egen havn. |
| Hold Helsingør | Renæssance. A i Sydhavn med fire bønder, én øksekriger, én færge og én spejder. B har Helsingør, fire bønder, én øksekriger, ét vagtskib og et forsvar med 12 liv. Begge har langhus, fire gårde, havn, vagtstue og lærd. Ved start arbejder de fire bønder på hver sin gård. Begge kan markere en gård og flytte folk. Lager pr. side er 24 træ, 40 mad, 12 sten, 40 sølv, 4 sild og 0 øl. Neutral handelsby accepterer sild. | Vind ved første afgiftspligtige passage efter A har erobret byen og mens A ejer den. Ellers vinder B ved 600. En passage i sekund 600 afgøres før fristen. |
| Viden på kysten | Samme to hjemsteder og lagre. Vikingetid, ingen vagtskibe i fredelig udgave. I truet udgave kommer ét fjendtligt vagtskib fra nord efter 30 sekunder. | Første gennemførte aldersskift. Ved samme sekund deles sejren. |
| Danmark | Startby efter profil. Langhus, vagtstue, fire bønder på hver sin gård, én øksekriger, en lærd, en spejder og samme lager som i Hold Helsingør. Alle øvrige byer er neutrale med vagtstue, havn hvis kyst, 12 forsvarsliv og én passiv vagt. | Saml Danmark eller Kampen om kronen efter kapitel 14. |

Hver by har i sin udbygning plads til fire gårde og mindst én skov med 120 træ og ét brud med 80 sten, begge i afstand 2 på hver sin korte landsti fra byen, medmindre andet står ovenfor. Jyske byer starter med yderligere 40 i hver forekomst. I introduktionen er bønderne ledige ved langhuset. Når en spiller intet arbejdssted har valgt, forbliver folk ledige på hjemknuden. En neutral vagt forsvarer torvet inden for egen rækkevidde og kan besejres. Almindelig civil handel er tilladt med neutrale byer. De åbner aldrig automatisk for tropper gennem deres torv. Et angreb på en neutral by gør vagten fjendtlig over for angriberen.

**Danmarkskortets bindende forbindelser.** Mellem hvert nabopar på samme linje findes en kant i begge retninger. En kant er åben, medmindre en regel lukker den. Alle landkanter har længde 12 og alle søkanter 24, bortset fra undtagelserne. Ekstra byer, kryds eller anløb må ikke opstå ved at flytte grafikken.

| Underlag | Forbindelser |
| --- | --- |
| Jylland | Aalborg – Randers – Aarhus – Jelling – Kolding – Fredericia. Jelling – Ribe. |
| Fyn | Middelfart – Odense – Nyborg. |
| Sjælland | Korsør – Ringsted – Roskilde – København – Helsingør. Ringsted – Vordingborg. Roskilde – Frederiksborg – Helsingør. |
| Indre farvande | Aalborg – Aarhus – Fredericia – Middelfart – Nyborg – Korsør – Vordingborg – København – Helsingør. Aarhus – Helsingør. Lillebælt mellem Fredericia og Middelfart er 12. Storebælt mellem Nyborg og Korsør er 20. |
| Østersøen | København – Rønne og Vordingborg – Rønne måler 48 hver. Bornholm har ingen landforbindelse. |

En kystknude er et endepunkt på en søkant. Øresundstold ligger på den sidste afstandsenhed ind mod Helsingør fra København eller i modsat retning ved udsejling. På prøvekortet gælder det samme ved Sydhavn–Helsingør. Kun ét snit pr. enkeltrejse. Vejlængde bestemmer bevægelse. For kamp og syn tæller den korteste fysiske afstand langs kortets kanter til et mål, også inde på en kant. Modsat rettede bevægelser bruger samme kant. Skove, søer og åer uden udlagt vej kan ikke krydses til fods. Vej over et vad følger landreglen. Kyst, vand, is og torv skal kunne skelnes ved alle zoomtrin.

## 03 · Ordrer, bevægelse og oplysninger

Venstreklik vælger en egen enhed eller inspicerer et kendt sted. Træk vælger egne enheder i rammen. Tilføj med Skift, gem en gruppe med Ctrl og et ciffer, genkald med cifret. Døde medlemmer falder ud. Højreklik giver den viste ordre. Tastaturvalg, bekræft og annullér tilbyder de samme handlinger. Vis destination, varighed, pris, reserverede pladser, mistet høst og første afvisningsgrund før bekræftelse. Den første spillerhandling i introduktionen er at vælge én ledig egen bonde og en tilgængelig skov. Vis straks »Henter træ«. Beholdningen er stadig 3.

**Opgaver.** Ny direkte ordre erstatter den endnu ikke udførte del af enhedens vej. Skift tilføjer bagest, højst otte ordrer inklusive den aktive. Stop sletter resterende vej og sætter enheden i ro på dens faktiske position. Det skaber ingen tilbagebetaling. Ved ugyldigt næste mål standses køen med besked. En mødeplads gælder kun nye enheder. Ved hold position kan en enhed besvare et angreb inden for rækkevidde uden at forfølge. Ved patrulje vendes mellem to gyldige punkter. Automatisk angreb vælger nærmeste synlige fjende, derefter laveste id. Angreb med udtrykkeligt mål går først.

**Vejvalg.** Brug korteste lovlige vej til målet. Lige lange veje afgøres ved den alfabetisk første samlede liste af knudenavne i UTF-8. Fremdrift svarer til hastigheden pr. sekund. Overskydende afstand fortsætter på næste kant i samme vej. Der udføres højst én ankomst pr. aktiv ordre pr. sekund. Enheder kan dele sted. Intet skift mellem land og sø uden indskibning. Ved blokeret næste kant genberegnes fra knuden. Ved manglende vej beholdes ordren i venteposition. Der betales ingen ekstra pris for genberegning.

**Syn.** Levende ejede enheder ser 4 afstandsenheder, spejdere 8, bemandede tårne 10 og ejede byer 6. Et bemandet tårn har én stationeret soldat. Fjender inden for den inklusive grænse ses. Ingen ekstra sigt gennem en skovknude mellem kilde og mål. Del løbende udsyn med aktive allierede. Når et mål forlader synet, bevares kun type, seneste position og observationstid som en grå markør. Et synligt tomt sted fjerner markøren. Gammelt kendskab må kun bruges til at undersøge stedet. Det giver hverken direkte mål, ny last eller nuværende liv. Landskabet huskes efter udforskning. Ved start ses kun eget område efter samme regel.

**Kamera og hjælp.** Panorér med minikort, træk eller piletaster, og zoom mellem 0,5 og 3 med trin på 0,25 omkring markøren. Bevar verdenspositioner og markering. Vis tid, lager, aktive køer, ledige folk, trusler og varsler i tekst og symboler. Vigtigste varsel først efter nærmeste frist, dernæst laveste id. Markér årsag, sted og konkret modsvar. Ét klik eller Enter centrerer. Gentag ikke samme signal hver opdatering. En valgfri dansk rådgiver kan kommentere én gang pr. begivenhed. Humoren må ikke skjule beløb eller frist. F.eks. »Byfogeden har talt soldaterne to gange. Det hjælper desværre ikke.«

## 04 · Arbejde og seks varer

Alle priser er i hele enheder. Rækkefølgen i en lagervektor er altid **træ, mad, sten, sølv, sild, øl**. Fødevarer, korn og mad betegner samme vare. Rigets lager deles mellem dets fungerende bygninger. Last på skibe, forsyning ved et torv og valgkampens pant er trukket ud af lageret. De kan ikke bruges to steder. En bys fald overfører lokale anlæg og afskærer arbejde dér. Det giver ingen ret til modstanderens fælles lager. En bys første havn skal også kunne finansieres over land.

| Vare | Hvordan den skabes | Forbrug og grænse |
| --- | --- | --- |
| Træ | Én arbejder i skoven leverer 2 pr. 5 aktive sekunder. Højst tre pr. skov. | Bygninger, skibe, våben og reparation. Begrænset rest. |
| Mad | Én bonde pr. gård giver 2 ved hver fælles høst, når tiden er delelig med 30. | Befolkning, soldater, transport, tidsaldre, øl. Gårde tømmes aldrig. |
| Sten | En arbejder ved et brud leverer 1 pr. 5 aktive sekunder. Højst tre pr. brud. | Forsvar, monumenter og byudvikling. Begrænset rest. |
| Sølv | Grundindtægt 4 pr. ejet by ved hvert helt minut plus skat, handel, told og togter. | Uddannelse, viden, aftaler og pant. Kredit er udelukket. |
| Sild | En fiskerbåd i drift ved en fiskekaj giver 2 pr. 20 aktive sekunder. | Handelslast på 2. Ingen automatisk omdannelse til mad. |
| Øl | Et bryggeri binder 2 mad ved start og leverer 1 øl efter 20 sekunder. | En lokal fest koster 1 øl. Ingen virkning før betaling. |

En bonde går til arbejdsstedet. Første arbejdstrin starter sekundet efter ankomst. Udbytte sættes direkte på lageret ved afsluttet arbejde. Ved hver afslutning flyttes det mindste af kapacitet og rest. Ved samtidig tømning går laveste arbejder-id først. Tom kilde giver nul og ledighed. Ny ordre eller tab af arbejdssted sletter igangværende, uafsluttet arbejde uden at fjerne materiale fra kilden. Ved to lige placerede arbejdere vælges altid laveste id. Ved høst tæller kun bønder som er på gården og hverken er indkaldt, på vej eller på anden opgave. En indkaldelse i høstintervallets trin 1 gælder ved samme høst.

**Forsørgelse.** Ved hvert helt minut efter høst betales 1 mad pr. påbegyndt gruppe på fire levende personer. Bønder, lærde, spejdere, lejesoldater og soldater tæller også om bord og på togt. Skibe tæller nul. Brug højst den tilgængelige mad. Et underskud giver +1 uro i hver ejet by og pauser ny uddannelse indtil næste fuldt betalte minut. Allerede betalte ordrer fortsætter. Træningskortet Fra skov til skib har hverken forsørgelse, skat eller oprør.

**Pladser.** Et langhus giver 8 personpladser, en gård 2, en købstad 6. Grundkapacitet pr. spiller er 4, samlet loft 120. Reservér plads ved bestilling af en person. Frigiv den ved død eller aflysning. Ved tab af boliger dør ingen. Afvis nye personer, hvis levende, reserverede og den nye person tilsammen overskrider grænsen. Ved indkaldelse beholdes samme person-id og plads. Skibe bruger kaj og byggetid uden at beslaglægge en personplads.

## 05 · Byggeri, produktion og forbedringer

Bogstaverne T, M, S og D betyder træ, mad, sten og sølv. Et tal efter bogstavet er antal. Alder I–IV er minimum. Tid i sekunder. En by har én grund pr. anlægstype, dog fire gårde og én ekstra boliggrund til langhus. Placér kun på en ledig egnet grund ved en egen by med adgang fra land. Havnen bruger byens eneste vandgrund. En fjendtlig garnison på grunden eller et ikke afsluttet ejerskifte spærrer nyt byggeri.

| Anlæg | Alder | Pris | Tid | Liv | Funktion efter færdiggørelse |
| --- | --- | --- | ---: | ---: | --- |
| Langhus | I | T10 | 12 | 30 | Bønder, lærde, spejdere, bolig og råd. Ét fælles råd pr. rige ved det ældste bevarede langhus. |
| Gård | I | T4 | 8 | 12 | Én mark og to personpladser. |
| Vagtstue | I | T10 | 12 | 24 | Fodfolk, ryttere, skytter og belejringsvåben efter alder. |
| Havn | I | T12 | 12 | 30 | Færge, fiskerbåd, vagtskib, langskib og senere orlogsskib. |
| Tårn | I | T8 S4 | 12 | 20 | Bemandskab giver udvidet syn og én pil hvert andet sekund. |
| Runesten | I | S6 | 10 | 12 | Nærmeste egen by får −1 uro ved færdiggørelse, én gang pr. by pr. kamp. |
| Kirke | II | T8 S8 | 20 | 30 | Hver fuld minutstermin giver −1 uro lokalt før oprørsprøven. |
| Købstad | II | T12 S4 D6 | 20 | 35 | Seks boliger, indenlandsk bytte og købstadsbrev. |
| Bryggeri | II | T8 S2 | 10 | 16 | En ølkø og festordre i byen. |
| Træborg | II | T18 S4 | 25 | 40 | Torvets værn med to garnisonspladser. |
| Ridderborg | III | T12 S18 D8 | 35 | 70 | Erstatter træborgen, fire pladser og adgang til riddere. |
| Kongeslot | IV | T20 S24 D16 | 45 | 100 | Erstatter ridderborgen, seks pladser, mulighed for at flytte rådet hertil. |
| Kystbatteri | IV | T12 S12 D10 | 30 | 35 | Kræver projekt og kyst. Én kanon låst mod en valgt søkant. |

**Forløb.** Vælg ejer, produkt og grund eller bygning. Kontrollér alder, pladser, adgang, byggemester, ledig reservation og samtlige priser efter rabat. Én accepteret ordre betaler hele prisen, opretter ét job og viser saldo og sluttid. Ved fejl bevares alt. Et byggeri reserverer grunden og én egen bonde, som først arbejder på stedet. Et fundament kan angribes fra byggestart og har 1 liv. Ved ødelæggelse tabes arbejdet. Ved færdig ombygning erstattes det gamle værn med det nye ved fuldt liv. Indtil da består det gamle værn. Hvis det gamle værn falder, går ombygningen tabt.

**Kø.** Hver producent har fire betalte pladser inklusive den aktive. Ældste først. Forskning, rådet og monumentbyggeri har særskilte pladser. Et færdigt produkt opstår ved bygningen eller kajen og får dens mødepunkt. Kan det ikke placeres, venter det færdigt uden dublet. En køplads kan annulleres før arbejdet starter mod præcis det betalte beløb. Efter første arbejdssekund er beløbet brugt. Ved erobring eller ødelæggelse slettes tabte produktionskøer, vareordrer og fundamenter uden refusion til nogen. Frigiv overlevende byggere. Ved overtagelse har værn med nul liv fortsat nul liv.

**Kajvalg.** Alle fungerende havne kan håndtere én ind- eller udgående last pr. sekund og bygge almindelige skibe. En specialisering koster T6 og 10 sekunders havnetid. Vælg én af fiskekaj, varehus eller værft. Fiskekaj kan beskæftige én fiskerbåd. Varehus giver to laster pr. sekund. Værft afkorter nye skibes byggetid med en femtedel, rund op, og kan forbedre skibe. Skifte kræver tom havnekø og ingen igangværende lastning. Gammel effekt ophører ved bestilling. Et tab af kaj betyder kø eller returrejse, aldrig tab af en allerede betalt last alene på grund af ventetid.

**Bytte og forbedring.** I en købstad kan man sælge 4 mad for 1 sølv eller bruge 4 sølv på 2 træ eller 1 sten. Højst én portion pr. by pr. 10 sekunder. Ingen prisændring i version 1. I alder II kan vagtstuen bruge 10 sølv og 20 sekunder på bedre buer. I alder III kan værftet bruge 12 sølv og 20 sekunder på forstærkede skrog. Hver forbedring bestilles højst én gang pr. rige og optager producentens normale kø. Den giver henholdsvis +1 angreb til egne bue- og armbrøstskytter eller +1 panser til egne fartøjer. Beregn fra grundværdi for både eksisterende og nye enheder. Gentagne aflæsninger lægger aldrig flere tillæg til.

## 06 · Styrker, slag og reparation

Alle enheder koster én plads bortset fra skibe. Produktionssted følger kapitel 05. En aktiv leding erstatter en bonde, en spion uddannes i en købstad. En lærd arbejder på stedet. Forsvarere i et tårn eller værn tæller hverken som besættere eller som et ekstra selvstændigt angreb. Tårnets pil har angreb 4 og rækkevidde 6. En garnison i en borg affyrer én fælles pil med samme værdier. Kystbatteriet bruger kanonens tal.

| Type | Alder | Pris | Sek. | Liv | Angreb | Panser | Rækkevidde | Sek. pr. slag | Fart | Særligt |
| --- | --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | --- |
| Bonde | I | M4 | 8 | 8 | 0 | 0 | 0 | 0 | 1 | Udfører ét arbejde ad gangen. |
| Lærd | I | M4 D6 | 12 | 6 | 0 | 0 | 0 | 0 | 1 | Én plads pr. by til forskning. |
| Spejder | I | M4 | 8 | 8 | 1 | 0 | 1 | 2 | 3 | Kan undersøge ukendte steder. |
| Leding | I | indkald | 0 | 8 | 3 | 0 | 1 | 2 | 1 | Fodfolk. Kan vende hjem. |
| Øksekriger | I | M6 T2 | 10 | 14 | 5 | 1 | 1 | 2 | 1 | Fodfolk. +2 mod skytter. |
| Spydmand | I | M5 T2 | 10 | 12 | 4 | 1 | 1 | 2 | 1 | Fodfolk. +5 mod riddere. |
| Bueskytte | II | M4 T4 | 12 | 9 | 4 | 0 | 5 | 2 | 1 | +2 mod leding. |
| Lejesoldat | II | D8 | 6 | 12 | 4 | 1 | 1 | 2 | 1 | Fodfolk. Kræver købstad i byen. |
| Spion | II | D10 | 16 | 6 | 0 | 0 | 0 | 0 | 1 | Opererer mod løfter. |
| Ridder | III | M10 D8 | 20 | 24 | 7 | 3 | 1 | 2 | 3 | +3 mod skytter. Kræver ridderborg eller slot. |
| Armbrøstskytte | III | M6 T4 D3 | 16 | 10 | 6 | 1 | 5 | 3 | 1 | +3 mod riddere. |
| Blide | III | T14 S4 | 25 | 14 | 4 | 0 | 8 | 5 | 1 | +12 mod bygninger og værn. Minimumsafstand 3. |
| Musketer | IV | M6 D6 | 15 | 12 | 8 | 1 | 5 | 3 | 1 | Skytte. |
| Kanon | IV | T8 S6 D10 | 24 | 16 | 9 | 1 | 8 | 4 | 1 | +10 mod bygninger og værn. Minimumsafstand 2. |
| Færge | I | T10 | 10 | 14 | 0 | 0 | 0 | 0 | 2 | To pladser. |
| Fiskerbåd | I | T6 | 8 | 8 | 0 | 0 | 0 | 0 | 2 | Fisker uden lastrum. |
| Vagtskib | I | T12 | 12 | 16 | 5 | 1 | 4 | 2 | 3 | +2 mod transport. |
| Langskib | I | T16 M4 | 16 | 24 | 6 | 1 | 3 | 2 | 3 | Krigsskib til togt. |
| Orlogsskib | IV | T24 D10 | 28 | 38 | 10 | 3 | 7 | 4 | 2 | +5 mod kystanlæg. |

**Kampreglen.** Kun overlevende, ikke indskibede enheder med angreb over nul, et synligt fjendtligt mål og færdig nedkøling kan angribe. Afstande er inklusive. Fodfolk og riddere rammer landmål. Skytter og kanoner rammer også sømål i rækkevidde. Blider rammer kun land. Krigsskibe kan ramme sømål og landmål på kystknuden. Find højst ét mål pr. angriber. Angreb giver højst ét træf og ingen tilfældig variation. Enhedens første slag er klar straks. Et slag ved sekund 7 med interval 2 kan gentages ved 9. Døde kan ikke afgive en ny ordre. Påbegyndte samtidige træffere tæller, selv om begge falder.

**Skade pr. træf** er maksimum af 1 og angreb + typebonus + profilbonus + forbedring + moralbonus − panser − dækning. Brug kun den ene relevante typebonus. Skytter er bueskytte, armbrøstskytte og musketer. Bygninger har panser 2, værn 3, fundament 0. En forsvarende landenhed på egen torvknude med intakt værn får 1 dækning. Moral mindst 7 giver +1 angreb til landtropper. Summer de enkelte skader og begræns liv til mindst nul. En spydmand mod en uskadt ridder uden øvrige tillæg giver 4 + 5 − 3 = 6 skade. Mod en bonde giver den 4. Fart, afstand eller en føring i point øger aldrig skaden alene.

**Genopretning.** En bonde ved en beskadiget egen bygning eller et eget skib i havn kan bruge 1 træ for op til 5 liv efter 5 uafbrudte sekunder. Også byens værn kan genopføres fra nul efter afsluttet strid. Under aktiv belejring kan værnet ikke repareres. Personer i egen by heler 1 liv pr. 5 sekunder uden kamp. Ny skade nulstiller helingsuret. Maksimum er typeværdien. Ved død frigives jobbet. En person om bord kan ikke kæmpe eller hele.

## 07 · Leding, skatter og hændelser

**Ledingen** tager præcis de valgte levende bønder fra egne gårde og gør dem til fodfolk samme sted. Ved manglende antal afvises ordren samlet. Fire bønder med udbytte 2 og én soldat bliver ved indkaldelse af to til to arbejdere, tre soldater og næste høst 4. Bevar liv, ejer, hjem og id. Døde vender aldrig hjem. Hjemsendte er ubevæbnede og går til egen ledig hjemgård. Hvis den er tabt, vælges nærmeste egen ledige gård og ellers nærmeste egen by som ledig bonde. Ingen høst på rejsen.

**Byfred.** Ved helt minut får en by grundindtægten og skat efter niveau 0, 1 eller 2. De giver henholdsvis 0, 2 eller 4 ekstra sølv og −1, 0 eller +2 uro. Normal skat er 1. Uro starter på 0 og begrænses til 0–6 efter alle ændringer. Medregn også forsørgelse og kirke. En fest for 1 øl sænker straks uro med 2 og giver +1 moral til egne landtropper ved byen i 30 sekunder. Højst én fest pr. by pr. 60 sekunder.

**Oprør** varsles ved høj skat og mindst 4 uro efter afregning. Vis 30 sekunders frist. Falder skat eller uro under kravet, slettes varslet straks. Ellers bliver to oprørere med ledingens værdier fjendtlige ved torvet ved fristen. De angriber nærmeste forsvarer og standser byens grundindtægt og skat indtil besejret. De kan ikke selv vinde en by eller en stemme. Et aktivt oprør blokerer nye varsler. Ved ophør sættes uro til 1. Ejerskifte sletter et varsel, ikke levende oprørere.

**Vinter.** I Danmark er de sidste 120 sekunder i hver cyklus på 600 vinter. Ved t = 480 varsles frost. Ved 500 ≤ t modulo 600 < 580 bærer Lillebælt, og kun Lillebælt i denne udgave. Søtrafik dér stopper. Ved 560 varsles tø. Når underlaget skifter, returnerer alle på den berørte kant uden skade til nærmeste lovlige bred, ved lige afstand til afgangsstedet. De kan tidligst flytte igen næste sekund. Bærende is er en midlertidig landkant, som også fjernes fra planlagte ruter ved tøbrud. Et vinterikon alene giver ingen vej.

**Togt.** I alder I og II kan ét eget ledigt langskib ved en havn sejle ud i 90 sekunder mod 4 mad. Det er væk fra kortet. Der er højst ét aktivt togt pr. rige. Ved retur til en egen fungerende havn krediteres 12 sølv én gang. Hvis hjemhavnen er gået tabt, bruges den ældste egen havn. Uden havn venter skibet uden udbytte. Et senere aldersskift ophæver ikke et betalt togt. Trelleborg åbner igen for togt fra sit færdiggørelsestidspunkt i IV, så dets tidsgevinst kan bruges.

**Dannebrog.** Aktivt alene i scenarier med dette flag. Første gang efter 300 sekunder, hvor et rige genvinder sin tabte startby, får det +2 moral til egne landtropper i 30 sekunder fra næste interval. Højst én gang pr. rige. Grundmoral 5. Fest og Dannebrog lægges til den faste grundværdi, højst 8. Udløb fjerner kun den berørte kilde. Ved gentaget aflæsning af 5 + 2 vises 7 begge gange.

## 08 · Færger, last og blokader

En færge har **to pladser**. En levende person koster én, også en ridder. En blide eller kanon kræver begge. En samlet varelast fylder begge, også når den er delvist brugt. Vælg 4 mad til forsyning eller 2 sild til handel. Øvrige lasttyper og blanding af personer og varer er ulovlige. Et krigsskib eller en fiskerbåd har nul transportpladser. Kontrollér samlet last, ejer, placering, tilgængelig kaj og lager før én samlet ændring. Fjern personer fra land eller varer fra lageret i samme trin, som de optræder om bord. Ved sænkning går alt om bord tabt præcis én gang.

**Rejse.** En færge får et nyt tur-id ved afgang fra egen havn. Lås afsender, destination, type, ejer, rute og et eventuelt handelsvilkår. Ved omdirigering efter afgang tæller ingen ny handel, før lasten igen afgår fra en lovlig havn. Der må altid gives ordre om at returnere. En tom tur eller hjemført, usolgt last udløser hverken handel, viden eller rutebevis. Returnér lasten til eget lager ved losning. Personer må landsættes ved en åben kyst uden aktiv havn. En varelast kræver havn, dog kan en madlast sættes direkte i land ved et truet torv med egne fodfolk. Ingen varig ejerskabsændring følger af en landgang alene.

**Blokade.** En kyst er lukket for afgang, lastning og ankomst for en spiller, hvis en fjendtlig, kampklar flåde inden for afstand 3 har flere krigsskibe end spillerens og aktive allieredes krigsskibe i samme område. Her betyder kampklar levende skibe med angreb over nul, også under nedkøling. Lige styrke giver åben passage. Blokaden afslører kun, at der er spærret. Færgen bliver liggende med lasten, kan beordres hjem og kan beskydes. Efter kamp tælles skibene på ny før losning. I krig kan en madlast altid frigives til egne fodfolk ved en åben kyst. Ledig kaj tildeles efter ankomsttid og dernæst skibs-id.

**Automatik.** Ved fast rute lastes kun en fuld portion. Returnér tom efter aflevering, og opret ny tur ved næste afgang. Når der mangler last eller kaj, ventes uden at trække ressourcer. Efter to på hinanden følgende afviste anløb vises én besked. Ved hjemkaldelse afsluttes automatisk gentagelse. Den nuværende last bevares til hjemkomst. En eskorte anvender den almindelige kamprækkevidde og kan ikke angribe uden aktuelt udsyn.

## 09 · Levering, handel og told

En levering findes kun ved første gyldige losning af en faktisk last mellem forskellige knuder. Gem leverings-id, ejer, afsender, modtager, tidspunkt, last og eventuel kontrakt. Markér leveringen forbrugt **pr. formål**. En levering ad land foretages af en udpeget bonde eller fodsoldat med 4 mad eller en udsending med 1 øl. Brug de almindelige landveje, træk ved afgang og overdrag ved faktisk ankomst til rette mandat eller torv. En portion kan aldrig både spises af en hær og skænkes til en by. Den samme tur kan både opfylde et løfte, udløse et forskningsforspring og tælle på én navngiven rute. Den må aldrig tælle to gange til samme formål. En almindelig last mellem to egne havne giver lagerflytning og kan udløse Søkort. Den giver intet nyskabt sølv.

**Salg.** En handelsrejse kræver en sildelast, to forskellige havne og enten en neutral køber, en gyldig handelsaftale ved losning eller en udpeget eksportkontrakt. Sildemarked kræves til almindelig eksport. Den forberedte prøve og den første aftalte nødhjælp er undtaget. En nødhjælp til en åben byopgave giver ikke salg, medmindre den er godkendt som eksport ved afgang. For direkte rejse er bruttoværdien 6 sølv. På en alternativ rute uden toldsted er den 5, når spilleren ved afgang har valgt omvejen. Den planlagte omvej skal være åben. Der er intet vederlag for at sejle rundt i ring. Ved ugyldigt anløb beholdes lasten til lovlig returnering.

**Told.** Ved afsluttet krydsning med gyldig eksportlast tages højst 2 af den pågældende turs bruttoværdi. Afregn straks til den aktuelle ejer af Helsingør i trin 6. Resterende tilgodehavende går til købmanden ved aflevering, aldrig på ny ved hjemkomst. Ved krydsning og losning i samme sekund sker delingen før udbetaling. En allerede betalt passage refunderes ikke ved senere skibstab. Ingen ejer, egen handel, fritagelse, krigsskib, forsyning, tom retur eller tidligere afregnet tur giver nul told. Registrér også en afgiftsfri passage, så et senere ejerskifte ikke kan åbne den igen. En overførsel i samme sekund som krydsningen går til den nye ejer. Et skib sunket i krydsningsintervallet anses ikke for passeret.

**Prøvekampens neutrale købmand.** En neutral, ubevæbnet køber forsøger en direkte passage forbi Helsingør ved 30, 60, …, 600, uafhængigt af spillerens lager. Én ny tur pr. tidspunkt. Blokade ved det udpegede sted aflyser den tur. Den næste tur har sit eget id. A kan aldrig opfylde målet med sine egne skibe. Uden A som ejer betales en eventuel told til B. På Danmarkskortet giver neutrale besøg ingen rutebeviser.

## 10 · Torv, forsyning og ejerskab

Hver by har én ejer eller er neutral. Byen fjernes aldrig. Dens værn er den nuværende borg eller det opsatte startforsvar. Uden værn er forsvarsliv 0. Overlevende leding, øksekrigere, spydmænd og lejesoldater til fods højst ét afstandstrin fra torvet tæller. Ingen andre tæller, heller ikke på et skib, i en garnison eller på en nabovej uden for området. Allierede tæller hver for sig og kan ikke angribe deres partners by.

1. For hver lovlig udfordrer kræves **strengt flere** egne fodfolk end alle andre tilstedeværende fodfolk tilsammen, også neutrale vagter. Der kan højst være én sådan udfordrer. Ejeren tæller i forsvaret. Ved lige styrke, intakt værn eller ingen lovlig udfordrer nulstilles uret og udfordreren ryddes. Ved skift af udfordrer starter den nye på nul uden at arve tid.
2. En leveret portion på 4 mad giver den leverende hær ved dette torv 60 forsynede sekunder. En fodstyrke kan også fra egen by bære én portion pr. udpeget soldat ad land. Træk de 4 ved afgang, mist dem ved død, og aflevér ved ankomst. Højst 120 sekunder pr. rige pr. by. En portion kan kun afleveres ved højst 60 tilbage. Ved afslag bevares den hos transportøren. En ny portion kan bruges samme interval.
3. Hvis der både er overtal og mindst ét sekund mad, øg uret med 1. Ellers pauser uret ved manglende mad, så længe overtallet består. Ved afslutning af hvert interval med tilstedeværende egne fodfolk forbruges ét tilgængeligt forsyningssekund, også under kamp og stilstand. Når det sidste fodfolk forlader området, fjernes netop det riges rest. Ved nulstilling på grund af tabt overtal kan maden således stadig være der.
4. Ved 45 optjente sekunder udløses ejerskiftet én gang. Fjern alle lokale belejringsure og forsyningsrester. Bevar byen, stående bygninger og fuldførte teknologier hos den oprindelige forsker. Gamle tropper i garnison sættes ud på den nærmeste egen landkant eller ved torvet, hvis ingen findes. Beskyt ingen mod næste slagskifte. Besættelsen giver ingen stemme. Et modangreb følger samme fulde regel uden en gratis tilbageførsel.

**Kontroleksempel.** Ved 44 sekunder og to mod én indtræffer én af tre ting. En forsyning rækker ét sekund mere og byen falder. Uden forsyning bliver uret 44. En forsvarer ankommer og skaber to mod to, så uret bliver 0, også hvis der netop kom mad. Først næste fulde interval med overtal kan give 1 igen.

## 11 · Forskning, projekter og tidsaldre

**Lærdom måles i udført arbejde på et navngivet projekt.** Kun en egen ledig lærd i en fungerende egen by kan begynde. Én aktiv opgave pr. by, højst to i riget i en fuld kamp, én i prøverne. Ingen dobbeltbestilling i hele riget, også når to byer bestiller samme sekund. Først godkendte ordre betaler. En betalt opgave kan pauses, og en anden by med samme krav kan overtage den. Flytningen bruger næste arbejdsinterval. Pauser bevarer fremgang og udløser ingen betaling. Tabt by, lærd eller krævet anlæg pauser opgaven. En færdig teknologi er permanent. Et andet rige kan aldrig overtage arbejdet.

| Alder | Grundpris pr. projekt | Aktiv tid pr. projekt | Skift til næste alder | Tid ved rådet |
| --- | ---: | ---: | --- | ---: |
| I · Vikingetiden | 20 sølv | 60 sek. | 60 mad og 20 sølv | 45 sek. |
| II · Tidlig middelalder | 25 sølv | 75 sek. | 90 mad og 40 sølv | 45 sek. |
| III · Højmiddelalderen | 30 sølv | 90 sek. | 120 mad og 60 sølv | 45 sek. |
| IV · Renæssancen | 35 sølv | 105 sek. | Intet skift | 0 |

Rådet kan først begynde efter **to fuldførte, forskellige projekter fra to grene i den aktuelle alder**. Ældre projekter kan stadig udføres, men kan ikke genbruges som adgangskrav. Betal begge varer ved start. Ét skift ad gangen. Ved tab af rådet pauser det betalte ur indtil næste gyldige råd. En ny alder åbner adgang til ordrer fra næste interval. Den uddeler hverken bygninger, enheder, opgraderinger eller nye herskere. Point, kampstyrke og antal erobrede byer kan ikke erstatte kravene.

### Projekterne

Kravet i tredje kolonne gælder ved forskning. Værkningen kræver fortsat et egnet mål. Ingen skjulte forgængere eller grene. I hver række er det første projekt Krigskunst (K), det andet Ting og lov (T), det tredje Søhandel (S) og det fjerde Lærdom (L).

| Id | Projekt | Krav ud over alder og lærd | Bindende virkning og afgrænsning |
| --- | --- | --- | --- |
| K1 | Bavner | Tårn eller havn | Første synlige fjendtlige landgang pr. tur giver nærmeste egen by en stedfæstet alarm i 10 sekunder. Skjult landgang giver ingen alarm. |
| T1 | Ledingsliste | Gård | Vælg en hel gårdgruppe i én by og indkald eller hjemsend alle dens egnede medlemmer med én ordre. Vis forskellen i næste høst før klik. Ingen ekstra mennesker. |
| S1 | Færgeleje | Havn | Aktivér én gentagen rute pr. færge mellem to navngivne havne. Uden projekt kræves ny afgang hver gang. |
| L1 | Søkort | Havn | Vis forventet ankomst som oprundet resterende vejlængde delt med fart, og markér kendte hindringer. Ingen fartgevinst eller afsløring af skjulte styrker. |
| K2 | Vagtplan | Vagtstue | Send en afløser til én besat garnisonsplads. Den gamle vagt frigives først, når den nye når frem. Aflys ved tab af bygning. |
| T2 | Tingfred | Langhus | Med modtagerens accept forlænges ét endnu åbent hjælpeløfte med 30 sekunder én gang. Kan ikke genoplive et udløbet løfte. |
| S2 | Sildemarked | Havn | Åbn eksport af 2 sild til en godkendt fremmed køber. Betal først ved gyldig tur efter kapitel 09. |
| L2 | Årbog | Tårn | Gem seneste observerede handelssejlads ved et bemandet eget tårn i 120 sekunder. Vis tidspunkt og retning uden nutidsposition. |
| K3 | Borgtjeneste | Ridderborg eller slot | Hold én ekstra madportion i reserve ved hver egen borg. Koster 4 mad ved fyldning. Én lokal fodstyrke kan tage den med i stedet for at trække fra lageret. |
| T3 | Købstadsbrev | Købstad | Knyt én ledig stemme til en skattegaranti på højst 1 i den pågældende ejede købstad. Udløber ved tab af byen eller første forhøjelse over 1. |
| S3 | Konvoj | Havn | Knyt ét krigsskib til én til tre færger med samme vej. Brug den langsomstes fart. Tab af eskorte ophæver gruppen og giver ingen skjoldvirkning. |
| L3 | Landmåling | Langhus | Ved placering af borg vises egne gårde med en åben sammenhængende landvej på højst 24. Isveje markeres midlertidigt. Ingen automatisk levering. |
| K4 | Kystbatteri | Havn | Tillad bygning af batteri på ét valgt udgående søstykke. Kan ikke dreje mod land. Nyt skudfelt kræver 10 sekunder uden skud. |
| T4 | Håndfæstning | Råd | Ved indkaldelse til valg kan kandidaten binde sin skat i alle byer til højst den aktuelle sats i hver by. Ét ledigt adelsmandat kan love støtte under dette vilkår efter optællingen ved indkaldelse. Brud før valget fjerner det. |
| S4 | Toldbod | Havn | Helsingørs ejer kan registrere én navngiven fritaget partner ad gangen. Frivillig opkrævning kræver en synlig bryd-ordre. Ophør bryder det tilsvarende løfte før valg. |
| L4 | Søopmåling | Havn | Et eget skib, som står stille ved en kendt kyst i 10 sekunder, kan som lods markere en alternativ åben søvej i 60 sekunder. Ruten følger eksisterende kanter og undgår det valgte toldsnit. Ved manglende alternativ gives afslag. |

**Gennembrud for L1.** Første faktiske levering af varer ad søvejen mellem to forskellige egne eller aftalte fungerende havne giver 15 arbejdssekunder én gang pr. rige. En accepteret neutral handelsaftale tæller. Udsendelse, tom færge, tropper, overland, afvist last og en strand uden havn tæller ikke. Før bestilling gemmes én ret. Ved start eller næste aktive arbejdsinterval bruges den. Ved pause gemmes den. Regn højst til 60 og overfør aldrig overskud til et andet emne. Uden levering kan projektet altid afsluttes ved 60 aktive sekunder. Betal stadig 20 sølv. Eksemplet 20 + 15 = 35 måles efter 20 udførte arbejdssekunder. Genmodtagelse af samme hændelse er ikke et nyt sekund.

## 12 · Aftaler, støtte og efterretning

Riger er indbyrdes fjender ved almindelig kampstart. En neutral by er en selvstændig køber og potentiale for indflydelse. Et forslag er åbent i 30 sekunder. Accept fra den angivne modpart opretter aftalen. Egne tilbud, manglende svar, overskredet frist og brudt aftale giver ingen ny ret. Fred standser gensidige angreb, handel giver køberadgang, passage giver adgang gennem partnerens byer, alliance rummer alle tre samt delt syn. Handel og passage kræver fred. En alliance kræver et nyt gensidigt valg. Varighed er 120 sekunder fra accept. Brud ophæver de afhængige rettigheder, fjerner berørte tilsagn og spærrer nye tilbud mellem parterne i 30 sekunder. Ingen automatisk deling af sejr. Hold fastlagt fra start kan ikke brydes.

**Fem uafhængige adelsmandater** hører til Aalborg, Odense, Roskilde, København og Helsingør. De bruges som byernes politiske tilsagn. Ejerforhold og stemmer føres i separate felter. Højst én kandidat pr. mandat og højst én stemme pr. mandat. En ledig by kan offentligt kræve én af nedenstående ydelser. Anmodningen gælder i 60 sekunder. Ved udløb uden resultat genåbner den efter 10 sekunder. Den første gyldige opfyldelse vinder ved samtidig levering efter kapitel 01. En anden kan ikke stjæle en aktiv stemme ved at betale igen.

| Mandat | Oprindeligt krav | Hvad kan bryde støtten? |
| --- | --- | --- |
| Aalborg | 4 mad til torvet ad land eller skib på byens anmodning. | Angreb på byen eller udløb. |
| Odense | 1 øl til fest i byen ved en egen udsending på stedet. | Skat over 1 ved eget styre, angreb eller udløb. |
| Roskilde | Én aftalt landlevering af 4 mad til byen. | En ny indkaldelse fra byen, angreb eller udløb. |
| København | Én sølevering af 2 sild uden blokade. | Angreb, brudt handel eller udløb. |
| Helsingør | En dokumenteret fri passage for en ønsket partner med Toldbod eller 4 mad fra en navngiven hjælper ved byen. | Tilbagekaldt fritagelse, opkrævning fra den beskyttede partner, angreb eller udløb. |

En efterspurgt ydelse giver tilladelse til den enkelte levering, også hvis en anden ejer byen. Udsending er en udpeget ubevæbnet bonde. Giveren skal aktivt acceptere en opgave. Ved en genvej gennem T3 eller T4 erstatter projektets vilkår det oprindelige krav for den stemme. Støtte gælder 150 sekunder fra opfyldelse, medmindre andet fremgår. En rettighed med udløbstid e gælder kun til og med e−1. Et brud ved e−1 fjerner stemmen straks. Ved et valg på e er også en naturligt udløbet stemme væk. En indkaldelse kræver allerede tre tilsagn.

**Spionage.** En egen spion ved en fremmed by kan efter 15 uafbrudte sekunder for 4 sølv undersøge, hvilket gyldigt tilsagn der udløber først. Afslør kun mandat, betingelse og udløb. En fjendtlig spion som er sat til modspionage på samme sted ved afslutning standser forsøget uden refusion. En afsløret spion vender mod hjemmet og kan tidligst prøve igen efter 60 sekunder. En mission skaber aldrig selv en stemme. En spion kan ses efter de almindelige regler. Ingen tilfældige udfald.

## 13 · Herskere og vidundere

Hver hersker beholder startidentitet og særregel gennem alle fire aldre. Beregn rabat ved bestilling, og rund den endelige pris op pr. vare. En positiv pris bliver mindst 1. Særlige angreb bruger samme skadeformel som andre. En bonus gælder kun for eget rige og lægges aldrig til samme kilde to gange. Standardspillet tillader alle grundhandlinger for alle herskere.

| Hersker | Start | Særregel | Test imod | Vidunder |
| --- | --- | --- | --- | --- |
| Harald Blåtand | Jelling | Tårne og værn koster 25 % mindre sten. | Tårn koster 3 sten, havn er uændret. | Jellingmonumenterne |
| Svend Tveskæg | Roskilde | Langskib får +1 angreb. Første afregning pr. togt giver yderligere 3 sølv. | Færge har stadig nul angreb. | Trelleborg |
| Absalon | København | Tårne får +4 maksimale liv. Fuldført eksport giver +1 sølv fra køberen. | En passage uden levering giver ingen eksportbonus. | Roskilde Domkirke |
| Margrete 1. | Ringsted på Sjælland | Underskrevne aftaler og vundne tilsagn varer 30 sekunder længere. | Stemmen kan stadig mistes ved brud. Varslet er stadig 90. | Kalmarstenen |
| Valdemar Sejr | Vordingborg | Riddere får +2 angreb. | Spydmandens modbonus består. | Dannevirke |
| Christian 4. | Frederiksborg | Kanoner og orlogsskibe koster 2 sølv mindre hver. | En blide får ingen rabat. | Rundetårn |
| Skipper Clement | Aalborg | Første to indkaldte pr. hel minutblok har +2 maksimale liv indtil hjemsendelse. | Samme person kan ikke udløse det to gange i blokken. Høsten falder stadig. | Aalborgs skanse |
| Niels Ebbesen | Randers | Egne øksekrigere får +2 på første slag mod et mål, der ikke så angriberen ved forrige afsluttede trin. | Ved fortsat kontakt er næste slag almindeligt. | Frederiksborg Slot |
| Leonora Christina | Rønne på Bornholm | Spionmissioner tager 10 sekunder. | En modspion kan stadig standse dem. | Hammershus |
| Knud den Hellige | Odense | Eget fodfolk ved egen kirke har +1 panser på torvknuden. | På næste kant forsvinder bonus. | Kronborg |

De to ekstra vidundere og fordelingen er designvalg for at give ti profiler ét valg hver. Alle bygges i alder IV ved en egen by med langhus, højst ét pr. hersker pr. kamp. Betal 30 træ, 30 sten og 30 sølv og bind én bonde i 90 arbejdssekunder. Vis by og færdiggørelsesgrad offentligt, uden at afsløre skjulte tropper. Fundamentet er et almindeligt mål. Ved færdiggørelse har bygningen 80 liv. En ødelagt fuldført bygning kan ikke genopføres. Tab af by eller bygning stopper løbende effekt. En fremmed ejer kan ikke bruge den. Generobring genaktiverer kun løbende virkning.

| Vidunder | Udløsning | Begrænsning |
| --- | --- | --- |
| Jellingmonumenterne | Ved færdiggørelse reduceres uro med 2 i egne byer. | Ingen negativ uro eller gentagelse. |
| Trelleborg | Ejerens næste togter varer 70 sekunder. | Ordrer, der allerede er ude, ændres ikke. |
| Roskilde Domkirke | Ved helt minut falder uro i byen med yderligere 1. | Ingen virkning i nabobyer. |
| Kalmarstenen | Ved færdiggørelse forlænges ét aktivt tilsagn med 30 sekunder, tidligste udløb først. | En tom liste giver ingen stemme. |
| Dannevirke | Eget fodfolk ved dette torv får +1 dækning. | Ingen beskyttelse til skibe eller fjender. |
| Rundetårn | Udsyn på 14 fra byen. | Følger stadig skov og aktuel kontrol. |
| Aalborgs skanse | Den lokale garnison får to ekstra pladser. | Ved tab træder de senest ankomne overskydende vagter ud. |
| Frederiksborg Slot | Lokale reparationer giver op til 7 liv pr. træ. | Kan ikke passere målets livsloft. |
| Hammershus | En bemandet borg ved byen forsvarer som én modspion. | Ingen automatisk afsløring uden for byen. |
| Kronborg | Ved byen må to skibe i stedet for ét bruge samme havn pr. sekund. | Sammen med varehus er grænsen stadig to. |

## 14 · Sejr, nederlag og samtidighed

**Saml Danmark** kræver én aktiv spiller eller ét fast hold som ejer af alle 18 byknuder på det store kort i samme afsluttede interval. Ubesatte og neutrale byer mangler. Antallet er udledt af listen i kapitel 02. Et tomt kort er ugyldigt. En stemme, en formue eller et vidunder kan ikke træde i stedet.

**Kampen om kronen** har tre uafhængige veje. Fem nøglebyer er Aalborg, Odense, Roskilde, København og Helsingør. Alle får mål, start, resterende tid og hindring i samme interval, uden skjulte positioner. Hver spiller kan have ét forsøg pr. vej ad gangen. Offentligt varsel ved tidspunkt s. Frist d = s + 90. Stilling i trin 7 ved d er afgørende. Uret viser 90 ved start, 1 ved d−1 og 0 ved d.

| Vej | Start efter almindelige hændelser | Under varslet | Vinder ved d |
| --- | --- | --- | --- |
| Militær | Automatisk med mindst fire af fem nøglebyer. | Annullér ved første afsluttede interval med færre end fire. Skift mellem byer er lovligt. | Uafbrudt mindst fire. Hverken besættelsesur eller belejring alene skifter kontrol. |
| Handel | Aktiv ordre efter mindst én gyldig levering på hver af tre forskellige udpegede ruter i kampen og mindst 40 sølv. Træk præcis 40 i pant én gang. | Nyt tomt sæt. Kun nye godkendte tur-id'er med s < leveringstid ≤ d. Ved rettidig levering bevares beviset, også hvis ruten lukkes senere. | Alle tre igen. Ellers tabes pantet og et nyt forsøg kræver 40 nyt sølv. Ingen automatisk genstart. |
| Valg | Aktiv indkaldelse med mindst tre af fem gyldige tilsagn efter brud og udløb. | Det er tilladt at miste og genvinde støtte. Andre kandidater kan selv indkalde, hvis de opfylder kravet. | Åbent valg præcis ved d med mindst tre tilsagn efter samme sekunds brud og udløb. Ellers lukker valget uden vinder. |

**De tre eksportkontrakter** går fra Aarhus til Fredericia, Nyborg til Korsør og København til Helsingør. En rutekode er et ordnet par af by-id'er. Retur tæller aldrig som en ny rute. For at en handelsmagt kan vinde uden militær kontrol, giver en neutral havn eller en havn med aktiv handelsaftale adgang til at indskibe fra et lejet afsenderleje for 1 sølv pr. afgang. De tre kontrakter tillader også at sælge sild til den lokale køber i en egen destinationsby. En tilbageleveret last eller overførsel til eget lager er aldrig et salg. En ejers afvisning af handelsaftale med en fremmed købmand forhindrer adgang gennem den ejers havn. Kravet om fysisk passage og lovlig ankomst gælder hver gang.

**Afslutning.** Ved fast hold er bykontrol og endelig sejr fælles. Pant, stemmer, forsøg og andre beholdninger føres pr. spiller. Alle betingelser i samme interval vurderes, inden et resultat sendes. Fjern gentagne vinder-id'er og sortér stigende. Flere forskellige vindere giver delt sejr. En afsluttet kamp ændres ikke af nye ordrer. Tidsgrænse findes kun i navngivne prøver og kampagner. I en kamp med flere deltagere giver opgivelse eller fravær af både egne byer og levende folk inklusive folk om bord udtræden. Fjern den udtrådtes ordrer, materiel og tilsagn, og gør efterladte byer neutrale. Eneste resterende hold vinder ved udtræden i Kampen om kronen. I Saml Danmark gælder kravet om alle byer fortsat. Ved ingen resterende deltagere er kampen uafgjort.

## 15 · Kampagner, computer og flere spillere

**Historiske kampagner** bruger samme kampregler med et offentligt mål. Grevens Fejde bruger Clement i Aalborg mod Christian fra Frederiksborg i IV. Behold Aalborg ved 600 og lever mindst to forskellige ture med mad til Randers senest ved 600. Modparten vinder ved mislykket mål. Haralds samling starter i I i Jelling mod Svend. Kontrollér Jelling, Odense og Roskilde i samme afsluttede interval inden eller ved 900. Ellers vinder modparten. Begge åbner Dannebrog. Profiler og perioder er alternative spilvalg. En kampagnesejr låser næste opstilling op i rækkefølgen Harald, Grevens Fejde. Der overføres højst én bevaret handelsaftale med 60 sekunders rest, kun hvis begge deltagere er med igen. Intet lager, ingen soldater eller tillæg flyttes automatisk med.

**Alternativ historie** bruger valgfri profil fra kapitel 13 og valgfri fælles startalder på Danmarkskortet med ét af de to almindelige mål. Ved sen start er projekter fra tidligere aldre tilgængelige til køb. Kun udtrykkeligt opregnede startprojekter er fuldførte. Det korte scenarie Hold Helsingør har S2 og S4 fra start til brug af told og handel. Derudover har det én eksisterende aftale om fri passage med en navngiven handelspartner, som er adskilt fra den neutrale købmand. Den illustrerede kamp om sild og adelsstemmer er et eksempel fra den større kamp. Sejren i den korte prøve følger kun kapitel 02.

**Computer.** En almindelig modstander vurderer egne lovlige ordrer hver femte sekund på samme filtrerede kort som en spiller. Prioritér i rækkefølge et muligt modsvar til en offentlig sejrsfrist, det truede eget torv med kortest resttid, hjemlig mad under 8, en lovlig levering til en ledig støtte, et ledigt projekt og angreb på nærmeste senest kendte mål. Ved lighed vælges korteste rejsetid dernæst laveste id. Brug spejding mod en gammel markør. Direkte angreb kræver aktuel kontakt. Hvis en påkrævet enhed mangler, sæt den i kø hvis muligt, ellers vælg den første manglende vare i lagerrækkefølgen og en ledig bonde. Ingen lovlige valg betyder vent. Let vurderer hver 10 sekunder. Svær vurderer hvert 2. sekund. Ingen forskel i indtægt, syn, priser eller skader.

**Flere spillere.** Tillad to til fire pladser inklusive computer, hver med eget id. Værtens opstilling, regelversion, hold og kort låses før start. De samme ordrer med samme tidsstempel og afsender giver samme resultat uanset ankomstrækkefølge. Forsinkede ordrer afvises med synlig årsag frem for at ændre fortiden. Ved afbrydelse står enheder på sidste gyldige ordre. Ved genforbindelse inden 60 simulerede sekunder læses seneste fælles tilstand og efterfølgende log. Ved 60 eller mere overtager almindelig computer permanent. Kun solo kan pause. Ved pause stopper simulation, frister og hændelser sammen. Kamera og planlagte ordrer kan betjenes, og ordrerne vurderes først efter genoptagelse.

**Overblik over magt.** Vis for hver af de seks varer disponibelt lager, allerede bundne beløb og nettoændring i de sidste 60 afsluttede sekunder. For hvert projekt vises betalt pris, arbejde, medregnet forspring og årsag til pause. Vis egen levende kampstyrke som antal bevæbnede personer og krigsskibe hver for sig, dernæst fodfolk ved valgt torv og et separat antal beordrede, mulige forstærkninger inden fristen. Medregn en person én gang, kun på en kendt ubrudt vej, med bekræftet transportplads ved sørejse og ankomst senest på fristen. Ukendte fjender anslås aldrig som nul. En oversigt som »9 soldater, 3 ved torvet, 2 på vej i tide« giver ingen bonus.

**Gem og genafspil.** Gem kun ved et afsluttet interval. Medtag regelversion, kort, mål, id-tællere, køer, priser ved betaling, afregnede nøgler, projekter, seneste syn pr. spiller, bevægelse på kanter, ure, vejr, aftaler, pant og resultater. Indlæsning med anden version eller ufuldstændig tilstand afvises før overskrivning. Genafspilning af samme start og samme accepterede ordrer skal give samme observerbare stilling pr. sekund. Vis efter kampen tab, leverancer, tid til første skib og gennembrud, mistet høst, byskift, støtte, afbrudte varsler og den konkrete sejrshændelse. Ingen samlet pointværdi har adgang til at udløse et skift eller en sejr.

## 16 · Ændringer og kontrol

1. Fastlæg scenarie, starttilstand, id'er og tid. Brug kun en undtagelse, når den er navngivet her. Prioritet er udtrykkelig scenarieregel, særregel for projekt eller profil, dernæst fællesregel. Forskning, tid og UI må ikke hemmeligt ændre hinandens værdier.
2. Ved uoverensstemmelse skal det mindste forløb, der viser afvigelsen, gemmes som et eksempel med faktisk og forventet resultat. En implementør må ikke indføre en tavs standard eller ændre det forventede resultat for at få testen til at gå igennem.
3. Ved ønsket regelændring bevares tidligere model og kontrolplan. Skriv begrundelse, berørte handlinger, normalforløb, grænse og det forkerte resultat, der skal fanges. Ret dokument og kontrakter samlet. Ny version kræver ny kontrolplan for den relevante revision og ny afprøvning. Et ændret forventet resultat kræver et synligt regelvalg.
4. Afprøv med fem personer og to kampe hver med byttede startpladser og skiftende farlig kyst. Mindst fire skal uden hjælp kunne forklare årsagen til ejerskiftet og mindst ét gyldigt modtræk. Registrér første valg, tid til last, høsttab, forsyningsstop og ændret ejer. Det er en forståelsesprøve. Balance kræver flere kampe.

### Faste prøveværdier

[Eksemplerne](../pdd/eksempler.json) giver navngivne inddata og præcise svar. Et eksempel isolerer ét trin. Det kan derfor starte midt i en kamp, bruge en forenklet prøvepris eller allerede have fået kontrollen af en forudsætning fra en anden handling. Alle beløb i svar er den pågældende handlings virkning eller det udtrykkeligt navngivne restbeløb.

- På kortet er land og skibe fysiske. En ordre med id 0 beskriver aldrig en spiller. I ældre teksteksempler står A og B for spiller 1 og 2. Primær opgavekode for »Henter træ« er `træ`.
- Ved last er `free` antal frie pladser, `used` de ekstra pladser som blev taget, og `debit` den mængde som nu bindes. Ved fravær af varelast er `cargo` lig med `ingen`. Ved afslag er begge bevægelser nul. Ved betaling er `priorBalance` turens hidtidige rest. Ved gentagelse er bevægelsen nul, og resten uændret.
- Ved forskning angiver `known` i adgangsprøven både færdigt og allerede bestilt. Ved gennembrud betyder `taken` at første gyldige bedrift er registreret. `saved` angiver om bedriften lægges til side i dette trin. `scholar.saved` er derimod den gemte tid, enten 0 eller 15. Den må kun tages ud af sin reservation ved første aktive anvendelse. `delta` i Ledingsliste er størrelsen på høsttabet.
- Ved et mandat er `expires` den nyudstedte frist og nul når intet tilsagn er udstedt. Lister for mandater og udløbstider, ordre-id'er og ankomster samt handelsruter og kvitteringstider hører parvist sammen efter indeks. Afvis forskellig længde. Et unikt id tæller én gang. `reserved` i magtoverblikket er personerne med bekræftet transport, inklusive fodfolk der kan gå hele vejen.
- Ved besættelse er `seconds` optjent tid før næste sekund. `food` er hele resterende forsyningssekunder. Ved skift nulstilles begge. Ved flere uforstyrrede sekunder ad gangen skal resultatet svare til enkelttrin frem til første overtagelse.
- Et slutresultat beskrives med en sorteret liste af vinder-id'er. Et udløbet handelsforsøg lukkes, også ved nederlag. Ved fristsejr er ur og varsel synlige i sidste billede, men ingen ny opdatering foretages.

Udskudt fra version 1 er personlige erfaringsniveauer, egen turbaseret verdenskampagne, politikmenu, luftkrig, atomvåben og rumkapløb. Motor, kunstnerisk udformning, konkrete netprotokoller og endelige balancetal afgør ikke kampens logik. Intet af dette er et ekstra skjult krav til en regel.
