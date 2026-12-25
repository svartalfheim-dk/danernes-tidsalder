---
type: concept
title: Afprøvning af spilgrafik
description: Fra filprøver til billedsammenligning i Bevy med otte regler og 24 forløb.
tags: [grafik, pdd, bevy, kontrol]
verified:
  - by: openwiki/0.9.0
    at: 2026-12-25T12:31:30.260Z
sources:
  - id: openwiki-source-129e6280c8a175e6eea47118
    resource: repo://kontrol/grafik.md
  - id: openwiki-source-39f366230be95332fd332983
    resource: repo://pdd/grafik.py
  - id: openwiki-source-23775c3de52f3ab95a13cb8b
    resource: repo://README.md
  - id: openwiki-source-f25a27bb8fbde163d5b55473
    resource: repo://tests/test_grafik.py
  - id: openwiki-source-96f27016689ce745c02f7fb8
    resource: repo://tests/test_spilstart.py
  - id: openwiki-source-5614d36ed3019266af55b5ea
    resource: repo://tests/test_vision.py
generated: { by: "codex", at: "2026-12-25T12:31:30.260Z" }
---

# Afprøvning af spilgrafik

[Art Bible](art-bible.md) · [Katalog](katalog.md) · [Handlinger](handlinger.md) · [Produktion](produktion.md) · [Prøveplan](../../kontrol/grafik.md)

## Hvilken kontrol er relevant?

