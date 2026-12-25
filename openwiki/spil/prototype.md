---
type: concept
title: Første spilbare version
description: Et bud på en sammenhængende kamp med de ni forslag fra oplægget og en første ordre til en landsbyboer. Hver handling følges af en modprøve.
tags: [prototype, rts, gameplay, simulation, gdd, pdd]
verified:
  - by: openwiki/0.9.0
    at: 2026-12-25T12:31:30.260Z
sources:
  - id: openwiki-source-cd3209a93a43cf59d2b537ed
    resource: repo://gdd.json
  - id: openwiki-source-ff496ae602d921488bfeba80
    resource: repo://gdd/prototype.json
  - id: openwiki-source-7c94a74015d086c2e8f510db
    resource: repo://kilder/danmarks-herredoemme.md
  - id: openwiki-source-bec5890fffbedb7284bfa8fa
    resource: repo://kilder/historie/laering.md
  - id: openwiki-source-e8e157b08901bcb62896aeb0
    resource: repo://kilder/historie/riget.md
  - id: openwiki-source-cbd3c9e136bc1ab9ef4e4115
    resource: repo://kilder/kroenike/byer.md
  - id: openwiki-source-4d27fffa06c428c6f6276c9f
    resource: repo://kilder/kroenike/byggeri.md
  - id: openwiki-source-307e5a9dcfa84391ffccc83b
    resource: repo://kilder/teknologivalg.md
  - id: openwiki-source-129e6280c8a175e6eea47118
    resource: repo://kontrol/grafik.md
  - id: openwiki-source-98b487cde145639f9f2601a9
    resource: repo://kontrol/rust-og-bevy.md
  - id: openwiki-source-7bc8d966880ff306e1e0754b
    resource: repo://regler/grafik/katalog.md
  - id: openwiki-source-f8ed1c3162a8e4bdfac47b32
    resource: repo://regler/grafik/produktion.md
  - id: openwiki-source-1bc3253f5f89690904ad6468
    resource: repo://regler/spilleregler.md
  - id: openwiki-source-f737864619ed013427608e65
    resource: repo://regler/vejen-til-kronen.md
generated: { by: "codex", at: "2026-12-25T12:31:30.260Z" }
---

# Første spilbare version

## Kampens forløb

