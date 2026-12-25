---
type: concept
title: Tre spil og kampen om Danmark
description: Et samlet designoplæg til Danernes Tidsalder. Afprøv en overfart ved Helsingør, sammenlign 14 designvalg, 16 projekter i fire tidsaldre og tre veje til kronen.
tags: [design, strategy, progression, gdd, pdd]
verified:
  - by: openwiki/0.9.0
    at: 2026-12-24T15:52:43.783Z
sources:
  - id: openwiki-source-ab48d76ca5dd5cf874ea6b00
    resource: repo://kilder/regelgrundlag.md
  - id: openwiki-source-d8c924ee9b9942e9b9bc7cfa
    resource: repo://kilder/tre-spil.md
  - id: openwiki-source-23775c3de52f3ab95a13cb8b
    resource: repo://README.md
  - id: openwiki-source-1bc3253f5f89690904ad6468
    resource: repo://regler/spilleregler.md
generated: { by: "codex", at: "2026-12-24T15:52:43.783Z" }
---

# Tre spil og kampen om Danmark

**Gældende arbejdsversion** · [Spilleregler 1](regler.md) · [Krav og modprøver](../../regler/handlinger.md)

Denne side bevarer designoplægget. De 23 handlinger i den oprindelige model er nu udbygget til 111 spilhandlinger. Følg [regelbogen](../../regler/spilleregler.md) under udvikling.