| Opgave | Kontrol | Hvad mangler bagefter? |
| --- | --- | --- |
| Ny færge eller variant | Læs [F01](katalog.md#søfart-og-last) og prøv en forkert sammenkobling med F02. | Kan man se forskel i spillets størrelse? |
| Nyt ikonark | Kør filkontrollen og byt bevidst om på mad og sild i en kopi af bestillingen. | Matcher den faktiske tegning teksten på hver plads? |
| Nyt synligt signal | Find [handlingen](handlinger.md). Gem også en modprøve ved tab af syn. | Kan en spiller udlede noget af lys, tekst eller klikmuligheder? |
| Ny byggefase | Fastslå stedet og året. Sammenlign med [byggekilderne](../historie/byggeri.md). | Faglig vurdering af belæg, tolkning og billedtekst. |

```sh
python3 -m pdd.grafik
python3 -m unittest discover -s tests -p test_grafik.py -v
```

[Se alle 18 handlinger med særlige grafikprøver](../../pdd/README.md#art-bible). Til én af dem kan man bruge `gdd pdd gdd.json --scope action.visibility --format text`. En godkendt plan og en fil, der kan åbnes, siger endnu intet om læsbarheden i en kørende scene.

[Motiver, perioder og ophav](#motiver-perioder-og-ophav) · [Kort, mål og dybde](#kort-mål-og-dybde) · [Fra skov til skib](#fra-skov-til-skib) · [Animation og virkning](#animation-og-virkning) · [Tåge og offentlige oplysninger](#tåge-og-offentlige-oplysninger) · [Ikoner, ejerskab og afslag](#ikoner-ejerskab-og-afslag) · [Billeder i Danernes Krønike](#billeder-i-danernes-krønike) · [Leverance og uafhængig simulation](#leverance-og-uafhængig-simulation)

## Hvad prøver vi?

**Nu.** Kør `python3 -m pdd.grafik` og `python3 -m unittest discover -s tests -p test_grafik.py -v` i projektroden. Kontrollerne læser motivkoder, opdelingen i fire trin, spillets tabeller, henvisninger til de 36 opslag, sammenhængen med handlingerne, filerne i lagerprøven og planerne i GDD. Der indgår bevidste fejl i kontrolkopier. Prøverne kan opdage en glemt havn eller et ødelagt billedark. De kan ikke afgøre, om en havn ligner en havn.

**I klienten.** De otte [regler i GDD](../../gdd/grafik.json) har hver to forløb og en modprøve. Gennemgå alle tre for at bedømme en regel. De 18 udvalgte handlinger har disse særlige prøver. For alle 122 handlinger bruges desuden den tilsvarende række i handlingsoversigten. En kode på den liste er et motiv, ikke en ny ordre. Prøveplanerne i [registrene](../../records.json) hedder `check.art-<navn>-v1-m86`. De giver ingen godkendelse af en kørende klient.

## Målepunkter i Sydhavn

Brug [den oprindelige prøve](../../kontrol/spilleregler-1.md#et-forløb-fra-første-klik-til-færdig-færge). Start med 3 træ på lager, 60 i skoven og fire bønder. Én går til skoven ved start og arbejder indtil sekund 54. En anden står klar på havnegrunden. De sidste to er ledige. Brug ingen rabatter. Aflæs efter sekundets afregning og de angivne ordrer. Gentag fra start for hver af de to modprøver.

| Sekund | Træ på lager | Træ i skov | Synlig tilstand og tegn |
| ---: | ---: | ---: | --- |
| 0 | 3 | 60 | E01 tager af sted. Ordren »Henter træ« vises straks. |
| 4 | 3 | 60 | Ankomst til skoven. Arbejdsstillingen starter uden kredit. |
| 8 | 3 | 60 | Fire arbejdssekunder. Ingen flyvende gevinst eller forøgelse af U01. |
| 9 | 5 | 58 | Første levering. Lager og kilde skifter sammen. |
| 28 · modprøve | 11 | 52 | Afvist byggeordre. Ingen betaling og intet fundament. |
| 29 | 1 | 50 | Femte levering giver 13. Betal 12 for B04 og vis byggefasen D02. |
| 41 | 5 | 46 | Syv leverancer i alt. Vis færdig kaj, tom kø og en færge, der endnu er for dyr. |
| 53 · modprøve | 9 | 42 | Afvist bestilling. Ingen færge i kø og ingen ændring i træ. |
| 54 | 1 | 40 | Stop arbejdet efter ti leverancer. Betal 10 af 11 for F01. Vis én køplads i brug. |
| 64 | 1 | 40 | Vis én færdig færge ved vandlinjen, tom kø og prøvens afslutning. |

Gem et udsnit af samme område for hvert punkt med lager, valgt mål, ordre, byggeplads og kaj i billedet. Sammenlign ved zoom 0,5, 1 og 3. Begynd med omridset. Slå dernæst farve, bevægelse og hjælpetekst til ét lag ad gangen. Registrér præcis hvilket lag der gjorde aflæsningen mulig.

## Sådan registreres en prøve

- Gem prøve-id, revision af kilde og klient, scenarie, ordrer, spiller, tidspunkt, versionsmærkede filer, visningsindstillinger og maskine. Første vurdering skal ske uden facit.
- Gem billedet og de tilladte valg før og efter. Sammenhold med den afsluttede kamptilstand. Undgå at forveksle rå interne data med oplysninger, en spiller må se.
- Gem afvisningen fra en bevidst fejl ved siden af det rigtige forløb. En modprøve består kun når fejlen faktisk opdages, eller en ulovlig handling afvises med det ventede resultat.
- Angiv udfald som bestået, fejl eller ikke prøvet. Sæt navn på den person, der har kontrolleret motiv og kilder. Et filnavn, en plan og en vellykket indlæsning er utilstrækkelige som dokumentation for læsbarhed.
- Ved ændring af kilde, ark eller klient køres de berørte prøver igen. Ved ændret simulation gentages også de låste kampprøver. Bevar den forrige rapport.

## Motiver, perioder og ophav

[`rule.art-catalog`][rule.art-catalog] · `art_catalog`

Vis kun tilladte kombinationer af type, tidsalder og hersker. Enhver variant skal kunne føres til sin bestilling, sit belæg og sit ophav. Brug alle ti profilers tildelinger og en kendt og en ukendt bygningsfase. Læs kildenoten uafhængigt af tegningen.

| Prøve | Før | Gør dette | Forventet resultat |
| --- | --- | --- | --- |
| [Den valgte hersker][scenario.art-catalog.profil] | To spillere vælger hver sin profil. | Skift mellem profilerne og åbn deres vidundere. | Hver får kun sit tildelte motiv og navn. Et tidsspring fremgår som et spilvalg. |
| [En gård overlever][scenario.art-catalog.alder] | En ældre gård står ved siden af en ny grund. | Gå én godkendt tidsalder frem. | Nye muligheder vises med den rette periodes tegn. Den eksisterende gård har stadig sin plads og rolle. |
| [Modprøve · Et senere tårn i Jelling][scenario.art-catalog.kilde] | En tegning bruger en senere byggeetape i et billede af Haralds tid. | Tilbyd tegningen som en sikker historisk gengivelse uden belæg for fasen. | Den afvises ved gennemgang. En dateret kilde eller en tydeligt markeret fortolkning skal med, før varianten frigives. |

**Afgrænsning.** Faglig vurdering af de enkelte rekonstruktioner kræver kildelæsning. Tildeling i spillet er ikke et udsagn om bygherre.

## Kort, mål og dybde

[`rule.art-camera`][rule.art-camera] · `art_camera`

Det samme synlige mål skal kunne vælges efter zoom og panorering. Tegnerækkefølgen må aldrig flytte mål eller skabe en vej. Brug samme kamp og kendte verdenspositioner ved zoom 0,5, 1 og 3. Gem klik og valgt id.

| Prøve | Før | Gør dette | Forventet resultat |
| --- | --- | --- | --- |
| [Zoom omkring bonden][scenario.art-camera.anker] | En bonde er valgt ved kanten af havnen. | Zoom ind og ud om bondens fodpunkt og panorér væk og tilbage. | Det samme mål er valgt. Den målte kampposition og lagret er uændrede. |
| [To personer foran et tag][scenario.art-camera.overlap] | To egne figurer har samme fodpunkt ved kajen. | Vælg hver af dem med listen, mens taget dækker dele af motivet. | Antal er to. Valgringen følger kun det valgte id og taget tager ingen klik. |
| [Modprøve · En falsk forbindelse][scenario.art-camera.vej] | Bornholm virker tæt på fastlandet i en lille visning. | Prøv en ren landrute over vand både på kort og minikort. | Intet lag lover en lovlig landvej til øen. Ordren får samme svar ved alle zoomtrin. |

**Afgrænsning.** En hjælperude er et tegnemål. Kontrollen fastlægger hverken kortets fysiske skala eller en ny rejsetid.

## Fra skov til skib

[`rule.art-orders`][rule.art-orders] · `art_orders`

Vis tid, lager, betaling og arbejdsfase fra samme afsluttede tilstand. Et afslag skal bevare lager, kø og grund og forklare årsagen. Brug de otte kontrolpunkter for Sydhavn og to særskilte forsøg med en ordre ét sekund for tidligt. Ingen rabat.

| Prøve | Før | Gør dette | Forventet resultat |
| --- | --- | --- | --- |
| [Første levering][scenario.art-orders.hug] | Skoven har 60 træ og lageret 3. | Send en bonde fra start og se ved 0, 4, 8 og 9. | Gang, ankomst og arbejde er forskellige. Lageret viser 3, 3, 3 og 5. Skoven har 58 efter leveringen. |
| [Havnen får en færge][scenario.art-orders.faerge] | Arbejdet fortsætter uden afbrydelser til 54. | Bestil havnen ved 29 og færgen ved 54. Se også ved 41 og 64. | Lageret viser 1, 5, 1 og 1. Havn klar ved 41. Kun én færdig færge ved 64 og 40 træ tilbage i skoven. |
| [Modprøve · Køb før dækning][scenario.art-orders.tidlig] | Gentag forløbet i to separate forsøg. | Bestil havn ved 28 i første forsøg og færge ved 53 efter korrekt havn i andet. | Lageret beholder henholdsvis 11 og 9 træ. Vis mangel på ét træ. Ingen byggeplads eller køplads til den afviste ordre. |

**Afgrænsning.** Forløbet viser Sydhavn. [Den guidede begyndelse](../arbejdsgange/vejen-til-kronen.md) bruger Fredericia med 36 træ fra start.

## Animation og virkning

[`rule.art-motion`][rule.art-motion] · `art_motion`

Et billedskift kan vise et udført slag, et hug eller en standsning. Kun simulationens resultat må ændre spillets tilstand. Afspil samme log ved lav og høj billedhastighed og med bevægelse slået fra. Gem hændelses-id, aktivt klip og mål.

| Prøve | Før | Gør dette | Forventet resultat |
| --- | --- | --- | --- |
| [Ét lovligt træf][scenario.art-motion.slag] | Et kendt mål bliver ramt én gang. | Afspil både med alle billeder og med et spring over anslaget. | Livstallet ændrer sig én gang med samme beløb. Et vedvarende tegn kan læses uden animation. |
| [Afbrudt arbejde][scenario.art-motion.stop] | Bonden er midt i det første hug uden en afsluttet levering. | Send stop før levering. Afspil klippet færdigt i en kontrolkopi. | Kampen og lageret er ens. Stop tegnes med stabilt fodpunkt. Klippet må ikke udløse en levering. |
| [Modprøve · Et gammelt projektil][scenario.art-motion.rest] | Et indlæst klip rummer en tidligere afsluttet træffer. | Genbrug billedkilden og send samme visuelle afslutning to gange. | Der må ikke komme ny skade, ekstra hændelse eller et hængende projektil. En ekstra skade skal få prøven til at fejle. |

**Afgrænsning.** Klip og antal billeder er arbejdsforslag. Der kræves hverken en fast billedhastighed eller en særlig filtype.

## Tåge og offentlige oplysninger

[`rule.art-sight`][rule.art-sight] · `art_sight`

Alle lag og valgmuligheder skal bygge på det samme tilladte udsnit. Et skjult mål må ikke genkendes på sine følgevirkninger. Brug to observerede forløb med samme kendte tilstand og samme tegnetid. Ændr kun en skjult båd. Gem både billeder og det, som kan vælges.

| Prøve | Før | Gør dette | Forventet resultat |
| --- | --- | --- | --- |
| [Det tomme sted][scenario.art-sight.minde] | Et skib er observeret og kommer uden for syn. | Lad det sejle videre, og observer dernæst det gamle sted, som nu er tomt. | Kun en dateret observation står ved det gamle sted indtil det nye udsyn. Intet levende mål kan vælges på markøren. |
| [Offentligt vidunder][scenario.art-sight.offentlig] | En modstander bygger et annonceret vidunder uden for syn. | Åbn varslet, kortet, hjælpen og fokuslisten. | Kun det offentlige sted og den tilladte fremdrift vises. Ingen arbejder kan vælges. |
| [Modprøve · Skjult kølvand][scenario.art-sight.skum] | Den ene af to ellers ens scener indeholder et ukendt skib. | Sammenlign verden, lys, minikort, markør, hjælp og fokus. Tilføj derefter et forkert skumspor i kontrolkopien. | Originalerne er ens for spilleren. Kopien med skumsporet skal afsløre fejlen, selv hvis selve skibet er skjult. |

**Afgrænsning.** En offentlig oplysning om et vidunder giver ingen yderligere adgang til byen. En sidst kendt observation må bevares efter reglerne.

## Ikoner, ejerskab og afslag

[`rule.art-interface`][rule.art-interface] · `art_interface`

Spilleren skal kunne skelne formål, ejer, tilstand og næste lovlige valg med og uden farver. Varetype og beløb skal følges ad i alle paneler. Brug seks forskellige mængder, spillermærker fra fire spillere og et neutralt tegn. Prøv i gråtoner, med tekstforstørrelse og med tastatur.

| Prøve | Før | Gør dette | Forventet resultat |
| --- | --- | --- | --- |
| [Seks varer][scenario.art-interface.lager] | Lagerrækken indeholder seks forskellige værdier og en kendt reservation. | Læs rækken med de tre ikonstørrelser, skift derefter til økonomivinduet. | Træ, mad, sten, sølv, sild og øl ligger i samme orden. Disponibelt og bundet holdes adskilt. |
| [Tegn uden farve][scenario.art-interface.ikon] | Egne, neutrale og fremmede enheder står samlet på skift foran vand, skov og sne. | Bed en person vælge den egne enhed og give den en lovlig ordre i gråtoner. | Form og ramme er tilstrækkelige. Kun den egne enhed får ordren. Gem første svar og eventuel forveksling. |
| [Modprøve · Last uden plads][scenario.art-interface.last] | En færge har fuld last. En anden person står på kajen. | Vælg endnu en ombordstigning med tastatur og med markør i to ens forløb. | Vis samme afvisning og årsag. Personen bliver på kajen. Hverken lastfelter eller passagertal ændres. |

**Afgrænsning.** Arbejdspaletten og billedstørrelserne kan justeres. En teknisk filprøve erstatter ikke en aflæsning i kamp.

## Billeder i Danernes Krønike

[`rule.art-history`][rule.art-history] · `art_history`

Skeln mellem spillerens udfald og den historiske forklaring. Et opslag må først afsløre svaret efter aktivt valg. Alle nødvendige forklaringer skal kunne læses lokalt. Gennemgå alle 36 opslag i begge faser, også uden net. Brug B04 som konkret prøve og den alternative ramme til Grevens Fejde.

| Prøve | Før | Gør dette | Forventet resultat |
| --- | --- | --- | --- |
| [Told ad en anden vej][scenario.art-history.svar] | B04 er åbent uden svar. | Se kortet og læs billedteksten. Vælg derefter svar. | Først ses de to sejlruter. Dernæst følger Nyborg og 1560 med forbeholdet om spillets toldmodel. Kampen ændres ikke. |
| [En lukket forbindelse][scenario.art-history.lokal] | Grevens Fejde er valgt og nettet er utilgængeligt. | Se rammen med opslag slået fra. Åbn dernæst et kendt opslag i bogen og vælg kilden. | Den alternative ramme bevares. Kildenoten er stadig læselig og intet netbesøg er påkrævet. |
| [Modprøve · Skjult svar i hjælpefeltet][scenario.art-history.tekst] | Svaret er lukket. I en fejlkopi ligger svaret i den alternative tekst. | Gennemgå billede, billednavn, hjælpetekst og oplæsningsrækkefølge før svar. | Fejlkopien forkastes. Der er intet afslørende felt i den rigtige visning. Et ukendt opslag giver ingen af de to illustrationer. |

**Afgrænsning.** Der bedømmes ikke fagligt belæg ud fra motivets udseende alene. En tydelig kildehenvisning er ingen ret til at kopiere et billede.

## Leverance og uafhængig simulation

[`rule.art-delivery`][rule.art-delivery] · `art_delivery`

En model skal have en sporbar SolidCraft-kilde og kontrolleret eksport. Klienten skal bevare simulationens resultat ved ventetid, manglende billeder og genafspilning. Brug samme revision, start, ordrer og gemte tilstand. Gem tegnevalg og sammenlign uafhængigt af simulationen. Brug mindst én bro med kendt mål.

| Prøve | Før | Gør dette | Forventet resultat |
| --- | --- | --- | --- |
| [Kajen fra kilde til spil][scenario.art-delivery.bro] | B04 bruger broens 46 dele som arbejdsprøve. | Kontrollér et kendt mål i SolidCraft og eksporten. Sammenlign billedark og GLB med samme fodpunkt ved kajen. | 2.368 mm svarer til 2,368 m i modellen. Valg, retning og lag stemmer i de to visninger. Gem afvigelser før frigivelse. |
| [Et forsinket billede][scenario.art-delivery.tid] | En ordrelog og en gemt, afsluttet tilstand er låst. | Afspil uden vindue og med forsinket indlæsning. Genoptag også fra den gemte tilstand. | Hvert afsluttet kampsekund har samme tilstand og id’er. Ingen ekstra betaling eller forsvundet ordre ved indlæsning. |
| [Modprøve · En manglende fil][scenario.art-delivery.mangel] | En kendt synlig færge mangler sit billede. En anden færge er hemmelig. | Fremtving manglen og prøv valg, genindlæsning og endnu et kampsekund. | Synlig færge får et typeikon og kan vælges. Den skjulte giver hverken opslag eller reserveikon. Kørsel fortsætter. Manglen spærrer udgivelsen. |

**Afgrænsning.** Se [M8.6-prøven](../../kontrol/vejen-til-kronen.md) for de gennemspillede forløb i klienten. Endelig platform og ydelsesbudget afventer målinger.


[rule.art-catalog]: ../../gdd-graph.md#gdd-node-rule.art-catalog
[scenario.art-catalog.profil]: ../../gdd-graph.md#gdd-node-scenario.art-catalog.profil
[scenario.art-catalog.alder]: ../../gdd-graph.md#gdd-node-scenario.art-catalog.alder
[scenario.art-catalog.kilde]: ../../gdd-graph.md#gdd-node-scenario.art-catalog.kilde
[rule.art-camera]: ../../gdd-graph.md#gdd-node-rule.art-camera
[scenario.art-camera.anker]: ../../gdd-graph.md#gdd-node-scenario.art-camera.anker
[scenario.art-camera.overlap]: ../../gdd-graph.md#gdd-node-scenario.art-camera.overlap
[scenario.art-camera.vej]: ../../gdd-graph.md#gdd-node-scenario.art-camera.vej
[rule.art-orders]: ../../gdd-graph.md#gdd-node-rule.art-orders
[scenario.art-orders.hug]: ../../gdd-graph.md#gdd-node-scenario.art-orders.hug
[scenario.art-orders.faerge]: ../../gdd-graph.md#gdd-node-scenario.art-orders.faerge
[scenario.art-orders.tidlig]: ../../gdd-graph.md#gdd-node-scenario.art-orders.tidlig
[rule.art-motion]: ../../gdd-graph.md#gdd-node-rule.art-motion
[scenario.art-motion.slag]: ../../gdd-graph.md#gdd-node-scenario.art-motion.slag
[scenario.art-motion.stop]: ../../gdd-graph.md#gdd-node-scenario.art-motion.stop
[scenario.art-motion.rest]: ../../gdd-graph.md#gdd-node-scenario.art-motion.rest
[rule.art-sight]: ../../gdd-graph.md#gdd-node-rule.art-sight
[scenario.art-sight.minde]: ../../gdd-graph.md#gdd-node-scenario.art-sight.minde
[scenario.art-sight.offentlig]: ../../gdd-graph.md#gdd-node-scenario.art-sight.offentlig
[scenario.art-sight.skum]: ../../gdd-graph.md#gdd-node-scenario.art-sight.skum
[rule.art-interface]: ../../gdd-graph.md#gdd-node-rule.art-interface
[scenario.art-interface.lager]: ../../gdd-graph.md#gdd-node-scenario.art-interface.lager
[scenario.art-interface.ikon]: ../../gdd-graph.md#gdd-node-scenario.art-interface.ikon
[scenario.art-interface.last]: ../../gdd-graph.md#gdd-node-scenario.art-interface.last
[rule.art-history]: ../../gdd-graph.md#gdd-node-rule.art-history
[scenario.art-history.svar]: ../../gdd-graph.md#gdd-node-scenario.art-history.svar
[scenario.art-history.lokal]: ../../gdd-graph.md#gdd-node-scenario.art-history.lokal
[scenario.art-history.tekst]: ../../gdd-graph.md#gdd-node-scenario.art-history.tekst
[rule.art-delivery]: ../../gdd-graph.md#gdd-node-rule.art-delivery
[scenario.art-delivery.bro]: ../../gdd-graph.md#gdd-node-scenario.art-delivery.bro
[scenario.art-delivery.tid]: ../../gdd-graph.md#gdd-node-scenario.art-delivery.tid
[scenario.art-delivery.mangel]: ../../gdd-graph.md#gdd-node-scenario.art-delivery.mangel
