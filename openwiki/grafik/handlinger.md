---
type: concept
title: Visuelle svar på spillerens handlinger
description: Slå en handling op og find motivet, signalet på skærmen og det som skal holdes skjult.
tags: [handlinger, grafik, kontrol, gdd]
verified:
  - by: openwiki/0.9.0
    at: 2026-12-25T12:31:30.260Z
sources:
  - id: openwiki-source-63aa5933ca7d1e604923a15c
    resource: repo://regler/grafik/handlinger.md
generated: { by: "codex", at: "2026-12-25T12:31:30.260Z" }
---

# Visuelle svar på spillerens handlinger

[Art Bible](art-bible.md) · [Katalog](katalog.md) · [Prøveplan](kontrol.md) · [Spilleregler](../spil/regler.md)

Slå en handling op, og vælg derefter en kode for at finde de tilhørende motiver. Vælg selve navnet for at læse [GDD-kontrakten](../../regler/grafik/handlinger.md). Her er 111 kamphandlinger, seks handlinger i Krøniken og fem ved spilstart. Kapitel 16 handler om kontrol af dokumenterne og kræver ingen spilgrafik.

Prøv for eksempel at indkalde en bonde midt i høsten. Se først efter ændringen ved marken, så i oversigten over arbejdskraft og til sidst ved hærens faner. I andre tilfælde er tavsheden vigtigst. For et skjult mål er selv en lille ændring på minikortet en mulig fejl.