[Visionen](vision.md) · [Prototype](prototype.md) · [Kampen om Danmark](riget.md) · [Kilder og sammenligning](#hvad-skal-vi-tage-med-fra-hvert-spil)

**Lad én færge stille spilleren over for tre gode valg.** Skal den fragte soldater til Helsingør, sejle korn til en belejret by eller levere sild til den købstad, der kan skaffe dig den sidste stemme ved kongevalget? Når du sender den af sted, kan en spejder opdage lastningen, så modstanderen kan spærre sundet eller slå til på den kyst, du lige har forladt.

Tag **styringen og økonomien fra Age of Empires II**, **samspillet mellem land, viden og politik fra Civilization** og **forsyning, territorium og tid til generobring fra Rise of Nations**. Giv det en dansk form. At samle et ørige kræver, at man kan holde forbindelserne åbne. Det giver selv en mindre flåde mulighed for at afgøre, hvem der bliver konge.

Designoplæg af 24. december 2026 til [Danernes Tidsalder](vision.md). Mikkel bad om en kortlægning af Civilization og Rise of Nations på niveau med Age of Empires og et samlet bud på de tre spils styrker. Alle danske regler, tal, prioriteringer og replikker herunder er forslag til afprøvning. De er hverken historiske påstande eller vedtagne krav.

[En kamp om Helsingør](#en-kamp-om-helsingør) · [Sammenlign spillene](#hvad-skal-vi-tage-med-fra-hvert-spil) · [Udvikling](#hvad-kan-spilleren-blive-bedre-til) · [16 projekter](#fire-tidsaldre-og-seksten-projekter) · [Tre veje til kronen](#tre-veje-til-kronen) · [Første forsøg](#den-første-spilbare-prøve) · [GDD og PDD](#hvad-kan-den-nuværende-model-allerede-beskrive)

## En kamp om Helsingør

Forestil dig en kort kamp i renæssancen. Du råder over en nordsjællandsk havn, fire bønder, én soldat og én færge med to pladser. Din modstander har Helsingør. Du har ét sikkert tilsagn. Byen mod syd vil også støtte dig på tinget, hvis du leverer sild inden valget. Sejler du med lasten, har du bundet begge pladser indtil hjemturen begynder.

| Tid i en prøvekamp | Dit valg | Det får du at vide | Rivalens bedste svar |
| --- | --- | --- | --- |
| 0–2 min. | Sæt to bønder i skoven og flyt dem tilbage før høsten. Send en spejder langs kysten. | Havnen mangler træ til et følgeskib. Det sidst sete vagtskib er markeret med tidspunkt. | Flyt vagtskibet uden for spejderens synsfelt. |
| 2–4 min. | Brug træet på følgeskibet. Lad færgen gennemføre sin første sejlads med sild og vend hjem. | Købstaden giver sit tilsagn. Den første levering giver 15 sekunders forspring til Søkort. | Overfald transporten, eller lov købstaden beskyttelse efter aftalens udløb. |
| 4–6 min. | Indkald to af de fire bønder. Send to soldater ad søvejen og den tredje langs landevejen. | Tre soldater står til rådighed. Næste høst falder fra otte til fire. Den tomme færge skal tilbage efter korn. | Lad soldaterne gå i land og angrib hjemhavnen. |
| 6–8 min. | Slå vagten tilbage, skaf overtal ved torvet, og før korn ind. | En ring om torvet tæller 45 sekunder. Den viser også, om mad og fodfolk er på plads. | Bryd overtallet eller afskær leverancen før den når frem. |
| 8–10 min. | Du ejer nu byen. Vælg at tage told på næste handelspassage eller giv fri passage for at holde på en allieret. | Den første mulighed betaler for mere forsvar. Den anden kan sikre den tredje stemme. | Sejl uden om toldstedet eller pres en af de andre støtter til at bryde sit løfte. |

**Prøv det samme kort igen.** Sejl soldaterne først denne gang. Torvet kan falde, inden vagtskibet vender tilbage, men sildene når måske aldrig frem. Hvis rækkefølgen er ligegyldig, har vi gjort enten ruten, valget eller fjenden for let at ignorere.

> »Deres Majestæt, købmændene har anerkendt Deres ret til sundet. De har også bedt om et kort over Storebælt.«

## Hvad skal vi tage med fra hvert spil?

Tallene er opslag i [Age of Empires II](../research/mekanikker.md#grundvilkår-og-kampstart), [Civilization](../research/civilization-mekanikker.md) og [Rise of Nations](../research/rise-of-nations.md). A031 betyder nr. 31 i den første kortlægning. Klik på et nummer for at gå til emnet. Hver af de tre spilkolonner beskriver en reference. Sidste kolonne er en dansk designbeslutning til diskussion.

| Spørgsmål | Age of Empires II | Civilization | Rise of Nations | Forslag til Danmark og hvorfor |
| --- | --- | --- | --- | --- |
| Hvem bestemmer tempoet? | [A001](../research/mekanikker.md#grundvilkår-og-kampstart), [A017](../research/mekanikker.md#udsyn-ordrer-og-opmærksomhed) · Realtid og ordrekø | [C001, C002](../research/civilization-mekanikker.md#tur-kort-og-startvalg) · Tur og tid til at tænke | [R001, R007](../research/rise-of-nations.md#realtid-og-spillerens-ordrer) · Flere samtidige opgaver | Spil i realtid. Lad køer, varsler og en pause i solospil give tid til overblik. |
| Hvad ved jeg? | [A009, A010](../research/mekanikker.md#udsyn-ordrer-og-opmærksomhed) · Spejder og tåge | [C013, C022](../research/civilization-mekanikker.md#udforskning-og-terræn) · Sigt og kortlag | [R015, R020](../research/rise-of-nations.md#udforskning-og-efterretninger) · Hukommelse og varsel | Vis sidst kendte skib med alder på oplysningen. Man kan lokkes af en gammel observation. |
| Hvorfor bygge netop her? | [A031, A032](../research/mekanikker.md#fra-føde-til-arbejdskraft) · Kortere vej til lageret | [C036, C038](../research/civilization-mekanikker.md#byplan-distrikter-og-byggevalg) · Placering påvirker udbytte | [R053, R055](../research/rise-of-nations.md#byernes-opland-og-rigets-grænser) · Opland og knappe pladser | Reservér ét attraktivt stykke kaj. Vælg fiskeri, varehus eller værft. Et erobret værft ændrer flådens rækkevidde. |
| Hvad koster en hær? | [A020, A023](../research/mekanikker.md#fra-føde-til-arbejdskraft) · Civil eller soldat | [C026](../research/civilization-mekanikker.md#bosættelse-befolkning-og-jord), [C051](../research/civilization-mekanikker.md#handel-og-rigets-økonomi) · Vækst og vedligehold | [R064](../research/rise-of-nations.md#viden-forskning-og-otte-tidsaldre), [R080](../research/rise-of-nations.md#byggeri-produktion-og-mobilisering) · Kapacitet og milits | Lad ledingen flytte navngivne arbejdsgrupper væk fra gårde. Vis næste høst før bekræftelse. |
| Hvordan giver handel magt? | [A051, A053](../research/mekanikker.md#marked-sølv-og-samarbejde) · Handelsskib og blokade | [C055, C059](../research/civilization-mekanikker.md#handel-og-rigets-økonomi) · Egne ruter og plyndring | [R033](../research/rise-of-nations.md#kapacitet-og-specialisering), [R043](../research/rise-of-nations.md#marked-karavaner-og-særlige-fund) · Indtægt og rutepladser | Sæt grænsen ved den lokale kaj. En ny rute giver kun sølv, hvis lasten kan nå frem. |
| Hvad giver viden? | [A097, A098](../research/mekanikker.md#tidsaldre-og-specialisering) · Tid i en bygning | [C064, C066](../research/civilization-mekanikker.md#teknologi-samfund-og-regering) · Praktiske gennembrud | [R029](../research/rise-of-nations.md#arbejdskraft-og-de-seks-ressourcer), [R061](../research/rise-of-nations.md#viden-forskning-og-otte-tidsaldre) · Viden og lærde | En lærd arbejder i den valgte by. Praktiske bedrifter kan afkorte ét projekt dér. Der er altid en vej uden bedriften. |
| Hvordan går tiden frem? | [A095, A096](../research/mekanikker.md#tidsaldre-og-specialisering) · Krav og betaling | [C062, C067](../research/civilization-mekanikker.md#teknologi-samfund-og-regering) · Afhængigheder på tværs | [R063, R068](../research/rise-of-nations.md#viden-forskning-og-otte-tidsaldre) · Valg på flere grene | Vælg to grene i perioden og betal derefter for skiftet. En handelsmagt og en fæstningsmagt kan nå lige langt. |
| Hvad gør en god hær? | [A058, A059](../research/mekanikker.md#fra-våben-til-militær-magt) · Fælles forbedringer og modsvar | [C096, C100](../research/civilization-mekanikker.md#bevægelse-erfaring-og-landkrig) · Flanke og erfaring | [R083, R092](../research/rise-of-nations.md#slag-forsyning-og-fæstninger) · Sammensætning og forsyning | Start med få typer med synlige styrker. Et veteranvalg kan prøves senere, hvis tab af enheder er for ligegyldigt. |
| Hvad koster en overfart? | [A089, A090](../research/mekanikker.md#belejring-og-søkrig) · Transport og eskorte | [C111, C112](../research/civilization-mekanikker.md#belejring-sømagt-og-lange-afstande) · Indskibning og krigsskibe | [R115, R116](../research/rise-of-nations.md#søveje-luftmagt-og-afsluttende-våben) · Automatisk transport under visse krav | Behold egentlige transportskibe med pladser. Automatisér turen frem og tilbage efter første ordre. En afskåret hær må vente. |
| Hvornår ejer man en by? | [A043](../research/mekanikker.md#byggeri-og-forsvar), [A085](../research/mekanikker.md#belejring-og-søkrig) · Forsvar og murbrud | [C109](../research/civilization-mekanikker.md#belejring-sømagt-og-lange-afstande), [C138](../research/civilization-mekanikker.md#loyalitet-og-epoker-i-rise-and-fall) · Indtagelse og loyalitet | [R106, R109](../research/rise-of-nations.md#erobring-generobring-og-regering) · Fodfolk og frist | Gør torv, forsyning og en synlig frist afgørende. Giv forsvaret én reel mulighed for at komme tilbage. |
| Hvad gør diplomati nyttigt? | [A054, A055](../research/mekanikker.md#marked-sølv-og-samarbejde) · Tribut og holdning | [C126, C127](../research/civilization-mekanikker.md#diplomati-bystater-og-spionage) · Opgave og indflydelse | [R128, R129](../research/rise-of-nations.md#diplomati-hold-og-nationer) · Forpligtelse og pris for brud | Et synligt løfte knytter en stemme til en handling. Vis både frist og betingelser for tab af stemme. |
| Hvordan adskiller herskerne sig? | [A005](../research/mekanikker.md#grundvilkår-og-kampstart), [A102](../research/mekanikker.md#tidsaldre-og-specialisering) · Særlige styrker | [C007, C008](../research/civilization-mekanikker.md#tur-kort-og-startvalg) · Leder og byggemulighed | [R134, R136](../research/rise-of-nations.md#diplomati-hold-og-nationer) · Forskellige undtagelser | Hver hersker ændrer ét vigtigt valg på kortet. Alle skal kunne sejle, dyrke jorden og forhandle. |
| Hvad presser en førende spiller? | [A114](../research/mekanikker.md#sejr-kampformer-og-læring), [A134](../research/mekanikker.md#strategier-der-opstår-af-reglerne) · Mål og tidsvindue | [C155](../research/civilization-mekanikker.md#klima-energi-og-kongres-i-gathering-storm), [C199](../research/civilization-mekanikker.md#strategier-der-vokser-ud-af-reglerne) · Flere veje til sejr | [R140, R141](../research/rise-of-nations.md#vidundere-og-veje-til-sejr) · Varslet og afbrudt føring | Offentliggør udfordrerens mål og det svageste led. En lille rival skal kunne afbryde sejren uden at udslette riget. |
| Hvordan hænger flere slag sammen? | [A121, A128](../research/mekanikker.md#sejr-kampformer-og-læring) · Håndbyggede scenarier | [C164, C165](../research/civilization-mekanikker.md#sejr-samarbejde-og-alternative-regler) · Varierende regler | [R152, R161](../research/rise-of-nations.md#verdenskortet-og-de-enkelte-slag) · Tilbage til verdenskortet | Skriv først sammenhængende danske scenarier. Lad senere én overlevet havn eller aftale præge det næste slag. |

Det centrale valg om færgens last har en tidlig parallel i [Civilization II om efterspørgsel og karavaner](../research/civilization-mekanikker.md#civilization-ii). [Civilization III om modstand efter et magtskifte](../research/civilization-mekanikker.md#civilization-iii) peger på en anden vigtig skelnen. Selv når torvet er dit, har du endnu ikke vundet byens stemme.

**Tre bevidste fravalg i første prøve.** Vi udskyder en turbaseret verdenskampagne, en særskilt menu med politikker og personlig udvikling for hver soldat. Hver af dem konkurrerer om opmærksomheden, netop når et skib skal reddes. Senere tidsaldres fly, atomvåben og rumkapløb er nyttige som eksempler på varsling og modspil. Oplæggets sidste danske tidsalder er renæssancen.

## Hvad kan spilleren blive bedre til?

Når nogen spørger, hvem der er stærkest, bør vi kunne svare på mere end én måde. I [Age of Empires II](../research/udvikling.md#point-og-magt) kan man sammenligne præstationer på tværs af kategorier. [Civilization](../research/civilization-mekanikker.md#teknologi-samfund-og-regering) skelner blandt andet mellem videnskab og kultur. I [Rise of Nations](../research/rise-of-nations-fremskridt.md#fra-den-første-lærde-til-en-ny-alder) er Knowledge en ressource, Science en forskningsgren og Military en anden. Det sidste er det tætteste match til erindringen om at kunne udvikle militær og viden sideløbende.

| Det spilleren vil vide | Sådan ændrer man det | Sådan læses det i Danernes Tidsalder |
| --- | --- | --- |
| Hvad har jeg råd til? | Indsaml, producér, byt og forsvar leverancer. | Beholdning, reserveret mængde og faktisk indkomst i sidste minut. |
| Hvad har vi lært? | Brug en lærd på et projekt, og opnå eventuelt et praktisk gennembrud. | Søkort er 35 af 60 sekunder færdigt. Første overfart bidrog med 15 af dem. |
| Hvilken tidsalder er vi i? | Afslut to af periodens fire forskellige projekter, og finansier overgangen. | To af fire projekter er færdige. Prisen for næste alder og ventetid står ved rådet. |
| Hvad kan hæren? | Betal for en typeforbedring eller uddan flere soldater. | Alle egne skytter kan få den nye bue, også de allerede uddannede. Ingen ekstra mand dukker op. |
| Hvad kan nå frem? | Fordel folk, skibe og mad. Hold en vej eller sejlrute åben. | Ni soldater i riget, tre ved målet, to mulige forstærkninger inden fristen. |
| Hvem vil støtte mig? | Hold løfter, send nødhjælp, eller giv fri passage. | Tre af fem støtter, hvornår tilsagn udløber, og hvilken by der kan ombestemme sig. |
| Hvad har jeg opnået? | Gennemfør mål i den valgte spilform. | Efter kampen vises forløbet af tab, leverancer og valg. Bedømmelsen bruges ikke som betaling for teknologi. |

**Viden i prototypen.** Brug den lærdes arbejdstid direkte på ét navngivet projekt. Det passer til de [seks varer i oplægget](vision.md). Træ og sten bliver til skibe, huse og forsvar. Fødevarer opretholder befolkning og felttog. Sølv betaler for forskning og handel. Sild er en eksportlast. Øl kan bruges ved lokale fester for at dulme utilfredshed. Det sidste par kan vente til en senere prøve. Når en rig spiller har høje indtægter, skal det stadig tage tid at uddanne folk og flytte dem over vand.

**Eksempel med Søkort.** En havn og en ledig lærd er adgangskrav. 20 sølv betales ved start. Den lærde skal bruge 60 sekunder. Første afsluttede levering ad søvejen mellem to forskellige havne i eget eller aftalt farvand giver 15 sekunders arbejde én gang pr. rige til Søkort. Basisskibe kan klare turen fra start. Gem bedriften, hvis den går forud for projektet. Er der kun fem sekunder tilbage, bortfalder de sidste ti. Afbrydes havnens drift, pauser arbejdet med hidtidig fremgang bevaret. Ingen ny betaling ved genoptagelse.

Denne genvej er inspireret af [G009 om en kystby](../research/civilization-fremskridt.md#oldtid). I vores [optælling af 138 emner](../research/civilization-fremskridt.md#hvilke-handlinger-bliver-belønnet) vedrører 39 af genvejene byggeri eller placering og otte en egentlig kampbedrift. Det taler for at prøve civile gennembrud lige så tidligt som militære. En spiller, der mister sin første båd, kan stadig lære at tegne søkort.

## Fire tidsaldre og seksten projekter

Sammenlign [bibliotekets fire grene](../research/rise-of-nations-fremskridt.md#de-28-trin-i-biblioteket) med [tidsaldre og specialisering i Age of Empires II](../research/mekanikker.md#tidsaldre-og-specialisering). Vores forsøg giver ét nyt projekt pr. gren i hver tidsalder. De er valgt for at ændre en ordre, et sted eller en aftale. Alle navne er arbejdsnavne.

| Tidsalder | Krigskunst | Ting og lov | Søhandel | Lærdom |
| --- | --- | --- | --- | --- |
| Vikingetiden | **Bavner** varsler et observeret kystangreb til den nærmeste by. | **Ledingsliste** gør det muligt at kalde bønder fra én valgt gård og sende dem hjem samlet. | **Færgeleje** åbner en fast rute for det første transportskib. | **Søkort** viser forventet ankomst og kendte farer langs en rute. |
| Tidlig middelalder | **Vagtplan** lader en garnison afløse folk ved en truet havn. | **Tingfred** giver en forhandlet frist for levering af hjælp. | **Sildemarked** giver adgang til eksport til en fremmed købstad. | **Årbog** viser, hvornår en modstanders handelsskib sidst passerede et bemandet tårn. |
| Højmiddelalderen | **Borgtjeneste** åbner en forsyningsplads ved en fæstning. | **Købstadsbrev** knytter en bys tilsagn til dens lokale rettigheder. | **Konvoj** lader en eskorte følge flere handelsskibe. | **Landmåling** viser, hvilke gårde der kan forsyne en planlagt borg ad land. |
| Renæssancen | **Kystbatteri** åbner en kanonstilling med fast skudfelt. | **Håndfæstning** lader kandidaten binde sin skat til et løfte under valget. | **Toldbod** åbner for en aftale om fri passage for én bestemt handelspartner. | **Søopmåling** giver en lods mulighed for at markere en alternativ sejlrende. |

**Forsøg med aldersskift.** To forskellige, afsluttede projekter fra den aktuelle række giver ret til at påbegynde et skift ved rådet. Prøv i rækkefølge 60, 90 og 120 fødevarer samt 20, 40 og 60 sølv. Sæt 45 sekunder af, hvor rådet er optaget. Først når det er færdigt, åbner næste række. Gamle valg er fortsat tilgængelige og tæller kun for deres egen periode. Ingen femte tidsalder. Ingen automatisk tildeling af alle periodens enheder. Et riges hersker skiftes ikke ud ved overgangen.

Begynd med én lærd. Afprøv senere en anden by med en ekstra lærd, der kan forske i et andet projekt samtidig. Betal kun én gang for hvert projekt. Lader vi lærdom gøre al fremtidig forskning billigere, risikerer vi, at alle vælger den først. Derfor handler hele grenen i dette forsøg om bedre beslutninger på kortet.

**To åbninger til samme tidsalder**

- Ved en truet kyst kan **Bavner og Ledingsliste** gøre det muligt at opdage et angreb, indkalde de nærmeste folk og hjemsende dem, før kornet går tabt. Færgen kræver flere ordrer.
- Ved en sikker kyst kan **Færgeleje og Søkort** give faste leverancer og forudsigelige ankomster. Hvis fjenden lander ved en gård, kommer varslet senere.

Begge åbninger kræver jord og adgang til søen for at folde sig ud. Et indlandsrige må gerne nå næste alder via Krigskunst og Ting og lov. En tabt havn må aldrig lukke den eneste vej videre.

## Når by, told og loyalitet skifter hænder

[Belejring og søkrig](../research/mekanikker.md#belejring-og-søkrig) giver midlerne til at nå frem. [Erobring i Rise of Nations](../research/rise-of-nations.md#erobring-generobring-og-regering) giver taberen tid til at reagere. [Loyalitet i Civilization](../research/civilization-mekanikker.md#loyalitet-og-epoker-i-rise-and-fall) giver en grund til at interessere sig for dagen efter. Brug tre adskilte afgørelser.

1. **Torvet.** Når forsvaret er brudt, har angriberen brug for flere kampdygtige fodfolk ved torvet end forsvareren. Skibe, ryttere uden for torvet og belejringsvåben kan hjælpe i slaget. De tæller ikke med ved optællingen.
2. **Forsyningen.** En leveret portion mad holder den lokale styrke forsynet i 60 sekunder. Når overtal og forsyning er til stede samtidig, starter en frist på 45 sekunder. Mangler der mad, står uret stille. Mister angriberen overtallet, nulstilles uret. Den hidtidige ejer beholder byen, indtil tiden er gået. Modspilleren kan sende undsætning fra landsiden eller ramme næste skib.
3. **Retten og løftet.** Ved skiftet får den nye ejer retten til nye toldpassager. Passager afregnes én gang efter ejeren ved krydsningen. Ved samtidig erobring og passage behandles ejerskiftet først. Byens stemme er fortsat fri. Den kan vindes ved at opfylde et synligt ønske.

Et forsøg med handel kan lade en direkte tur indbringe købmanden seks sølv før told. To sølv går til den, der ejer toldstedet, og fire til købmanden. En vej uden om koster mere sejltid og giver eksempelvis fem netto. Ved 40 mod 60 sekunder giver ruterne henholdsvis seks og fem sølv pr. minut. Den hurtige vej er stadig mest lønsom for købmanden, men kan finansiere den farligste rival. Fri passage giver seks til købmanden og nul til toldstedet. I første forsøg betaler egne skibe ingen told til sig selv.

**Herskeren ændrer regnestykket.** Brug eksempelvis Harald Blåtand fra Jelling til at prøve billigere forsvar, Svend Tveskæg fra Roskilde til farlige togter, Absalon fra København til handel under beskyttelse og Margrete 1. fra Sjælland til længerevarende aftaler. De er fire kandidater fra oplæggets ti og kan sammenlignes med [24 eksempler på nationale forskelle](../research/rise-of-nations-fremskridt.md#hvad-får-de-24-nationer-til-at-spille-forskelligt). Prøv først med to ens hære, så en medfødt fordel ikke skjuler en fejl i kortet.

## Tre veje til kronen

I **Saml Danmark** gælder oplæggets enkle opgave om at eje alle udpegede byer. I **Kampen om kronen** bør tre veje kunne vindes hver for sig. Brug eksempelvis fem nøglebyer, fem uafhængige stemmer og tre navngivne handelsruter på et større kort. Tallene nedenfor er tænkt til prøver af en hel kamp.

| Vej | Hvad starter varslet? | Hvad skal lykkes? | Modtræk |
| --- | --- | --- | --- |
| Militær | Du ejer fire af fem nøglebyer. | Behold mindst fire i 90 sammenhængende sekunder. | Generobr den svagest forsvarede by. Blot at angribe den afbryder ikke uret. |
| Økonomi | Du har leveret til alle tre ruter og sætter 40 sølv i pant. | Gennemfør endnu en særskilt levering på hver rute i de følgende 90 sekunder. Afgør først sejren ved udløbet. | Spær én anløbshavn før ankomsten. Mangler en levering ved udløbet, mistes pantet. |
| Diplomati | Du har mindst tre tilsagn og indkalder til ting. | Ved det åbne valg 90 sekunder senere skal mindst tre af fem stadig støtte dig. | Få et løfte til at udløbe, påvis et løftebrud eller opfyld en ledig bys ønske. |

En rute er et bestemt par af afsender og modtager. Gentagelser på samme rute fylder ikke de andre to. En stemme kan kun tilhøre én kandidat ad gangen. Hvis en hersker bryder sit løfte om fri passage ved at kræve told, mister herskeren straks partnerens stemme. Ved samtidige sejre for flere spillere prøves delt sejr, og flere mål for samme spiller giver én sejr. Der kræves aldrig en ekstra, skjult sejr over en modstander efter et opfyldt slutmål.

Spillerne får samme synlige nedtælling og forklaring på, hvad der kan bryde den. Ukendte skibes nøjagtige position forbliver skjult. Brug et vidunder som en mulig genvej til en konkret politisk opgave eller et bedre forsvar i næste forsøg. [De forskellige sejrsformer i Civilization](../research/civilization-mekanikker.md#sejr-samarbejde-og-alternative-regler) og [de afbrydelige frister i Rise of Nations](../research/rise-of-nations.md#vidundere-og-veje-til-sejr) er de vigtigste referencer her.

## Den første spilbare prøve

Byg først et lille udsnit af Øresund i isometrisk 2,5D til browseren med egen grafik, kode og brugerflade. Én spiller møder en computerstyret modstander. Begge kan se og angribe efter samme regler. Prøven afklarer, om det er sjovt at styre en forsyningslinje, før arbejdet med hele Danmarkskortet og fire herskere går i gang.

| Trin | Hvad kan spilleren prøve? | Hvilken observation afgør næste skridt? |
| --- | --- | --- |
| 1 · Fra skov til skib | Markér en landsbyboer, fæld træ, byg en havn, og sæt et transportskib i kø. Vis ledige folk, pris, forventet tid, krigståge, panorering og zoom. | En ny spiller kan uden instruktion sende en last af sted og forklare, hvorfor endnu et skib må vente. |
| 2 · Hold Helsingør | Start med en forberedt opstilling, to havne på samme kyst og en vej imellem dem. Tilføj fodfolk, skytter, eskorteskib, én madlast, torv og toldsted. Spil til første lovlige toldpassage under ny ejer. Den oprindelige ejer vinder, hvis der endnu ikke er sket en sådan passage efter ti minutter. | Fjern den ene transport. Kan forsvareren vinde tid ved en blokade, og kan angriberen stadig vælge landvejen? |
| 3 · Hvad lærte riget? | Prøv Søkort over for Bavner. Skift mellem en sikker og en truet kyst. Tilføj derefter de to øvrige tidlige projekter og ét aldersskift. | Sammenlign første valg på de to kort. Vælger alle altid den samme åbning, skal virkningerne ændres inden flere projekter. |
| 4 · Hvem får kronen? | Udvid til det genkendelige Danmarkskort. Prøv fire herskere, sild, øl og de tre sejrsveje. | Kan samme modstander bremse en føring til lands, til søs og ved en aftale? Kan en spiller vinde uden at eje Helsingør? |
| 5 · Variation | Prøv isveje, togter, bondeoprør, Dannebrog, vidundere og historiske scenarier én mekanik ad gangen. | Behold kun hændelser, hvis spillerne kan forklare varslet, følgevirkningen og mindst ét reelt svar. Afprøv derefter multiplayer. |

**Prøve med fem personer.** Brug to korte kampe pr. person med byttede startpladser. Skift også hvilken kyst der er truet først. Registrér første valg, tid til første last, tabt høst, forsyningsstop og hvorfor byen skiftede ejer. Bed bagefter hver spiller forklare, hvad en anden ordre ville have ændret. Som første pejlemærke skal mindst fire af fem kunne forklare både byskiftet og én måde at standse det på. Ti korte kampe kan afsløre misforståelser. De er utilstrækkelige som dokumentation for balance.

Hvis flåden føles som arbejde, prøv først automatiske gentagelser og en knap til hjemkaldelse. Hvis rivalen ikke kan gribe ind, prøv længere varsel eller en kortere landvej. Hvis alle spiller efter tolden, reducer fortjenesten ved passagen og gentag med samme kort. Skift én ting pr. prøve.

## Hvad kan den nuværende model allerede beskrive?

Her er forbindelsen til de 23 spilhandlinger i GDD, da oplægget blev skrevet. Hver handling har en prøve og en modprøve i PDD. Se skitserne i [hovedmodellen med den første ordre](../../kontrol/foer-regelbog/gdd.json), [prototypen](../../kontrol/foer-regelbog/gdd/prototype.json), [riget](../../kontrol/foer-regelbog/gdd/riget.json) og [udviklingen](../../kontrol/foer-regelbog/gdd/udvikling.json). Der er endnu ingen gennemspillet kamp eller vedtaget balance bag tallene.

| Handling | En prøve der skal lykkes | Fejl som modprøven skal fange |
| --- | --- | --- |
| [`action.map`][map] | Gå mellem to forbundne steder på Fyn. | En landrute springer over åbent Storebælt. |
| [`action.choose-ruler`][choose-ruler] | Harald beholder Jelling, når startlisten sorteres. | En udeladt hersker kan stadig vælges. |
| [`action.first-action`][first-action] | Ordren efter træ vises. Lageret står fortsat på tre. | En fjendtlig bonde følger ordren. |
| [`action.gather`][gather] | Lageret stiger fra én til tre til fem ved to leverancer. | Den sidste rest på én giver to, eller en tom skov giver mere. |
| [`action.production`][production] | Nøjagtig betaling giver én byggeopgave. | En ordre uden det krævede sølv forbruger alligevel mad. |
| [`action.fleet`][fleet] | To går om bord og begge går i land. | Et fyldt skib eller et krigsskib tager ekstra passagerer. |
| [`action.ai-order`][ai-order] | Computeren kan angribe et synligt og lovligt mål. | Den bruger skjulte enheder som direkte mål. |
| [`action.visibility`][visibility] | Spejderen viser A, når kun A er synlig. | En andens udsyn afslører A efter spejderens afrejse. |
| [`action.camera`][camera] | Et zoomtrin og en flytning ændrer udsnittet. | Byens position i verden ændres af kameraturen. |
| [`action.capture`][capture] | Efter opfyldt krav står kun B som ejer af Helsingør. | Nærhed alene giver ejerskab. |
| [`action.toll`][toll] | Første nye passage tilfalder den nye ejer. | Den samme registrerede passage afregnes to gange. |
| [`action.levy`][levy] | To af fire indkaldes. Høsten går fra otte til fire. | Fem kan indkaldes fra fire bønder. |
| [`action.ice`][ice] | Udpeget, tilfrosset passage er farbar om vinteren. | Efter tøbrud står strækningen stadig åben for fodfolk. |
| [`action.raid`][raid] | Hjemkomst med tre øger lageret fra to til fem. | Udbytte tilskrives allerede under togtet. |
| [`action.revolt`][revolt] | For høj skat og aktiv udløser giver oprør. | Skat alene giver oprør uden den nødvendige udløser. |
| [`action.election`][election] | Præcis nok støtte ved åbent valg gør kandidaten til konge. | Én stemme for lidt er nok til at vinde. |
| [`action.dannebrog`][dannebrog] | Fem plus to giver syv ved begge aflæsninger. | Tillægget overlever begivenhedens ophør. |
| [`action.age`][age] | Vikingetid efterfølges af tidlig middelalder. | Renæssancen leder til endnu et trin. |
| [`action.wonder`][wonder] | Profilen har adgang til sit tildelte vidunder. | En profil uden tildeling kan bygge det samme. |
| [`action.victory`][victory] | Diplomati kan afgøre Kampen om kronen. | Diplomati alene afslutter Saml Danmark. |
| [`action.research`][research] | Krav, betaling og plads tillader én ny opgave. | Et projekt i kø kan bestilles en gang til. |
| [`action.upgrade`][upgrade] | Gamle og nye bueskytter under samme ejer får ét tillæg. | En fjendtlig skytte eller egen rytter får tillægget. |
| [`action.progress`][progress] | Samme gennemførte skift virker ved forskellige pointtal. | Mange point giver næste alder uden betaling. |

## Nye prøver før reglerne vedtages

Disse spørgsmål gik ud over den første model. Dens regel for erobring forudsatte, at kravet allerede var vurderet. I [arbejdsversion 1](../../regler/spilleregler.md#10--torv-forsyning-og-ejerskab) har overtal, forsyning og ejerskifte hver sin prøve. De skal også afprøves i sammenhæng i en fungerende udgave af spillet.

| Forsøg | Forløb at prøve | Det afslører en fejl, hvis … |
| --- | --- | --- |
| Gennembrud | 20 sekunders arbejde og én gyldig levering giver 35 af 60. Gentag samme hændelse og gennemfør en helt ny tur. | Et af forsøgene giver et nyt forspring til Søkort, eller spilleren uden skib aldrig kan færdiggøre det allerede startede projekt ved en fungerende havn. |
| Pladser på færgen | To soldater eller en samlet last fylder skibet. Afvis en ekstra tønde. | Den afviste tønde alligevel trækkes fra afsenderen eller når modtageren. |
| Midlertidig kontrol | Ved 44 sekunder uden afbrydelse er der pludselig lige mange fodfolk på begge sider. Gendan overtal og forsyning. | Byen falder ét sekund senere. Uret skulle være begyndt forfra. |
| Forsyningspause | Start med ti sekunders mad tilbage, og lad 20 sekunder gå uden ny mad. | Uret viser andet end ti optjente sekunder. Ved ny levering mangler 35 sekunder. |
| Ejer og told | B overtager byen netop som skib 17 krydser. Afregn to sølv fra lasten på seks, gentag hændelsen. | A modtager noget, B modtager andet end to, eller købmanden står tilbage med andet end fire. |
| Løftebrud | Tre af fem støtter dig. Tag told fra en fritaget støtte umiddelbart før valget. | Den mistede stemme stadig medregnes. Fjern opkrævningen i en ny prøve og kontrollér, at tre stemmer rækker. |
| Ruter | Aflevér tre laster til samme bypar, og prøv dernæst tre forskellige krævede ruter. | Den første serie opfylder kravet, eller leverancer før varslet genbruges efter det. |

**Den første beslutning er lille.** Lad en ny spiller sende én bonde efter træ og følge det træ hele vejen til søs. Så snart den første hårdt tilkæmpede færge må vælge mellem korn og soldater, kan vi se, om ideen bærer.

[Arbejdet med GDD og PDD](../arbejdsgange/gdd-og-pdd.md) · [Åbne valg](../projekt/beslutninger.md#andre-åbne-valg) · [Til toppen](#tre-spil-og-kampen-om-danmark)

[map]: ../../gdd-graph.md#gdd-node-action.map
[choose-ruler]: ../../gdd-graph.md#gdd-node-action.choose-ruler
[first-action]: ../../gdd-graph.md#gdd-node-action.first-action
[gather]: ../../gdd-graph.md#gdd-node-action.gather
[production]: ../../gdd-graph.md#gdd-node-action.production
[fleet]: ../../gdd-graph.md#gdd-node-action.fleet
[ai-order]: ../../gdd-graph.md#gdd-node-action.ai-order
[visibility]: ../../gdd-graph.md#gdd-node-action.visibility
[camera]: ../../gdd-graph.md#gdd-node-action.camera
[capture]: ../../gdd-graph.md#gdd-node-action.capture
[toll]: ../../gdd-graph.md#gdd-node-action.toll
[levy]: ../../gdd-graph.md#gdd-node-action.levy
[ice]: ../../gdd-graph.md#gdd-node-action.ice
[raid]: ../../gdd-graph.md#gdd-node-action.raid
[revolt]: ../../gdd-graph.md#gdd-node-action.revolt
[election]: ../../gdd-graph.md#gdd-node-action.election
[dannebrog]: ../../gdd-graph.md#gdd-node-action.dannebrog
[age]: ../../gdd-graph.md#gdd-node-action.age
[wonder]: ../../gdd-graph.md#gdd-node-action.wonder
[victory]: ../../gdd-graph.md#gdd-node-action.victory
[research]: ../../gdd-graph.md#gdd-node-action.research
[upgrade]: ../../gdd-graph.md#gdd-node-action.upgrade
[progress]: ../../gdd-graph.md#gdd-node-action.progress