**Fra skitse til gældende prøve.** Her er de oprindelige små regneeksempler. Ved udvikling gælder [spilleregler 1](regler.md) med [præcise startopstillinger](../../regler/spilleregler.md#02--start-kort-og-prøveforløb) og [priser](../../regler/spilleregler.md#05--byggeri-produktion-og-forbedringer). A og B i et enkelt regneeksempel angiver kun de to roller i den prøve.

Kan man nå at få folk over på Fyn, før modstanderen lukker havnen? Det er en mulig første kamp at afprøve. Vælg en hersker, undersøg kysten, sæt landsbyboerne i arbejde, byg skibe og landsæt soldater ved en by. Hold øje med fjenden, mens folkene derhjemme arbejder videre.

[Visionsoplægget](vision.md) indeholder ni forslag til første version. Her er de samlet med en [første ordre](#første-ordre). Eksemplerne er planlagte prøver med små tal. De beskriver hverken en færdig prototype eller endelige priser. Hvert link til grafen fører videre til den tilsvarende regel og dens scenarier.

## Teknologi og tone

**Prototypen skal bygge på [Rust og Bevy](../projekt/rust-og-bevy.md).** [Motorvalget][platform] er afgjort. I [den første tekniske prøve](../projekt/rust-og-bevy.md#prøven-i-helsingør) kan vi kontrollere rækkefølgen af erobring, told og sejr uden at åbne et vindue.

Det oprindelige oplæg foretrak en browserprototype med TypeScript og WebGL og nævnte også Godot 4 og 0 A.D. Ønsket om isometrisk 2,5D, egen grafik og dansk humor står ved magt. Første udgivelsesplatform og prototypens endelige omfang er stadig åbne. Se [kildekoden i fire åbne projekter](../research/kildekode.md) for idéer til konkrete regler.

Rådgiveren må gerne omtale brunsviger, når fynboerne forsvarer Middelfart. Et forsøg er at lade det første led af beskeden give sted og fare, så en spiller midt i et slag stadig kan handle, selv om resten går tabt i travlheden.

## Danmarkskort

Spilleren skal kunne genkende Danmark og bruge kysterne til at forudsige, hvor en hær kan komme frem. Kortere afstande må gerne gøre rejsen hurtigere. Hvert enkelt stykke af [ruten til fods][map] skal stadig være forbundet over land.

- **Prøve.** En hær går ad en sammenhængende vej på Fyn.
- **Modprøve.** Begge ender af ruten ligger på land, men Storebælt er åbent imellem dem. En forkortet rute kræver stadig et skib. Se også [vinteren](riget.md#vinter).

**Historisk kortlæsning.** Giv spilleren et årstal, når et sted vises som hændelsessted. [Fredericia blev anlagt i 1650](https://danmarkshistorien.lex.dk/Fredericia). En ældre kamp kan bruge navnet som nutidigt pejlemærke. [Steder og grænser](../../kilder/historie/riget.md#steder-og-grænser) viser også, hvorfor ejerskabet af Bornholm kræver en dato. [Prøv opgaven om vinteren 1658](../../kilder/historie/laering.md#h10-hvilken-vej-tog-hæren-over-isen) og sammenlign hærens rute med [spillets eneste isvej](../historie/riget.md#syv-mekanikker-og-deres-kilder).

**Prøv med Jelling.** Vælg et år i 900-tallet. Tegn monumenterne fra den relevante fase. Skjul det nuværende kirketårn, der hører til omkring år 1500. Hvis der stadig står en synlig tårnsilhuet bag en tekst om Harald, bliver kortet misvisende. [Krønikens byoversigt](../historie/byer.md#atten-steder-på-danmarkskortet) og [kirkens byggefaser](../historie/byggeri.md#en-kirke-i-flere-tider) giver grundlaget for at prøve det på de 18 steder.

## Herskere

Vælg mellem fire af de ti foreslåede personer. [Version 1](../../regler/spilleregler.md#13--herskere-og-vidundere) afprøver Harald, Svend, Absalon og Margrete. [Godkendelsen af udvalget][roster] er åben. Et [valg af hersker][choose-ruler] skal hente personens start og egenskab sammen.

- **Prøve.** Flyt Harald Blåtand til en anden plads på listen. Hvis han er med, skal han fortsat starte i Jelling med billigere fæstninger og forsvar.
- **Modprøve.** Lav en prøve med fire profiler uden Leonora Christina. Et forsøg på at vælge hende må hverken hente en femte profil eller vælge en anden ved en fejl.

## Første ordre

[Den første spillerhandling][first-action] er fastlagt for [introduktionen i M8.6](../arbejdsgange/vejen-til-kronen.md). I Fredericia går lageret fra 36 til 38 efter fire felter og fem arbejdssekunder. Giv en ledig landsbyboer ordre til at hente træ i en skov inden for rækkevidde. Spilleren skal kunne skelne mellem, at ordren er modtaget, og at arbejdet har givet udbytte.

- **Prøve i Sydhavn.** Opgaven vises straks som træindsamling. Lagerets tre enheder træ er stadig tre. I [version 1](../../regler/spilleregler.md#04--arbejde-og-seks-varer) leverer en bonde to træ efter fem aktive arbejdssekunder. De går direkte på lageret.
- **Modprøve.** Forsøg at sende en modstanders landsbyboer til den samme skov. Ordren skal afvises, og lageret skal være uændret.

## Den første billedprøve

[Art Biblen](../grafik/art-bible.md#fra-skov-til-skib) fører ordren frem til en færdig færge. Ved sekund 41 er en af de svære forskelle synlig. Kajen skal ligne en færdig arbejdsplads, selv om der kun er 5 af de 10 træ til færgen. Ved 54 skal køen kunne ses, og først ved 64 ligger fartøjet i vandet.

Begynd med [de 38 familier til Sydhavn](../grafik/katalog.md#start-med-disse-motiver). Sammenlign [prøvefilerne](../../grafik/proever/README.md) med [de to for tidlige køb](../grafik/kontrol.md#målepunkter-i-sydhavn). I næste scene kommer kampen om Helsingør med blandt andet besættelse, syn og told.

## Indsamling

Landsbyboeren [fortsætter arbejdet][gather] uden en ny ordre. Den enkleste prøve overfører træ direkte fra skoven til lageret. I eksemplet er der plads til at hente to ad gangen.

| Arbejdstrin | Træ i skoven | Træ på lager | I alt |
| --- | ---: | ---: | ---: |
| Før arbejdet | 5 | 1 | 6 |
| Første | 3 | 3 | 6 |
| Andet | 1 | 5 | 6 |
| Sidste rest | 0 | 6 | 6 |
| Endnu et forsøg | 0 | 6 | 6 |

Den sidste rest er modprøven. En arbejder, der altid leverede to, ville skabe træ ud af ingenting. En mere krævende [prøve med en hjemtur](../research/kildekode.md#fra-skoven-til-lageret) kan afklare, om en velplaceret lejr skal have større betydning. Oplægget nævner også fødevarer, sten, sølv, sild og øl.

## Bygninger og soldater

Før en [bestilling][production] skal spilleren kunne betale hele prisen.

- **Prøve.** Lageret dækker et tilladt byggeri præcist. Den ene bestilling oprettes, og de anvendte varer går i nul.
- **Modprøve.** En soldat koster i forsøget to fødevarer og ét sølv. Spilleren har kun føden. Begge fødevarer skal blive på lageret, og ingen soldat må komme i kø.

## Flåde

[Transportskibe og krigsskibe][fleet] har forskellige opgaver. Den første prøve måler, om det er muligt at landsætte den planlagte styrke på den anden side af bæltet.

- **Prøve.** Et tomt transportskib med to pladser tager to soldater om bord på Sjælland og landsætter begge på Fyn. Der er igen nul om bord.
- **Modprøve.** Forsøg at indskibe en tredje soldat før afgang og derefter at benytte et krigsskib uden transportpladser. Begge forsøg skal afvises.

Hvilket skib skal havnen bygge først, hvis fjenden patruljerer ruten? Se [belejring og søkrig](../research/mekanikker.md#belejring-og-søkrig).

## Modstandere

En [computerstyret modstander][ai-order] skal vælge lovlige ordrer ud fra sin egen viden. Lad den angribe en synlig fjende i første prøve. Fjern derpå fjenden fra computerens udsyn. Selv om spillet kender fjendens sted, skal en direkte ordre mod den skjulte enhed nu afvises. Det lader muligheden for at sende en spejder til stedet stå åben.

## Krigståge

Kontrollér [hver spillers udsyn][visibility] for sig. Hvis spejderen ser A, mens B er skjult, må kun A optræde på listen over synlige fjender. Flyt spejderen væk. Hvis kun en modstander stadig har udsyn til A, forsvinder A fra spillerens liste. [Synsreglen](../../regler/spilleregler.md#03--ordrer-bevægelse-og-oplysninger) bevarer en grå markør med type, seneste position og observationstid. Allierede deler udsyn.

## Kamera

[Zoom og panorering][camera] ændrer det udsnit af verden, som spilleren ser. Flyt centrum fra (1, 2) med (3, 0) og fordobl zoom fra 1 til 2. Den valgte by skal ligge på samme sted i verden, mens centrum bliver (4, 2). Sæt tiden på pause og vend bevægelserne om. Kameraet skal komme tilbage til samme udsnit, og byen skal stadig ligge samme sted.

## Erobring

I [prøven på ejerskifte][capture] ejer A Helsingør. Når B opfylder scenariets betingelse, har byen præcis én ny ejer, B. Nærmer B sig uden at opfylde betingelsen, beholder A byen. Se [45 sekunder på torvet](../../regler/spilleregler.md#10--torv-forsyning-og-ejerskab) for kravene i arbejdsversion 1. [Formel godkendelse][city] står åben.

Herfra kan vi følge [tolden gennem Øresund](riget.md#øresundstolden) og se, om det kan betale sig at holde byen. Se også [de åbne beslutninger](../projekt/beslutninger.md) og [metoden til modprøver](../arbejdsgange/gdd-og-pdd.md).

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
[platform]: ../../gdd-graph.md#gdd-question-question.platform
[roster]: ../../gdd-graph.md#gdd-question-question.roster
[city]: ../../gdd-graph.md#gdd-question-question.city