[01 · Tid, gyldighed og rækkefølge](#01--tid-gyldighed-og-rækkefølge) · [02 · Start, kort og prøveforløb](#02--start-kort-og-prøveforløb) · [03 · Ordrer, bevægelse og oplysninger](#03--ordrer-bevægelse-og-oplysninger) · [04 · Arbejde og seks varer](#04--arbejde-og-seks-varer) · [05 · Byggeri, produktion og forbedringer](#05--byggeri-produktion-og-forbedringer) · [06 · Styrker, slag og reparation](#06--styrker-slag-og-reparation) · [07 · Leding, skatter og hændelser](#07--leding-skatter-og-hændelser) · [08 · Færger, last og blokader](#08--færger-last-og-blokader) · [09 · Levering, handel og told](#09--levering-handel-og-told) · [10 · Torv, forsyning og ejerskab](#10--torv-forsyning-og-ejerskab) · [11 · Forskning, projekter og tidsaldre](#11--forskning-projekter-og-tidsaldre) · [12 · Aftaler, støtte og efterretning](#12--aftaler-støtte-og-efterretning) · [13 · Herskere og vidundere](#13--herskere-og-vidundere) · [14 · Sejr, nederlag og samtidighed](#14--sejr-nederlag-og-samtidighed) · [15 · Kampagner, computer og flere spillere](#15--kampagner-computer-og-flere-spillere) · [17 · Danernes Krønike](#17--danernes-krønike)

## 01 · Tid, gyldighed og rækkefølge

| Handling | Grafik | Hvad skal kunne efterprøves? |
| --- | --- | --- |
| [Ét sekund og pause][action.tick] | [G02](katalog.md#skærme-og-betjening) [G15](katalog.md#skærme-og-betjening) [X03](katalog.md#virkninger-og-fælles-tegn) | Vis afsluttede sekunder. Pause må ikke tælle arbejde eller flytte enhed. |
| [Afsender og gengangere][action.order] | [G03](katalog.md#skærme-og-betjening) [G06](katalog.md#skærme-og-betjening) | Afvis ugyldig afsender med årsag. Vis ingen ny effekt ved gentaget ordre. |
| [Konkurrence om sidste plads][action.priority] | [G03](katalog.md#skærme-og-betjening) [G04](katalog.md#skærme-og-betjening) | Ved konkurrence om sidste plads ses én reservation. Den anden ordre får afslag. |

## 02 · Start, kort og prøveforløb

| Handling | Grafik | Hvad skal kunne efterprøves? |
| --- | --- | --- |
| [Valg og låsning af kamp][action.setup] | [G14](katalog.md#skærme-og-betjening) [G17](katalog.md#skærme-og-betjening) [C01](katalog.md#forløb-og-kampagner) [J01](katalog.md#terræn-og-vand) | Lås kort, startalder og aktive pladser. Angiv hvilke funktioner prøven bruger. |
| [Prøvekampens afslutning][action.mission] | [C01](katalog.md#forløb-og-kampagner) [C02](katalog.md#forløb-og-kampagner) [C03](katalog.md#forløb-og-kampagner) [G13](katalog.md#skærme-og-betjening) | Vis kun det valgte prøvemål og det endelige resultat efter sekundets afregning. |
| [Ruter på Danmarkskortet][action.map] | [J01](katalog.md#terræn-og-vand) [J11](katalog.md#terræn-og-vand) [J14](katalog.md#terræn-og-vand) [G05](katalog.md#skærme-og-betjening) | Vis navngivne kanter. Bornholm kan ikke vælges som mål for en ren landvej. |

## 03 · Ordrer, bevægelse og oplysninger

| Handling | Grafik | Hvad skal kunne efterprøves? |
| --- | --- | --- |
| [Første spillerhandling][action.first-action] | [E01](katalog.md#personer-og-krigsmateriel) [J04](katalog.md#terræn-og-vand) [G02](katalog.md#skærme-og-betjening) [G03](katalog.md#skærme-og-betjening) [X02](katalog.md#virkninger-og-fælles-tegn) | Vis »Henter træ« straks. Der står stadig 3 træ ved ordreafgivelse. |
| [Ruter og fart][action.waypoint] | [J03](katalog.md#terræn-og-vand) [X02](katalog.md#virkninger-og-fælles-tegn) [G05](katalog.md#skærme-og-betjening) | Flyt langs lovlige kanter. Undgå genveje tegnet tværs gennem landskabet. |
| [Markering og ordrekø][action.commands] | [X01](katalog.md#virkninger-og-fælles-tegn) [X02](katalog.md#virkninger-og-fælles-tegn) [G03](katalog.md#skærme-og-betjening) | Vis udvalgte egne id’er, ordre og ventende trin. Fjern døde fra gruppen. |
| [Aktuelt syn og gammel markør][action.sight] | [X05](katalog.md#virkninger-og-fælles-tegn) [G05](katalog.md#skærme-og-betjening) | Sidst set viser type, sted og tid. En ny tom observation fjerner mærket. |
| [Varsling og kortfokus][action.alerts] | [G06](katalog.md#skærme-og-betjening) [G05](katalog.md#skærme-og-betjening) | Prioritér frist og id. Centrér én gang på et tilladt sted. |
| [Hold stilling og patrulje][action.guard] | [X02](katalog.md#virkninger-og-fælles-tegn) [X14](katalog.md#virkninger-og-fælles-tegn) [G03](katalog.md#skærme-og-betjening) | Stille vagt og patrulje har hver sin markør. Vagt må ikke tegne forfølgelse. |
| [Krigståge][action.visibility] | [X05](katalog.md#virkninger-og-fælles-tegn) [X13](katalog.md#virkninger-og-fælles-tegn) [G05](katalog.md#skærme-og-betjening) | Filtrér fjendens billeder, skygger og minikort samlet. |
| [Zoom og panorering][action.camera] | [G05](katalog.md#skærme-og-betjening) [X01](katalog.md#virkninger-og-fælles-tegn) [X13](katalog.md#virkninger-og-fælles-tegn) | Bevar verdenspunkt under markøren og aktivt valg. Et billede må ikke skubbe målet. |

## 04 · Arbejde og seks varer

| Handling | Grafik | Hvad skal kunne efterprøves? |
| --- | --- | --- |
| [Arbejdsplads og leverance][action.work] | [E01](katalog.md#personer-og-krigsmateriel) [J04](katalog.md#terræn-og-vand) [J08](katalog.md#terræn-og-vand) [X03](katalog.md#virkninger-og-fælles-tegn) [G02](katalog.md#skærme-og-betjening) | Vis aktivt redskab, rest og udbytte. Et afbrudt slag må ikke fjerne materiale. |
| [Høst og indkaldelse][action.harvest] | [B02](katalog.md#arkitektur-og-byggesæt) [E01](katalog.md#personer-og-krigsmateriel) [U02](katalog.md#materialer-og-lager) [G10](katalog.md#skærme-og-betjening) | Tæl arbejdere ved høst, og fjern en indkaldt inden det samme sekunds høst. |
| [Forsørgelse][action.upkeep] | [U02](katalog.md#materialer-og-lager) [G02](katalog.md#skærme-og-betjening) [G10](katalog.md#skærme-og-betjening) [X10](katalog.md#virkninger-og-fælles-tegn) | Vis fradrag og eventuel mangel efter høsten ved helt minut. |
| [Levende og reserverede pladser][action.population] | [G02](katalog.md#skærme-og-betjening) [G04](katalog.md#skærme-og-betjening) [B01](katalog.md#arkitektur-og-byggesæt) | Hold levende personer, reserverede og ledige pladser adskilt. |
| [Automatisk indsamling][action.gather] | [E01](katalog.md#personer-og-krigsmateriel) [J04](katalog.md#terræn-og-vand) [U01](katalog.md#materialer-og-lager) [X03](katalog.md#virkninger-og-fælles-tegn) | Vis gang og arbejde. Efter fem aktive arbejdssekunder opdateres træet uden hjemtur. |

## 05 · Byggeri, produktion og forbedringer

| Handling | Grafik | Hvad skal kunne efterprøves? |
| --- | --- | --- |
| [Byggegrund og fundament][action.site] | [J12](katalog.md#terræn-og-vand) [D02](katalog.md#arkitektur-og-byggesæt) [G04](katalog.md#skærme-og-betjening) | Et rødt afslag har tekst og intet fundament. Vis først målbar grund ved byggestart. |
| [Kø, afbrydelse og tab][action.queue] | [G04](katalog.md#skærme-og-betjening) [X02](katalog.md#virkninger-og-fælles-tegn) | Vis fire betalte pladser inklusiv den aktive. Aflysning viser det faktisk tilbagebetalte. |
| [Opførsel og uddannelse][action.train] | [G04](katalog.md#skærme-og-betjening) [X01](katalog.md#virkninger-og-fælles-tegn) | Én færdig enhed ved mødested eller ét ventende felt, aldrig begge. |
| [Havnens specialisering][action.quay] | [B04](katalog.md#arkitektur-og-byggesæt) [D05](katalog.md#arkitektur-og-byggesæt) [D06](katalog.md#arkitektur-og-byggesæt) [D07](katalog.md#arkitektur-og-byggesæt) [G07](katalog.md#skærme-og-betjening) | Fjern det gamle kajtegn ved bestilling. Det nye gælder ved afslutning. |
| [Bytte og brygning][action.exchange] | [B08](katalog.md#arkitektur-og-byggesæt) [B09](katalog.md#arkitektur-og-byggesæt) [U06](katalog.md#materialer-og-lager) [G10](katalog.md#skærme-og-betjening) | Vis betalt portion og bryggets ventetid. Vent med kruset til leveringen. |
| [Køb af enhedsforbedring][action.upgrade-buy] | [I01](katalog.md#søfart-og-last) [I02](katalog.md#søfart-og-last) [G04](katalog.md#skærme-og-betjening) | Markér betalt forbedring og producentens kø. Blokér gentagen bestilling. |
| [Byg og uddan][action.production] | [G04](katalog.md#skærme-og-betjening) [D02](katalog.md#arkitektur-og-byggesæt) | Vis fuld betaling og et job, eller samme saldo med første afvisningsgrund. |
| [Virkning af en opgradering][action.upgrade] | [I01](katalog.md#søfart-og-last) [I02](katalog.md#søfart-og-last) [G09](katalog.md#skærme-og-betjening) | Læg én synlig rang på alle berørte enheder, også nybyggede. |

## 06 · Styrker, slag og reparation

| Handling | Grafik | Hvad skal kunne efterprøves? |
| --- | --- | --- |
| [Rækkevidde og måltype][action.target] | [X14](katalog.md#virkninger-og-fælles-tegn) [X05](katalog.md#virkninger-og-fælles-tegn) | Vis interval og tilladte mål. Blide og kanon har indre grænse. |
| [Skade pr. træffer][action.damage] | [X06](katalog.md#virkninger-og-fælles-tegn) [X07](katalog.md#virkninger-og-fælles-tegn) | Ét bekræftet træf vises som en reaktion. Grafikken beregner ikke skade. |
| [Samtidig skade og dødsfald][action.volley] | [X06](katalog.md#virkninger-og-fælles-tegn) [X07](katalog.md#virkninger-og-fælles-tegn) | Vis samtidige træffere, før tab ryddes. Bevar ingen døde klikmål. |
| [Heling og reparation][action.repair] | [X07](katalog.md#virkninger-og-fælles-tegn) [E01](katalog.md#personer-og-krigsmateriel) [G02](katalog.md#skærme-og-betjening) | Vis arbejde og efterfølgende ændring af liv. En afbrudt reparation giver intet kunstigt liv. |
| [Nedkøling og første slag][action.cooldown] | [X06](katalog.md#virkninger-og-fælles-tegn) [G03](katalog.md#skærme-og-betjening) | Vis genladning og første slag uden at røbe skjulte modstanderes tidligere syn. |

## 07 · Leding, skatter og hændelser

| Handling | Grafik | Hvad skal kunne efterprøves? |
| --- | --- | --- |
| [Ledingen][action.levy] | [E01](katalog.md#personer-og-krigsmateriel) [E04](katalog.md#personer-og-krigsmateriel) [G10](katalog.md#skærme-og-betjening) | Vis bytning af rolle og ny næste høst uden at duplikere personen. |
| [Vinterveje][action.ice] | [J10](katalog.md#terræn-og-vand) [X11](katalog.md#virkninger-og-fælles-tegn) [Y06](katalog.md#steder-på-kortet) [Y08](katalog.md#steder-på-kortet) | Adskil frostvarsel fra adgang og luk kun den berørte søvej. |
| [Vikingetogter][action.raid] | [F04](katalog.md#søfart-og-last) [X12](katalog.md#virkninger-og-fælles-tegn) | Togt har timer og eventuel venten uden havn. Intet skib på kortet imens. |
| [Bondeoprør][action.revolt] | [E15](katalog.md#personer-og-krigsmateriel) [X10](katalog.md#virkninger-og-fælles-tegn) [G06](katalog.md#skærme-og-betjening) | Vis uro, frist og eventuel bortfald. Tegn oprørerne først ved udløsning. |
| [Dannebrog][action.dannebrog] | [X12](katalog.md#virkninger-og-fælles-tegn) [G21](katalog.md#skærme-og-betjening) | Dugen ledsages af Sagn, uanset om bogtilbud er slået fra. |
| [Hjemsendelse][action.return-home] | [E04](katalog.md#personer-og-krigsmateriel) [E01](katalog.md#personer-og-krigsmateriel) [X02](katalog.md#virkninger-og-fælles-tegn) | Læg våbnet ved hjemsendelse og vis hjemvej. Ingen tilbagevenden for faldne. |
| [Skat og uro][action.tax] | [G10](katalog.md#skærme-og-betjening) [X10](katalog.md#virkninger-og-fælles-tegn) | Vis sats og næste konsekvens særskilt fra den afsluttede afregning. |
| [Fest og moral][action.festival] | [U06](katalog.md#materialer-og-lager) [X10](katalog.md#virkninger-og-fælles-tegn) | Kruset forbruges én gang. Vis tid for påvirket moral og tid til ny fest særskilt. |
| [Oprørsvarsel][action.rebels] | [E15](katalog.md#personer-og-krigsmateriel) [X10](katalog.md#virkninger-og-fælles-tegn) | Tegn først to oprørere, når varslet udløber mens betingelserne stadig gælder. |
| [Frost og redning][action.season] | [J10](katalog.md#terræn-og-vand) [X11](katalog.md#virkninger-og-fælles-tegn) | Vis skift af underlag og tilbageført enhed. Ingen fri bevægelse i redningssekundet. |
| [Udrejse og hjemkomst][action.expedition] | [F04](katalog.md#søfart-og-last) [X12](katalog.md#virkninger-og-fælles-tegn) [G02](katalog.md#skærme-og-betjening) | Vis eventuel retur og ét udbytte, kun ved en gyldig havn. |
| [Dannebrogs udløsning][action.banner] | [X12](katalog.md#virkninger-og-fælles-tegn) [G21](katalog.md#skærme-og-betjening) | Kun tilladt hændelse. Vis den tidsbegrænsede bonus fra næste interval. |

## 08 · Færger, last og blokader

| Handling | Grafik | Hvad skal kunne efterprøves? |
| --- | --- | --- |
| [Pladser og last][action.load] | [G07](katalog.md#skærme-og-betjening) [F01](katalog.md#søfart-og-last) [F08](katalog.md#søfart-og-last) | Tegn de to lastfelter. Afvis blandet last uden ny vare eller figur. |
| [Åben eller spærret kyst][action.blockade] | [X09](katalog.md#virkninger-og-fælles-tegn) [G07](katalog.md#skærme-og-betjening) [F03](katalog.md#søfart-og-last) | En kæde betyder lukket kyst. Vis ingen skjult flådes placering eller antal. |
| [Afgang, ventetid og skibstab][action.voyage] | [F01](katalog.md#søfart-og-last) [F07](katalog.md#søfart-og-last) [X04](katalog.md#virkninger-og-fælles-tegn) [G07](katalog.md#skærme-og-betjening) | Vis afgang, ventende båd, returrejse og tab med den virkelige laststatus. |
| [Skibe og landgang][action.fleet] | [F01](katalog.md#søfart-og-last) [F07](katalog.md#søfart-og-last) [F08](katalog.md#søfart-og-last) [G07](katalog.md#skærme-og-betjening) | Skjul indskibede som landfigurer. Vis kun passager igen ved gyldig landsætning. |

## 09 · Levering, handel og told

| Handling | Grafik | Hvad skal kunne efterprøves? |
| --- | --- | --- |
| [Én virkelig levering][action.delivery] | [F09](katalog.md#søfart-og-last) [G07](katalog.md#skærme-og-betjening) | Vis én kvittering pr. accepteret tur. Et nyt billede giver ingen ekstra kvittering. |
| [Køberens betaling][action.export] | [U05](katalog.md#materialer-og-lager) [U04](katalog.md#materialer-og-lager) [G10](katalog.md#skærme-og-betjening) | Ved gyldigt salg ses betalt last og køber. Tom tur tæller ikke. |
| [Fordeling ved toldstedet][action.settle] | [X09](katalog.md#virkninger-og-fælles-tegn) [F06](katalog.md#søfart-og-last) [G02](katalog.md#skærme-og-betjening) | Del beløbet ved det ene snit. Ejerskifte sker inden modtageren fremhæves. |
| [Lejet afsenderleje][action.port-lease] | [F09](katalog.md#søfart-og-last) [G07](katalog.md#skærme-og-betjening) [G11](katalog.md#skærme-og-betjening) | Vis det lejedes omfang ved afgang. Ejermærket for havnen skifter ikke. |
| [Forsyning ad land][action.courier] | [E18](katalog.md#personer-og-krigsmateriel) [G08](katalog.md#skærme-og-betjening) [X08](katalog.md#virkninger-og-fælles-tegn) | Sækken tages med ved afgang, afleveres én gang og bortfalder ved død. |
| [Øresundstold][action.toll] | [Y15](katalog.md#steder-på-kortet) [U04](katalog.md#materialer-og-lager) [X09](katalog.md#virkninger-og-fælles-tegn) | Vis kun accepteret told ved Helsingør. Ingen ny told ved et historisk opslag. |

## 10 · Torv, forsyning og ejerskab

| Handling | Grafik | Hvad skal kunne efterprøves? |
| --- | --- | --- |
| [Mad ved torvet][action.supply] | [U02](katalog.md#materialer-og-lager) [G08](katalog.md#skærme-og-betjening) [X08](katalog.md#virkninger-og-fælles-tegn) | Skeln en madportion fra 60 forsyningssekunder. Ved afslag bevares lasten. |
| [Flertal af fodfolk][action.majority] | [X08](katalog.md#virkninger-og-fælles-tegn) [G08](katalog.md#skærme-og-betjening) | Fremhæv de optalte fodfolk, og vis lighed uden udfordrer. |
| [Besættelsesuret][action.siege] | [G08](katalog.md#skærme-og-betjening) [X08](katalog.md#virkninger-og-fælles-tegn) | Vis fulde sekunder til 45. Vis den nye ejer først på bekræftet skift. |
| [Standsning og genforsyning][action.pause-siege] | [X08](katalog.md#virkninger-og-fælles-tegn) [G08](katalog.md#skærme-og-betjening) | Sult bevarer den optjente tid ved overtal. Tab af overtal nulstiller. |
| [Overtagelse af anlæg][action.transfer] | [J12](katalog.md#terræn-og-vand) [X01](katalog.md#virkninger-og-fælles-tegn) [G04](katalog.md#skærme-og-betjening) | Skift mærker på bevarede anlæg, ryd tabte køer og fasthold nedbrudt værn. |
| [Erobring af byer][action.capture] | [X08](katalog.md#virkninger-og-fælles-tegn) [J12](katalog.md#terræn-og-vand) [G08](katalog.md#skærme-og-betjening) | Vis torv og egen forsyning. Først ved afslutning må fanen skifte. |

## 11 · Forskning, projekter og tidsaldre

| Handling | Grafik | Hvad skal kunne efterprøves? |
| --- | --- | --- |
| [Lærd og forskningskø][action.study] | [E02](katalog.md#personer-og-krigsmateriel) [G09](katalog.md#skærme-og-betjening) | Betalt projekt viser arbejde og én plads i byen. Ingen dobbelttælling. |
| [Første sikre levering][action.breakthrough] | [G09](katalog.md#skærme-og-betjening) [L1](katalog.md#projekter) [F09](katalog.md#søfart-og-last) | Vis forspring én gang ved første kvalificerede levering. Ingen effekt ved retur. |
| [Pause og genoptagelse][action.scholar] | [E02](katalog.md#personer-og-krigsmateriel) [G09](katalog.md#skærme-og-betjening) | Ved flytning bevares fremgang, mens det næste interval bruges på flytning. |
| [To grene og betaling][action.advance] | [G09](katalog.md#skærme-og-betjening) [G02](katalog.md#skærme-og-betjening) | Vis to forskellige grene i den aktuelle alder. Angiv konkret mangel før betaling. |
| [Rådets tidskrav][action.council] | [G09](katalog.md#skærme-og-betjening) [B01](katalog.md#arkitektur-og-byggesæt) [B12](katalog.md#arkitektur-og-byggesæt) | Vis rådets virkelige placering og pause ved tab. Der findes ét aktivt råd. |
| [K1 · Bavner][action.project-k1] | [G09](katalog.md#skærme-og-betjening) [K1](katalog.md#projekter) | Stabel af træ med flamme. Ti sekunders alarm ved synlig landgang, aldrig som spor efter en skjult fjende. |
| [T1 · Ledingsliste][action.project-t1] | [G09](katalog.md#skærme-og-betjening) [T1](katalog.md#projekter) | Rulle med to personer og kornaks. Gruppevalg og ændret høst ved bekræftelse. |
| [S1 · Færgeleje][action.project-s1] | [G09](katalog.md#skærme-og-betjening) [S1](katalog.md#projekter) | To anløb med løkke mellem. En fast rute pr. færge og synligt stop. |
| [L1 · Søkort][action.project-l1] | [G09](katalog.md#skærme-og-betjening) [L1](katalog.md#projekter) | Kurslinje og timeglas. Ankomstskøn, kendt hindring og første godkendte levering. |
| [K2 · Vagtplan][action.project-k2] | [G09](katalog.md#skærme-og-betjening) [K2](katalog.md#projekter) | To halvskjolde med skiftepil. Afløser på vej, gammel vagt bliver til ankomst. |
| [T2 · Tingfred][action.project-t2] | [G09](katalog.md#skærme-og-betjening) [T2](katalog.md#projekter) | Åben hånd over aftalebånd. Begge parter og en enkelt forlængelse. |
| [S2 · Sildemarked][action.project-s2] | [G09](katalog.md#skærme-og-betjening) [S2](katalog.md#projekter) | To fisk under markise. Gyldig køber og fuld last. Ingen betaling ved tilbud alene. |
| [L2 · Årbog][action.project-l2] | [G09](katalog.md#skærme-og-betjening) [L2](katalog.md#projekter) | Bog med mærket handelssejl. Tidsstempel, retning og udløb. Ingen ny position. |
| [K3 · Borgtjeneste][action.project-k3] | [G09](katalog.md#skærme-og-betjening) [K3](katalog.md#projekter) | Fyldt sæk i port. Tom, fyldt, afhentet og undervejs. |
| [T3 · Købstadsbrev][action.project-t3] | [G09](katalog.md#skærme-og-betjening) [T3](katalog.md#projekter) | Brev med segl og skattefelt. Mandat, garanti og bortfald. |
| [S3 · Konvoj][action.project-s3] | [G09](katalog.md#skærme-og-betjening) [S3](katalog.md#projekter) | Ét højt sejl over tre små. Et til tre følgeskibe under én eskorte. Vis tab uden beskyttelsesglorie. |
| [L3 · Landmåling][action.project-l3] | [G09](katalog.md#skærme-og-betjening) [L3](katalog.md#projekter) | Målesnor med pløkke. Kendte støttegårde inden for kravet og midlertidig isvej. |
| [K4 · Kystbatteri][action.project-k4] | [G09](katalog.md#skærme-og-betjening) [K4](katalog.md#projekter) | Kanon i vifte mod vand. Byggetilladelse og valgt skudretning. Intet gratis batteri. |
| [T4 · Håndfæstning][action.project-t4] | [G09](katalog.md#skærme-og-betjening) [T4](katalog.md#projekter) | Segl og fastlåst skattetrin. Vilkår, afgivelse og brud. |
| [S4 · Toldbod][action.project-s4] | [G09](katalog.md#skærme-og-betjening) [S4](katalog.md#projekter) | Frit passagebrev under bom. Navngiven fritagelse og udtrykkeligt brud. |
| [L4 · Søopmåling][action.project-l4] | [G09](katalog.md#skærme-og-betjening) [L4](katalog.md#projekter) | Lod og stiplet omvej. Stilstand, opmåling, åben alternativ rute og udløb. |
| [Teknologisk udvikling][action.age] | [G09](katalog.md#skærme-og-betjening) [G14](katalog.md#skærme-og-betjening) | Skift kun til næste alder ved afslutning. Bevar spillerens profil. |
| [Valg af forskning][action.research] | [G09](katalog.md#skærme-og-betjening) [E02](katalog.md#personer-og-krigsmateriel) | Vis tilladt projekt og pris. En afvist påbegyndelse må ikke fylde forskningspladsen. |
| [Adskil point og fremskridt][action.progress] | [G09](katalog.md#skærme-og-betjening) [G18](katalog.md#skærme-og-betjening) | Vis udført arbejde, faktiske evner og sammenligningstal hver for sig. |

## 12 · Aftaler, støtte og efterretning

| Handling | Grafik | Hvad skal kunne efterprøves? |
| --- | --- | --- |
| [Tilbud, fred og alliance][action.treaty] | [G11](katalog.md#skærme-og-betjening) [X01](katalog.md#virkninger-og-fælles-tegn) | Vis rettigheder, parter, resttid og brud. Fjern afhængige rettigheder samtidig. |
| [Opgave og eksklusiv stemme][action.mandate] | [G12](katalog.md#skærme-og-betjening) [X01](katalog.md#virkninger-og-fælles-tegn) | Vis opgave og én kandidat pr. bysegl. Et ejerskifte er ikke en stemme. |
| [Brud, udløb og stemmetal][action.promise] | [G12](katalog.md#skærme-og-betjening) [G13](katalog.md#skærme-og-betjening) | Træk brudte og udløbne løfter fra inden det viste stemmetal. |
| [Undersøgelse og modspion][action.spy] | [G12](katalog.md#skærme-og-betjening) [E09](katalog.md#personer-og-krigsmateriel) | Ved succes vis det ene tilladte mandat. Ved modspil vis afslag uden ekstra efterretning. |

## 13 · Herskere og vidundere

| Handling | Grafik | Hvad skal kunne efterprøves? |
| --- | --- | --- |
| [Herskerens præcise fordel][action.perk] | [G14](katalog.md#skærme-og-betjening) [P01](katalog.md#herskere-og-vidundere) [P02](katalog.md#herskere-og-vidundere) [P03](katalog.md#herskere-og-vidundere) [P04](katalog.md#herskere-og-vidundere) [P05](katalog.md#herskere-og-vidundere) [P06](katalog.md#herskere-og-vidundere) [P07](katalog.md#herskere-og-vidundere) [P08](katalog.md#herskere-og-vidundere) [P09](katalog.md#herskere-og-vidundere) [P10](katalog.md#herskere-og-vidundere) | Vis den valgte profils præcise fordel ved dens mål. Hold andre mål uændrede. |
| [Bygge og genvinde vidunder][action.monument] | [D02](katalog.md#arkitektur-og-byggesæt) [G04](katalog.md#skærme-og-betjening) [X05](katalog.md#virkninger-og-fælles-tegn) | Vis offentlig by og fremgang. Tænk ikke automatisk syn omkring arbejderne ind. |
| [Varig eller enkeltstående virkning][action.wonder-effect] | [V01](katalog.md#herskere-og-vidundere) [V02](katalog.md#herskere-og-vidundere) [V03](katalog.md#herskere-og-vidundere) [V04](katalog.md#herskere-og-vidundere) [V05](katalog.md#herskere-og-vidundere) [V06](katalog.md#herskere-og-vidundere) [V07](katalog.md#herskere-og-vidundere) [V08](katalog.md#herskere-og-vidundere) [V09](katalog.md#herskere-og-vidundere) [V10](katalog.md#herskere-og-vidundere) | Vis hændelse eller vedvarende virkning. Generobring gentager ikke engangsvirkningen. |
| [Valg af hersker][action.choose-ruler] | [G14](katalog.md#skærme-og-betjening) [X01](katalog.md#virkninger-og-fælles-tegn) | Valg viser profil, sted og spilbonus. Modstandere får hver deres ejertegn. |
| [Monumentalbyggeri][action.wonder] | [G04](katalog.md#skærme-og-betjening) [D02](katalog.md#arkitektur-og-byggesæt) | Vis valgt vidunder, særskilt reservation og offentlig færdiggørelsesgrad. |

## 14 · Sejr, nederlag og samtidighed

| Handling | Grafik | Hvad skal kunne efterprøves? |
| --- | --- | --- |
| [Hele landet][action.unite] | [C04](katalog.md#forløb-og-kampagner) [J11](katalog.md#terræn-og-vand) [G13](katalog.md#skærme-og-betjening) | Vis de 18 byers kontrol og fælles hold. En neutral by forhindrer samling. |
| [Militært varsel][action.military-win] | [C05](katalog.md#forløb-og-kampagner) [G13](katalog.md#skærme-og-betjening) | Markér mindst fire af fem, og annullér visningen straks ved for få byer. |
| [Pant og adgang til handelssejr][action.pledge] | [U04](katalog.md#materialer-og-lager) [G10](katalog.md#skærme-og-betjening) [G13](katalog.md#skærme-og-betjening) | Vis tre tidligere ruter og bundet pant. Nulstil nye rutebeviser ved forsøgets start. |
| [Nye ruter under handelsvarslet][action.trade-win] | [G13](katalog.md#skærme-og-betjening) [J14](katalog.md#terræn-og-vand) [F09](katalog.md#søfart-og-last) | Sæt mærke pr. ny godkendt rute. Genbrug af en kvittering må ikke fylde to felter. |
| [Kongevalg ved fristen][action.vote-win] | [G12](katalog.md#skærme-og-betjening) [G13](katalog.md#skærme-og-betjening) | Ved fristen vis gyldige tilsagn efter brud. En tidligere føring alene er ikke nok. |
| [Fælles afgørelse og slutlås][action.result] | [G13](katalog.md#skærme-og-betjening) [G18](katalog.md#skærme-og-betjening) | Vis hver vinder én gang og delt udfald, når flere vinder. Lås ordrer. |
| [Udtræden og tilbageværende hold][action.exit] | [G17](katalog.md#skærme-og-betjening) [G13](katalog.md#skærme-og-betjening) | Vis udtrådt spiller og tilbageværende hold efter afgørelsen. |
| [Valgkongedømme][action.election] | [G12](katalog.md#skærme-og-betjening) [G13](katalog.md#skærme-og-betjening) [C05](katalog.md#forløb-og-kampagner) | Vis tre af fem som betingelse, og skeln stemmer fra ejerskab. |
| [Sejrsvilkår][action.victory] | [G13](katalog.md#skærme-og-betjening) [G18](katalog.md#skærme-og-betjening) [C04](katalog.md#forløb-og-kampagner) [C05](katalog.md#forløb-og-kampagner) | Vis den valgte vejs kriterier og kun det afgjorte resultat. |

## 15 · Kampagner, computer og flere spillere

| Handling | Grafik | Hvad skal kunne efterprøves? |
| --- | --- | --- |
| [Computerens ordre][action.ai-order] | [G17](katalog.md#skærme-og-betjening) [X05](katalog.md#virkninger-og-fælles-tegn) | Vis kun virkninger af computerens synlige ordrer. Ingen tegn for planlagte skjulte mål. |
| [Særlige kampagnemål][action.campaign] | [C06](katalog.md#forløb-og-kampagner) [C07](katalog.md#forløb-og-kampagner) [G13](katalog.md#skærme-og-betjening) | Vis kun aktive mål. To forskellige madleverancer tæller adskilt fra bykontrol. |
| [Maskinens beslutning][action.ai-plan] | [G17](katalog.md#skærme-og-betjening) [X05](katalog.md#virkninger-og-fælles-tegn) | Vis valg af sværhedsgrad. Computerens interne prioritet må ikke tegnes på spillerens kort. |
| [Genforbindelse og overtagelse][action.session] | [G17](katalog.md#skærme-og-betjening) [C09](katalog.md#forløb-og-kampagner) | Vis fravær og overtagelse ved grænsen. Genforbindelse giver ingen dobbeltenhed. |
| [Genafspilning og versionskontrol][action.replay] | [G16](katalog.md#skærme-og-betjening) [G19](katalog.md#skærme-og-betjening) | Ved forkert version vis afslag. Genindlæsning må ikke gentage hændelsesglimt. |
| [Efterkampens regnskab][action.stats] | [G18](katalog.md#skærme-og-betjening) [G13](katalog.md#skærme-og-betjening) | Vis bekræftede ture, tab og låst resultat. Overblikket ændrer ingen vinder. |
| [Faktisk militær rækkevidde][action.power] | [G18](katalog.md#skærme-og-betjening) [G08](katalog.md#skærme-og-betjening) | Adskil aktuelle fodfolk, bevæbnede, krigsskibe og reelt mulige forstærkninger. |
| [Disponibelt og bundet][action.economy-view] | [G10](katalog.md#skærme-og-betjening) [G02](katalog.md#skærme-og-betjening) | Vis de seks disponible og bundne beløb samt ændring over højst 60 sekunder. |
| [Overgang mellem scenarier][action.carry] | [C06](katalog.md#forløb-og-kampagner) [C07](katalog.md#forløb-og-kampagner) [G11](katalog.md#skærme-og-betjening) | Vis oplåst næste opstilling ved sejr og højst én gyldig aftale der videreføres. |

## 17 · Danernes Krønike

| Handling | Grafik | Hvad skal kunne efterprøves? |
| --- | --- | --- |
| [Før kampstart][action.chronicle-frame] | [G21](katalog.md#skærme-og-betjening) [C06](katalog.md#forløb-og-kampagner) [C07](katalog.md#forløb-og-kampagner) | Vis historisk præmis før start, også ved skjulte tilbud. |
| [Opdag et opslag][action.chronicle-discover] | [G20](katalog.md#skærme-og-betjening) [X05](katalog.md#virkninger-og-fælles-tegn) | Kun synlig, vellykket egen virkning kan markere en ny post i levende kamp. |
| [Find et emne][action.chronicle-index] | [G20](katalog.md#skærme-og-betjening) | Vis alle 36 fra start. Min kamp giver kun egne lokale fund i den valgte kamp. |
| [Læs og prøv selv][action.chronicle-read] | [G20](katalog.md#skærme-og-betjening) [G21](katalog.md#skærme-og-betjening) | Vis spørgsmålsudsnittet først. Lukning og genåbning skjuler svaret. |
| [Se kilden][action.chronicle-source] | [G20](katalog.md#skærme-og-betjening) [G21](katalog.md#skærme-og-betjening) | Bevar billedtekst og lokal kilde offline. Ingen automatisk ekstern åbning. |
| [Sammenlign efter kampen][action.chronicle-report] | [G20](katalog.md#skærme-og-betjening) [G18](katalog.md#skærme-og-betjening) | Stil spillerens udfald og det uændrede historiske udfald ved siden af hinanden. |


## 18 · Vejen til kronen

| Handling | Grafik | Hvad skal kunne efterprøves? |
| --- | --- | --- |
| [Åbn spillet][action.boot] | [G19](katalog.md#skærme-og-betjening) [G15](katalog.md#skærme-og-betjening) | Vis reel ventestatus og åbn først titlen i bredformat. |
| [Vælg eller fortsæt][action.start-menu] | [G14](katalog.md#skærme-og-betjening) [G15](katalog.md#skærme-og-betjening) [G16](katalog.md#skærme-og-betjening) | Vis kampens mål, filvalg, indstillinger og en sikker vej til sidste gemning. |
| [Følg fortællingen][action.intro] | [G06](katalog.md#skærme-og-betjening) [G15](katalog.md#skærme-og-betjening) | Giv kontrol over dansk v4-tale, undertekster, animation, pause og spring over. |
| [Lær at spille][action.tutorial] | [G06](katalog.md#skærme-og-betjening) [G03](katalog.md#skærme-og-betjening) [G04](katalog.md#skærme-og-betjening) | Afvent rigtig levering, uddannelse eller holdt forsvar i en særskilt øvestilling. |
| [Afslut øvelsen][action.tutorial-return] | [G15](katalog.md#skærme-og-betjening) [G16](katalog.md#skærme-og-betjening) | Vend tilbage uden at ændre en anden kamp eller dens gemning. |

[action.tick]: ../../gdd-graph.md#gdd-node-action.tick
[action.order]: ../../gdd-graph.md#gdd-node-action.order
[action.priority]: ../../gdd-graph.md#gdd-node-action.priority
[action.setup]: ../../gdd-graph.md#gdd-node-action.setup
[action.mission]: ../../gdd-graph.md#gdd-node-action.mission
[action.map]: ../../gdd-graph.md#gdd-node-action.map
[action.first-action]: ../../gdd-graph.md#gdd-node-action.first-action
[action.waypoint]: ../../gdd-graph.md#gdd-node-action.waypoint
[action.commands]: ../../gdd-graph.md#gdd-node-action.commands
[action.sight]: ../../gdd-graph.md#gdd-node-action.sight
[action.alerts]: ../../gdd-graph.md#gdd-node-action.alerts
[action.guard]: ../../gdd-graph.md#gdd-node-action.guard
[action.visibility]: ../../gdd-graph.md#gdd-node-action.visibility
[action.camera]: ../../gdd-graph.md#gdd-node-action.camera
[action.work]: ../../gdd-graph.md#gdd-node-action.work
[action.harvest]: ../../gdd-graph.md#gdd-node-action.harvest
[action.upkeep]: ../../gdd-graph.md#gdd-node-action.upkeep
[action.population]: ../../gdd-graph.md#gdd-node-action.population
[action.gather]: ../../gdd-graph.md#gdd-node-action.gather
[action.site]: ../../gdd-graph.md#gdd-node-action.site
[action.queue]: ../../gdd-graph.md#gdd-node-action.queue
[action.train]: ../../gdd-graph.md#gdd-node-action.train
[action.quay]: ../../gdd-graph.md#gdd-node-action.quay
[action.exchange]: ../../gdd-graph.md#gdd-node-action.exchange
[action.upgrade-buy]: ../../gdd-graph.md#gdd-node-action.upgrade-buy
[action.production]: ../../gdd-graph.md#gdd-node-action.production
[action.upgrade]: ../../gdd-graph.md#gdd-node-action.upgrade
[action.target]: ../../gdd-graph.md#gdd-node-action.target
[action.damage]: ../../gdd-graph.md#gdd-node-action.damage
[action.volley]: ../../gdd-graph.md#gdd-node-action.volley
[action.repair]: ../../gdd-graph.md#gdd-node-action.repair
[action.cooldown]: ../../gdd-graph.md#gdd-node-action.cooldown
[action.levy]: ../../gdd-graph.md#gdd-node-action.levy
[action.ice]: ../../gdd-graph.md#gdd-node-action.ice
[action.raid]: ../../gdd-graph.md#gdd-node-action.raid
[action.revolt]: ../../gdd-graph.md#gdd-node-action.revolt
[action.dannebrog]: ../../gdd-graph.md#gdd-node-action.dannebrog
[action.return-home]: ../../gdd-graph.md#gdd-node-action.return-home
[action.tax]: ../../gdd-graph.md#gdd-node-action.tax
[action.festival]: ../../gdd-graph.md#gdd-node-action.festival
[action.rebels]: ../../gdd-graph.md#gdd-node-action.rebels
[action.season]: ../../gdd-graph.md#gdd-node-action.season
[action.expedition]: ../../gdd-graph.md#gdd-node-action.expedition
[action.banner]: ../../gdd-graph.md#gdd-node-action.banner
[action.load]: ../../gdd-graph.md#gdd-node-action.load
[action.blockade]: ../../gdd-graph.md#gdd-node-action.blockade
[action.voyage]: ../../gdd-graph.md#gdd-node-action.voyage
[action.fleet]: ../../gdd-graph.md#gdd-node-action.fleet
[action.delivery]: ../../gdd-graph.md#gdd-node-action.delivery
[action.export]: ../../gdd-graph.md#gdd-node-action.export
[action.settle]: ../../gdd-graph.md#gdd-node-action.settle
[action.port-lease]: ../../gdd-graph.md#gdd-node-action.port-lease
[action.courier]: ../../gdd-graph.md#gdd-node-action.courier
[action.toll]: ../../gdd-graph.md#gdd-node-action.toll
[action.supply]: ../../gdd-graph.md#gdd-node-action.supply
[action.majority]: ../../gdd-graph.md#gdd-node-action.majority
[action.siege]: ../../gdd-graph.md#gdd-node-action.siege
[action.pause-siege]: ../../gdd-graph.md#gdd-node-action.pause-siege
[action.transfer]: ../../gdd-graph.md#gdd-node-action.transfer
[action.capture]: ../../gdd-graph.md#gdd-node-action.capture
[action.study]: ../../gdd-graph.md#gdd-node-action.study
[action.breakthrough]: ../../gdd-graph.md#gdd-node-action.breakthrough
[action.scholar]: ../../gdd-graph.md#gdd-node-action.scholar
[action.advance]: ../../gdd-graph.md#gdd-node-action.advance
[action.council]: ../../gdd-graph.md#gdd-node-action.council
[action.project-k1]: ../../gdd-graph.md#gdd-node-action.project-k1
[action.project-t1]: ../../gdd-graph.md#gdd-node-action.project-t1
[action.project-s1]: ../../gdd-graph.md#gdd-node-action.project-s1
[action.project-l1]: ../../gdd-graph.md#gdd-node-action.project-l1
[action.project-k2]: ../../gdd-graph.md#gdd-node-action.project-k2
[action.project-t2]: ../../gdd-graph.md#gdd-node-action.project-t2
[action.project-s2]: ../../gdd-graph.md#gdd-node-action.project-s2
[action.project-l2]: ../../gdd-graph.md#gdd-node-action.project-l2
[action.project-k3]: ../../gdd-graph.md#gdd-node-action.project-k3
[action.project-t3]: ../../gdd-graph.md#gdd-node-action.project-t3
[action.project-s3]: ../../gdd-graph.md#gdd-node-action.project-s3
[action.project-l3]: ../../gdd-graph.md#gdd-node-action.project-l3
[action.project-k4]: ../../gdd-graph.md#gdd-node-action.project-k4
[action.project-t4]: ../../gdd-graph.md#gdd-node-action.project-t4
[action.project-s4]: ../../gdd-graph.md#gdd-node-action.project-s4
[action.project-l4]: ../../gdd-graph.md#gdd-node-action.project-l4
[action.age]: ../../gdd-graph.md#gdd-node-action.age
[action.research]: ../../gdd-graph.md#gdd-node-action.research
[action.progress]: ../../gdd-graph.md#gdd-node-action.progress
[action.treaty]: ../../gdd-graph.md#gdd-node-action.treaty
[action.mandate]: ../../gdd-graph.md#gdd-node-action.mandate
[action.promise]: ../../gdd-graph.md#gdd-node-action.promise
[action.spy]: ../../gdd-graph.md#gdd-node-action.spy
[action.perk]: ../../gdd-graph.md#gdd-node-action.perk
[action.monument]: ../../gdd-graph.md#gdd-node-action.monument
[action.wonder-effect]: ../../gdd-graph.md#gdd-node-action.wonder-effect
[action.choose-ruler]: ../../gdd-graph.md#gdd-node-action.choose-ruler
[action.wonder]: ../../gdd-graph.md#gdd-node-action.wonder
[action.unite]: ../../gdd-graph.md#gdd-node-action.unite
[action.military-win]: ../../gdd-graph.md#gdd-node-action.military-win
[action.pledge]: ../../gdd-graph.md#gdd-node-action.pledge
[action.trade-win]: ../../gdd-graph.md#gdd-node-action.trade-win
[action.vote-win]: ../../gdd-graph.md#gdd-node-action.vote-win
[action.result]: ../../gdd-graph.md#gdd-node-action.result
[action.exit]: ../../gdd-graph.md#gdd-node-action.exit
[action.election]: ../../gdd-graph.md#gdd-node-action.election
[action.victory]: ../../gdd-graph.md#gdd-node-action.victory
[action.ai-order]: ../../gdd-graph.md#gdd-node-action.ai-order
[action.campaign]: ../../gdd-graph.md#gdd-node-action.campaign
[action.ai-plan]: ../../gdd-graph.md#gdd-node-action.ai-plan
[action.session]: ../../gdd-graph.md#gdd-node-action.session
[action.replay]: ../../gdd-graph.md#gdd-node-action.replay
[action.stats]: ../../gdd-graph.md#gdd-node-action.stats
[action.power]: ../../gdd-graph.md#gdd-node-action.power
[action.economy-view]: ../../gdd-graph.md#gdd-node-action.economy-view
[action.carry]: ../../gdd-graph.md#gdd-node-action.carry
[action.chronicle-frame]: ../../gdd-graph.md#gdd-node-action.chronicle-frame
[action.chronicle-discover]: ../../gdd-graph.md#gdd-node-action.chronicle-discover
[action.chronicle-index]: ../../gdd-graph.md#gdd-node-action.chronicle-index
[action.chronicle-read]: ../../gdd-graph.md#gdd-node-action.chronicle-read
[action.chronicle-source]: ../../gdd-graph.md#gdd-node-action.chronicle-source
[action.chronicle-report]: ../../gdd-graph.md#gdd-node-action.chronicle-report
[action.boot]: ../../gdd-graph.md#gdd-node-action.boot
[action.start-menu]: ../../gdd-graph.md#gdd-node-action.start-menu
[action.intro]: ../../gdd-graph.md#gdd-node-action.intro
[action.tutorial]: ../../gdd-graph.md#gdd-node-action.tutorial
[action.tutorial-return]: ../../gdd-graph.md#gdd-node-action.tutorial-return
