---
type: concept
title: Regler for Danernes Tidsalder
description: Følg sekundet der afgør Helsingør, sammenlign tre veje til kronen, og find krav og modprøver for alle spillets handlinger.
tags: [game-design, gdd, pdd, regler, udvikling, erobring, sejr]
verified:
  - by: openwiki/0.9.0
    at: 2026-12-25T12:31:30.260Z
sources:
  - id: openwiki-source-334738e561cdd3f8b9ae3131
    resource: repo://kilder/historie/personer.md
  - id: openwiki-source-e8e157b08901bcb62896aeb0
    resource: repo://kilder/historie/riget.md
  - id: openwiki-source-ab48d76ca5dd5cf874ea6b00
    resource: repo://kilder/regelgrundlag.md
  - id: openwiki-source-307e5a9dcfa84391ffccc83b
    resource: repo://kilder/teknologivalg.md
  - id: openwiki-source-129e6280c8a175e6eea47118
    resource: repo://kontrol/grafik.md
  - id: openwiki-source-3905e12a3a05781d60bedd35
    resource: repo://kontrol/historie.md
  - id: openwiki-source-98b487cde145639f9f2601a9
    resource: repo://kontrol/rust-og-bevy.md
  - id: openwiki-source-7b7d0d441383d47f3ca27c71
    resource: repo://kontrol/spilleregler-1.md
  - id: openwiki-source-6ab86eb73ab5923b7dc91e1b
    resource: repo://pdd/bevyproeve.py
  - id: openwiki-source-39f366230be95332fd332983
    resource: repo://pdd/grafik.py
  - id: openwiki-source-e66c9459c0702cf939be4688
    resource: repo://pdd/README.md
  - id: openwiki-source-23775c3de52f3ab95a13cb8b
    resource: repo://README.md
  - id: openwiki-source-63aa5933ca7d1e604923a15c
    resource: repo://regler/grafik/handlinger.md
  - id: openwiki-source-bbc162b08c046cab260252fb
    resource: repo://regler/kroenike.md
  - id: openwiki-source-6aaab358c2332eaa9038007e
    resource: repo://regler/rust-og-bevy.md
  - id: openwiki-source-1bc3253f5f89690904ad6468
    resource: repo://regler/spilleregler.md
  - id: openwiki-source-9d5654750b59ea15e864a929
    resource: repo://riget/tests/levende.cjs
  - id: openwiki-source-f71bfa1fe847752fa158b804
    resource: repo://tests/test_regler.py
  - id: openwiki-source-96f27016689ce745c02f7fb8
    resource: repo://tests/test_spilstart.py
  - id: openwiki-source-06d9d24afd056a0d2813bc2e
    resource: repo://udvikling/m86/README.md
generated: { by: "codex", at: "2026-12-25T12:31:30.260Z" }
---

# Regler for Danernes Tidsalder

**Din hær har holdt torvet i Helsingør i 44 sekunder. Købmanden nærmer sig sundet. Skal den næste færge have soldater eller mad med?** Svaret afhænger af, om du stadig har overtal, og om der er mad til et sekund mere.

[Spilleregler 1](../../regler/spilleregler.md) er arbejdsversionen for Danernes Tidsalder. [Det samlede oplæg](tre-spil.md) og [visionen](vision.md) forklarer, hvor idéerne kom fra. [Kildenoten om regelbogen](../../kilder/regelgrundlag.md) skelner mellem bestillingen og de nye designvalg, der skal afprøves.

## Sådan læses en regel

1. **Find situationen.** Begynd med spilform, kort og startopstilling. En udtrykkelig undtagelse i scenariet gælder først, derefter projektets eller herskerens særregel, dernæst fællesreglen.
2. **Slå handlingen op.** [Handlingskataloget](../../regler/handlinger.md) viser forudsætninger, resultat og modprøve. [GDD](../../gdd.json) forbinder handlingen med regler, scenarier og kilder.
3. **Prøv at få den til at fejle.** Følg [PDD-vejledningen](../../pdd/README.md). Brug både den forventede situation og en nærliggende fejl. [Prøvesvarene](../../pdd/eksempler.json) angiver de præcise udfald.

