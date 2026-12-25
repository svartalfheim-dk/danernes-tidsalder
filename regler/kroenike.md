# Danernes Krønike

[Opdraget](../kilder/kroenike/opdrag.md) gør Krøniken til spillets historiebog. Målet er, at spilleren kan forklare en forskel mellem en spilregel og et historisk forhold, pege på belægget og anvende forskellen i en ny sag. Dette er arbejdsversion 1 af læsefunktionen.

## Grænsen til kampen

**Spilleren** kan gå på opdagelse i eget tempo. Under kampen er en ny oplysning et stille tilbud. Opslaget vises kun ved et bevidst valg. Det kan lukkes med samme kontrol og læses igen fra bogens register eller efter kampen. Spilleren kan slå alle tilbud fra uden at miste adgang til bogen. Tekst, titel og kilde skal kunne læses med tastatur og uden hjælp fra farvekoder.

**Rust og Bevy.** Klienten læser et færdigt, filtreret kamptrin som beskrevet i [motorreglen](rust-og-bevy.md#et-kampsekund). Først efter syn, ejerskifte, afregning og resultat må den lokale præsentation aflede en begivenhed. Krøniken må ikke se hele verden, gemme fjendens skjulte id eller vise en besked om en skjult handling. Den sender ingen ordre til Bevy-simulationen. Ingen pause, point, sølv, forskning, bonus, forlænget frist eller skjult spejderoplysning. Et åbent opslag fryser ikke tiden. Fortæl det ved første åbning i en levende kamp.

**Lokal tilstand.** Nøglen for opdagelser er lokal profil, kamp-id og opslags-id. Hold den adskilt fra autoritativ gemmefil, ordrelog og simuleringens kontrolsummer. Genindlæsning af samme kamp genbruger lokalt opdagede id'er. Ny kamp starter uden markeringer. Et manglende lokalt register starter tomt. Genafspilning skaber ingen opdagelser. Der er ingen konto, fælles optjening eller krav om internet. Registeret indeholder ingen svar eller historik om eleven.

**Indhold.** Der er seks emner med fire opslag hver. Hver af de 24 kildenoter har et spørgsmål, et svar, belæg, forbehold og en forklaring af spillets valg. Desuden findes [H01–H12](../kilder/historie/laering.md), som er frie øvelser. Kildeoplysningerne om de ti personer og de syv mekanikker bruges ved læsning af disse øvelser. Historiske år er tekst på kortet. Spilalder 1–4 er alene en betingelse for det automatiske tilbud. Det er derfor muligt at læse om senmiddelalderen, selv om den ikke har sin egen knap.

## Før kampstart

[`action.chronicle-frame`](../gdd-graph.md#gdd-node-action.chronicle-frame) vælger præmissen ud fra kampens faste scenarie-id. Denne tekst er synlig på valgskærmen, også når tilbud er slået fra. Følgende nøgler bestemmer rubrik, henvisning og indhold. Ingen dynamisk omskrivning af personnavne.

| Id | Rubrik | Henvisning | Tekst før start |
| --- | --- | --- | --- |
| harald | Historisk inspireret | H01 | Jelling, 900-tallet. Kilderne peger på en strid mellem Harald og Svend. Du skal holde tre byer. Det var spillets forfattere, der valgte netop de mål. |
| fejde | Alternativ historie | H09 | Aalborg, 1534. Skipper Clement støttede Christian 2. Johan Rantzau førte Christian 3.s hær. Du møder Christian 4., født i 1577. Hold Aalborg og få mad til Randers. |
| sund | Spilregel | H08 | Helsingør. Tolden har en historie. Du spiller om første afgiftspligtige passage efter erobringen. Satsen og fristen er spillets. |
| Øvrige id'er | Spilregel | tom | Kortet bruger steder og personer på tværs af tid. Aldrene styrer dine muligheder. |

Ved Dannebrog vises **Sagn** sammen med hændelsen og et frivilligt link til H05. Ved Harald tilføjes, at motivet er fra en senere tid. Dette er en obligatorisk kildebetegnelse ligesom kampagnens rubrik, aldrig en ekstra spilhandling. Se [kildegennemgangen](../kilder/historie/riget.md#dannebrog).

## Opdag et opslag

[`action.chronicle-discover`](../gdd-graph.md#gdd-node-action.chronicle-discover) behandler én afsluttet begivenhed ad gangen efter kampens rækkefølge. Der bruges kun de tilladte oplysninger om spillerens egne handlinger eller effekter, der direkte tilfalder spilleren. En allerede accepteret hændelse identificeres ved den fulde kombination af handling, emneord og spillerens alder i det afsluttede trin.

1. Afvis alt, som ikke vedrører spilleren, er skjult, mislykket eller fra genafspilning. Et afvist eller ukendt opslag giver tomt nyt id, intet tilbud og uændret mængde af opdagelser.
2. Slå kombinationen op i tabellen. Hver kombination har højst ét id. Kun en bekræftet effekt tæller. En fremhævet knap, en kø uden betaling og et salg uden afregning tæller ikke.
3. Er id'et allerede opdaget, behandles det som en gentagelse. Ellers tilføjes det én gang til mængden, også når tilbud er slået fra. Resultatet har en sorteret liste uden gengangere. Kun nye id'er med aktive tilbud giver en besked.
4. Afsluttes flere hændelser i samme sekund, bruges den forrige beregnings udgående mængde som den næstes indgående. Vis tilbuddene samlet i rækkefølge med højst én markering pr. opslag. En hændelse må ikke udløses igen ved hvert billede.

| Opslag | Alder | Handling | Emneord | Hvilken virkning kræves? |
| --- | ---: | --- | --- | --- |
| [D01](../kilder/kroenike/hverdag.md#d01-hvad-er-der-i-grødgryden) | 1 | [`action.harvest`](../gdd-graph.md#gdd-node-action.harvest) | mad | En høst leverer mad. |
| [D02](../kilder/kroenike/hverdag.md#d02-fra-få-fibre-til-en-hel-dragt) | 2 | [`action.work`](../gdd-graph.md#gdd-node-action.work) | arbejde | Afsluttet arbejde giver et positivt udbytte. |
| [D03](../kilder/kroenike/hverdag.md#d03-hvem-måtte-blive-borgmester) | 3 | [`action.mandate`](../gdd-graph.md#gdd-node-action.mandate) | tilsagn | Et mandat gives til spilleren. |
| [D04](../kilder/kroenike/hverdag.md#d04-en-fest-for-hvem) | 4 | [`action.festival`](../gdd-graph.md#gdd-node-action.festival) | fest | Byen har holdt festen. |
| [M01](../kilder/kroenike/militaer.md#m01-sværdet-som-statussymbol) | 1 | [`action.train`](../gdd-graph.md#gdd-node-action.train) | øksekriger | En øksekriger sættes i kø. |
| [M02](../kilder/kroenike/militaer.md#m02-hvem-stiller-skibet) | 2 | [`action.levy`](../gdd-graph.md#gdd-node-action.levy) | indkald | Mindst én bonde er indkaldt. |
| [M03](../kilder/kroenike/militaer.md#m03-ring-efter-ring-eller-hele-plader) | 3 | [`action.train`](../gdd-graph.md#gdd-node-action.train) | ridder | En ridder sættes i kø. |
| [M04](../kilder/kroenike/militaer.md#m04-hvem-kom-når-kongen-kaldte) | 4 | [`action.train`](../gdd-graph.md#gdd-node-action.train) | musketer | En musketer sættes i kø. |
| [B01](../kilder/kroenike/byer.md#b01-et-marked-før-vikingerne) | 1 | [`action.setup`](../gdd-graph.md#gdd-node-action.setup) | danmark | En gyldig opstilling på Danmarkskortet. |
| [B02](../kilder/kroenike/byer.md#b02-en-havn-på-vandring) | 2 | [`action.site`](../gdd-graph.md#gdd-node-action.site) | havn | En lovlig havneplacering bekræftes. |
| [B03](../kilder/kroenike/byer.md#b03-et-kongemøde-flytter) | 3 | [`action.treaty`](../gdd-graph.md#gdd-node-action.treaty) | aftale | Begge parter har indgået en aftale. |
| [B04](../kilder/kroenike/byer.md#b04-told-ad-en-anden-vej) | 4 | [`action.toll`](../gdd-graph.md#gdd-node-action.toll) | told | Spilleren modtager positiv told. |
| [S01](../kilder/kroenike/soefart.md#s01-hvorfor-så-mange-årer) | 1 | [`action.fleet`](../gdd-graph.md#gdd-node-action.fleet) | indskib | Folk går om bord. |
| [S02](../kilder/kroenike/soefart.md#s02-en-bådbygger-ændrer-metallet) | 2 | [`action.repair`](../gdd-graph.md#gdd-node-action.repair) | skib | Et skib får liv ved reparation. |
| [S03](../kilder/kroenike/soefart.md#s03-var-en-stor-kogge-altid-fuld) | 3 | [`action.load`](../gdd-graph.md#gdd-node-action.load) | last | En last er om bord. |
| [S04](../kilder/kroenike/soefart.md#s04-et-brev-på-guld) | 4 | [`action.delivery`](../gdd-graph.md#gdd-node-action.delivery) | leveret | En levering får kvittering. |
| [R01](../kilder/kroenike/magt.md#r01-kors-og-hammer-i-én-form) | 1 | [`action.gather`](../gdd-graph.md#gdd-node-action.gather) | materiale | En arbejder afleverer en positiv mængde materiale. |
| [R02](../kilder/kroenike/magt.md#r02-en-tiendedel-til-hvem) | 2 | [`action.tax`](../gdd-graph.md#gdd-node-action.tax) | skat | Byens skat er afregnet. |
| [R03](../kilder/kroenike/magt.md#r03-hvem-sætter-grænser-for-kongen) | 3 | [`action.election`](../gdd-graph.md#gdd-node-action.election) | valg | Tre eller flere tilsagn godkendes ved et åbent valg. |
| [R04](../kilder/kroenike/magt.md#r04-hvornår-blev-kongen-arvekonge) | 4 | [`action.election`](../gdd-graph.md#gdd-node-action.election) | valg | Tre eller flere tilsagn godkendes ved et åbent valg. |
| [A01](../kilder/kroenike/byggeri.md#a01-hvor-stod-ilden) | 1 | [`action.production`](../gdd-graph.md#gdd-node-action.production) | langhus | En gyldig bestilling af et langhus. |
| [A02](../kilder/kroenike/byggeri.md#a02-en-kirke-i-flere-tider) | 2 | [`action.repair`](../gdd-graph.md#gdd-node-action.repair) | bygning | En bygning får liv ved reparation. |
| [A03](../kilder/kroenike/byggeri.md#a03-hvad-var-der-på-borgbanken) | 3 | [`action.capture`](../gdd-graph.md#gdd-node-action.capture) | by | En by skifter til spilleren. |
| [A04](../kilder/kroenike/byggeri.md#a04-et-slot-oven-på-en-borg) | 4 | [`action.wonder`](../gdd-graph.md#gdd-node-action.wonder) | vidunder | Et tildelt vidunder bestilles lovligt. |

## Find et emne

[`action.chronicle-index`](../gdd-graph.md#gdd-node-action.chronicle-index) viser alle 36 poster fra starten. Filteret *Min kamp* viser kun denne profils opdagelser i den valgte kamp. Opslagene kan således findes før deres første automatiske tilbud. Åbning i registeret giver ingen opdagelse. Sortér efter id i stigende bogstav- og talorden.

| Emne | Register | Eksempel på spørgsmål |
| --- | --- | --- |
| D | [Hverdagsliv, mad, tøj og håndværk](../kilder/kroenike/hverdag.md) | Hvad kan vi se i en madrest, en stofstump og en regel for byens håndværkere? |
| M | [Våben, rustninger og militær organisation](../kilder/kroenike/militaer.md) | Hvem betalte for udstyret, og hvem måtte forlade gården, når der blev kaldt til tjeneste? |
| B | [Byerne gennem fire spilaldre](../kilder/kroenike/byer.md) | Hvordan kan man finde en by på et kort, når hverken dens navn, havn eller bebyggelse ligger fast? |
| S | [Vikingeskibe, handel og søfart](../kilder/kroenike/soefart.md) | Hvad kan vraget fortælle om en rejse, og hvad må vi afprøve ved at sejle selv? |
| R | [Religion, lovgivning og kongemagt](../kilder/kroenike/magt.md) | Hvad kunne kongen kræve, hvem gav ham ret, og hvad gjorde folk så i praksis? |
| A | [Arkitektur og byggemetoder](../kilder/kroenike/byggeri.md) | Hvad kan man bygge ud fra sporene, og hvilke dele af et hus eller en borg må vi gætte os til? |
| H | [De tolv kildeøvelser](../kilder/historie/laering.md) | Kan både 1429 og 1497 være rigtige? |

Brug *alle* for alle emner og alder 0 for alle aldre. Filtrene kombineres. En specifik alder gælder kun de 24 daterede opslag. Ukendte emner, aldre og id'er giver ingen match. H-øvelserne er frit tilgængelige i bogen og kan tilgås via kampagnerne. De optræder aldrig som automatiske fund. Byernes [18 stednavne](../kilder/kroenike/byer.md#atten-steder-på-danmarkskortet) er et opslagsværk under B og tæller ikke som særskilte fund.

## Læs og prøv selv

[`action.chronicle-read`](../gdd-graph.md#gdd-node-action.chronicle-read) accepterer et offentligt id og et valg om at vise svaret. Et kendt id åbner med spørgsmål, sted, periode og kildebetegnelse. Svaret er skjult som udgangspunkt. Vælg *Vis svar* for at få forklaring, forbehold og sammenhæng med spillet. *Skjul svar* og genåbning viser kun spørgsmålet. Et ukendt id viser ingen af delene. En læsning ændrer hverken opdagelser eller kamp. Der er intet rigtigt svar, hvor kilden ikke kan afgøre spørgsmålet.

Bevar ord som *omkring*, *muligvis* og *vi ved det ikke*. Den historiske påstand og dens usikkerhed skal kunne læses sammen. Kald tingene ved navn med *Fund*, *Dokument*, *Fortolkning*, *Sagn*, *Spilregel* eller *Alternativ historie*, også uden farver. Brug tydelig tekst om, hvilket spørgsmål et belæg kan besvare. Humorreplikker er spillets egne. Tillæg aldrig en historisk person en opfundet udtalelse som kilde.

## Se kilden

[`action.chronicle-source`](../gdd-graph.md#gdd-node-action.chronicle-source) viser den lokale note ved et kendt id med afsender, titel eller genstand, henvisning til relevant afsnit og forbehold. For H-øvelser følges noten, der er knyttet til forklaringen. Kun et udtrykkeligt valg ved en tilgængelig forbindelse kan åbne den valgte eksterne kilde. Et ukendt id, en manglende forbindelse eller en brudt artikel må aldrig udløse automatisk opslag på en anden side. Ved udfald bevares den lokale forklaring. Prøven beskriver tilladelsen til at åbne én angivet kilde. Den gør ikke selve netkaldet.

## Sammenlign efter kampen

[`action.chronicle-report`](../gdd-graph.md#gdd-node-action.chronicle-report) anvender den afsluttede kamps offentlige udfald, uden at genberegne en sejr. Ved uafsluttet kamp er begge felter tomme. Efter kampen vises adskilt **Din kamp** med det leverede resultat og **Historien** med henvisningen fra valgskærmen. Ukendte opstillinger har kun spillerens eget resultat. Et andet udfald må aldrig omskrive en historisk tekst. Tidslinjen viser kun allerede frigivne hændelser fra spillerens eget perspektiv.

Ved *Grevens Fejde* kan spilleren således have holdt Aalborg. Den historiske forklaring i H09 skal fortsat fortælle, at Rantzaus hær tog byen den 18. december 1534. [Massegraven er sandsynligvis knyttet til stormen](../kilder/historie/personer.md#skipper-clement). Ved *Haralds samling* må hverken en sejr eller en tabt by ændre ordene på [Jellingstenen](../kilder/historie/personer.md#harald-blåtand).

## Bevis og afgrænsning

[De faste prøver](../pdd/kroenike.json) måler de angivne valg og felter, ikke formuleringens faglige rigtighed. De berørte påstande og fejl, der skal opdages, står i [kontrolplanerne](../records.json). Gentag en ordrelog i en rigtig klient med tilbud til og fra, med gentagen åbning samt med genindlæsning. Sammenlign hele spilverdenen efter hvert sekund, udsynet og resultatet. En skjult markering er også en fejl, hvis resultatet er det samme.

Brug en faglig gennemgang til historisk datering, billeddetaljer, geografiske forbehold og graden af sikkerhed. Brug [prøven med et nyt spørgsmål](../kontrol/historie.md#sådan-efterprøves-det) til at undersøge, om nogen faktisk kan overføre den nye viden. Der er ikke bestilt en fungerende spilklient i dette trin.