Kampen har **111 handlinger, 254 scenarier og 353 eksempler**. [Danernes Krønike](../historie/kroenike.md) har derudover seks handlinger, 20 scenarier og 64 egne eksempler. Hver af de 117 handlinger i de to sæt har mindst to eksempler. [Vejen til kronen](../arbejdsgange/vejen-til-kronen.md) tilføjer fem klienthandlinger og 18 scenarier med egne browserprøver. Et lille regnestykke kan undersøge ét trin, mens et scenarie kan spænde over hele kampen. Opslag i wikien har deres egen [kontrol](../arbejdsgange/gdd-og-pdd.md#kontrol-af-en-henvisning).

[Kontrolrapporten](../../kontrol/spilleregler-1.md) forbinder oplæggets 14 designvalg og syv grænsetilfælde med de præcise prøver. Begynd med [den første færge](../../kontrol/spilleregler-1.md#et-forløb-fra-første-klik-til-færdig-færge), hvis du vil se et helt forløb uden kamp. Med én skovarbejder, en ledig byggemester ved havnen og de viste ordrer kommer første træ direkte på lageret ved sekund 9. Havnen kan bestilles ved 29. Færgen kan bestilles ved 54 og er færdig ved 64.

## Fra regel til skærm

I [Art Biblen](../grafik/art-bible.md) har de 122 handlinger hver sin [visuelle kontrol](../grafik/handlinger.md). Ved en overtagelse i Helsingør skal fanen, ejertegnet på kortet og modtageren af tolden stemme med det færdige kampsekund. På den måde kan man opdage en forkert udbetaling, selv om sejrsbanneret viser den rigtige vinder.

[Otte grafikregler](../grafik/kontrol.md) tilføjer 24 prøvebeskrivelser. De ændrer ingen priser, sejrsbetingelser eller tider i kampen.

## Det afgørende sekund i Helsingør

I prøven *Hold Helsingør* angriber A fra Sydhavn. B ejer Helsingør. Vi ser på tre mulige afslutninger af sekund 600. Værnet er brudt, og A har optjent 44 sekunder. Begge sider har folk til fods på torvet. Den neutrale købmand passerer lovligt i dette sekund. Tallene nedenfor er stillingen efter kampen mellem soldaterne og eventuel losning.

| A mod B | A har forsyning til | [Besættelsesuret][siege] | Hvem får tolden og vinder prøven? |
| --- | --- | --- | --- |
| 2 mod 1 | Ét sekund | 45 nås. A overtager, og uret ryddes. | A. Byen skifter hænder før afregningen. |
| 2 mod 1 | Ingen tid | Uret står fortsat på 44. | B. Overtallet alene er utilstrækkeligt. |
| 2 mod 2 | 60 sekunder | Uret går tilbage til 0. | B. Ny mad hjælper først ved nyt overtal. |

Hvis dette skete tidligere, kunne A i anden række nøjes med at få mad frem. I tredje række skal A både vinde overtallet tilbage og optjene alle 45 sekunder på ny. En [færge][load] kan medbringe to fodfolk, 4 mad eller 2 sild. De fire mad giver 60 sekunders [forsyning][supply] til hæren ved torvet.

**Rækkefølgen afgør sejren.** I [samme sekund][tick] afgøres kamp før losning, byens ejer før told og told før prøvens frist. En afgiftspligtig direkte rejse til 6 sølv giver 2 til den nye ejer og 4 til købmanden ved levering. En gentaget [afregning][settle] giver nul ekstra. Et skib, der synker under krydsningen, giver ingen told.

## Hvad får vi ud af samme sejlads?

En spiller kan i en større kamp bruge en lovlig sildelevering til både en aftale, en navngiven handelsrute og et [gennembrud til Søkort][breakthrough], hvis alle krav er opfyldt. Afregn hvert formål én gang. Ren passage kan udløse told. Først en godkendt losning tæller som levering.

- **Lærdom.** Søkort koster 20 sølv og kræver 60 arbejdssekunder. Den første gyldige sølevering giver 15 én gang. Efter 20 sekunders arbejde står projektet på 35. Er der kun fem sekunder tilbage, går de sidste ti tabt.
- **Udvikling.** Vælg blandt [16 projekter](../../regler/spilleregler.md#11--forskning-projekter-og-tidsaldre). [Næste alder][advance] kræver to fuldførte projekter fra forskellige grene i den aktuelle alder, betaling og tid i rådet. En større hær eller en højere score dækker ingen af kravene.
- **Støtte.** Et [tilsagn][promise] har egne betingelser og udløbstid. Erobringen af Helsingør giver ingen stemme. Et brud i valgsekundet fjerner stemmen før optællingen.

## Tre veje til kronen

I *Kampen om kronen* varer hvert offentligt varsel 90 sekunder. De tre veje kræver forskellige svar fra forsvareren.

| Vej | Hvad skal være opfyldt? | Et muligt modtræk |
| --- | --- | --- |
| [Militær][military-win] | Kontrollér mindst fire af fem nøglebyer i hele perioden. | Bring modstanderen ned på tre byer i ét afsluttet sekund. |
| [Handel][trade-win] | Lever på alle tre ruter. Stil 40 sølv i pant og lever på hver rute igen inden eller ved fristen. | Spær den sidste manglende havn før leveringen. Et allerede optjent bevis bevares. |
| [Valg][vote-win] | Indkald med mindst tre af fem tilsagn og behold eller genvind mindst tre ved fristen. | Få et af de tre tilsagn til at bortfalde. To stemmer ved fristen er for få. |

Et [samtidigt resultat][result] kan give delt sejr. I *Saml Danmark* er der et andet mål. Ét rige eller hold skal eje samtlige 18 byer samtidigt.

## Hvor kampagnen tager en anden vej

[Kapitel 15](../../regler/spilleregler.md#15--kampagner-computer-og-flere-spillere) fastsætter, hvordan man vinder. At vinde med Clement gør hverken leverancerne til Randers eller modstanderen Christian 4. til historiske begivenheder i 1534. [De tre konger ved Aalborg](../historie/personer.md#tre-konger-og-én-storm-på-aalborg) forklarer, hvem der støttede hvem. [Krønikens rubrikker](../../regler/kroenike.md#før-kampstart) viser de vigtigste afvigelser, før man starter.

[Hvert af de tolv opslag](../historie/laering.md) har også en [foreslået modprøve](../../kontrol/historie.md#tolv-prøver-til-gdd-og-pdd). To sølv til ejeren af Helsingør kan være en korrekt afregning og samtidig en forkert oplysning om prisen på en virkelig passage. Kontrollér både beløbets plads i simulationen og forklaringen, som spilleren læser.

## Læs om tolden uden at ændre den

En spiller modtager to sølv i fjerde spilalder. [B04 om Nyborg](../historie/byer.md#told-ad-en-anden-vej) skal nu kunne findes under *Min kamp*. Hvis en anden spiller i stedet modtager pengene, må min bog ikke røbe det med en ny markering. Hvis jeg åbner opslaget, må der heller ikke trækkes en ekstra afgift.

Find [de seks handlinger i kapitel 17](../../regler/handlinger.md#17--danernes-krønike). Kør `python3 -m pdd.kontrol --kroenike` og `python3 -m pdd.kroenike` for at [afprøve læsefunktionen lokalt](../../kontrol/kroenike.md). De 64 svar må aldrig blandes ind i spillets afregning.

## Find reglen og prøven

| Kapitel i regelbogen | Spørgsmål under spillet | Kontrol |
| --- | --- | --- |
| [01 · Tid, gyldighed og rækkefølge](../../regler/spilleregler.md#01--tid-gyldighed-og-rækkefølge) | Hvem får lov at bruge den sidste vare, og hvad afgøres først? | [Prøver](../../regler/handlinger.md#01--tid-gyldighed-og-rækkefølge) |
| [02 · Start, kort og prøveforløb](../../regler/spilleregler.md#02--start-kort-og-prøveforløb) | Hvordan stiller vi op i introduktionen, ved Øresund og i Danmark? | [Prøver](../../regler/handlinger.md#02--start-kort-og-prøveforløb) |
| [03 · Ordrer, bevægelse og oplysninger](../../regler/spilleregler.md#03--ordrer-bevægelse-og-oplysninger) | Hvad kan spilleren se, huske og give ordre til? | [Prøver](../../regler/handlinger.md#03--ordrer-bevægelse-og-oplysninger) |
| [04 · Arbejde og seks varer](../../regler/spilleregler.md#04--arbejde-og-seks-varer) | Hvad tjener vi, og hvad koster tabt arbejdskraft? | [Prøver](../../regler/handlinger.md#04--arbejde-og-seks-varer) |
| [05 · Byggeri, produktion og forbedringer](../../regler/spilleregler.md#05--byggeri-produktion-og-forbedringer) | Hvornår bindes varerne, og kan vi fortryde? | [Prøver](../../regler/handlinger.md#05--byggeri-produktion-og-forbedringer) |
| [06 · Styrker, slag og reparation](../../regler/spilleregler.md#06--styrker-slag-og-reparation) | Hvem kan ramme hvem, hvor hårdt og hvor tit? | [Prøver](../../regler/handlinger.md#06--styrker-slag-og-reparation) |
| [07 · Leding, skatter og hændelser](../../regler/spilleregler.md#07--leding-skatter-og-hændelser) | Hvem kommer hjem fra leding, og hvornår bærer isen? | [Prøver](../../regler/handlinger.md#07--leding-skatter-og-hændelser) |
| [08 · Færger, last og blokader](../../regler/spilleregler.md#08--færger-last-og-blokader) | Hvad er der plads til, og hvad sker der ved forlis? | [Prøver](../../regler/handlinger.md#08--færger-last-og-blokader) |
| [09 · Levering, handel og told](../../regler/spilleregler.md#09--levering-handel-og-told) | Hvem modtager hvilke sølvstykker? | [Prøver](../../regler/handlinger.md#09--levering-handel-og-told) |
| [10 · Torv, forsyning og ejerskab](../../regler/spilleregler.md#10--torv-forsyning-og-ejerskab) | Hvornår stopper uret, og hvornår mister vi tiden? | [Prøver](../../regler/handlinger.md#10--torv-forsyning-og-ejerskab) |
| [11 · Forskning, projekter og tidsaldre](../../regler/spilleregler.md#11--forskning-projekter-og-tidsaldre) | Hvad kan vi lære, og hvad åbner en ny alder? | [Prøver](../../regler/handlinger.md#11--forskning-projekter-og-tidsaldre) |
| [12 · Aftaler, støtte og efterretning](../../regler/spilleregler.md#12--aftaler-støtte-og-efterretning) | Hvornår er et tilsagn gyldigt? | [Prøver](../../regler/handlinger.md#12--aftaler-støtte-og-efterretning) |
| [13 · Herskere og vidundere](../../regler/spilleregler.md#13--herskere-og-vidundere) | Hvem får en fordel, og hvad gælder den for? | [Prøver](../../regler/handlinger.md#13--herskere-og-vidundere) |
| [14 · Sejr, nederlag og samtidighed](../../regler/spilleregler.md#14--sejr-nederlag-og-samtidighed) | Hvordan afbryder vi en sejr eller deler den? | [Prøver](../../regler/handlinger.md#14--sejr-nederlag-og-samtidighed) |
| [15 · Kampagner, computer og flere spillere](../../regler/spilleregler.md#15--kampagner-computer-og-flere-spillere) | Hvordan gentager vi en kamp med samme udfald? | [Prøver](../../regler/handlinger.md#15--kampagner-computer-og-flere-spillere) |
| [16 · Ændringer og kontrol](../../regler/spilleregler.md#16--ændringer-og-kontrol) | Hvordan ændrer vi en regel og bevarer den tidligere prøve? | [Kontrol](../../pdd/README.md) |

## Afprøv erobringen i Bevy

[Motorvalget er Rust og Bevy](../projekt/rust-og-bevy.md). Kør `python3 -m pdd.bevyproeve` med Rust og Cargo for at afprøve 32 af de 353 eksempler uden grafik. De fire tekniske scenarier i [den nye regel](../../gdd/bevy.json) supplerer de 254 spilscenarier.

Den vigtigste [modprøve ved Helsingør](../projekt/rust-og-bevy.md#prøven-i-helsingør) lægger tolden før byskiftet. A vinder stadig kampen. B får fejlagtigt de to sølv. Undersøg derfor både modtager, beløb og resultat.

## Hvis en prøve fejler

Gem startstillingen, ordren, sekundet og begge udfald. Viser prøven `siege.3` et byskifte, hvor der mangler mad, kan fejlen ses i ét sekund. Sammenhold svaret med [tidsreglen](../../regler/spilleregler.md#10--torv-forsyning-og-ejerskab) og [kontrolplanen](../../records.json). Ved et nyt designvalg skal den tidligere version bevares, og ændringen skal have sin egen modprøve.

Sydhavns arbejdspakke afprøver syv andre faste eksempler. De to motorprøver dækker tilsammen 39 af 353. Se [Et levende Danmark](../arbejdsgange/et-levende-danmark.md) for særskilte browserprøver af pause, forsørgelse, animation og lyd.

En lokal kontrol kan sammenligne indsendte svar. En kørende spilmotor og en afprøvning med spillere skal stadig vise, om handlingerne virker i sammenhæng, og om spilleren forstår, hvorfor byen faldt. Se [beslutninger der stadig står åbne](../projekt/beslutninger.md#andre-åbne-valg).

[Prototype](prototype.md) · [Kampen om Danmark](riget.md) · [Forside](../quickstart.md)

[siege]: ../../gdd-graph.md#gdd-node-action.siege
[load]: ../../gdd-graph.md#gdd-node-action.load
[supply]: ../../gdd-graph.md#gdd-node-action.supply
[tick]: ../../gdd-graph.md#gdd-node-action.tick
[settle]: ../../gdd-graph.md#gdd-node-action.settle
[breakthrough]: ../../gdd-graph.md#gdd-node-action.breakthrough
[advance]: ../../gdd-graph.md#gdd-node-action.advance
[promise]: ../../gdd-graph.md#gdd-node-action.promise
[military-win]: ../../gdd-graph.md#gdd-node-action.military-win
[trade-win]: ../../gdd-graph.md#gdd-node-action.trade-win
[vote-win]: ../../gdd-graph.md#gdd-node-action.vote-win
[result]: ../../gdd-graph.md#gdd-node-action.result
