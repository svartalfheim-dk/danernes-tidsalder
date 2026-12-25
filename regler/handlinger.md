# Handlinger og modprøver

Læs først [spillereglerne](spilleregler.md). Find et kapitel eller søg på et id. Hvert opslag viser, hvad en kommende spiludgave skal gøre, og en fejl som kontrollen skal opdage. De talte eksempler er faste inddata med facit i [prøvesættet](../pdd/eksempler.json). Et scenarie kan omfatte flere trin end en enkelt beregning. [Danernes Krønike](kroenike.md) har [sit eget prøvesæt](../pdd/kroenike.json).

| Kapitel | Handlinger | Regler |
| --- | ---: | --- |
| [01 · Tid, gyldighed og rækkefølge](#01--tid-gyldighed-og-rækkefølge) | 3 | [Læs kapitlet](spilleregler.md#01--tid-gyldighed-og-rækkefølge) |
| [02 · Start, kort og prøveforløb](#02--start-kort-og-prøveforløb) | 3 | [Læs kapitlet](spilleregler.md#02--start-kort-og-prøveforløb) |
| [03 · Ordrer, bevægelse og oplysninger](#03--ordrer-bevægelse-og-oplysninger) | 8 | [Læs kapitlet](spilleregler.md#03--ordrer-bevægelse-og-oplysninger) |
| [04 · Arbejde og seks varer](#04--arbejde-og-seks-varer) | 5 | [Læs kapitlet](spilleregler.md#04--arbejde-og-seks-varer) |
| [05 · Byggeri, produktion og forbedringer](#05--byggeri-produktion-og-forbedringer) | 8 | [Læs kapitlet](spilleregler.md#05--byggeri-produktion-og-forbedringer) |
| [06 · Styrker, slag og reparation](#06--styrker-slag-og-reparation) | 5 | [Læs kapitlet](spilleregler.md#06--styrker-slag-og-reparation) |
| [07 · Leding, skatter og hændelser](#07--leding-skatter-og-hændelser) | 12 | [Læs kapitlet](spilleregler.md#07--leding-skatter-og-hændelser) |
| [08 · Færger, last og blokader](#08--færger-last-og-blokader) | 4 | [Læs kapitlet](spilleregler.md#08--færger-last-og-blokader) |
| [09 · Levering, handel og told](#09--levering-handel-og-told) | 6 | [Læs kapitlet](spilleregler.md#09--levering-handel-og-told) |
| [10 · Torv, forsyning og ejerskab](#10--torv-forsyning-og-ejerskab) | 6 | [Læs kapitlet](spilleregler.md#10--torv-forsyning-og-ejerskab) |
| [11 · Forskning, projekter og tidsaldre](#11--forskning-projekter-og-tidsaldre) | 24 | [Læs kapitlet](spilleregler.md#11--forskning-projekter-og-tidsaldre) |
| [12 · Aftaler, støtte og efterretning](#12--aftaler-støtte-og-efterretning) | 4 | [Læs kapitlet](spilleregler.md#12--aftaler-støtte-og-efterretning) |
| [13 · Herskere og vidundere](#13--herskere-og-vidundere) | 5 | [Læs kapitlet](spilleregler.md#13--herskere-og-vidundere) |
| [14 · Sejr, nederlag og samtidighed](#14--sejr-nederlag-og-samtidighed) | 9 | [Læs kapitlet](spilleregler.md#14--sejr-nederlag-og-samtidighed) |
| [15 · Kampagner, computer og flere spillere](#15--kampagner-computer-og-flere-spillere) | 9 | [Læs kapitlet](spilleregler.md#15--kampagner-computer-og-flere-spillere) |
| [17 · Danernes Krønike](#17--danernes-krønike) | 6 | [Læs kapitlet](kroenike.md) |
| [18 · Vejen til kronen](#18--vejen-til-kronen) | 5 | [Læs kapitlet](vejen-til-kronen.md) |

## 01 · Tid, gyldighed og rækkefølge

### Ét sekund og pause

[`action.tick`](../gdd-graph.md#gdd-node-action.tick) · [Krav](../gdd-graph.md#gdd-node-rule.tick) · Spillets forløb · Prøver `tick.1` til `tick.3`

Fremfør præcis ét sekund pr. godkendt trin. Stands hele rækkefølgen ved pause eller kampens slutning.

**Forudsætning** — Start ved kendt kamp-id og sidste afsluttede interval. Brug hele sekunder og den låste orden i kapitel 01.

| Prøve | Før | Handling | Forventet resultat |
| --- | --- | --- | --- |
| [Almindelig](../gdd-graph.md#gdd-node-scenario.tick.normal) | Tid 89, kamp i gang. | Behandl ét sekund. | Tid 90 og ét sæt hændelser. |
| [Modprøve](../gdd-graph.md#gdd-node-scenario.tick.control) | Tid 89, kamp i gang. Ændr forsøget. Spillet er sat på pause ved 89. | Behandl ét sekund. | Tid 89 og ingen nye hændelser. |

**Fejl der skal fanges** — Sammenhold resultatet for ét sekund og pause med hvert scenarie. Modprøven skal opdage følgende ændring. Lad nedtællingen køre under pause.

[Til kapitlerne](#handlinger-og-modprøver)

### Afsender og gengangere

[`action.order`](../gdd-graph.md#gdd-node-action.order) · [Krav](../gdd-graph.md#gdd-node-rule.order) · Spillets forløb · Prøver `order.1` til `order.5`

Kontrollér nyt løbenummer, rette spiller, regelversion og tid før en ordre får lov at påvirke kortet. Returnér samme kvittering ved genlevering.

**Forudsætning** — Start ved kendt kamp-id og sidste afsluttede interval. Brug hele sekunder og den låste orden i kapitel 01. Et id, der allerede er behandlet, læses som genlevering og udløser ikke en ny hændelse.

**Afhænger af** — [Ét sekund og pause](../gdd-graph.md#gdd-node-action.tick)

| Prøve | Før | Handling | Forventet resultat |
| --- | --- | --- | --- |
| [Almindelig](../gdd-graph.md#gdd-node-scenario.order.normal) | Spiller 2 sender gyldig ordre 17 til eget skib. | Optag ordren i det aktuelle interval. | Én ny ordre accepteres. |
| [Modprøve](../gdd-graph.md#gdd-node-scenario.order.control) | Spiller 2 sender gyldig ordre 17 til eget skib. Ændr forsøget. Ordre 17 er allerede modtaget af samme spiller. | Optag ordren i det aktuelle interval. | Ingen ny ordre eller betaling. |

**Fejl der skal fanges** — Sammenhold resultatet for afsender og gengangere med hvert scenarie. Modprøven skal opdage følgende ændring. Lad samme pakke købe skibet to gange.

[Til kapitlerne](#handlinger-og-modprøver)

### Konkurrence om sidste plads

[`action.priority`](../gdd-graph.md#gdd-node-action.priority) · [Krav](../gdd-graph.md#gdd-node-rule.priority) · Spillets forløb · Prøver `priority.1` til `priority.3`

Sortér gyldige ordrer efter spiller-id og dernæst løbenummer før tildeling af ledige pladser. Gentag ikke et ordre-id.

**Forudsætning** — Start ved kendt kamp-id og sidste afsluttede interval. Brug hele sekunder og den låste orden i kapitel 01.

**Afhænger af** — [Afsender og gengangere](../gdd-graph.md#gdd-node-action.order)

| Prøve | Før | Handling | Forventet resultat |
| --- | --- | --- | --- |
| [Almindelig](../gdd-graph.md#gdd-node-scenario.priority.normal) | Spiller 3 og 1 har hver én gyldig ansøgning om sidste ledige kaj. | Fordel kajen. | Spiller 1 får kajen, 3 venter. |
| [Modprøve](../gdd-graph.md#gdd-node-scenario.priority.control) | Spiller 3 og 1 har hver én gyldig ansøgning om sidste ledige kaj. Ændr forsøget. Pakkerne kommer i omvendt rækkefølge. | Fordel kajen. | Stadig kun spiller 1. |
| [Samtidig](../gdd-graph.md#gdd-node-scenario.priority.simultaneous) | To spillere anmoder samtidig om samme ene kajplads med forskellig pakkeforsinkelse. | Afvikl begge mulige netrækkefølger. | Samme laveste spiller-id får pladsen i begge gennemløb. |

**Fejl der skal fanges** — Sammenhold resultatet for konkurrence om sidste plads med hvert scenarie. Modprøven skal opdage følgende ændring. Brug netværkets ankomstrækkefølge.

[Til kapitlerne](#handlinger-og-modprøver)

## 02 · Start, kort og prøveforløb

### Ruter på Danmarkskortet

[`action.map`](../gdd-graph.md#gdd-node-action.map) · [Krav](../gdd-graph.md#gdd-node-rule.map) · Danmarkskort og kontrol · Prøver `map.1` til `map.2`

Ruten kan følges til fods præcis når alle strækninger i ruten er landforbindelser.

Gennemgå alle strækninger i rækkefølge. Afvis ruten, hvis blot én strækning mangler blandt landforbindelserne.

**Forudsætning** — Ruten har mindst én strækning. Kortet angiver, hvilke strækninger der er sammenhængende land. Vandet er åbent.

| Prøve | Før | Handling | Forventet resultat |
| --- | --- | --- | --- |
| [Almindelig](../gdd-graph.md#gdd-node-scenario.map.normal) | To forbundne landområder ligger på Fyn. | En hær følger landvejen. | Hele ruten er farbar. |
| [Modprøve](../gdd-graph.md#gdd-node-scenario.map.control) | En rute har land i begge ender og Storebælt i midten. Vandet er åbent. | Afstanden på kortet forkortes. | Ruten afvises stadig for en hær til fods. |

**Fejl der skal fanges** — Afprøv begge scenarier. Indfør denne fejl i en kopi og forvent afvisning. Kontrollér kun rutens endepunkter, så åbent vand kan springes over.

[Til kapitlerne](#handlinger-og-modprøver)

### Valg og låsning af kamp

[`action.setup`](../gdd-graph.md#gdd-node-action.setup) · [Krav](../gdd-graph.md#gdd-node-rule.setup) · Spillets forløb · Prøver `setup.1` til `setup.3`

En opstilling skal have et kendt regelsæt, ledige unikke startsteder og tilladte profiler før første sekund.

**Forudsætning** — Kort og tilladte prøveopstillinger følger kapitel 02. Idrækkefølgen er fastlagt ved start.

**Afhænger af** — [Valg af hersker](../gdd-graph.md#gdd-node-action.choose-ruler)

| Prøve | Før | Handling | Forventet resultat |
| --- | --- | --- | --- |
| [Almindelig](../gdd-graph.md#gdd-node-scenario.setup.normal) | På Danmarkskortet har to spillere valgt Harald og Margrete. | Lås startopstillingen. | Jelling og Ringsted er hver reserveret én gang. |
| [Modprøve](../gdd-graph.md#gdd-node-scenario.setup.control) | På Danmarkskortet har to spillere valgt Harald og Margrete. Ændr forsøget. Spiller 2 har også valgt Jelling. | Lås startopstillingen. | Start venter uden to ejere på samme sted. |

**Fejl der skal fanges** — Sammenhold resultatet for valg og låsning af kamp med hvert scenarie. Modprøven skal opdage følgende ændring. Tildel samme by til begge.

[Til kapitlerne](#handlinger-og-modprøver)

### Prøvekampens afslutning

[`action.mission`](../gdd-graph.md#gdd-node-action.mission) · [Krav](../gdd-graph.md#gdd-node-rule.mission) · Spillets forløb · Prøver `mission.1` til `mission.3`

Vurdér kun målet for den valgte prøve. I Hold Helsingør slår en gyldig passage ved 600 tidsgrænsen.

**Forudsætning** — Kort og tilladte prøveopstillinger følger kapitel 02. Idrækkefølgen er fastlagt ved start.

**Afhænger af** — [Teknologisk udvikling](../gdd-graph.md#gdd-node-action.age) · [Erobring af byer](../gdd-graph.md#gdd-node-action.capture) · [Øresundstold](../gdd-graph.md#gdd-node-action.toll)

| Prøve | Før | Handling | Forventet resultat |
| --- | --- | --- | --- |
| [Almindelig](../gdd-graph.md#gdd-node-scenario.mission.normal) | A har erobret byen og ejer den ved sekund 600. | Vurdér den neutrale købmands passage. | A vinder ved gyldig told i samme trin. |
| [Modprøve](../gdd-graph.md#gdd-node-scenario.mission.control) | A har erobret byen og ejer den ved sekund 600. Ændr forsøget. Skibet er blokeret ved 600. | Vurdér den neutrale købmands passage. | B vinder på tid. |

**Fejl der skal fanges** — Sammenhold resultatet for prøvekampens afslutning med hvert scenarie. Modprøven skal opdage følgende ændring. Afslut først ved 599 eller før afregningen.

[Til kapitlerne](#handlinger-og-modprøver)

## 03 · Ordrer, bevægelse og oplysninger

### Første spillerhandling

[`action.first-action`](../gdd-graph.md#gdd-node-action.first-action) · [Krav](../gdd-graph.md#gdd-node-rule.first-action) · Spillets forløb · Prøver `first-action.1` til `first-action.3`

Ordren accepteres præcis når landsbyboeren er ens egen, kilden er tilgængelig og der er træ tilbage. En accepteret ordre viser opgaven som træindsamling. Et afslag giver ingen ny opgave. Lageret ændres ikke ved bestilling.

Accepter en ordre til en egen landsbyboer ved en tilgængelig kilde med træ tilbage. Vis den valgte opgave ved accept. Bevar lageret, indtil der faktisk samles træ.

**Forudsætning** — Både landsbyboer og skov er fundet. Spillet har allerede afgjort ejerskab og adgang. Ordren vedrører en ledig bonde og en kendt skov. Ordregiveren er identificeret.

**Afhænger af** — [Afsender og gengangere](../gdd-graph.md#gdd-node-action.order)

| Prøve | Før | Handling | Forventet resultat |
| --- | --- | --- | --- |
| [Almindelig](../gdd-graph.md#gdd-node-scenario.first-action.normal) | En ledig landsbyboer tilhører spilleren. En skov er inden for rækkevidde og lageret er 3. | Vælg landsbyboeren og udpeg skoven. | Opgaven vises som træindsamling. Lageret er stadig 3. |
| [Modprøve](../gdd-graph.md#gdd-node-scenario.first-action.control) | Samme skov og lager, men landsbyboeren tilhører en modstander. | Forsøg at give ordren. | Ordren afvises og lageret er stadig 3. |

**Fejl der skal fanges** — Afprøv begge scenarier. Indfør denne fejl i en kopi og forvent afvisning. Tillad ordre til en fremmed landsbyboer, eller giv træ allerede ved klik.

[Til kapitlerne](#handlinger-og-modprøver)

### Krigståge

[`action.visibility`](../gdd-graph.md#gdd-node-action.visibility) · [Krav](../gdd-graph.md#gdd-node-rule.visibility) · Danmarkskort og kontrol · Prøver `visibility.1` til `visibility.2`

Resultatet indeholder netop de fjendtlige id'er, der er synlige for spilleren nu.

Filtrér fjendens enheder efter den aktuelle synlige mængde. Beregn resultatet på ny, når synsfeltet skifter.

**Forudsætning** — Enhederne har entydige id'er. Synsfeltet er opgjort for én spiller i det aktuelle trin.

**Afhænger af** — [Aktuelt syn og gammel markør](../gdd-graph.md#gdd-node-action.sight)

| Prøve | Før | Handling | Forventet resultat |
| --- | --- | --- | --- |
| [Almindelig](../gdd-graph.md#gdd-node-scenario.visibility.normal) | En spejder kan se A, mens B er skjult. | Vis fjendens enheder. | Kun A vises. |
| [Modprøve](../gdd-graph.md#gdd-node-scenario.visibility.control) | A var synlig i sidste trin og er nu skjult for spilleren. En anden spiller ser stadig A. | Vis første spillers kort igen. | A optræder ikke i den aktuelle liste. |

**Fejl der skal fanges** — Afprøv begge scenarier. Indfør denne fejl i en kopi og forvent afvisning. Genbrug sidste trins eller en anden spillers synlige enheder.

[Til kapitlerne](#handlinger-og-modprøver)

### Zoom og panorering

[`action.camera`](../gdd-graph.md#gdd-node-action.camera) · [Krav](../gdd-graph.md#gdd-node-rule.camera) · Danmarkskort og kontrol · Prøver `camera.1` til `camera.2`

Kameraets nye centrum er (x + dx, y + dy), og zoom er den tidligere zoom gange den positive faktor. Kortets og enhedernes verdenstilstand bevares.

Læg forskydningen til kameraets centrum og gang zoom med faktoren. Behold samme reference til spiltilstanden.

**Forudsætning** — Der bruges verdenskoordinater i et område uden begrænsning af kamerabevægelsen. Spillet står stille under prøven. Zoom og zoomfaktor er positive. Delberegningen får positiv zoom og en faktor tilpasset visningens interval 0,5 til 3. Verdenskoordinaterne er uændrede.

| Prøve | Før | Handling | Forventet resultat |
| --- | --- | --- | --- |
| [Almindelig](../gdd-graph.md#gdd-node-scenario.camera.normal) | Kameraets centrum er (1, 2) med zoom 1. | Flyt centrum med (3, 0) og fordobl zoom. | Centrum bliver (4, 2), zoom 2 og byen bliver på sin plads. |
| [Grænse](../gdd-graph.md#gdd-node-scenario.camera.control) | En by er valgt og spillet står stille. | Zoom ind og ud, og panorér frem og tilbage med modsatte forskydninger. | Kameraet vender tilbage. Byens verdensposition er uændret. |

**Fejl der skal fanges** — Afprøv begge scenarier. Indfør denne fejl i en kopi og forvent afvisning. Flyt byernes verdenskoordinater sammen med kameraet.

[Til kapitlerne](#handlinger-og-modprøver)

### Ruter og fart

[`action.waypoint`](../gdd-graph.md#gdd-node-action.waypoint) · [Krav](../gdd-graph.md#gdd-node-rule.waypoint) · Danmarkskort og kontrol · Prøver `waypoint.1` til `waypoint.2`

Følg lovlige kanter med højst den aktuelle fart. Stands ved en lukket kant uden at springe et farvand over.

**Forudsætning** — Brug en spiller, dennes egne oplysninger og den aktuelle kortversion. Mål må kun vælges efter kapitel 03.

**Afhænger af** — [Vinterveje](../gdd-graph.md#gdd-node-action.ice) · [Ruter på Danmarkskortet](../gdd-graph.md#gdd-node-action.map)

| Prøve | Før | Handling | Forventet resultat |
| --- | --- | --- | --- |
| [Almindelig](../gdd-graph.md#gdd-node-scenario.waypoint.normal) | En færge har 20 afstandsenheder tilbage og fart 2. | Flyt ét sekund. | Der resterer 18. |
| [Modprøve](../gdd-graph.md#gdd-node-scenario.waypoint.control) | En færge har 20 afstandsenheder tilbage og fart 2. Ændr forsøget. Næste kant er lukket før afgang og ingen anden vej er åben. | Flyt ét sekund. | Der resterer 20, færgen venter. |

**Fejl der skal fanges** — Sammenhold resultatet for ruter og fart med hvert scenarie. Modprøven skal opdage følgende ændring. Flyt alligevel gennem den lukkede kant.

[Til kapitlerne](#handlinger-og-modprøver)

### Markering og ordrekø

[`action.commands`](../gdd-graph.md#gdd-node-action.commands) · [Krav](../gdd-graph.md#gdd-node-rule.commands) · Spillets forløb · Prøver `commands.1` til `commands.3`

Alle valgte enheder skal være egne og gyldige. Skift tilføjer højst til otte, en direkte ordre erstatter. Stop tømmer vejen.

**Forudsætning** — Brug en spiller, dennes egne oplysninger og den aktuelle kortversion. Mål må kun vælges efter kapitel 03.

**Afhænger af** — [Afsender og gengangere](../gdd-graph.md#gdd-node-action.order)

| Prøve | Før | Handling | Forventet resultat |
| --- | --- | --- | --- |
| [Almindelig](../gdd-graph.md#gdd-node-scenario.commands.normal) | To egne enheder har hver syv ordrer. | Tilføj patrulje til begge. | Begge har otte. |
| [Modprøve](../gdd-graph.md#gdd-node-scenario.commands.control) | To egne enheder har hver syv ordrer. Ændr forsøget. Den ene enhed har allerede otte. | Tilføj patrulje til begge. | Begge beholder deres kø uændret. |

**Fejl der skal fanges** — Sammenhold resultatet for markering og ordrekø med hvert scenarie. Modprøven skal opdage følgende ændring. Tilføj kun til den første.

[Til kapitlerne](#handlinger-og-modprøver)

### Aktuelt syn og gammel markør

[`action.sight`](../gdd-graph.md#gdd-node-action.sight) · [Krav](../gdd-graph.md#gdd-node-rule.sight) · Danmarkskort og kontrol · Prøver `sight.1` til `sight.3`

Ved afstand højst sigtradius og åben sigtelinje opdateres markøren. Ellers beholdes kun sidste observation til stedet er kontrolleret.

**Forudsætning** — Brug en spiller, dennes egne oplysninger og den aktuelle kortversion. Mål må kun vælges efter kapitel 03.

**Afhænger af** — [Ruter og fart](../gdd-graph.md#gdd-node-action.waypoint)

| Prøve | Før | Handling | Forventet resultat |
| --- | --- | --- | --- |
| [Almindelig](../gdd-graph.md#gdd-node-scenario.sight.normal) | Spejderen står otte fra et skib på fri kant ved 51. | Opdatér observationen. | Skibet ses nu og markørens alder er nul. |
| [Modprøve](../gdd-graph.md#gdd-node-scenario.sight.control) | Spejderen står otte fra et skib på fri kant ved 51. Ændr forsøget. Afstanden er ni og sidste observation var ved 48. | Opdatér observationen. | Skibet er skjult og markøren er tre sekunder gammel. |

**Fejl der skal fanges** — Sammenhold resultatet for aktuelt syn og gammel markør med hvert scenarie. Modprøven skal opdage følgende ændring. Flyt en skjult fjendes markør med skibet.

[Til kapitlerne](#handlinger-og-modprøver)

### Varsling og kortfokus

[`action.alerts`](../gdd-graph.md#gdd-node-action.alerts) · [Krav](../gdd-graph.md#gdd-node-rule.alerts) · Spillets forløb · Prøver `alerts.1` til `alerts.3`

Vis et eget eller offentligt varsel én gang. Ukendte enheder må aldrig gives som fokus for offentlige meddelelser.

**Forudsætning** — Brug en spiller, dennes egne oplysninger og den aktuelle kortversion. Mål må kun vælges efter kapitel 03.

**Afhænger af** — [Zoom og panorering](../gdd-graph.md#gdd-node-action.camera) · [Krigståge](../gdd-graph.md#gdd-node-action.visibility)

| Prøve | Før | Handling | Forventet resultat |
| --- | --- | --- | --- |
| [Almindelig](../gdd-graph.md#gdd-node-scenario.alerts.normal) | Et offentligt handelsvarsel har 90 sekunder tilbage og en ukendt modstander. | Opret visningen. | Frist og rute vises uden skjult position. |
| [Modprøve](../gdd-graph.md#gdd-node-scenario.alerts.control) | Et offentligt handelsvarsel har 90 sekunder tilbage og en ukendt modstander. Ændr forsøget. Samme hændelse blev allerede vist. | Opret visningen. | Intet ekstra signal. |

**Fejl der skal fanges** — Sammenhold resultatet for varsling og kortfokus med hvert scenarie. Modprøven skal opdage følgende ændring. Røbe fjendens koordinater ved dobbeltklik.

[Til kapitlerne](#handlinger-og-modprøver)

### Hold stilling og patrulje

[`action.guard`](../gdd-graph.md#gdd-node-action.guard) · [Krav](../gdd-graph.md#gdd-node-rule.guard) · Danmarkskort og kontrol · Prøver `guard.1` til `guard.2`

Hold stilling skyder kun inden for rækkevidde. Søg nærmest og bryd lighed med laveste id uden at forfølge.

**Forudsætning** — Brug en spiller, dennes egne oplysninger og den aktuelle kortversion. Mål må kun vælges efter kapitel 03.

**Afhænger af** — [Rækkevidde og måltype](../gdd-graph.md#gdd-node-action.target)

| Prøve | Før | Handling | Forventet resultat |
| --- | --- | --- | --- |
| [Almindelig](../gdd-graph.md#gdd-node-scenario.guard.normal) | To lovlige mål 7 og 2 står lige nær i rækkevidde. | Afgør automatisk mål. | Mål 2 og ingen bevægelse. |
| [Modprøve](../gdd-graph.md#gdd-node-scenario.guard.control) | To lovlige mål 7 og 2 står lige nær i rækkevidde. Ændr forsøget. Begge er uden for rækkevidde. | Afgør automatisk mål. | Intet mål og ingen forfølgelse. |

**Fejl der skal fanges** — Sammenhold resultatet for hold stilling og patrulje med hvert scenarie. Modprøven skal opdage følgende ændring. Forfølg en lokkende spejder.

[Til kapitlerne](#handlinger-og-modprøver)

## 04 · Arbejde og seks varer

### Automatisk indsamling

[`action.gather`](../gdd-graph.md#gdd-node-action.gather) · [Krav](../gdd-graph.md#gdd-node-rule.gather) · Arbejde og økonomi · Prøver `gather.1` til `gather.4`

Overførslen er nul uden aktivt arbejde og ellers min(kapacitet, rest). Kilden falder og lageret stiger med samme beløb. Ingen beholdning bliver negativ.

Overfør nul ved inaktivitet. Overfør ellers det mindste af trinets kapacitet og kildens rest. Træk beløbet fra kilden og læg præcis samme beløb på lageret. Gentag på den nye tilstand uden en ny ordre.

**Forudsætning** — Der er én ressourceart og én landsbyboer i prøven. Aktiv betyder, at arbejdet kan udføres i dette trin. Ingen anden tilgang eller afgang forekommer.

**Afhænger af** — [Afsender og gengangere](../gdd-graph.md#gdd-node-action.order)

| Prøve | Før | Handling | Forventet resultat |
| --- | --- | --- | --- |
| [Almindelig](../gdd-graph.md#gdd-node-scenario.gather.normal) | Kilden har 5 træ og lageret 1. Kapaciteten er 2 pr. trin. | Lad samme opgave køre i to trin. | Lageret går fra 1 til 3 til 5 og kilden fra 5 til 3 til 1. |
| [Grænse](../gdd-graph.md#gdd-node-scenario.gather.control) | Kilden har 1 træ, lageret 5 og kapaciteten er 2. | Lad opgaven køre i to trin. | Først bliver lageret 6 og kilden 0. I næste trin ændres ingen af dem. |

**Fejl der skal fanges** — Afprøv begge scenarier. Indfør denne fejl i en kopi og forvent afvisning. Tilskriv fuld kapacitet ved en næsten tom kilde, eller gentag sidste udbytte efter udtømning.

[Til kapitlerne](#handlinger-og-modprøver)

### Arbejdsplads og leverance

[`action.work`](../gdd-graph.md#gdd-node-action.work) · [Krav](../gdd-graph.md#gdd-node-rule.work) · Arbejde og økonomi · Prøver `work.1` til `work.3`

Tildel pladser efter id og høst kun ved den foreskrevne periode. Summen af udbytter må ikke overstige resten.

**Forudsætning** — Brug heltal og afregn efter bevægelse og indkaldelse. Bundne værdier indgår ikke i disponibelt lager.

**Afhænger af** — [Automatisk indsamling](../gdd-graph.md#gdd-node-action.gather)

| Prøve | Før | Handling | Forventet resultat |
| --- | --- | --- | --- |
| [Almindelig](../gdd-graph.md#gdd-node-scenario.work.normal) | To aktive skovarbejdere med fem arbejdssekunder deler tre træ. | Afslut arbejdstrinet. | Laveste id får 2, næste 1, rest 0. |
| [Modprøve](../gdd-graph.md#gdd-node-scenario.work.control) | To aktive skovarbejdere med fem arbejdssekunder deler tre træ. Ændr forsøget. Kun fire aktive sekunder er gået. | Afslut arbejdstrinet. | Ingen leverance, rest 3. |
| [Samtidig](../gdd-graph.md#gdd-node-scenario.work.simultaneous) | To arbejdere er klar til at tage skovens sidste enhed. | Fordel i begge ankomstrækkefølger. | Laveste id får én og skoven tømmes præcis én gang. |

**Fejl der skal fanges** — Sammenhold resultatet for arbejdsplads og leverance med hvert scenarie. Modprøven skal opdage følgende ændring. Tæl vandring som færdigt arbejde.

[Til kapitlerne](#handlinger-og-modprøver)

### Høst og indkaldelse

[`action.harvest`](../gdd-graph.md#gdd-node-action.harvest) · [Krav](../gdd-graph.md#gdd-node-rule.harvest) · Arbejde og økonomi · Prøver `harvest.1` til `harvest.4`

Ved hele 30 sekunder giver kun tilbageværende arbejdere på gårde to mad hver efter samme intervals indkaldelser.

**Forudsætning** — Brug heltal og afregn efter bevægelse og indkaldelse. Bundne værdier indgår ikke i disponibelt lager.

**Afhænger af** — [Ledingen](../gdd-graph.md#gdd-node-action.levy)

| Prøve | Før | Handling | Forventet resultat |
| --- | --- | --- | --- |
| [Almindelig](../gdd-graph.md#gdd-node-scenario.harvest.normal) | Fire på gårdene og to indkaldt i intervallet til 30. | Beregn høsten. | Fire mad. |
| [Modprøve](../gdd-graph.md#gdd-node-scenario.harvest.control) | Fire på gårdene og to indkaldt i intervallet til 30. Ændr forsøget. De to øvrige er på vej hjem ved 30. | Beregn høsten. | Nul mad. |
| [Samtidig](../gdd-graph.md#gdd-node-scenario.harvest.simultaneous) | Ved sekund 30 indkaldes to af fire på gårde. | Gennemfør ordrer og høst i samme interval. | Kun de to tilbageværende giver fire mad. |

**Fejl der skal fanges** — Sammenhold resultatet for høst og indkaldelse med hvert scenarie. Modprøven skal opdage følgende ændring. Giv høst til indkaldte eller rejsende.

[Til kapitlerne](#handlinger-og-modprøver)

### Forsørgelse

[`action.upkeep`](../gdd-graph.md#gdd-node-action.upkeep) · [Krav](../gdd-graph.md#gdd-node-rule.upkeep) · Arbejde og økonomi · Prøver `upkeep.1` til `upkeep.3`

Træk ved hvert helt minut én mad pr. påbegyndt gruppe på fire, aldrig mere end lageret. Spær ny uddannelse ved mangel.

**Forudsætning** — Brug heltal og afregn efter bevægelse og indkaldelse. Bundne værdier indgår ikke i disponibelt lager.

**Afhænger af** — [Høst og indkaldelse](../gdd-graph.md#gdd-node-action.harvest)

| Prøve | Før | Handling | Forventet resultat |
| --- | --- | --- | --- |
| [Almindelig](../gdd-graph.md#gdd-node-scenario.upkeep.normal) | Fem personer og to mad ved minutskifte. | Forsørg dem. | Nul tilbage og fri uddannelse. |
| [Modprøve](../gdd-graph.md#gdd-node-scenario.upkeep.control) | Fem personer og to mad ved minutskifte. Ændr forsøget. Fem personer og én mad ved minutskifte. | Forsørg dem. | Nul tilbage, én i underskud, nye ordrer spærres. |

**Fejl der skal fanges** — Sammenhold resultatet for forsørgelse med hvert scenarie. Modprøven skal opdage følgende ændring. Rund behovet for fem ned til en.

[Til kapitlerne](#handlinger-og-modprøver)

### Levende og reserverede pladser

[`action.population`](../gdd-graph.md#gdd-node-action.population) · [Krav](../gdd-graph.md#gdd-node-rule.population) · Arbejde og økonomi · Prøver `population.1` til `population.3`

Brug mindste af 120 og fire plus boligernes bidrag. Reservér også den sidste plads ved køb.

**Forudsætning** — Brug heltal og afregn efter bevægelse og indkaldelse. Bundne værdier indgår ikke i disponibelt lager.

| Prøve | Før | Handling | Forventet resultat |
| --- | --- | --- | --- |
| [Almindelig](../gdd-graph.md#gdd-node-scenario.population.normal) | Ét langhus, ingen gårde, 10 levende og én reserveret plads. | Bestil én person. | Kapacitet 12 og ordren kan rummes. |
| [Modprøve](../gdd-graph.md#gdd-node-scenario.population.control) | Ét langhus, ingen gårde, 10 levende og én reserveret plads. Ændr forsøget. To pladser er allerede reserveret. | Bestil én person. | Ordren er for stor. Eksisterende folk beholdes. |

**Fejl der skal fanges** — Sammenhold resultatet for levende og reserverede pladser med hvert scenarie. Modprøven skal opdage følgende ændring. Glem dem der står i kø.

[Til kapitlerne](#handlinger-og-modprøver)

## 05 · Byggeri, produktion og forbedringer

### Byg og uddan

[`action.production`](../gdd-graph.md#gdd-node-action.production) · [Krav](../gdd-graph.md#gdd-node-rule.production) · Arbejde og økonomi · Prøver `production.1` til `production.3`

Kun en tilladt produktion med fuld dækning opretter én opgave. Alle prisposter trækkes samtidigt ved accept, og ingen trækkes ved afslag.

Kontrollér betingelserne og alle poster i prisen. Ved accept fratrækkes hele prisen og der oprettes én opgave. Ved afslag returneres lageret uændret og ingen opgave.

**Forudsætning** — Pris og lager bruger samme rækkefølge af ressourcearter. Øvrige betingelser, som en egnet produktionsbygning, er vurderet på forhånd.

| Prøve | Før | Handling | Forventet resultat |
| --- | --- | --- | --- |
| [Almindelig](../gdd-graph.md#gdd-node-scenario.production.normal) | Et byggeprojekt er tilladt og lageret dækker prisen nøjagtigt. | Bestil bygningen. | Der oprettes én byggeopgave og de anvendte ressourcer går i nul. |
| [Modprøve](../gdd-graph.md#gdd-node-scenario.production.control) | En soldats prøvepris er 2 fødevarer og 1 sølv. Lageret har 2 fødevarer og intet sølv. | Bestil soldaten. | Ingen opgave oprettes og begge fødevarer bevares. |

**Fejl der skal fanges** — Afprøv begge scenarier. Indfør denne fejl i en kopi og forvent afvisning. Træk fødevarer før kontrollen af sølv, eller godkend en delvist betalt opgave.

[Til kapitlerne](#handlinger-og-modprøver)

### Virkning af en opgradering

[`action.upgrade`](../gdd-graph.md#gdd-node-action.upgrade) · [Krav](../gdd-graph.md#gdd-node-rule.upgrade) · Spillets forløb · Prøver `upgrade.1` til `upgrade.4`

Kun den berørte ejers enhedslinje får tillægget efter gennemført forskning, og hver enhed får det én gang.

Tilføj bonussen til grundværdien, hvis teknologiens ejer og enhedslinje begge matcher og teknologien er færdig. Brug samme beregning på gamle og nye enheder.

**Forudsætning** — Grundværdien er uden bonus. Prøven gælder en enkelt teknologi uden andre modifikatorer.

**Afhænger af** — [Valg af forskning](../gdd-graph.md#gdd-node-action.research) · [Køb af enhedsforbedring](../gdd-graph.md#gdd-node-action.upgrade-buy)

| Prøve | Før | Handling | Forventet resultat |
| --- | --- | --- | --- |
| [Almindelig](../gdd-graph.md#gdd-node-scenario.upgrade.normal) | To bueskytter under samme hersker er uddannet henholdsvis før og efter forskningen. | Beregn deres styrke efter forbedringen. | Begge får præcis ét tillæg. |
| [Modprøve](../gdd-graph.md#gdd-node-scenario.upgrade.control) | Fjenden har samme type bueskytte. En egen rytter står ved siden af. | Gennemfør forbedringen af egne bueskytter. | Ingen af de to andre enheder får tillægget. |

**Fejl der skal fanges** — Afprøv begge scenarier. Indfør denne fejl i en kopi og forvent afvisning. Ændr grundskabelonen for alle spillere eller kun nyproducerede enheder.

[Til kapitlerne](#handlinger-og-modprøver)

### Byggegrund og fundament

[`action.site`](../gdd-graph.md#gdd-node-action.site) · [Krav](../gdd-graph.md#gdd-node-rule.site) · Danmarkskort og kontrol · Prøver `site.1` til `site.4`

Byg kun på egen, uomstridt og egnet grund med tilstrækkelig alder. Fasthold reservationen fra betaling.

**Forudsætning** — Pris, alder og optagne pladser aflæses ved ordren. Arbejdssekunder regnes efter godkendelse.

**Afhænger af** — [Ruter på Danmarkskortet](../gdd-graph.md#gdd-node-action.map)

| Prøve | Før | Handling | Forventet resultat |
| --- | --- | --- | --- |
| [Almindelig](../gdd-graph.md#gdd-node-scenario.site.normal) | Egen fri vandgrund ved Nyborg i I. | Placér en havn. | Grunden reserveres og ét fundament kan opstå. |
| [Modprøve](../gdd-graph.md#gdd-node-scenario.site.control) | Egen fri vandgrund ved Nyborg i I. Ændr forsøget. En havn er allerede under opførelse dér. | Placér en havn. | Afvis uden ny reservation. |
| [Samtidig](../gdd-graph.md#gdd-node-scenario.site.simultaneous) | To samtidige gyldige ordrer peger på én tom grund. | Forsøg begge reservationer. | Kun første ordre i den faste rækkefølge får grunden. |

**Fejl der skal fanges** — Sammenhold resultatet for byggegrund og fundament med hvert scenarie. Modprøven skal opdage følgende ændring. Godkend to havne på samme grund.

[Til kapitlerne](#handlinger-og-modprøver)

### Kø, afbrydelse og tab

[`action.queue`](../gdd-graph.md#gdd-node-action.queue) · [Krav](../gdd-graph.md#gdd-node-rule.queue) · Arbejde og økonomi · Prøver `queue.1` til `queue.3`

Start tidligst næste arbejdsinterval. Annullering før arbejde giver fuld betalt pris retur. Tab hos producenten giver ingen refusion eller gratis enhed.

**Forudsætning** — Pris, alder og optagne pladser aflæses ved ordren. Arbejdssekunder regnes efter godkendelse.

**Afhænger af** — [Byg og uddan](../gdd-graph.md#gdd-node-action.production)

| Prøve | Før | Handling | Forventet resultat |
| --- | --- | --- | --- |
| [Almindelig](../gdd-graph.md#gdd-node-scenario.queue.normal) | En færge er købt for ti træ, ingen fremdrift. | Annullér den. | Ti træ tilbage og nul enheder. |
| [Modprøve](../gdd-graph.md#gdd-node-scenario.queue.control) | En færge er købt for ti træ, ingen fremdrift. Ændr forsøget. Ét arbejdssekund er allerede udført. | Annullér den. | Nul tilbage og nul enheder. |

**Fejl der skal fanges** — Sammenhold resultatet for kø, afbrydelse og tab med hvert scenarie. Modprøven skal opdage følgende ændring. Godskriv den fulde pris efter start.

[Til kapitlerne](#handlinger-og-modprøver)

### Opførsel og uddannelse

[`action.train`](../gdd-graph.md#gdd-node-action.train) · [Krav](../gdd-graph.md#gdd-node-rule.train) · Arbejde og økonomi · Prøver `train.1` til `train.3`

Forbrug alle krævede varer på én gang efter kontrol af alder, adgang, kø og personplads. Skibe og civile bruger samme betalingsprincip.

**Forudsætning** — Pris, alder og optagne pladser aflæses ved ordren. Arbejdssekunder regnes efter godkendelse.

**Afhænger af** — [Levende og reserverede pladser](../gdd-graph.md#gdd-node-action.population) · [Byg og uddan](../gdd-graph.md#gdd-node-action.production) · [Byggegrund og fundament](../gdd-graph.md#gdd-node-action.site) · [Forsørgelse](../gdd-graph.md#gdd-node-action.upkeep)

| Prøve | Før | Handling | Forventet resultat |
| --- | --- | --- | --- |
| [Almindelig](../gdd-graph.md#gdd-node-scenario.train.normal) | Havnen er fri med præcis ti træ. | Bestil en færge. | Én reservation, nul træ og ingen øjeblikkelig færge. |
| [Modprøve](../gdd-graph.md#gdd-node-scenario.train.control) | Havnen er fri med præcis ti træ. Ændr forsøget. Fire betalte ordrer fylder havnen. | Bestil en færge. | Afvis og behold ti træ. |

**Fejl der skal fanges** — Sammenhold resultatet for opførsel og uddannelse med hvert scenarie. Modprøven skal opdage følgende ændring. Træk træ før køprøven.

[Til kapitlerne](#handlinger-og-modprøver)

### Havnens specialisering

[`action.quay`](../gdd-graph.md#gdd-node-action.quay) · [Krav](../gdd-graph.md#gdd-node-rule.quay) · Arbejde og økonomi · Prøver `quay.1` til `quay.2`

Brug seks træ og ti sekunder ved tom havn. Tillad kun én virkning ad gangen. Et værft afrunder fire femtedele op.

**Forudsætning** — Pris, alder og optagne pladser aflæses ved ordren. Arbejdssekunder regnes efter godkendelse.

**Afhænger af** — [Byg og uddan](../gdd-graph.md#gdd-node-action.production) · [Kø, afbrydelse og tab](../gdd-graph.md#gdd-node-action.queue)

| Prøve | Før | Handling | Forventet resultat |
| --- | --- | --- | --- |
| [Almindelig](../gdd-graph.md#gdd-node-scenario.quay.normal) | En havn med seks træ har fri kø. | Bestil værft og beregn tiden for et vagtskib efter afslutning. | Tolv sekunder bliver ti og der er én lastplads pr. sekund. |
| [Modprøve](../gdd-graph.md#gdd-node-scenario.quay.control) | En havn med seks træ har fri kø. Ændr forsøget. Havnen er optaget. | Bestil værft og beregn tiden for et vagtskib efter afslutning. | Afvis uden at miste den nuværende funktion. |

**Fejl der skal fanges** — Sammenhold resultatet for havnens specialisering med hvert scenarie. Modprøven skal opdage følgende ændring. Rund 9,6 ned til ni.

[Til kapitlerne](#handlinger-og-modprøver)

### Bytte og brygning

[`action.exchange`](../gdd-graph.md#gdd-node-action.exchange) · [Krav](../gdd-graph.md#gdd-node-rule.exchange) · Arbejde og økonomi · Prøver `exchange.1` til `exchange.2`

Hold byttepartier og brygning adskilt. Bind to mad til en øl og respekter de 20 arbejdssekunder.

**Forudsætning** — Pris, alder og optagne pladser aflæses ved ordren. Arbejdssekunder regnes efter godkendelse.

**Afhænger af** — [Byg og uddan](../gdd-graph.md#gdd-node-action.production)

| Prøve | Før | Handling | Forventet resultat |
| --- | --- | --- | --- |
| [Almindelig](../gdd-graph.md#gdd-node-scenario.exchange.normal) | Bryggeri med to mad har afsluttet 20 sekunder. | Aflæs første bryg. | Én øl, to mad er brugt. |
| [Modprøve](../gdd-graph.md#gdd-node-scenario.exchange.control) | Bryggeri med to mad har afsluttet 20 sekunder. Ændr forsøget. Aflæs efter 19 sekunder. | Aflæs første bryg. | Nul øl og maden er fortsat bundet. |

**Fejl der skal fanges** — Sammenhold resultatet for bytte og brygning med hvert scenarie. Modprøven skal opdage følgende ændring. Genbrug de reserverede madvarer til handel.

[Til kapitlerne](#handlinger-og-modprøver)

### Køb af enhedsforbedring

[`action.upgrade-buy`](../gdd-graph.md#gdd-node-action.upgrade-buy) · [Krav](../gdd-graph.md#gdd-node-rule.upgrade-buy) · Arbejde og økonomi · Prøver `upgrade-buy.1` til `upgrade-buy.3`

Bedre buer koster ti sølv og 20 sekunder fra II. Forstærkede skrog kræver værft i III, tolv sølv og 20 sekunder. Én gang pr. rige.

**Forudsætning** — Pris, alder og optagne pladser aflæses ved ordren. Arbejdssekunder regnes efter godkendelse.

**Afhænger af** — [Byg og uddan](../gdd-graph.md#gdd-node-action.production) · [Valg af forskning](../gdd-graph.md#gdd-node-action.research)

| Prøve | Før | Handling | Forventet resultat |
| --- | --- | --- | --- |
| [Almindelig](../gdd-graph.md#gdd-node-scenario.upgrade-buy.normal) | 12 sølv og værft i III. | Bestil forstærkede skrog. | Betal 12, virkning efter 20. |
| [Modprøve](../gdd-graph.md#gdd-node-scenario.upgrade-buy.control) | 12 sølv og værft i III. Ændr forsøget. Forbedringen findes i en anden kø. | Bestil forstærkede skrog. | Ingen opgave og samme saldo. |

**Fejl der skal fanges** — Sammenhold resultatet for køb af enhedsforbedring med hvert scenarie. Modprøven skal opdage følgende ændring. Påfør virkningen ved bestilling.

[Til kapitlerne](#handlinger-og-modprøver)

## 06 · Styrker, slag og reparation

### Rækkevidde og måltype

[`action.target`](../gdd-graph.md#gdd-node-action.target) · [Krav](../gdd-graph.md#gdd-node-rule.target) · Danmarkskort og kontrol · Prøver `target.1` til `target.4`

Angrib kun synlige fjendtlige mål af tilladt type med klar nedkøling i det lukkede afstandsinterval.

**Forudsætning** — Brug værdierne i kapitel 06 og samme frosne kampbillede for alle deltagere i en salve.

**Afhænger af** — [Krigståge](../gdd-graph.md#gdd-node-action.visibility)

| Prøve | Før | Handling | Forventet resultat |
| --- | --- | --- | --- |
| [Almindelig](../gdd-graph.md#gdd-node-scenario.target.normal) | Klar blide mod synligt fjendtligt tårn otte væk. | Affyr. | Målet er lovligt. |
| [Modprøve](../gdd-graph.md#gdd-node-scenario.target.control) | Klar blide mod synligt fjendtligt tårn otte væk. Ændr forsøget. Afstand to. | Affyr. | Ingen affyring under minimum tre. |

**Fejl der skal fanges** — Sammenhold resultatet for rækkevidde og måltype med hvert scenarie. Modprøven skal opdage følgende ændring. Tillad affyring på ethvert nært mål.

[Til kapitlerne](#handlinger-og-modprøver)

### Skade pr. træffer

[`action.damage`](../gdd-graph.md#gdd-node-action.damage) · [Krav](../gdd-graph.md#gdd-node-rule.damage) · Danmarkskort og kontrol · Prøver `damage.1` til `damage.4`

Maksimum af én og angreb plus type, profil, forbedring og moralbonus minus panser og dækning efter et lovligt træf.

**Forudsætning** — Brug værdierne i kapitel 06 og samme frosne kampbillede for alle deltagere i en salve.

**Afhænger af** — [Dannebrog](../gdd-graph.md#gdd-node-action.dannebrog) · [Rækkevidde og måltype](../gdd-graph.md#gdd-node-action.target) · [Virkning af en opgradering](../gdd-graph.md#gdd-node-action.upgrade)

| Prøve | Før | Handling | Forventet resultat |
| --- | --- | --- | --- |
| [Almindelig](../gdd-graph.md#gdd-node-scenario.damage.normal) | Spydmand rammer ridder med tre panser uden yderligere effekter. | Beregn 4 plus 5 minus 3. | Skade seks. |
| [Modprøve](../gdd-graph.md#gdd-node-scenario.damage.control) | Spydmand rammer ridder med tre panser uden yderligere effekter. Ændr forsøget. Fire i angreb uden bonus mod fem i panser. | Beregn 4 plus 5 minus 3. | Skade én. |

**Fejl der skal fanges** — Sammenhold resultatet for skade pr. træffer med hvert scenarie. Modprøven skal opdage følgende ændring. Træk tillæg fra to gange eller giv negativ skade.

[Til kapitlerne](#handlinger-og-modprøver)

### Samtidig skade og dødsfald

[`action.volley`](../gdd-graph.md#gdd-node-action.volley) · [Krav](../gdd-graph.md#gdd-node-rule.volley) · Danmarkskort og kontrol · Prøver `volley.1` til `volley.3`

Summér besluttede træffere fra samme øjeblik før fjernelse. Et mål dør ved nul liv og kan kun fjernes én gang.

**Forudsætning** — Brug værdierne i kapitel 06 og samme frosne kampbillede for alle deltagere i en salve.

**Afhænger af** — [Skade pr. træffer](../gdd-graph.md#gdd-node-action.damage)

| Prøve | Før | Handling | Forventet resultat |
| --- | --- | --- | --- |
| [Almindelig](../gdd-graph.md#gdd-node-scenario.volley.normal) | To enheder med fire liv hver træffer samtidig for fire. | Afslut slaget. | Begge falder og begge dødsfald tælles én gang. |
| [Modprøve](../gdd-graph.md#gdd-node-scenario.volley.control) | To enheder med fire liv hver træffer samtidig for fire. Ændr forsøget. Byt deres id før samme salve. | Afslut slaget. | Resultatet er stadig gensidigt tab. |
| [Samtidig](../gdd-graph.md#gdd-node-scenario.volley.simultaneous) | To fjender rammer hinanden dødeligt ved t = 20. | Beregn begge træffere før fjernelse. | Begge dør ved 20 og ingen angriber ved 21. |

**Fejl der skal fanges** — Sammenhold resultatet for samtidig skade og dødsfald med hvert scenarie. Modprøven skal opdage følgende ændring. Fjern den langsomste før dens besluttede angreb.

[Til kapitlerne](#handlinger-og-modprøver)

### Heling og reparation

[`action.repair`](../gdd-graph.md#gdd-node-action.repair) · [Krav](../gdd-graph.md#gdd-node-rule.repair) · Danmarkskort og kontrol · Prøver `repair.1` til `repair.4`

Fem uafbrudte sekunder og én træ giver højst fem liv eller syv ved vidunderet, aldrig over maksimum.

**Forudsætning** — Brug værdierne i kapitel 06 og samme frosne kampbillede for alle deltagere i en salve.

**Afhænger af** — [Samtidig skade og dødsfald](../gdd-graph.md#gdd-node-action.volley)

| Prøve | Før | Handling | Forventet resultat |
| --- | --- | --- | --- |
| [Almindelig](../gdd-graph.md#gdd-node-scenario.repair.normal) | Skib i egen havn med 12 af 14 liv og ét træ. | Reparér i fem sekunder. | 14 liv og ét træ brugt. |
| [Modprøve](../gdd-graph.md#gdd-node-scenario.repair.control) | Skib i egen havn med 12 af 14 liv og ét træ. Ændr forsøget. Ny skade efter fire sekunder. | Reparér i fem sekunder. | Reparationsuret nulstilles uden betaling. |

**Fejl der skal fanges** — Sammenhold resultatet for heling og reparation med hvert scenarie. Modprøven skal opdage følgende ændring. Overskrid skibets grundliv.

[Til kapitlerne](#handlinger-og-modprøver)

### Nedkøling og første slag

[`action.cooldown`](../gdd-graph.md#gdd-node-action.cooldown) · [Krav](../gdd-graph.md#gdd-node-rule.cooldown) · Danmarkskort og kontrol · Prøver `cooldown.1` til `cooldown.2`

Første slag efter aktivering er klart. Efterfølgende slag kræver hele våbnets interval. Et nyt mål nulstiller ikke uret.

**Forudsætning** — Brug værdierne i kapitel 06 og samme frosne kampbillede for alle deltagere i en salve.

**Afhænger af** — [Ét sekund og pause](../gdd-graph.md#gdd-node-action.tick)

| Prøve | Før | Handling | Forventet resultat |
| --- | --- | --- | --- |
| [Almindelig](../gdd-graph.md#gdd-node-scenario.cooldown.normal) | Et skud afgives ved syv med interval to. | Kontrollér ved ni. | Tillad nyt skud. |
| [Modprøve](../gdd-graph.md#gdd-node-scenario.cooldown.control) | Et skud afgives ved syv med interval to. Ændr forsøget. Nyt mål ved otte. | Kontrollér ved ni. | Intet nyt skud endnu. |

**Fejl der skal fanges** — Sammenhold resultatet for nedkøling og første slag med hvert scenarie. Modprøven skal opdage følgende ændring. Nulstil nedkøling ved målopdatering.

[Til kapitlerne](#handlinger-og-modprøver)

## 07 · Leding, skatter og hændelser

### Ledingen

[`action.levy`](../gdd-graph.md#gdd-node-action.levy) · [Krav](../gdd-graph.md#gdd-node-rule.levy) · Arbejde og økonomi · Prøver `levy.1` til `levy.3`

Antallet af personer bevares. En umulig indkaldelse ændrer ingen tildelinger. Indkaldte bønder bidrager ikke til periodens høst.

Afvis flere indkaldelser end der er bønder til. Flyt ellers det valgte antal fra marker til hær. Beregn periodens føde som tilbageværende bønder gange udbytte.

**Forudsætning** — Prøven bruger ens bønder med positivt udbytte, én soldat pr. indkaldt og samme tidsrum før og efter. Fødevareproduktionen kommer her kun fra disse bønder.

**Afhænger af** — [Automatisk indsamling](../gdd-graph.md#gdd-node-action.gather)

| Prøve | Før | Handling | Forventet resultat |
| --- | --- | --- | --- |
| [Almindelig](../gdd-graph.md#gdd-node-scenario.levy.normal) | Fire bønder leverer hver 2 fødevarer. Der er én soldat. | Indkald to bønder. | To bønder og tre soldater er tilbage. Høsten falder fra 8 til 4. |
| [Grænse](../gdd-graph.md#gdd-node-scenario.levy.control) | Samme udgangspunkt med fire bønder. | Indkald alle fire. Prøv separat at indkalde fem fra samme udgangspunkt. | Alle fire giver nul høst. Forsøget med fem afvises uden ændring. |

**Fejl der skal fanges** — Afprøv begge scenarier. Indfør denne fejl i en kopi og forvent afvisning. Tilføj soldater uden at fjerne deres arbejdskraft fra markerne.

[Til kapitlerne](#handlinger-og-modprøver)

### Vinterveje

[`action.ice`](../gdd-graph.md#gdd-node-action.ice) · [Krav](../gdd-graph.md#gdd-node-rule.ice) · Danmarkskort og kontrol · Prøver `ice.1` til `ice.3`

En ny isvej kræver vinter, egnet farvand og bærende is samtidigt.

Åbn kun en midlertidig forbindelse på en egnet, tilfrosset strækning om vinteren. Vurdér den igen efter et vejrskift.

**Forudsætning** — Scenariet afgør hvilke fjorde og bælter der kan fryse. Isens bæreevne er allerede vurderet for strækningen.

| Prøve | Før | Handling | Forventet resultat |
| --- | --- | --- | --- |
| [Almindelig](../gdd-graph.md#gdd-node-scenario.ice.normal) | Et udpeget bælte er frosset til om vinteren. | Prøv at krydse isen til fods. | Isvejen er tilgængelig. |
| [Modprøve](../gdd-graph.md#gdd-node-scenario.ice.control) | Isen er væk på samme strækning, mens årstiden stadig er vinter. | Vurder ruten igen. | Isvejen er lukket. |

**Fejl der skal fanges** — Afprøv begge scenarier. Indfør denne fejl i en kopi og forvent afvisning. Åbn alt vand om vinteren, eller behold en isvej efter tøbrud.

[Til kapitlerne](#handlinger-og-modprøver)

### Vikingetogter

[`action.raid`](../gdd-graph.md#gdd-node-action.raid) · [Krav](../gdd-graph.md#gdd-node-rule.raid) · Arbejde og økonomi · Prøver `raid.1` til `raid.3`

Kun et hjemvendt, uafregnet togt kan hæve beholdningen med sit udbytte.

Læg udbyttet til beholdningen ved første uafregnede hjemkomst. Bevar ellers beholdningen.

**Forudsætning** — Udbyttet er opgjort for ét identificeret togt uden for kortet.

| Prøve | Før | Handling | Forventet resultat |
| --- | --- | --- | --- |
| [Almindelig](../gdd-graph.md#gdd-node-scenario.raid.normal) | Et togt giver 3 enheder i udbytte og lageret har 2. | Registrér første hjemkomst. | Lageret går til 5. |
| [Modprøve](../gdd-graph.md#gdd-node-scenario.raid.control) | Togtet er stadig væk. | Beregn beholdningen ved afrejse. | Lageret har fortsat 2. |

**Fejl der skal fanges** — Afprøv begge scenarier. Indfør denne fejl i en kopi og forvent afvisning. Kreditér byttet allerede ved afrejse.

[Til kapitlerne](#handlinger-og-modprøver)

### Bondeoprør

[`action.revolt`](../gdd-graph.md#gdd-node-action.revolt) · [Krav](../gdd-graph.md#gdd-node-rule.revolt) · Spillets forløb · Prøver `revolt.1` til `revolt.3`

Høj skat kan udløse et oprør, men giver ikke automatisk et oprør i hvert trin.

Udløs kun denne type oprør, når skatten er for høj og begivenhedens øvrige vilkår er opfyldt.

**Forudsætning** — Prøven handler kun om skatteudløste oprør. Scenariet vurderer både skattetrykket og en særskilt udløser.

**Afhænger af** — [Skat og uro](../gdd-graph.md#gdd-node-action.tax)

| Prøve | Før | Handling | Forventet resultat |
| --- | --- | --- | --- |
| [Almindelig](../gdd-graph.md#gdd-node-scenario.revolt.normal) | Skattetrykket er for højt og udløseren er aktiv. | Afgør oprøret. | Et skatteoprør starter. |
| [Modprøve](../gdd-graph.md#gdd-node-scenario.revolt.control) | Skatten er stadig høj, men udløseren er inaktiv. | Afgør oprøret. | Der starter intet skatteoprør. |

**Fejl der skal fanges** — Afprøv begge scenarier. Indfør denne fejl i en kopi og forvent afvisning. Udløs altid oprør ved høj skat.

[Til kapitlerne](#handlinger-og-modprøver)

### Dannebrog

[`action.dannebrog`](../gdd-graph.md#gdd-node-action.dannebrog) · [Krav](../gdd-graph.md#gdd-node-rule.dannebrog) · Spillets forløb · Prøver `dannebrog.1` til `dannebrog.2`

En aktiv begivenhed giver ét tillæg. Når begivenheden ophører, gælder grundmoralen igen.

Beregn moralen fra grundværdien hver gang. Tilføj kun tillægget ved en aktiv begivenhed.

**Forudsætning** — Et særskilt scenarie afgør, om begivenheden er aktiv. Grundmoralen er uden tillæg.

| Prøve | Før | Handling | Forventet resultat |
| --- | --- | --- | --- |
| [Almindelig](../gdd-graph.md#gdd-node-scenario.dannebrog.normal) | Grundmoralen er 5 og tillægget er 2. | Læs moralen to gange under begivenheden. | Begge aflæsninger giver 7. |
| [Modprøve](../gdd-graph.md#gdd-node-scenario.dannebrog.control) | Begivenheden er afsluttet. | Aflæs moralen. | Moralen er igen 5. |

**Fejl der skal fanges** — Afprøv begge scenarier. Indfør denne fejl i en kopi og forvent afvisning. Læg bonussen til for hvert trin eller lad den overleve begivenheden.

[Til kapitlerne](#handlinger-og-modprøver)

### Hjemsendelse

[`action.return-home`](../gdd-graph.md#gdd-node-action.return-home) · [Krav](../gdd-graph.md#gdd-node-rule.return-home) · Arbejde og økonomi · Prøver `return-home.1` til `return-home.2`

Kun levende indkaldte sendes tilbage, med samme id og uden høst før ankomst til fri gård.

**Forudsætning** — Hændelser evalueres i simuleret tid og med den aktuelle spillers eller bys historik.

**Afhænger af** — [Ledingen](../gdd-graph.md#gdd-node-action.levy)

| Prøve | Før | Handling | Forventet resultat |
| --- | --- | --- | --- |
| [Almindelig](../gdd-graph.md#gdd-node-scenario.return-home.normal) | De to indkaldte er i live, en gård er ledig. | Hjemsend begge. | Begge går hjem og ingen høst krediteres straks. |
| [Modprøve](../gdd-graph.md#gdd-node-scenario.return-home.control) | De to indkaldte er i live, en gård er ledig. Ændr forsøget. Én faldt før hjemsendelsen. | Hjemsend begge. | Kun én kan vende tilbage. |

**Fejl der skal fanges** — Sammenhold resultatet for hjemsendelse med hvert scenarie. Modprøven skal opdage følgende ændring. Skab en ny bonde som erstatning for en falden.

[Til kapitlerne](#handlinger-og-modprøver)

### Skat og uro

[`action.tax`](../gdd-graph.md#gdd-node-action.tax) · [Krav](../gdd-graph.md#gdd-node-rule.tax) · Arbejde og økonomi · Prøver `tax.1` til `tax.4`

Grundindtægt fire og tillæg nul, to eller fire. Begræns uro til 0–6 efter levevilkår og kirke. Oprørsby betaler intet.

**Forudsætning** — Hændelser evalueres i simuleret tid og med den aktuelle spillers eller bys historik.

**Afhænger af** — [Forsørgelse](../gdd-graph.md#gdd-node-action.upkeep)

| Prøve | Før | Handling | Forventet resultat |
| --- | --- | --- | --- |
| [Almindelig](../gdd-graph.md#gdd-node-scenario.tax.normal) | Høj skat ved to uro uden underskud eller kirke. | Afregn et minut. | Otte sølv og fire uro. |
| [Modprøve](../gdd-graph.md#gdd-node-scenario.tax.control) | Høj skat ved to uro uden underskud eller kirke. Ændr forsøget. Oprør er allerede aktivt. | Afregn et minut. | Ingen skatteindtægt eller grundindtægt. |

**Fejl der skal fanges** — Sammenhold resultatet for skat og uro med hvert scenarie. Modprøven skal opdage følgende ændring. Tildel otte sølv under oprøret.

[Til kapitlerne](#handlinger-og-modprøver)

### Fest og moral

[`action.festival`](../gdd-graph.md#gdd-node-action.festival) · [Krav](../gdd-graph.md#gdd-node-rule.festival) · Arbejde og økonomi · Prøver `festival.1` til `festival.2`

Brug én øl pr. gyldig fest. Træk to uro, giv én lokal moral i 30 sekunder og spærring i 60.

**Forudsætning** — Hændelser evalueres i simuleret tid og med den aktuelle spillers eller bys historik.

**Afhænger af** — [Dannebrog](../gdd-graph.md#gdd-node-action.dannebrog)

| Prøve | Før | Handling | Forventet resultat |
| --- | --- | --- | --- |
| [Almindelig](../gdd-graph.md#gdd-node-scenario.festival.normal) | Én øl, én uro, Dannebrog aktivt og fri fest. | Hold fest. | Nul øl, nul uro, moral otte. |
| [Modprøve](../gdd-graph.md#gdd-node-scenario.festival.control) | Én øl, én uro, Dannebrog aktivt og fri fest. Ændr forsøget. Sidste fest ligger 59 sekunder tilbage. | Hold fest. | Afvis og behold øllet. |

**Fejl der skal fanges** — Sammenhold resultatet for fest og moral med hvert scenarie. Modprøven skal opdage følgende ændring. Lad effekten vare til næste mulige fest.

[Til kapitlerne](#handlinger-og-modprøver)

### Oprørsvarsel

[`action.rebels`](../gdd-graph.md#gdd-node-action.rebels) · [Krav](../gdd-graph.md#gdd-node-rule.rebels) · Spillets forløb · Prøver `rebels.1` til `rebels.3`

Ved høj skat og mindst fire uro i 30 sekunder kan præcis to oprørere opstå. Et brud afbryder uret.

**Forudsætning** — Hændelser evalueres i simuleret tid og med den aktuelle spillers eller bys historik.

**Afhænger af** — [Bondeoprør](../gdd-graph.md#gdd-node-action.revolt) · [Skat og uro](../gdd-graph.md#gdd-node-action.tax)

| Prøve | Før | Handling | Forventet resultat |
| --- | --- | --- | --- |
| [Almindelig](../gdd-graph.md#gdd-node-scenario.rebels.normal) | Et gyldigt varsel når 30 ved høj skat og fire uro. | Afgør oprøret. | To oprørere og ophørt varsel. |
| [Modprøve](../gdd-graph.md#gdd-node-scenario.rebels.control) | Et gyldigt varsel når 30 ved høj skat og fire uro. Ændr forsøget. Uro er faldet til tre i sidste trin. | Afgør oprøret. | Intet oprør og intet opsparet varsel. |

**Fejl der skal fanges** — Sammenhold resultatet for oprørsvarsel med hvert scenarie. Modprøven skal opdage følgende ændring. Udløs oprør på et forældet varsel.

[Til kapitlerne](#handlinger-og-modprøver)

### Frost og redning

[`action.season`](../gdd-graph.md#gdd-node-action.season) · [Krav](../gdd-graph.md#gdd-node-rule.season) · Danmarkskort og kontrol · Prøver `season.1` til `season.3`

Isen bærer kun på den udpegede strækning i intervallet 500 til før 580 pr. 600 sekunder. Ved skift vælges nærmeste bred.

**Forudsætning** — Hændelser evalueres i simuleret tid og med den aktuelle spillers eller bys historik.

**Afhænger af** — [Vinterveje](../gdd-graph.md#gdd-node-action.ice)

| Prøve | Før | Handling | Forventet resultat |
| --- | --- | --- | --- |
| [Almindelig](../gdd-graph.md#gdd-node-scenario.season.normal) | Fodfolk er midt på Lillebælt ved 579. | Kontrollér vejens underlag. | Isen bærer. |
| [Modprøve](../gdd-graph.md#gdd-node-scenario.season.control) | Fodfolk er midt på Lillebælt ved 579. Ændr forsøget. Intervallet begynder nu ved 580. | Kontrollér vejens underlag. | Isen er lukket og midtergruppen reddes til udgangsbredden. |

**Fejl der skal fanges** — Sammenhold resultatet for frost og redning med hvert scenarie. Modprøven skal opdage følgende ændring. Behold en skjult isvej indtil vinterens sidste sekund.

[Til kapitlerne](#handlinger-og-modprøver)

### Udrejse og hjemkomst

[`action.expedition`](../gdd-graph.md#gdd-node-action.expedition) · [Krav](../gdd-graph.md#gdd-node-rule.expedition) · Spillets forløb · Prøver `expedition.1` til `expedition.4`

Ét aktivt togt pr. rige. Normalt 90 sekunder, med Trelleborg 70. Vent på egen havn. Betal kun ved første hjemkomst.

**Forudsætning** — Hændelser evalueres i simuleret tid og med den aktuelle spillers eller bys historik.

**Afhænger af** — [Vikingetogter](../gdd-graph.md#gdd-node-action.raid)

| Prøve | Før | Handling | Forventet resultat |
| --- | --- | --- | --- |
| [Almindelig](../gdd-graph.md#gdd-node-scenario.expedition.normal) | Et almindeligt togt har været væk i 90 sekunder og en havn er åben. | Gennemfør retur. | Tolv sølv til en almindelig profil og skibet tilbage. |
| [Modprøve](../gdd-graph.md#gdd-node-scenario.expedition.control) | Et almindeligt togt har været væk i 90 sekunder og en havn er åben. Ændr forsøget. Ingen egen havn er åben. | Gennemfør retur. | Skibet venter, nul sølv. |

**Fejl der skal fanges** — Sammenhold resultatet for udrejse og hjemkomst med hvert scenarie. Modprøven skal opdage følgende ændring. Betal trods tab af alle havne.

[Til kapitlerne](#handlinger-og-modprøver)

### Dannebrogs udløsning

[`action.banner`](../gdd-graph.md#gdd-node-action.banner) · [Krav](../gdd-graph.md#gdd-node-rule.banner) · Spillets forløb · Prøver `banner.1` til `banner.3`

Ét generobret hjemsted efter 300 kan udløse 30 sekunder fra næste interval én gang i en tilladt kampagne.

**Forudsætning** — Hændelser evalueres i simuleret tid og med den aktuelle spillers eller bys historik.

**Afhænger af** — [Erobring af byer](../gdd-graph.md#gdd-node-action.capture) · [Dannebrog](../gdd-graph.md#gdd-node-action.dannebrog)

| Prøve | Før | Handling | Forventet resultat |
| --- | --- | --- | --- |
| [Almindelig](../gdd-graph.md#gdd-node-scenario.banner.normal) | En aktiveret kampagne ved 301, tabt startby vindes tilbage første gang. | Vurdér begivenheden. | En enkelt virkning i 30 sekunder. |
| [Modprøve](../gdd-graph.md#gdd-node-scenario.banner.control) | En aktiveret kampagne ved 301, tabt startby vindes tilbage første gang. Ændr forsøget. Den er allerede udløst tidligere. | Vurdér begivenheden. | Ingen ny bonus. |

**Fejl der skal fanges** — Sammenhold resultatet for dannebrogs udløsning med hvert scenarie. Modprøven skal opdage følgende ændring. Forny perioden ved hvert ejerskifte.

[Til kapitlerne](#handlinger-og-modprøver)

## 08 · Færger, last og blokader

### Skibe og landgang

[`action.fleet`](../gdd-graph.md#gdd-node-action.fleet) · [Krav](../gdd-graph.md#gdd-node-rule.fleet) · Danmarkskort og kontrol · Prøver `fleet.1` til `fleet.4`

Angreb kræver krigsskib og gyldigt mål. Indskibning og landgang kræver transportskib og gyldigt mål. Godkendte flytninger ændrer antallet om bord med præcis gruppens størrelse. Det forbliver mellem nul og kapaciteten. Afslag og angreb bevarer antallet.

Afvis ugyldige mål. Lad krigsskibet angribe. Tillad kun transportskibet at flytte en positiv gruppe ind eller ud, når den kan være der eller allerede er om bord. Ved afslag bevares antallet.

**Forudsætning** — Et skib har i prøven én rolle. Antal om bord ligger mellem nul og kapaciteten. Målets gyldighed er givet for den konkrete ordre.

**Afhænger af** — [Ruter på Danmarkskortet](../gdd-graph.md#gdd-node-action.map)

| Prøve | Før | Handling | Forventet resultat |
| --- | --- | --- | --- |
| [Almindelig](../gdd-graph.md#gdd-node-scenario.fleet.normal) | Et transportskib med to pladser er tomt. Begge kyster er tilgængelige. | Indskib to soldater på Sjælland og landsæt dem på Fyn. | Begge ordrer lykkes. Der er først to og dernæst nul om bord. |
| [Modprøve](../gdd-graph.md#gdd-node-scenario.fleet.control) | Skibet er fyldt. Et krigsskib befinder sig ved samme kyst. | Forsøg først at indskibe en ekstra soldat på transportskibet og dernæst på krigsskibet. | Begge forsøg afvises uden ændret last. |

**Fejl der skal fanges** — Afprøv begge scenarier. Indfør denne fejl i en kopi og forvent afvisning. Tillad en soldat ud over kapaciteten eller behandl alle skibe som transportskibe.

[Til kapitlerne](#handlinger-og-modprøver)

### Pladser og last

[`action.load`](../gdd-graph.md#gdd-node-action.load) · [Krav](../gdd-graph.md#gdd-node-rule.load) · Danmarkskort og kontrol · Prøver `load.1` til `load.6`

En varelast, et tungt våben eller to personer fylder to pladser. Afvis blanding, pladsmangel og følgeskibe atomisk.

**Forudsætning** — Brug samme tur-id fra pålæsning til afslutning. Afgang og ankomst vurderes på de faktiske kyster.

**Afhænger af** — [Skibe og landgang](../gdd-graph.md#gdd-node-action.fleet)

| Prøve | Før | Handling | Forventet resultat |
| --- | --- | --- | --- |
| [Almindelig](../gdd-graph.md#gdd-node-scenario.load.normal) | En tom færge og fire mad ved egen åben kaj. | Indskib en madlast. | To optagne pladser, fire mad bundet. |
| [Modprøve](../gdd-graph.md#gdd-node-scenario.load.control) | En tom færge og fire mad ved egen åben kaj. Ændr forsøget. Én person er allerede om bord. | Indskib en madlast. | Én plads stadig optaget, ingen mad trukket. |
| [Samtidig](../gdd-graph.md#gdd-node-scenario.load.simultaneous) | Der er to pladser, fire mad og to ordrer om fuld last. | Indskib i ét interval. | Én betalt last og præcis nul mad. |

**Fejl der skal fanges** — Sammenhold resultatet for pladser og last med hvert scenarie. Modprøven skal opdage følgende ændring. Træk mad før pladskontrol.

[Til kapitlerne](#handlinger-og-modprøver)

### Åben eller spærret kyst

[`action.blockade`](../gdd-graph.md#gdd-node-action.blockade) · [Krav](../gdd-graph.md#gdd-node-rule.blockade) · Danmarkskort og kontrol · Prøver `blockade.1` til `blockade.3`

Tæl overlevende krigsskibe inden for tre inklusive, og luk kun ved strengt fjendtligt overtal. Input er afstande.

**Forudsætning** — Brug samme tur-id fra pålæsning til afslutning. Afgang og ankomst vurderes på de faktiske kyster.

**Afhænger af** — [Samtidig skade og dødsfald](../gdd-graph.md#gdd-node-action.volley)

| Prøve | Før | Handling | Forventet resultat |
| --- | --- | --- | --- |
| [Almindelig](../gdd-graph.md#gdd-node-scenario.blockade.normal) | Fjendtlige afstande 2 og 3, ét eget på 2. | Afgør anløb. | Kysten er lukket. |
| [Modprøve](../gdd-graph.md#gdd-node-scenario.blockade.control) | Fjendtlige afstande 2 og 3, ét eget på 2. Ændr forsøget. Et allieret skib på 3 hjælper. | Afgør anløb. | To mod to giver åben kyst. |
| [Samtidig](../gdd-graph.md#gdd-node-scenario.blockade.simultaneous) | Sidste blokerende krigsskib synker i ankomstintervallet. | Gennemfør kampen og losningen. | Åben kaj kan modtage den overlevende færge. |

**Fejl der skal fanges** — Sammenhold resultatet for åben eller spærret kyst med hvert scenarie. Modprøven skal opdage følgende ændring. Medtag et fjendtligt skib på afstand fire.

[Til kapitlerne](#handlinger-og-modprøver)

### Afgang, ventetid og skibstab

[`action.voyage`](../gdd-graph.md#gdd-node-action.voyage) · [Krav](../gdd-graph.md#gdd-node-rule.voyage) · Danmarkskort og kontrol · Prøver `voyage.1` til `voyage.3`

En overlevende transport beholder lasten under blokade. Sænkning før ankomst fjerner last og levering.

**Forudsætning** — Brug samme tur-id fra pålæsning til afslutning. Afgang og ankomst vurderes på de faktiske kyster.

**Afhænger af** — [Åben eller spærret kyst](../gdd-graph.md#gdd-node-action.blockade) · [Pladser og last](../gdd-graph.md#gdd-node-action.load) · [Ruter og fart](../gdd-graph.md#gdd-node-action.waypoint)

| Prøve | Før | Handling | Forventet resultat |
| --- | --- | --- | --- |
| [Almindelig](../gdd-graph.md#gdd-node-scenario.voyage.normal) | To soldater er på en levende færge ved en blokeret kyst. | Forsøg anløb. | Vent med to om bord. |
| [Modprøve](../gdd-graph.md#gdd-node-scenario.voyage.control) | To soldater er på en levende færge ved en blokeret kyst. Ændr forsøget. Færgen synker i ankomstintervallet. | Forsøg anløb. | To tab, ingen landgang eller ny hændelse. |
| [Samtidig](../gdd-graph.md#gdd-node-scenario.voyage.simultaneous) | En færge med to personer rammes dødeligt i ankomstintervallet. | Afslut først slaget. | Ingen person optræder på land. |

**Fejl der skal fanges** — Sammenhold resultatet for afgang, ventetid og skibstab med hvert scenarie. Modprøven skal opdage følgende ændring. Lad passagererne gå fra borde efter skibets tab.

[Til kapitlerne](#handlinger-og-modprøver)

## 09 · Levering, handel og told

### Øresundstold

[`action.toll`](../gdd-graph.md#gdd-node-action.toll) · [Krav](../gdd-graph.md#gdd-node-rule.toll) · Arbejde og økonomi · Prøver `toll.1` til `toll.3`

Kun den aktuelle ejer af Helsingør kan få told for en ny, fuldført handelspassage. En allerede afregnet passage eller en ejerløs by giver ingen modtager.

Returnér ejeren, hvis et handelsskib har passeret og denne passage endnu ikke er afregnet. Returnér ellers ingen modtager.

**Forudsætning** — Ejeren af Helsingør er kendt på passagetidspunktet. En registreret passage har sit eget id og afregningsstatus. Ejeren er den aktuelle efter action.capture. Kun relevante handelspassager indgår. action.settle afgør fritagelse og beløb.

**Afhænger af** — [Erobring af byer](../gdd-graph.md#gdd-node-action.capture)

| Prøve | Før | Handling | Forventet resultat |
| --- | --- | --- | --- |
| [Almindelig](../gdd-graph.md#gdd-node-scenario.toll.normal) | B har netop overtaget Helsingør fra A. | Et handelsskib krydser toldstedet for første gang. | B får retten til tolden. |
| [Modprøve](../gdd-graph.md#gdd-node-scenario.toll.control) | Den samme passage er registreret som afregnet. | Modtag passagen igen. | Ingen opkræves eller tildeles ny told. |

**Fejl der skal fanges** — Afprøv begge scenarier. Indfør denne fejl i en kopi og forvent afvisning. Afregn to gange for samme passage eller vælg den tidligere ejer.

[Til kapitlerne](#handlinger-og-modprøver)

### Én virkelig levering

[`action.delivery`](../gdd-graph.md#gdd-node-action.delivery) · [Krav](../gdd-graph.md#gdd-node-rule.delivery) · Arbejde og økonomi · Prøver `delivery.1` til `delivery.5`

Kun fysisk losset last ved ny lovlig rejse mellem to forskellige steder skaber et bevis. Én kvittering pr. tur.

**Forudsætning** — Turen tilhører en bestemt kamp, afsender og modtager. Afregn kun med det låste tur-id.

**Afhænger af** — [Afgang, ventetid og skibstab](../gdd-graph.md#gdd-node-action.voyage)

| Prøve | Før | Handling | Forventet resultat |
| --- | --- | --- | --- |
| [Almindelig](../gdd-graph.md#gdd-node-scenario.delivery.normal) | Tur 17 ankommer med sild og godkendt aftale. | Forsøg losning hos køberen. | Én kvittering for tur 17. |
| [Modprøve](../gdd-graph.md#gdd-node-scenario.delivery.control) | Tur 17 ankommer med sild og godkendt aftale. Ændr forsøget. Tur 17 er allerede losset. | Forsøg losning hos køberen. | Intet nyt bevis, heller ikke ved ny besked-id. |

**Fejl der skal fanges** — Sammenhold resultatet for én virkelig levering med hvert scenarie. Modprøven skal opdage følgende ændring. Brug beskednummer som ny tur.

[Til kapitlerne](#handlinger-og-modprøver)

### Køberens betaling

[`action.export`](../gdd-graph.md#gdd-node-action.export) · [Krav](../gdd-graph.md#gdd-node-rule.export) · Arbejde og økonomi · Prøver `export.1` til `export.4`

Ved første godkendte salg modtages kun restbeløbet og eventuel godkendt handelsbonus. Et anløb uden salg giver nul.

**Forudsætning** — Turen tilhører en bestemt kamp, afsender og modtager. Afregn kun med det låste tur-id.

**Afhænger af** — [Én virkelig levering](../gdd-graph.md#gdd-node-action.delivery)

| Prøve | Før | Handling | Forventet resultat |
| --- | --- | --- | --- |
| [Almindelig](../gdd-graph.md#gdd-node-scenario.export.normal) | Direkte salg til seks, to allerede i told, ingen bonus. | Afslut leverancen. | Fire til sælgeren. |
| [Modprøve](../gdd-graph.md#gdd-node-scenario.export.control) | Direkte salg til seks, to allerede i told, ingen bonus. Ændr forsøget. Skibet returnerer usolgt. | Afslut leverancen. | Ingen indtægt. |

**Fejl der skal fanges** — Sammenhold resultatet for køberens betaling med hvert scenarie. Modprøven skal opdage følgende ændring. Godskriv seks efter tidligere betaling af to.

[Til kapitlerne](#handlinger-og-modprøver)

### Fordeling ved toldstedet

[`action.settle`](../gdd-graph.md#gdd-node-action.settle) · [Krav](../gdd-graph.md#gdd-node-rule.settle) · Arbejde og økonomi · Prøver `settle.1` til `settle.5`

Brug ejer efter eventuelt skift. Tag to af seks på første direkte toldpligtige rejse. Egen, fri eller afregnet passage får ingen ny hævning.

**Forudsætning** — Turen tilhører en bestemt kamp, afsender og modtager. Afregn kun med det låste tur-id.

**Afhænger af** — [Erobring af byer](../gdd-graph.md#gdd-node-action.capture) · [Øresundstold](../gdd-graph.md#gdd-node-action.toll)

| Prøve | Før | Handling | Forventet resultat |
| --- | --- | --- | --- |
| [Almindelig](../gdd-graph.md#gdd-node-scenario.settle.normal) | B overtager fra A ved passage 17, en tredjepart sælger til seks. | Fordel værdien af en ny passage. | B får to, A får nul og sælger har fire til gode. |
| [Modprøve](../gdd-graph.md#gdd-node-scenario.settle.control) | B overtager fra A ved passage 17, en tredjepart sælger til seks. Ændr forsøget. Genmodtag tur 17 efter næste ejerskifte. | Fordel værdien af en ny passage. | Ingen ny debitering, tidligere tilgodehavende uændret. |
| [Samtidig](../gdd-graph.md#gdd-node-scenario.settle.simultaneous) | Helsingør skifter fra 1 til 2 i intervallet med handelspassage 17. | Afregn med en tredje spiller som købmand. | Ejer 2 får to af seks, ingen anden ejer krediteres. |

**Fejl der skal fanges** — Sammenhold resultatet for fordeling ved toldstedet med hvert scenarie. Modprøven skal opdage følgende ændring. Fordel efter gårsdagens ejer eller betal to gange.

[Til kapitlerne](#handlinger-og-modprøver)

### Lejet afsenderleje

[`action.port-lease`](../gdd-graph.md#gdd-node-action.port-lease) · [Krav](../gdd-graph.md#gdd-node-rule.port-lease) · Arbejde og økonomi · Prøver `port-lease.1` til `port-lease.3`

På en udpeget eksportkontrakt tillades én afgang for én sølv fra en neutral eller aftalt fremmed havn. Kræv åben kaj.

**Forudsætning** — Turen tilhører en bestemt kamp, afsender og modtager. Afregn kun med det låste tur-id.

**Afhænger af** — [Åben eller spærret kyst](../gdd-graph.md#gdd-node-action.blockade) · [Tilbud, fred og alliance](../gdd-graph.md#gdd-node-action.treaty)

| Prøve | Før | Handling | Forventet resultat |
| --- | --- | --- | --- |
| [Almindelig](../gdd-graph.md#gdd-node-scenario.port-lease.normal) | En sølv, neutral åben Aarhus og aftalt vej til Fredericia. | Brug lejet afsenderleje. | Afgang koster én. |
| [Modprøve](../gdd-graph.md#gdd-node-scenario.port-lease.control) | En sølv, neutral åben Aarhus og aftalt vej til Fredericia. Ændr forsøget. Kysten er blokeret. | Brug lejet afsenderleje. | Ingen afgang eller betaling. |

**Fejl der skal fanges** — Sammenhold resultatet for lejet afsenderleje med hvert scenarie. Modprøven skal opdage følgende ændring. Betal leje ved et afvist forsøg.

[Til kapitlerne](#handlinger-og-modprøver)

### Forsyning ad land

[`action.courier`](../gdd-graph.md#gdd-node-action.courier) · [Krav](../gdd-graph.md#gdd-node-rule.courier) · Arbejde og økonomi · Prøver `courier.1` til `courier.2`

Reservér én madportion eller én øl ved afgang og aflevér kun én gang ved det aftalte sted. Død mister lasten.

**Forudsætning** — Turen tilhører en bestemt kamp, afsender og modtager. Afregn kun med det låste tur-id.

**Afhænger af** — [Ruter og fart](../gdd-graph.md#gdd-node-action.waypoint)

| Prøve | Før | Handling | Forventet resultat |
| --- | --- | --- | --- |
| [Almindelig](../gdd-graph.md#gdd-node-scenario.courier.normal) | En fodsoldat er betalt med fire mad til torvet og når frem. | Prøv aflevering. | Præcis én portion. |
| [Modprøve](../gdd-graph.md#gdd-node-scenario.courier.control) | En fodsoldat er betalt med fire mad til torvet og når frem. Ændr forsøget. Soldaten falder før ankomst. | Prøv aflevering. | Ingen mad frem og ingen tilbagebetaling. |

**Fejl der skal fanges** — Sammenhold resultatet for forsyning ad land med hvert scenarie. Modprøven skal opdage følgende ændring. Giv samme mad til hæren og byen.

[Til kapitlerne](#handlinger-og-modprøver)

## 10 · Torv, forsyning og ejerskab

### Erobring af byer

[`action.capture`](../gdd-graph.md#gdd-node-action.capture) · [Krav](../gdd-graph.md#gdd-node-rule.capture) · Danmarkskort og kontrol · Prøver `capture.1` til `capture.3`

Kun et opfyldt erobringskrav kan overføre kontrollen. Den valgte by har højst én ejer efter afgørelsen.

Returnér udfordreren som ny ejer ved opfyldt krav. I alle andre tilfælde beholdes den tidligere ejer, også når byen er neutral.

**Forudsætning** — Der behandles én by og én udfordrer. Scenariet har allerede vurderet erobringskravet. Udfordrer og opfyldt krav kommer fra action.siege ved 45. Brug tidligere ejer ved manglende overtagelse.

**Afhænger af** — [Besættelsesuret](../gdd-graph.md#gdd-node-action.siege)

| Prøve | Før | Handling | Forventet resultat |
| --- | --- | --- | --- |
| [Almindelig](../gdd-graph.md#gdd-node-scenario.capture.normal) | Helsingør tilhører A. B opfylder scenariets krav. | Afgør ejerskabet. | B står som eneste ejer af Helsingør. |
| [Modprøve](../gdd-graph.md#gdd-node-scenario.capture.control) | B nærmer sig en by, men erobringskravet er ikke opfyldt. | Afgør ejerskabet. | A beholder byen. |

**Fejl der skal fanges** — Afprøv begge scenarier. Indfør denne fejl i en kopi og forvent afvisning. Skift ejer ved første kontakt selv om kravet ikke er opfyldt.

[Til kapitlerne](#handlinger-og-modprøver)

### Mad ved torvet

[`action.supply`](../gdd-graph.md#gdd-node-action.supply) · [Krav](../gdd-graph.md#gdd-node-rule.supply) · Danmarkskort og kontrol · Prøver `supply.1` til `supply.3`

En betalt portion på fire giver 60 sekunder ved overlevende egne fodfolk. Afvis hele portionen over lagergrænsen 120.

**Forudsætning** — Overlevende fodfolk er optalt inden for torvets radius efter kamp. Tiden betegner optjente hele sekunder.

**Afhænger af** — [Én virkelig levering](../gdd-graph.md#gdd-node-action.delivery)

| Prøve | Før | Handling | Forventet resultat |
| --- | --- | --- | --- |
| [Almindelig](../gdd-graph.md#gdd-node-scenario.supply.normal) | Der resterer 60 og der kommer én betalt portion. | Los før forbruget. | 120 sekunder til rådighed før intervallet. |
| [Modprøve](../gdd-graph.md#gdd-node-scenario.supply.control) | Der resterer 60 og der kommer én betalt portion. Ændr forsøget. Der resterer 61. | Los før forbruget. | Behold 61 og lad lasten blive om bord. |

**Fejl der skal fanges** — Sammenhold resultatet for mad ved torvet med hvert scenarie. Modprøven skal opdage følgende ændring. Fjern lasten ved delvis plads.

[Til kapitlerne](#handlinger-og-modprøver)

### Flertal af fodfolk

[`action.majority`](../gdd-graph.md#gdd-node-action.majority) · [Krav](../gdd-graph.md#gdd-node-rule.majority) · Danmarkskort og kontrol · Prøver `majority.1` til `majority.4`

Kræv faldet værn og flere berettigede fodfolk på stedet end alle andre tilsammen. Andre typer holdes ude.

**Forudsætning** — Overlevende fodfolk er optalt inden for torvets radius efter kamp. Tiden betegner optjente hele sekunder.

**Afhænger af** — [Samtidig skade og dødsfald](../gdd-graph.md#gdd-node-action.volley)

| Prøve | Før | Handling | Forventet resultat |
| --- | --- | --- | --- |
| [Almindelig](../gdd-graph.md#gdd-node-scenario.majority.normal) | Tre angribere, én vagt og én neutral, intet værn. | Vurdér udfordreren. | Tre er større end to. |
| [Modprøve](../gdd-graph.md#gdd-node-scenario.majority.control) | Tre angribere, én vagt og én neutral, intet værn. Ændr forsøget. Der er to angribere og to andre. | Vurdér udfordreren. | Ingen udfordrer selv med et skib i havnen. |

**Fejl der skal fanges** — Sammenhold resultatet for flertal af fodfolk med hvert scenarie. Modprøven skal opdage følgende ændring. Regn lighed for nok eller medtag skibe.

[Til kapitlerne](#handlinger-og-modprøver)

### Besættelsesuret

[`action.siege`](../gdd-graph.md#gdd-node-action.siege) · [Krav](../gdd-graph.md#gdd-node-rule.siege) · Danmarkskort og kontrol · Prøver `siege.1` til `siege.5`

Start ved nul ved ny udfordrer, nulstil ved tabt flertal og pausér kun ved sult. Højst ét sekund pr. trin. Overfør ved 45.

**Forudsætning** — Overlevende fodfolk er optalt inden for torvets radius efter kamp. Tiden betegner optjente hele sekunder.

**Afhænger af** — [Flertal af fodfolk](../gdd-graph.md#gdd-node-action.majority) · [Mad ved torvet](../gdd-graph.md#gdd-node-action.supply)

| Prøve | Før | Handling | Forventet resultat |
| --- | --- | --- | --- |
| [Almindelig](../gdd-graph.md#gdd-node-scenario.siege.normal) | Samme udfordrer har 44, ét madsekund tilbage og overtal. | Afslut besættelsestrinet. | Overdrag og ryd ur og rest. |
| [Modprøve](../gdd-graph.md#gdd-node-scenario.siege.control) | Samme udfordrer har 44, ét madsekund tilbage og overtal. Ændr forsøget. Forsvareren opnår lige styrke i dette trin. | Afslut besættelsestrinet. | Nul tid og ingen overdragelse. |
| [Samtidig](../gdd-graph.md#gdd-node-scenario.siege.simultaneous) | En forsvarer ankommer ved 44 med ét sekund mad tilbage og skaber lige styrke. | Opdatér før overtagelsen. | Uret nulstilles uden ændring af ejer. |

**Fejl der skal fanges** — Sammenhold resultatet for besættelsesuret med hvert scenarie. Modprøven skal opdage følgende ændring. Behandl tab af overtal som pause.

[Til kapitlerne](#handlinger-og-modprøver)

### Standsning og genforsyning

[`action.pause-siege`](../gdd-graph.md#gdd-node-action.pause-siege) · [Krav](../gdd-graph.md#gdd-node-rule.pause-siege) · Danmarkskort og kontrol · Prøver `pause-siege.1` til `pause-siege.4`

Ved uændret overtal optjenes kun forsynede sekunder. En ny sending kan fortsætte fra den bevarede tid.

**Forudsætning** — Overlevende fodfolk er optalt inden for torvets radius efter kamp. Tiden betegner optjente hele sekunder.

**Afhænger af** — [Besættelsesuret](../gdd-graph.md#gdd-node-action.siege)

| Prøve | Før | Handling | Forventet resultat |
| --- | --- | --- | --- |
| [Almindelig](../gdd-graph.md#gdd-node-scenario.pause-siege.normal) | Nul på uret og ti sekunders mad til 20 uforstyrrede sekunder. | Beregn det sammenhængende forløb. | Ti optjent og 35 tilbage. |
| [Modprøve](../gdd-graph.md#gdd-node-scenario.pause-siege.control) | Nul på uret og ti sekunders mad til 20 uforstyrrede sekunder. Ændr forsøget. Ingen mad før første sekund. | Beregn det sammenhængende forløb. | Nul optjent trods 20 sekunders overtal. |

**Fejl der skal fanges** — Sammenhold resultatet for standsning og genforsyning med hvert scenarie. Modprøven skal opdage følgende ændring. Lad belejringen fortsætte uden mad.

[Til kapitlerne](#handlinger-og-modprøver)

### Overtagelse af anlæg

[`action.transfer`](../gdd-graph.md#gdd-node-action.transfer) · [Krav](../gdd-graph.md#gdd-node-rule.transfer) · Danmarkskort og kontrol · Prøver `transfer.1` til `transfer.2`

Overdrag først efter fuldt ur. Ryd gamle produktionsjob og rester. Stemmer overføres aldrig med byen.

**Forudsætning** — Overlevende fodfolk er optalt inden for torvets radius efter kamp. Tiden betegner optjente hele sekunder.

**Afhænger af** — [Erobring af byer](../gdd-graph.md#gdd-node-action.capture) · [Besættelsesuret](../gdd-graph.md#gdd-node-action.siege)

| Prøve | Før | Handling | Forventet resultat |
| --- | --- | --- | --- |
| [Almindelig](../gdd-graph.md#gdd-node-scenario.transfer.normal) | A har to betalte bygninger i kø, B er ny lovlig ejer. | Afslut byskiftet. | To job bortfalder og B får nul stemmer automatisk. |
| [Modprøve](../gdd-graph.md#gdd-node-scenario.transfer.control) | A har to betalte bygninger i kø, B er ny lovlig ejer. Ændr forsøget. B har kun 44 af 45 og kravet er falsk. | Afslut byskiftet. | Ingen ny ejer eller mistede job. |

**Fejl der skal fanges** — Sammenhold resultatet for overtagelse af anlæg med hvert scenarie. Modprøven skal opdage følgende ændring. Overfør en automatisk stemme.

[Til kapitlerne](#handlinger-og-modprøver)

## 11 · Forskning, projekter og tidsaldre

### Teknologisk udvikling

[`action.age`](../gdd-graph.md#gdd-node-action.age) · [Krav](../gdd-graph.md#gdd-node-rule.age) · Spillets forløb · Prøver `age.1` til `age.3`

Et godkendt fremskridt går én tidsalder frem indtil renæssancen. Herskerens identitet ændrer ikke rækkefølgen.

Bliv i perioden uden et godkendt fremskridt. Gå ellers én plads frem, dog aldrig forbi renæssancen. Ignorér herskerens historiske periode.

**Forudsætning** — Prøven bruger oplæggets fire tidsaldre i den angivne rækkefølge og højst ét fremskridt pr. trin.

| Prøve | Før | Handling | Forventet resultat |
| --- | --- | --- | --- |
| [Almindelig](../gdd-graph.md#gdd-node-scenario.age.normal) | Christian 4. er i en prøve startet i vikingetiden. | Godkend et fremskridt. | Næste trin er tidlig middelalder. |
| [Grænse](../gdd-graph.md#gdd-node-scenario.age.control) | Renæssancen er nået. | Godkend endnu et fremskridt. | Perioden forbliver renæssancen. |

**Fejl der skal fanges** — Afprøv begge scenarier. Indfør denne fejl i en kopi og forvent afvisning. Spring over en periode baseret på herskerens navn eller begynd forfra efter sidste periode.

[Til kapitlerne](#handlinger-og-modprøver)

### Valg af forskning

[`action.research`](../gdd-graph.md#gdd-node-action.research) · [Krav](../gdd-graph.md#gdd-node-rule.research) · Spillets forløb · Prøver `research.1` til `research.4`

En ny opgave kræver samtlige betingelser og en teknologi, der hverken er færdig eller i kø.

Kræv opfyldte betingelser, betaling og plads. Afvis en teknologi, der findes i køen eller allerede er gennemført.

**Forudsætning** — Forskningsvalget er en engangsteknologi. Pris, tidsalder og nødvendige bygninger er vurderet i samme trin.

| Prøve | Før | Handling | Forventet resultat |
| --- | --- | --- | --- |
| [Almindelig](../gdd-graph.md#gdd-node-scenario.research.normal) | Et værft er ledigt. Den foreslåede forbedring af skibsbyggeri er tilgængelig og kan betales. | Vælg forbedringen. | Én ny opgave kan starte. |
| [Modprøve](../gdd-graph.md#gdd-node-scenario.research.control) | Forbedringen står nu i en anden kø, og der er stadig råd. | Vælg den igen. | Der er ikke adgang til en ekstra opgave. |

**Fejl der skal fanges** — Afprøv begge scenarier. Indfør denne fejl i en kopi og forvent afvisning. Se kun på gennemført forskning og ignorér opgaver i andre køer.

[Til kapitlerne](#handlinger-og-modprøver)

### Adskil point og fremskridt

[`action.progress`](../gdd-graph.md#gdd-node-action.progress) · [Krav](../gdd-graph.md#gdd-node-rule.progress) · Spillets forløb · Prøver `progress.1` til `progress.4`

To ellers ens situationer giver samme adgang uanset point. Kun opfyldte krav, betaling og færdiggørelse tilsammen giver fremskridt.

Kontrollér de aftalte krav, gennemført betaling og færdiggørelse. Se bort fra pointtallet.

**Forudsætning** — Prøven gælder kun et ordinært aldersskift uden kampagnescript. Den mulige magtindikator er informativ. Krav og fuld betaling er kontrolleret ved bestilling. Afslutning kræver 45 aktive rådssekunder.

**Afhænger af** — [To grene og betaling](../gdd-graph.md#gdd-node-action.advance) · [Teknologisk udvikling](../gdd-graph.md#gdd-node-action.age)

| Prøve | Før | Handling | Forventet resultat |
| --- | --- | --- | --- |
| [Almindelig](../gdd-graph.md#gdd-node-scenario.progress.normal) | To spillere har hver gennemført samme betalte aldersskift og opfylder alle krav. | Giv dem forskellige pointtal. | Begge går videre. |
| [Modprøve](../gdd-graph.md#gdd-node-scenario.progress.control) | Betaling mangler og pointtallet er meget højt. | Afgør aldersskiftet. | Spilleren bliver i sin tidsalder. |

**Fejl der skal fanges** — Afprøv begge scenarier. Indfør denne fejl i en kopi og forvent afvisning. Lad militærscore alene udløse et aldersskift.

[Til kapitlerne](#handlinger-og-modprøver)

### Lærd og forskningskø

[`action.study`](../gdd-graph.md#gdd-node-action.study) · [Krav](../gdd-graph.md#gdd-node-rule.study) · Spillets forløb · Prøver `study.1` til `study.4`

Reservér én lærd og fuld pris ved gyldig bestilling. Højst én pr. by og to i landet, én i prøverne.

**Forudsætning** — Brug den valgte spillers aktive by, alder og forskningshistorik. En færdiggjort teknologi kan ikke bestilles igen.

**Afhænger af** — [Konkurrence om sidste plads](../gdd-graph.md#gdd-node-action.priority) · [Valg af forskning](../gdd-graph.md#gdd-node-action.research)

| Prøve | Før | Handling | Forventet resultat |
| --- | --- | --- | --- |
| [Almindelig](../gdd-graph.md#gdd-node-scenario.study.normal) | Søkort ved første havn med præcis 20 sølv, ledig lærd. | Start projektet. | Én aktiv opgave og nul sølv. |
| [Modprøve](../gdd-graph.md#gdd-node-scenario.study.control) | Søkort ved første havn med præcis 20 sølv, ledig lærd. Ændr forsøget. Anden by har allerede Søkort i gang. | Start projektet. | Ingen ny bestilling trods ledig lærd. |
| [Samtidig](../gdd-graph.md#gdd-node-scenario.study.simultaneous) | To byer har hver en lærd og tilsammen 40 sølv. | Bestil Søkort to steder samtidig. | Én reservation og 20 sølv tilbage. |

**Fejl der skal fanges** — Sammenhold resultatet for lærd og forskningskø med hvert scenarie. Modprøven skal opdage følgende ændring. Kontrollér kun den lokale kø.

[Til kapitlerne](#handlinger-og-modprøver)

### Første sikre levering

[`action.breakthrough`](../gdd-graph.md#gdd-node-action.breakthrough) · [Krav](../gdd-graph.md#gdd-node-rule.breakthrough) · Spillets forløb · Prøver `breakthrough.1` til `breakthrough.6`

Giv én gang 15 til L1 op til 60. Gem retten, hvis projektet ikke arbejder endnu. Senere ture kan ikke gentage fordelen.

**Forudsætning** — Brug den valgte spillers aktive by, alder og forskningshistorik. En færdiggjort teknologi kan ikke bestilles igen.

**Afhænger af** — [Én virkelig levering](../gdd-graph.md#gdd-node-action.delivery)

| Prøve | Før | Handling | Forventet resultat |
| --- | --- | --- | --- |
| [Almindelig](../gdd-graph.md#gdd-node-scenario.breakthrough.normal) | 20 arbejde på Søkort og første gyldige levering 17. | Tilskriv leveringens fordel uden et nyt arbejdssekund. | 35 og brugt ret. |
| [Modprøve](../gdd-graph.md#gdd-node-scenario.breakthrough.control) | 20 arbejde på Søkort og første gyldige levering 17. Ændr forsøget. Prøv først en dublet af 17 og så en ny tur 18 efter tilskrivning. | Tilskriv leveringens fordel uden et nyt arbejdssekund. | Begge aflæsninger bliver 35. |
| [Samtidig](../gdd-graph.md#gdd-node-scenario.breakthrough.simultaneous) | To forskellige gyldige leveringer finder sted ved 20 aktive arbejdssekunder. | Bogfør begge genveje uden nyt arbejde. | Samlet fremskridt er 35. |

**Fejl der skal fanges** — Sammenhold resultatet for første sikre levering med hvert scenarie. Modprøven skal opdage følgende ændring. Giv en bonus pr. tur i stedet for pr. rige.

[Til kapitlerne](#handlinger-og-modprøver)

### Pause og genoptagelse

[`action.scholar`](../gdd-graph.md#gdd-node-action.scholar) · [Krav](../gdd-graph.md#gdd-node-rule.scholar) · Spillets forløb · Prøver `scholar.1` til `scholar.4`

Tilskriv kun aktive arbejdssekunder og én gemt ret op til projektets pris i tid. Bevar resten ved afbrydelse.

**Forudsætning** — Brug den valgte spillers aktive by, alder og forskningshistorik. En færdiggjort teknologi kan ikke bestilles igen.

**Afhænger af** — [Første sikre levering](../gdd-graph.md#gdd-node-action.breakthrough) · [Lærd og forskningskø](../gdd-graph.md#gdd-node-action.study)

| Prøve | Før | Handling | Forventet resultat |
| --- | --- | --- | --- |
| [Almindelig](../gdd-graph.md#gdd-node-scenario.scholar.normal) | Projektet har 55 af 60, en gemt fordel på 15 og en lærd ved havnen. | Genoptag arbejdet. | Færdig ved 60 uden overførsel. |
| [Modprøve](../gdd-graph.md#gdd-node-scenario.scholar.control) | Projektet har 55 af 60, en gemt fordel på 15 og en lærd ved havnen. Ændr forsøget. Havnen er tabt og arbejdet pauset. | Genoptag arbejdet. | Stadig 55, fordelen er gemt. |

**Fejl der skal fanges** — Sammenhold resultatet for pause og genoptagelse med hvert scenarie. Modprøven skal opdage følgende ændring. Nulstil ved tab af bygning eller overfør de ti overskydende.

[Til kapitlerne](#handlinger-og-modprøver)

### To grene og betaling

[`action.advance`](../gdd-graph.md#gdd-node-action.advance) · [Krav](../gdd-graph.md#gdd-node-rule.advance) · Spillets forløb · Prøver `advance.1` til `advance.6`

Kræv to forskellige færdige grene i den aktuelle alder, ledigt råd og hele den særskilte pris. Afvis efter IV.

**Forudsætning** — Brug den valgte spillers aktive by, alder og forskningshistorik. En færdiggjort teknologi kan ikke bestilles igen.

**Afhænger af** — [Pause og genoptagelse](../gdd-graph.md#gdd-node-action.scholar)

| Prøve | Før | Handling | Forventet resultat |
| --- | --- | --- | --- |
| [Almindelig](../gdd-graph.md#gdd-node-scenario.advance.normal) | K1 og T1 færdige, 60 mad og 20 sølv ved rådet. | Bestil overgang fra I. | Begge beløb bruges og uret starter på nul. |
| [Modprøve](../gdd-graph.md#gdd-node-scenario.advance.control) | K1 og T1 færdige, 60 mad og 20 sølv ved rådet. Ændr forsøget. K1 optræder to gange og T1 mangler. | Bestil overgang fra I. | Afvis uden betaling. |

**Fejl der skal fanges** — Sammenhold resultatet for to grene og betaling med hvert scenarie. Modprøven skal opdage følgende ændring. Tæl gentagne eller gamle projekter.

[Til kapitlerne](#handlinger-og-modprøver)

### Rådets tidskrav

[`action.council`](../gdd-graph.md#gdd-node-action.council) · [Krav](../gdd-graph.md#gdd-node-rule.council) · Spillets forløb · Prøver `council.1` til `council.3`

Højst ét trin efter 45 aktive betalte sekunder. Et tabt råd bevarer tid uden ny betaling.

**Forudsætning** — Brug den valgte spillers aktive by, alder og forskningshistorik. En færdiggjort teknologi kan ikke bestilles igen.

**Afhænger af** — [To grene og betaling](../gdd-graph.md#gdd-node-action.advance) · [Teknologisk udvikling](../gdd-graph.md#gdd-node-action.age) · [Adskil point og fremskridt](../gdd-graph.md#gdd-node-action.progress)

| Prøve | Før | Handling | Forventet resultat |
| --- | --- | --- | --- |
| [Almindelig](../gdd-graph.md#gdd-node-scenario.council.normal) | Alder II, betalt og 44 sekunder, rådet virker. | Behandl ét sekund. | Alder III med nyt ur nul. |
| [Modprøve](../gdd-graph.md#gdd-node-scenario.council.control) | Alder II, betalt og 44 sekunder, rådet virker. Ændr forsøget. Intet fungerende råd. | Behandl ét sekund. | Alder II med 44 sekunder. |

**Fejl der skal fanges** — Sammenhold resultatet for rådets tidskrav med hvert scenarie. Modprøven skal opdage følgende ændring. Skift ved bestilling frem for færdiggørelse.

[Til kapitlerne](#handlinger-og-modprøver)

### K1 · Bavner

[`action.project-k1`](../gdd-graph.md#gdd-node-action.project-k1) · [Krav](../gdd-graph.md#gdd-node-rule.project-k1) · Danmarkskort og kontrol · Prøver `project-k1.1` til `project-k1.3`

Første synlige fjendtlige landgang pr. tur giver nærmeste egen by en stedfæstet alarm i 10 sekunder. Skjult landgang giver ingen alarm.

**Forudsætning** — Brug den valgte spillers aktive by, alder og forskningshistorik. En færdiggjort teknologi kan ikke bestilles igen. Virkning kræver afsluttet K1. Anlæg ved forskning er tårn eller havn.

**Afhænger af** — [Pause og genoptagelse](../gdd-graph.md#gdd-node-action.scholar) · [Krigståge](../gdd-graph.md#gdd-node-action.visibility)

| Prøve | Før | Handling | Forventet resultat |
| --- | --- | --- | --- |
| [Almindelig](../gdd-graph.md#gdd-node-scenario.project-k1.normal) | En fjende lander inden for syn for første gang på tur 5. | Brug Bavner efter færdiggørelse. | Ét varsel på ti sekunder. |
| [Modprøve](../gdd-graph.md#gdd-node-scenario.project-k1.control) | En fjende lander inden for syn for første gang på tur 5. Ændr forsøget. Landgangen ligger uden for syn. | Brug Bavner efter færdiggørelse. | Ingen besked, ingen afsløring. |
| [Før forskning](../gdd-graph.md#gdd-node-scenario.project-k1.locked) | En fjende lander inden for syn for første gang på tur 5. Projektet er endnu ikke færdigt. | Anmod om den særlige virkning for K1. | Blokér særvirkningen uden at ændre grundreglen eller trække en ny pris. |

**Fejl der skal fanges** — Sammenhold resultatet for k1 · bavner med hvert scenarie. Modprøven skal opdage følgende ændring. Gør virkningen tilgængelig før færdiggørelse af K1.

[Til kapitlerne](#handlinger-og-modprøver)

### T1 · Ledingsliste

[`action.project-t1`](../gdd-graph.md#gdd-node-action.project-t1) · [Krav](../gdd-graph.md#gdd-node-rule.project-t1) · Arbejde og økonomi · Prøver `project-t1.1` til `project-t1.3`

Vælg en hel gårdgruppe i én by og indkald eller hjemsend alle dens egnede medlemmer med én ordre. Vis forskellen i næste høst før klik. Ingen ekstra mennesker.

**Forudsætning** — Brug den valgte spillers aktive by, alder og forskningshistorik. En færdiggjort teknologi kan ikke bestilles igen. Virkning kræver afsluttet T1. Anlæg ved forskning er gård.

**Afhænger af** — [Ledingen](../gdd-graph.md#gdd-node-action.levy) · [Pause og genoptagelse](../gdd-graph.md#gdd-node-action.scholar)

| Prøve | Før | Handling | Forventet resultat |
| --- | --- | --- | --- |
| [Almindelig](../gdd-graph.md#gdd-node-scenario.project-t1.normal) | Tre egnede på gårde i én by og én på rejse. | Brug Ledingsliste efter færdiggørelse. | Tre vælges, næste høst reduceres med seks. |
| [Modprøve](../gdd-graph.md#gdd-node-scenario.project-t1.control) | Tre egnede på gårde i én by og én på rejse. Ændr forsøget. Den fjerde er på vej hjem. | Brug Ledingsliste efter færdiggørelse. | Den fjerde indkaldes ikke og giver ingen høst. |
| [Før forskning](../gdd-graph.md#gdd-node-scenario.project-t1.locked) | Tre egnede på gårde i én by og én på rejse. Projektet er endnu ikke færdigt. | Anmod om den særlige virkning for T1. | Blokér særvirkningen uden at ændre grundreglen eller trække en ny pris. |

**Fejl der skal fanges** — Sammenhold resultatet for t1 · ledingsliste med hvert scenarie. Modprøven skal opdage følgende ændring. Gør virkningen tilgængelig før færdiggørelse af T1.

[Til kapitlerne](#handlinger-og-modprøver)

### S1 · Færgeleje

[`action.project-s1`](../gdd-graph.md#gdd-node-action.project-s1) · [Krav](../gdd-graph.md#gdd-node-rule.project-s1) · Danmarkskort og kontrol · Prøver `project-s1.1` til `project-s1.3`

Aktivér én gentagen rute pr. færge mellem to navngivne havne. Uden projekt kræves ny afgang hver gang.

**Forudsætning** — Brug den valgte spillers aktive by, alder og forskningshistorik. En færdiggjort teknologi kan ikke bestilles igen. Virkning kræver afsluttet S1. Anlæg ved forskning er havn.

**Afhænger af** — [Pause og genoptagelse](../gdd-graph.md#gdd-node-action.scholar) · [Afgang, ventetid og skibstab](../gdd-graph.md#gdd-node-action.voyage)

| Prøve | Før | Handling | Forventet resultat |
| --- | --- | --- | --- |
| [Almindelig](../gdd-graph.md#gdd-node-scenario.project-s1.normal) | Færgen er hjemme, last er klar og ruten er åben. | Brug Færgeleje efter færdiggørelse. | Ny tur med nyt id. |
| [Modprøve](../gdd-graph.md#gdd-node-scenario.project-s1.control) | Færgen er hjemme, last er klar og ruten er åben. Ændr forsøget. Lasten mangler én sild. | Brug Færgeleje efter færdiggørelse. | Vent uden delvis betaling. |
| [Før forskning](../gdd-graph.md#gdd-node-scenario.project-s1.locked) | Færgen er hjemme, last er klar og ruten er åben. Projektet er endnu ikke færdigt. | Anmod om den særlige virkning for S1. | Blokér særvirkningen uden at ændre grundreglen eller trække en ny pris. |

**Fejl der skal fanges** — Sammenhold resultatet for s1 · færgeleje med hvert scenarie. Modprøven skal opdage følgende ændring. Gør virkningen tilgængelig før færdiggørelse af S1.

[Til kapitlerne](#handlinger-og-modprøver)

### L1 · Søkort

[`action.project-l1`](../gdd-graph.md#gdd-node-action.project-l1) · [Krav](../gdd-graph.md#gdd-node-rule.project-l1) · Danmarkskort og kontrol · Prøver `project-l1.1` til `project-l1.3`

Vis forventet ankomst som oprundet resterende vejlængde delt med fart, og markér kendte hindringer. Ingen fartgevinst eller afsløring af skjulte styrker.

**Forudsætning** — Brug den valgte spillers aktive by, alder og forskningshistorik. En færdiggjort teknologi kan ikke bestilles igen. Virkning kræver afsluttet L1. Anlæg ved forskning er havn.

**Afhænger af** — [Pause og genoptagelse](../gdd-graph.md#gdd-node-action.scholar) · [Ruter og fart](../gdd-graph.md#gdd-node-action.waypoint)

| Prøve | Før | Handling | Forventet resultat |
| --- | --- | --- | --- |
| [Almindelig](../gdd-graph.md#gdd-node-scenario.project-l1.normal) | En kendt åben rute har 11 tilbage, fart to. | Brug Søkort efter færdiggørelse. | Vis seks sekunder. |
| [Modprøve](../gdd-graph.md#gdd-node-scenario.project-l1.control) | En kendt åben rute har 11 tilbage, fart to. Ændr forsøget. Et fjendtligt skib er uset på ruten. | Brug Søkort efter færdiggørelse. | Tiden er stadig seks og skibet afsløres ikke. |
| [Før forskning](../gdd-graph.md#gdd-node-scenario.project-l1.locked) | En kendt åben rute har 11 tilbage, fart to. Projektet er endnu ikke færdigt. | Anmod om den særlige virkning for L1. | Blokér særvirkningen uden at ændre grundreglen eller trække en ny pris. |

**Fejl der skal fanges** — Sammenhold resultatet for l1 · søkort med hvert scenarie. Modprøven skal opdage følgende ændring. Gør virkningen tilgængelig før færdiggørelse af L1.

[Til kapitlerne](#handlinger-og-modprøver)

### K2 · Vagtplan

[`action.project-k2`](../gdd-graph.md#gdd-node-action.project-k2) · [Krav](../gdd-graph.md#gdd-node-rule.project-k2) · Danmarkskort og kontrol · Prøver `project-k2.1` til `project-k2.3`

Send en afløser til én besat garnisonsplads. Den gamle vagt frigives først, når den nye når frem. Aflys ved tab af bygning.

**Forudsætning** — Brug den valgte spillers aktive by, alder og forskningshistorik. En færdiggjort teknologi kan ikke bestilles igen. Virkning kræver afsluttet K2. Anlæg ved forskning er vagtstue.

**Afhænger af** — [Pause og genoptagelse](../gdd-graph.md#gdd-node-action.scholar) · [Ruter og fart](../gdd-graph.md#gdd-node-action.waypoint)

| Prøve | Før | Handling | Forventet resultat |
| --- | --- | --- | --- |
| [Almindelig](../gdd-graph.md#gdd-node-scenario.project-k2.normal) | En afløser ankommer til egen besat plads. | Brug Vagtplan efter færdiggørelse. | Den tidligere vagt kan forlade sin post. |
| [Modprøve](../gdd-graph.md#gdd-node-scenario.project-k2.control) | En afløser ankommer til egen besat plads. Ændr forsøget. Afløseren er stadig på vej. | Brug Vagtplan efter færdiggørelse. | Behold den oprindelige vagt. |
| [Før forskning](../gdd-graph.md#gdd-node-scenario.project-k2.locked) | En afløser ankommer til egen besat plads. Projektet er endnu ikke færdigt. | Anmod om den særlige virkning for K2. | Blokér særvirkningen uden at ændre grundreglen eller trække en ny pris. |

**Fejl der skal fanges** — Sammenhold resultatet for k2 · vagtplan med hvert scenarie. Modprøven skal opdage følgende ændring. Gør virkningen tilgængelig før færdiggørelse af K2.

[Til kapitlerne](#handlinger-og-modprøver)

### T2 · Tingfred

[`action.project-t2`](../gdd-graph.md#gdd-node-action.project-t2) · [Krav](../gdd-graph.md#gdd-node-rule.project-t2) · Spillets forløb · Prøver `project-t2.1` til `project-t2.3`

Med modtagerens accept forlænges ét endnu åbent hjælpeløfte med 30 sekunder én gang. Kan ikke genoplive et udløbet løfte.

**Forudsætning** — Brug den valgte spillers aktive by, alder og forskningshistorik. En færdiggjort teknologi kan ikke bestilles igen. Virkning kræver afsluttet T2. Anlæg ved forskning er langhus.

**Afhænger af** — [Pause og genoptagelse](../gdd-graph.md#gdd-node-action.scholar) · [Tilbud, fred og alliance](../gdd-graph.md#gdd-node-action.treaty)

| Prøve | Før | Handling | Forventet resultat |
| --- | --- | --- | --- |
| [Almindelig](../gdd-graph.md#gdd-node-scenario.project-t2.normal) | Åbent og accepteret løfte til 80. | Brug Tingfred efter færdiggørelse. | Frist 110. |
| [Modprøve](../gdd-graph.md#gdd-node-scenario.project-t2.control) | Åbent og accepteret løfte til 80. Ændr forsøget. Der er allerede givet 30 ekstra sekunder. | Brug Tingfred efter færdiggørelse. | Fristen flyttes ikke igen. |
| [Før forskning](../gdd-graph.md#gdd-node-scenario.project-t2.locked) | Åbent og accepteret løfte til 80. Projektet er endnu ikke færdigt. | Anmod om den særlige virkning for T2. | Blokér særvirkningen uden at ændre grundreglen eller trække en ny pris. |

**Fejl der skal fanges** — Sammenhold resultatet for t2 · tingfred med hvert scenarie. Modprøven skal opdage følgende ændring. Gør virkningen tilgængelig før færdiggørelse af T2.

[Til kapitlerne](#handlinger-og-modprøver)

### S2 · Sildemarked

[`action.project-s2`](../gdd-graph.md#gdd-node-action.project-s2) · [Krav](../gdd-graph.md#gdd-node-rule.project-s2) · Arbejde og økonomi · Prøver `project-s2.1` til `project-s2.3`

Åbn eksport af 2 sild til en godkendt fremmed køber. Betal først ved gyldig tur efter kapitel 09.

**Forudsætning** — Brug den valgte spillers aktive by, alder og forskningshistorik. En færdiggjort teknologi kan ikke bestilles igen. Virkning kræver afsluttet S2. Anlæg ved forskning er havn.

**Afhænger af** — [Én virkelig levering](../gdd-graph.md#gdd-node-action.delivery) · [Pause og genoptagelse](../gdd-graph.md#gdd-node-action.scholar)

| Prøve | Før | Handling | Forventet resultat |
| --- | --- | --- | --- |
| [Almindelig](../gdd-graph.md#gdd-node-scenario.project-s2.normal) | To sild og en aftalt aftager i anden havn. | Brug Sildemarked efter færdiggørelse. | Eksport kan påbegyndes uden øjeblikkelig betaling. |
| [Modprøve](../gdd-graph.md#gdd-node-scenario.project-s2.control) | To sild og en aftalt aftager i anden havn. Ændr forsøget. Kun én sild er tilgængelig. | Brug Sildemarked efter færdiggørelse. | Ingen eksport eller debitering. |
| [Før forskning](../gdd-graph.md#gdd-node-scenario.project-s2.locked) | To sild og en aftalt aftager i anden havn. Projektet er endnu ikke færdigt. | Anmod om den særlige virkning for S2. | Blokér særvirkningen uden at ændre grundreglen eller trække en ny pris. |

**Fejl der skal fanges** — Sammenhold resultatet for s2 · sildemarked med hvert scenarie. Modprøven skal opdage følgende ændring. Gør virkningen tilgængelig før færdiggørelse af S2.

[Til kapitlerne](#handlinger-og-modprøver)

### L2 · Årbog

[`action.project-l2`](../gdd-graph.md#gdd-node-action.project-l2) · [Krav](../gdd-graph.md#gdd-node-rule.project-l2) · Danmarkskort og kontrol · Prøver `project-l2.1` til `project-l2.3`

Gem seneste observerede handelssejlads ved et bemandet eget tårn i 120 sekunder. Vis tidspunkt og retning uden nutidsposition.

**Forudsætning** — Brug den valgte spillers aktive by, alder og forskningshistorik. En færdiggjort teknologi kan ikke bestilles igen. Virkning kræver afsluttet L2. Anlæg ved forskning er tårn.

**Afhænger af** — [Pause og genoptagelse](../gdd-graph.md#gdd-node-action.scholar) · [Aktuelt syn og gammel markør](../gdd-graph.md#gdd-node-action.sight)

| Prøve | Før | Handling | Forventet resultat |
| --- | --- | --- | --- |
| [Almindelig](../gdd-graph.md#gdd-node-scenario.project-l2.normal) | Bemandet ved observation 10 og nu 129. | Brug Årbog efter færdiggørelse. | Vis historisk tidspunkt og retning. |
| [Modprøve](../gdd-graph.md#gdd-node-scenario.project-l2.control) | Bemandet ved observation 10 og nu 129. Ændr forsøget. Tiden er nu 130. | Brug Årbog efter færdiggørelse. | Slet observationen. |
| [Før forskning](../gdd-graph.md#gdd-node-scenario.project-l2.locked) | Bemandet ved observation 10 og nu 129. Projektet er endnu ikke færdigt. | Anmod om den særlige virkning for L2. | Blokér særvirkningen uden at ændre grundreglen eller trække en ny pris. |

**Fejl der skal fanges** — Sammenhold resultatet for l2 · årbog med hvert scenarie. Modprøven skal opdage følgende ændring. Gør virkningen tilgængelig før færdiggørelse af L2.

[Til kapitlerne](#handlinger-og-modprøver)

### K3 · Borgtjeneste

[`action.project-k3`](../gdd-graph.md#gdd-node-action.project-k3) · [Krav](../gdd-graph.md#gdd-node-rule.project-k3) · Arbejde og økonomi · Prøver `project-k3.1` til `project-k3.3`

Hold én ekstra madportion i reserve ved hver egen borg. Koster 4 mad ved fyldning. Én lokal fodstyrke kan tage den med i stedet for at trække fra lageret.

**Forudsætning** — Brug den valgte spillers aktive by, alder og forskningshistorik. En færdiggjort teknologi kan ikke bestilles igen. Virkning kræver afsluttet K3. Anlæg ved forskning er ridderborg eller slot.

**Afhænger af** — [Pause og genoptagelse](../gdd-graph.md#gdd-node-action.scholar) · [Mad ved torvet](../gdd-graph.md#gdd-node-action.supply)

| Prøve | Før | Handling | Forventet resultat |
| --- | --- | --- | --- |
| [Almindelig](../gdd-graph.md#gdd-node-scenario.project-k3.normal) | En tom borgreserve med fire mad. | Brug Borgtjeneste efter færdiggørelse. | Én reserve og nul mad til fri brug. |
| [Modprøve](../gdd-graph.md#gdd-node-scenario.project-k3.control) | En tom borgreserve med fire mad. Ændr forsøget. Reserven er fuld før ordren. | Brug Borgtjeneste efter færdiggørelse. | Behold de fire mad. |
| [Før forskning](../gdd-graph.md#gdd-node-scenario.project-k3.locked) | En tom borgreserve med fire mad. Projektet er endnu ikke færdigt. | Anmod om den særlige virkning for K3. | Blokér særvirkningen uden at ændre grundreglen eller trække en ny pris. |

**Fejl der skal fanges** — Sammenhold resultatet for k3 · borgtjeneste med hvert scenarie. Modprøven skal opdage følgende ændring. Gør virkningen tilgængelig før færdiggørelse af K3.

[Til kapitlerne](#handlinger-og-modprøver)

### T3 · Købstadsbrev

[`action.project-t3`](../gdd-graph.md#gdd-node-action.project-t3) · [Krav](../gdd-graph.md#gdd-node-rule.project-t3) · Spillets forløb · Prøver `project-t3.1` til `project-t3.3`

Knyt én ledig stemme til en skattegaranti på højst 1 i den pågældende ejede købstad. Udløber ved tab af byen eller første forhøjelse over 1.

**Forudsætning** — Brug den valgte spillers aktive by, alder og forskningshistorik. En færdiggjort teknologi kan ikke bestilles igen. Virkning kræver afsluttet T3. Anlæg ved forskning er købstad.

**Afhænger af** — [Opgave og eksklusiv stemme](../gdd-graph.md#gdd-node-action.mandate) · [Pause og genoptagelse](../gdd-graph.md#gdd-node-action.scholar)

| Prøve | Før | Handling | Forventet resultat |
| --- | --- | --- | --- |
| [Almindelig](../gdd-graph.md#gdd-node-scenario.project-t3.normal) | En egen købstad har ledigt mandat og normal skat. | Brug Købstadsbrev efter færdiggørelse. | Garantien kan sikre byens støtte. |
| [Modprøve](../gdd-graph.md#gdd-node-scenario.project-t3.control) | En egen købstad har ledigt mandat og normal skat. Ændr forsøget. Høj skat indføres. | Brug Købstadsbrev efter færdiggørelse. | Byens særlige støtte falder. |
| [Før forskning](../gdd-graph.md#gdd-node-scenario.project-t3.locked) | En egen købstad har ledigt mandat og normal skat. Projektet er endnu ikke færdigt. | Anmod om den særlige virkning for T3. | Blokér særvirkningen uden at ændre grundreglen eller trække en ny pris. |

**Fejl der skal fanges** — Sammenhold resultatet for t3 · købstadsbrev med hvert scenarie. Modprøven skal opdage følgende ændring. Gør virkningen tilgængelig før færdiggørelse af T3.

[Til kapitlerne](#handlinger-og-modprøver)

### S3 · Konvoj

[`action.project-s3`](../gdd-graph.md#gdd-node-action.project-s3) · [Krav](../gdd-graph.md#gdd-node-rule.project-s3) · Danmarkskort og kontrol · Prøver `project-s3.1` til `project-s3.3`

Knyt ét krigsskib til én til tre færger med samme vej. Brug den langsomstes fart. Tab af eskorte ophæver gruppen og giver ingen skjoldvirkning.

**Forudsætning** — Brug den valgte spillers aktive by, alder og forskningshistorik. En færdiggjort teknologi kan ikke bestilles igen. Virkning kræver afsluttet S3. Anlæg ved forskning er havn.

**Afhænger af** — [Pause og genoptagelse](../gdd-graph.md#gdd-node-action.scholar) · [Afgang, ventetid og skibstab](../gdd-graph.md#gdd-node-action.voyage)

| Prøve | Før | Handling | Forventet resultat |
| --- | --- | --- | --- |
| [Almindelig](../gdd-graph.md#gdd-node-scenario.project-s3.normal) | To færger med fart to og eskorte med fart tre. | Brug Konvoj efter færdiggørelse. | Godkend med fart to. |
| [Modprøve](../gdd-graph.md#gdd-node-scenario.project-s3.control) | To færger med fart to og eskorte med fart tre. Ændr forsøget. Fire færger ønsker samme eskorte. | Brug Konvoj efter færdiggørelse. | Afvis samlet. |
| [Før forskning](../gdd-graph.md#gdd-node-scenario.project-s3.locked) | To færger med fart to og eskorte med fart tre. Projektet er endnu ikke færdigt. | Anmod om den særlige virkning for S3. | Blokér særvirkningen uden at ændre grundreglen eller trække en ny pris. |

**Fejl der skal fanges** — Sammenhold resultatet for s3 · konvoj med hvert scenarie. Modprøven skal opdage følgende ændring. Gør virkningen tilgængelig før færdiggørelse af S3.

[Til kapitlerne](#handlinger-og-modprøver)

### L3 · Landmåling

[`action.project-l3`](../gdd-graph.md#gdd-node-action.project-l3) · [Krav](../gdd-graph.md#gdd-node-rule.project-l3) · Danmarkskort og kontrol · Prøver `project-l3.1` til `project-l3.3`

Ved placering af borg vises egne gårde med en åben sammenhængende landvej på højst 24. Isveje markeres midlertidigt. Ingen automatisk levering.

**Forudsætning** — Brug den valgte spillers aktive by, alder og forskningshistorik. En færdiggjort teknologi kan ikke bestilles igen. Virkning kræver afsluttet L3. Anlæg ved forskning er langhus.

**Afhænger af** — [Ruter på Danmarkskortet](../gdd-graph.md#gdd-node-action.map) · [Pause og genoptagelse](../gdd-graph.md#gdd-node-action.scholar)

| Prøve | Før | Handling | Forventet resultat |
| --- | --- | --- | --- |
| [Almindelig](../gdd-graph.md#gdd-node-scenario.project-l3.normal) | En egen mark har sammenhængende landvej på 24. | Brug Landmåling efter færdiggørelse. | Vis den som mulig forsyning. |
| [Modprøve](../gdd-graph.md#gdd-node-scenario.project-l3.control) | En egen mark har sammenhængende landvej på 24. Ændr forsøget. Afstand 25. | Brug Landmåling efter færdiggørelse. | Marken skjules i borgens visning. |
| [Før forskning](../gdd-graph.md#gdd-node-scenario.project-l3.locked) | En egen mark har sammenhængende landvej på 24. Projektet er endnu ikke færdigt. | Anmod om den særlige virkning for L3. | Blokér særvirkningen uden at ændre grundreglen eller trække en ny pris. |

**Fejl der skal fanges** — Sammenhold resultatet for l3 · landmåling med hvert scenarie. Modprøven skal opdage følgende ændring. Gør virkningen tilgængelig før færdiggørelse af L3.

[Til kapitlerne](#handlinger-og-modprøver)

### K4 · Kystbatteri

[`action.project-k4`](../gdd-graph.md#gdd-node-action.project-k4) · [Krav](../gdd-graph.md#gdd-node-rule.project-k4) · Danmarkskort og kontrol · Prøver `project-k4.1` til `project-k4.3`

Tillad bygning af batteri på ét valgt udgående søstykke. Kan ikke dreje mod land. Nyt skudfelt kræver 10 sekunder uden skud.

**Forudsætning** — Brug den valgte spillers aktive by, alder og forskningshistorik. En færdiggjort teknologi kan ikke bestilles igen. Virkning kræver afsluttet K4. Anlæg ved forskning er havn.

**Afhænger af** — [Pause og genoptagelse](../gdd-graph.md#gdd-node-action.scholar) · [Rækkevidde og måltype](../gdd-graph.md#gdd-node-action.target)

| Prøve | Før | Handling | Forventet resultat |
| --- | --- | --- | --- |
| [Almindelig](../gdd-graph.md#gdd-node-scenario.project-k4.normal) | Et opført batteri peger mod lovlig søkant og er færdigt med at dreje. | Brug Kystbatteri efter færdiggørelse. | Tillad skud efter almindelige krav. |
| [Modprøve](../gdd-graph.md#gdd-node-scenario.project-k4.control) | Et opført batteri peger mod lovlig søkant og er færdigt med at dreje. Ændr forsøget. Ni sekunder er gået af ny retning. | Brug Kystbatteri efter færdiggørelse. | Intet skud endnu. |
| [Før forskning](../gdd-graph.md#gdd-node-scenario.project-k4.locked) | Et opført batteri peger mod lovlig søkant og er færdigt med at dreje. Projektet er endnu ikke færdigt. | Anmod om den særlige virkning for K4. | Blokér særvirkningen uden at ændre grundreglen eller trække en ny pris. |

**Fejl der skal fanges** — Sammenhold resultatet for k4 · kystbatteri med hvert scenarie. Modprøven skal opdage følgende ændring. Gør virkningen tilgængelig før færdiggørelse af K4.

[Til kapitlerne](#handlinger-og-modprøver)

### T4 · Håndfæstning

[`action.project-t4`](../gdd-graph.md#gdd-node-action.project-t4) · [Krav](../gdd-graph.md#gdd-node-rule.project-t4) · Spillets forløb · Prøver `project-t4.1` til `project-t4.3`

Ved indkaldelse til valg kan kandidaten binde sin skat i alle byer til højst den aktuelle sats i hver by. Ét ledigt adelsmandat kan love støtte under dette vilkår efter optællingen ved indkaldelse. Brud før valget fjerner det.

**Forudsætning** — Brug den valgte spillers aktive by, alder og forskningshistorik. En færdiggjort teknologi kan ikke bestilles igen. Virkning kræver afsluttet T4. Anlæg ved forskning er råd.

**Afhænger af** — [Opgave og eksklusiv stemme](../gdd-graph.md#gdd-node-action.mandate) · [Pause og genoptagelse](../gdd-graph.md#gdd-node-action.scholar)

| Prøve | Før | Handling | Forventet resultat |
| --- | --- | --- | --- |
| [Almindelig](../gdd-graph.md#gdd-node-scenario.project-t4.normal) | Tre tilsagn og ledigt mandat ved indkaldelse. Skat uændret. | Brug Håndfæstning efter færdiggørelse. | Et ekstra mandat kan tilknyttes. |
| [Modprøve](../gdd-graph.md#gdd-node-scenario.project-t4.control) | Tre tilsagn og ledigt mandat ved indkaldelse. Skat uændret. Ændr forsøget. Kun to tilsagn før indkaldelse. | Brug Håndfæstning efter færdiggørelse. | Intet ekstra mandat eller valg. |
| [Før forskning](../gdd-graph.md#gdd-node-scenario.project-t4.locked) | Tre tilsagn og ledigt mandat ved indkaldelse. Skat uændret. Projektet er endnu ikke færdigt. | Anmod om den særlige virkning for T4. | Blokér særvirkningen uden at ændre grundreglen eller trække en ny pris. |

**Fejl der skal fanges** — Sammenhold resultatet for t4 · håndfæstning med hvert scenarie. Modprøven skal opdage følgende ændring. Gør virkningen tilgængelig før færdiggørelse af T4.

[Til kapitlerne](#handlinger-og-modprøver)

### S4 · Toldbod

[`action.project-s4`](../gdd-graph.md#gdd-node-action.project-s4) · [Krav](../gdd-graph.md#gdd-node-rule.project-s4) · Arbejde og økonomi · Prøver `project-s4.1` til `project-s4.3`

Helsingørs ejer kan registrere én navngiven fritaget partner ad gangen. Frivillig opkrævning kræver en synlig bryd-ordre. Ophør bryder det tilsvarende løfte før valg.

**Forudsætning** — Brug den valgte spillers aktive by, alder og forskningshistorik. En færdiggjort teknologi kan ikke bestilles igen. Virkning kræver afsluttet S4. Anlæg ved forskning er havn.

**Afhænger af** — [Pause og genoptagelse](../gdd-graph.md#gdd-node-action.scholar) · [Øresundstold](../gdd-graph.md#gdd-node-action.toll)

| Prøve | Før | Handling | Forventet resultat |
| --- | --- | --- | --- |
| [Almindelig](../gdd-graph.md#gdd-node-scenario.project-s4.normal) | Ejeren har fritaget partner 7. Partner 7 passerer. | Brug Toldbod efter færdiggørelse. | Ingen told, markér passagen. |
| [Modprøve](../gdd-graph.md#gdd-node-scenario.project-s4.control) | Ejeren har fritaget partner 7. Partner 7 passerer. Ændr forsøget. Partner 8 passerer på en anden rejse. | Brug Toldbod efter færdiggørelse. | Ingen fritagelse til 8. |
| [Før forskning](../gdd-graph.md#gdd-node-scenario.project-s4.locked) | Ejeren har fritaget partner 7. Partner 7 passerer. Projektet er endnu ikke færdigt. | Anmod om den særlige virkning for S4. | Blokér særvirkningen uden at ændre grundreglen eller trække en ny pris. |

**Fejl der skal fanges** — Sammenhold resultatet for s4 · toldbod med hvert scenarie. Modprøven skal opdage følgende ændring. Gør virkningen tilgængelig før færdiggørelse af S4.

[Til kapitlerne](#handlinger-og-modprøver)

### L4 · Søopmåling

[`action.project-l4`](../gdd-graph.md#gdd-node-action.project-l4) · [Krav](../gdd-graph.md#gdd-node-rule.project-l4) · Danmarkskort og kontrol · Prøver `project-l4.1` til `project-l4.3`

Et eget skib, som står stille ved en kendt kyst i 10 sekunder, kan som lods markere en alternativ åben søvej i 60 sekunder. Ruten følger eksisterende kanter og undgår det valgte toldsnit. Ved manglende alternativ gives afslag.

**Forudsætning** — Brug den valgte spillers aktive by, alder og forskningshistorik. En færdiggjort teknologi kan ikke bestilles igen. Virkning kræver afsluttet L4. Anlæg ved forskning er havn.

**Afhænger af** — [Pause og genoptagelse](../gdd-graph.md#gdd-node-action.scholar) · [Ruter og fart](../gdd-graph.md#gdd-node-action.waypoint)

| Prøve | Før | Handling | Forventet resultat |
| --- | --- | --- | --- |
| [Almindelig](../gdd-graph.md#gdd-node-scenario.project-l4.normal) | Lodsen står stille ti sekunder og der findes en alternativ vej. | Brug Søopmåling efter færdiggørelse. | Vis vejen i 60 sekunder. |
| [Modprøve](../gdd-graph.md#gdd-node-scenario.project-l4.control) | Lodsen står stille ti sekunder og der findes en alternativ vej. Ændr forsøget. Ingen alternativ åben søvej. | Brug Søopmåling efter færdiggørelse. | Afvis uden at opfinde en ny kant. |
| [Før forskning](../gdd-graph.md#gdd-node-scenario.project-l4.locked) | Lodsen står stille ti sekunder og der findes en alternativ vej. Projektet er endnu ikke færdigt. | Anmod om den særlige virkning for L4. | Blokér særvirkningen uden at ændre grundreglen eller trække en ny pris. |

**Fejl der skal fanges** — Sammenhold resultatet for l4 · søopmåling med hvert scenarie. Modprøven skal opdage følgende ændring. Gør virkningen tilgængelig før færdiggørelse af L4.

[Til kapitlerne](#handlinger-og-modprøver)

## 12 · Aftaler, støtte og efterretning

### Tilbud, fred og alliance

[`action.treaty`](../gdd-graph.md#gdd-node-action.treaty) · [Krav](../gdd-graph.md#gdd-node-rule.treaty) · Spillets forløb · Prøver `treaty.1` til `treaty.3`

Gyldig modpart skal acceptere før 30 sekunder og opfylde fredskravet. Et brud spærrer nye tilbud i 30.

**Forudsætning** — Modpart, by, kandidat og tidsfrist er identificeret. Kun aktive aftaler og aktuelle hændelser tæller.

**Afhænger af** — [Afsender og gengangere](../gdd-graph.md#gdd-node-action.order)

| Prøve | Før | Handling | Forventet resultat |
| --- | --- | --- | --- |
| [Almindelig](../gdd-graph.md#gdd-node-scenario.treaty.normal) | Fredelige parter og en accepteret handelsaftale efter 29. | Kontrollér oprettelse uden profilbonus. | Aktiv i 120 sekunder. |
| [Modprøve](../gdd-graph.md#gdd-node-scenario.treaty.control) | Fredelige parter og en accepteret handelsaftale efter 29. Ændr forsøget. Accept sker ved 30. | Kontrollér oprettelse uden profilbonus. | Ingen aftale, ingen adgang. |

**Fejl der skal fanges** — Sammenhold resultatet for tilbud, fred og alliance med hvert scenarie. Modprøven skal opdage følgende ændring. Accepter et udløbet tilbud.

[Til kapitlerne](#handlinger-og-modprøver)

### Opgave og eksklusiv stemme

[`action.mandate`](../gdd-graph.md#gdd-node-action.mandate) · [Krav](../gdd-graph.md#gdd-node-rule.mandate) · Spillets forløb · Prøver `mandate.1` til `mandate.4`

Ét mandat kan højst have én kandidat. Ved gyldig opfyldelse af et ledigt mandat tildeles 150 sekunder plus eventuel profilbonus.

**Forudsætning** — Modpart, by, kandidat og tidsfrist er identificeret. Kun aktive aftaler og aktuelle hændelser tæller.

**Afhænger af** — [Én virkelig levering](../gdd-graph.md#gdd-node-action.delivery) · [Tilbud, fred og alliance](../gdd-graph.md#gdd-node-action.treaty)

| Prøve | Før | Handling | Forventet resultat |
| --- | --- | --- | --- |
| [Almindelig](../gdd-graph.md#gdd-node-scenario.mandate.normal) | København har frit mandat og modtager to aftalte sild ved 60. | Registrér først gyldige kandidat A. | A har stemmen til før 210 uden bonus. |
| [Modprøve](../gdd-graph.md#gdd-node-scenario.mandate.control) | København har frit mandat og modtager to aftalte sild ved 60. Ændr forsøget. B leverer igen ved 61. | Registrér først gyldige kandidat A. | A beholder stemmen, ingen ekstra stemme til B. |
| [Samtidig](../gdd-graph.md#gdd-node-scenario.mandate.simultaneous) | To godkendte kandidater ankommer samtidig til en enkelt ledig stemme. | Behandl laveste spiller-id først. | Kun denne kandidat får tilsagnet. |

**Fejl der skal fanges** — Sammenhold resultatet for opgave og eksklusiv stemme med hvert scenarie. Modprøven skal opdage følgende ændring. Tæl leverancer i stedet for unikke mandater.

[Til kapitlerne](#handlinger-og-modprøver)

### Brud, udløb og stemmetal

[`action.promise`](../gdd-graph.md#gdd-node-action.promise) · [Krav](../gdd-graph.md#gdd-node-rule.promise) · Spillets forløb · Prøver `promise.1` til `promise.4`

Fjern alle udløbne og brudte tilsagn før optælling, også i selve valgsekundet. Tæl hver by én gang.

**Forudsætning** — Modpart, by, kandidat og tidsfrist er identificeret. Kun aktive aftaler og aktuelle hændelser tæller.

**Afhænger af** — [Opgave og eksklusiv stemme](../gdd-graph.md#gdd-node-action.mandate) · [Fordeling ved toldstedet](../gdd-graph.md#gdd-node-action.settle)

| Prøve | Før | Handling | Forventet resultat |
| --- | --- | --- | --- |
| [Almindelig](../gdd-graph.md#gdd-node-scenario.promise.normal) | Tre egne tilsagn har frist efter valget uden brud. | Tæl de gyldige tilsagn. | Tre. |
| [Modprøve](../gdd-graph.md#gdd-node-scenario.promise.control) | Tre egne tilsagn har frist efter valget uden brud. Ændr forsøget. Der opkræves told hos den fritagne partner i valgintervallet. | Tæl de gyldige tilsagn. | To, så kandidaten når ikke flertallet. |
| [Samtidig](../gdd-graph.md#gdd-node-scenario.promise.simultaneous) | En toldopkrævning bryder den tredje garanti i samme sekund som afstemningen. | Behandl aftaler før optælling. | To gyldige tilsagn. |

**Fejl der skal fanges** — Sammenhold resultatet for brud, udløb og stemmetal med hvert scenarie. Modprøven skal opdage følgende ændring. Lås stemmerne ved indkaldelse.

[Til kapitlerne](#handlinger-og-modprøver)

### Undersøgelse og modspion

[`action.spy`](../gdd-graph.md#gdd-node-action.spy) · [Krav](../gdd-graph.md#gdd-node-rule.spy) · Spillets forløb · Prøver `spy.1` til `spy.3`

En betalt, ubrudt mission kan kun vise det først udløbende løfte. En modspion ved afslutning standser den.

**Forudsætning** — Modpart, by, kandidat og tidsfrist er identificeret. Kun aktive aftaler og aktuelle hændelser tæller.

**Afhænger af** — [Brud, udløb og stemmetal](../gdd-graph.md#gdd-node-action.promise) · [Krigståge](../gdd-graph.md#gdd-node-action.visibility)

| Prøve | Før | Handling | Forventet resultat |
| --- | --- | --- | --- |
| [Almindelig](../gdd-graph.md#gdd-node-scenario.spy.normal) | En almindelig spion har 15 sekunder på stedet og ingen modspion. | Afgør missionen. | Vilkår, mandat og frist vises for én stemme. |
| [Modprøve](../gdd-graph.md#gdd-node-scenario.spy.control) | En almindelig spion har 15 sekunder på stedet og ingen modspion. Ændr forsøget. Der er forsvar på stedet ved udløbet. | Afgør missionen. | Ingen afsløring, vent 60 før nyt forsøg. |

**Fejl der skal fanges** — Sammenhold resultatet for undersøgelse og modspion med hvert scenarie. Modprøven skal opdage følgende ændring. Giv fuldt udsyn eller overse et tilkommet forsvar.

[Til kapitlerne](#handlinger-og-modprøver)

## 13 · Herskere og vidundere

### Valg af hersker

[`action.choose-ruler`](../gdd-graph.md#gdd-node-action.choose-ruler) · [Krav](../gdd-graph.md#gdd-node-rule.choose-ruler) · Spillets forløb · Prøver `choose-ruler.1` til `choose-ruler.2`

Kun et id i det aktuelle udvalg kan vælges. Startområde og særkende følger den valgte profil uanset rækkefølgen på listen.

Find profilen ved dens id. Returnér hele profilen ved fund og intet valg, hvis id'et mangler.

**Forudsætning** — Prøven bruger fire forskellige profiler fra oplægget. De fire navne kan varieres mellem prøver.

| Prøve | Før | Handling | Forventet resultat |
| --- | --- | --- | --- |
| [Almindelig](../gdd-graph.md#gdd-node-scenario.choose-ruler.normal) | En prøveopstilling indeholder Harald Blåtand. Listen er omordnet. | Vælg Harald. | Jelling og billigere fæstninger og forsvar følger stadig Harald. |
| [Modprøve](../gdd-graph.md#gdd-node-scenario.choose-ruler.control) | Leonora Christina findes i oplægget, men er udeladt af netop denne prøveopstilling. | Forsøg at vælge hende. | Der vælges ingen hersker. |

**Fejl der skal fanges** — Afprøv begge scenarier. Indfør denne fejl i en kopi og forvent afvisning. Slå op i alle ti profiler, eller hent bonus fra den tidligere listeplads.

[Til kapitlerne](#handlinger-og-modprøver)

### Monumentalbyggeri

[`action.wonder`](../gdd-graph.md#gdd-node-action.wonder) · [Krav](../gdd-graph.md#gdd-node-rule.wonder) · Spillets forløb · Prøver `wonder.1` til `wonder.2`

En hersker kan kun få adgang til sin tildelte type. En manglende tildeling giver ingen adgang.

Tillad den efterspurgte type, hvis der findes en tildeling og den stemmer med forespørgslen.

**Forudsætning** — Prøven bruger en tildeling fra scenariet og afgør kun adgang til typen.

**Afhænger af** — [Valg af hersker](../gdd-graph.md#gdd-node-action.choose-ruler)

| Prøve | Før | Handling | Forventet resultat |
| --- | --- | --- | --- |
| [Almindelig](../gdd-graph.md#gdd-node-scenario.wonder.normal) | En midlertidig prøveprofil har Trelleborg som vidunder. | Spørg om adgang til Trelleborg. | Adgangen gives. |
| [Modprøve](../gdd-graph.md#gdd-node-scenario.wonder.control) | En anden profil mangler en tildeling. | Spørg om adgang til det første vidunder i listen. | Adgangen afvises. |

**Fejl der skal fanges** — Afprøv begge scenarier. Indfør denne fejl i en kopi og forvent afvisning. Giv alle profiler uden tildeling det første vidunder i kataloget.

[Til kapitlerne](#handlinger-og-modprøver)

### Herskerens præcise fordel

[`action.perk`](../gdd-graph.md#gdd-node-action.perk) · [Krav](../gdd-graph.md#gdd-node-rule.perk) · Spillets forløb · Prøver `perk.1` til `perk.3`

Vælg kun den ene profils effekt på dens udtrykkeligt nævnte mål. Prisafrunding sker opad efter reduktion.

**Forudsætning** — Brug profilen ved dens id og det angivne anlæg eller den relevante enhed i kapitel 13.

**Afhænger af** — [Valg af hersker](../gdd-graph.md#gdd-node-action.choose-ruler)

| Prøve | Før | Handling | Forventet resultat |
| --- | --- | --- | --- |
| [Almindelig](../gdd-graph.md#gdd-node-scenario.perk.normal) | Harald betaler sten for et tårn med grundpris fire. | Beregn købspris. | Tre sten. |
| [Modprøve](../gdd-graph.md#gdd-node-scenario.perk.control) | Harald betaler sten for et tårn med grundpris fire. Ændr forsøget. Et anlæg med samme stenpris er en købstad. | Beregn købspris. | Fire sten. |

**Fejl der skal fanges** — Sammenhold resultatet for herskerens præcise fordel med hvert scenarie. Modprøven skal opdage følgende ændring. Giv rabatten til alle bygninger.

[Til kapitlerne](#handlinger-og-modprøver)

### Bygge og genvinde vidunder

[`action.monument`](../gdd-graph.md#gdd-node-action.monument) · [Krav](../gdd-graph.md#gdd-node-rule.monument) · Spillets forløb · Prøver `monument.1` til `monument.3`

Kun eget tildelte værk kan bygges i IV ved en egnet grund til hele prisen. Fuldført værk udelukker nyt.

**Forudsætning** — Brug profilen ved dens id og det angivne anlæg eller den relevante enhed i kapitel 13.

**Afhænger af** — [Byg og uddan](../gdd-graph.md#gdd-node-action.production) · [Monumentalbyggeri](../gdd-graph.md#gdd-node-action.wonder)

| Prøve | Før | Handling | Forventet resultat |
| --- | --- | --- | --- |
| [Almindelig](../gdd-graph.md#gdd-node-scenario.monument.normal) | Harald har en egnet ledig by i IV og præcis de tre nødvendige beløb. | Bestil Jellingmonumenterne. | Ét reserveret byggeri på 90 sekunder. |
| [Modprøve](../gdd-graph.md#gdd-node-scenario.monument.control) | Harald har en egnet ledig by i IV og præcis de tre nødvendige beløb. Ændr forsøget. Samme værk er allerede færdigbygget og siden ødelagt. | Bestil Jellingmonumenterne. | Ingen ny bestilling eller træk. |

**Fejl der skal fanges** — Sammenhold resultatet for bygge og genvinde vidunder med hvert scenarie. Modprøven skal opdage følgende ændring. Ryd byggehistorikken ved ødelæggelse.

[Til kapitlerne](#handlinger-og-modprøver)

### Varig eller enkeltstående virkning

[`action.wonder-effect`](../gdd-graph.md#gdd-node-action.wonder-effect) · [Krav](../gdd-graph.md#gdd-node-rule.wonder-effect) · Spillets forløb · Prøver `wonder-effect.1` til `wonder-effect.3`

Anvend kun den navngivne virkning. Ved generobring kan en løbende effekt vende tilbage, men en afslutningsgave genudløses aldrig.

**Forudsætning** — Brug profilen ved dens id og det angivne anlæg eller den relevante enhed i kapitel 13.

**Afhænger af** — [Bygge og genvinde vidunder](../gdd-graph.md#gdd-node-action.monument)

| Prøve | Før | Handling | Forventet resultat |
| --- | --- | --- | --- |
| [Almindelig](../gdd-graph.md#gdd-node-scenario.wonder-effect.normal) | Et stående Rundetårn vender tilbage til bygherren. | Vurdér effekten efter generobring. | Udsyn 14 er aktivt igen. |
| [Modprøve](../gdd-graph.md#gdd-node-scenario.wonder-effect.control) | Et stående Rundetårn vender tilbage til bygherren. Ændr forsøget. Bygningen er Jellingmonumenterne, hvis førstegave er brugt. | Vurdér effekten efter generobring. | Ingen ny reduktion. |

**Fejl der skal fanges** — Sammenhold resultatet for varig eller enkeltstående virkning med hvert scenarie. Modprøven skal opdage følgende ændring. Giv ubegrænset uroreduktion ved genindtagelse.

[Til kapitlerne](#handlinger-og-modprøver)

## 14 · Sejr, nederlag og samtidighed

### Valgkongedømme

[`action.election`](../gdd-graph.md#gdd-node-action.election) · [Krav](../gdd-graph.md#gdd-node-rule.election) · Spillets forløb · Prøver `election.1` til `election.3`

Valget kræver et åbent valg og støtte mindst svarende til scenariets krav.

Sammenlign støtten med kravet ved et åbent valg. Ved lukket valg vælges ingen.

**Forudsætning** — Scenariet stiller et positivt krav til støtte, og prøven omfatter én kandidat.

**Afhænger af** — [Brud, udløb og stemmetal](../gdd-graph.md#gdd-node-action.promise)

| Prøve | Før | Handling | Forventet resultat |
| --- | --- | --- | --- |
| [Almindelig](../gdd-graph.md#gdd-node-scenario.election.normal) | Valget er åbent. Kandidaten opfylder støttekravet præcist. | Optæl støtten. | Kandidaten vælges. |
| [Grænse](../gdd-graph.md#gdd-node-scenario.election.control) | Den samme kandidat mangler én støtteerklæring. | Optæl støtten. | Kandidaten vælges ikke. |

**Fejl der skal fanges** — Afprøv begge scenarier. Indfør denne fejl i en kopi og forvent afvisning. Tillad valg med én stemme for lidt, eller forkast præcist opfyldt krav.

[Til kapitlerne](#handlinger-og-modprøver)

### Sejrsvilkår

[`action.victory`](../gdd-graph.md#gdd-node-action.victory) · [Krav](../gdd-graph.md#gdd-node-rule.victory) · Spillets forløb · Prøver `victory.1` til `victory.2`

Et opfyldt mål giver kun sejr i en tilstand, som tillader netop denne vej.

Find fælles elementer i opfyldte og tilladte mål. Der er sejr, hvis der findes mindst ét.

**Forudsætning** — Prøven behandler kun Saml Danmark og Kampen om kronen. Hver tilladt vej er selvstændigt tilstrækkelig. Scenariet vurderer hvert mål særskilt. Kun beregnede mål for valgt spilform er med. action.result samler alle vindere i samme sekund.

**Afhænger af** — [Erobring af byer](../gdd-graph.md#gdd-node-action.capture) · [Valgkongedømme](../gdd-graph.md#gdd-node-action.election)

| Prøve | Før | Handling | Forventet resultat |
| --- | --- | --- | --- |
| [Almindelig](../gdd-graph.md#gdd-node-scenario.victory.normal) | Kampen om kronen tillader militær, økonomi eller diplomati. | Opfyld kun det diplomatiske mål. | Der er sejr. |
| [Modprøve](../gdd-graph.md#gdd-node-scenario.victory.control) | Saml Danmark kræver kontrol over hele landet. | Opfyld samme diplomatiske mål, men mangl en by. | Der er ingen sejr. |

**Fejl der skal fanges** — Afprøv begge scenarier. Indfør denne fejl i en kopi og forvent afvisning. Brug alle spiltilstandes mål på én gang eller kræv alle tre veje i Kampen om kronen.

[Til kapitlerne](#handlinger-og-modprøver)

### Hele landet

[`action.unite`](../gdd-graph.md#gdd-node-action.unite) · [Krav](../gdd-graph.md#gdd-node-rule.unite) · Spillets forløb · Prøver `unite.1` til `unite.3`

Målet kræver alle byer fra en på forhånd låst og ikke tom mængde. Brug unikke id'er og regn kun fast hold samlet.

**Forudsætning** — Spilform, hold, ruter og målmængde er låst. Afgørelsen læser afsluttede begivenheder i dette interval.

**Afhænger af** — [Erobring af byer](../gdd-graph.md#gdd-node-action.capture)

| Prøve | Før | Handling | Forventet resultat |
| --- | --- | --- | --- |
| [Almindelig](../gdd-graph.md#gdd-node-scenario.unite.normal) | Alle 18 forskellige udpegede byer kontrolleres. | Prøv Saml Danmark. | Målet er nået. |
| [Modprøve](../gdd-graph.md#gdd-node-scenario.unite.control) | Alle 18 forskellige udpegede byer kontrolleres. Ændr forsøget. Der er kun 17 og én optræder to gange. | Prøv Saml Danmark. | Kampen fortsætter. |

**Fejl der skal fanges** — Sammenhold resultatet for hele landet med hvert scenarie. Modprøven skal opdage følgende ændring. Sammenlign kun listens længde.

[Til kapitlerne](#handlinger-og-modprøver)

### Militært varsel

[`action.military-win`](../gdd-graph.md#gdd-node-action.military-win) · [Krav](../gdd-graph.md#gdd-node-rule.military-win) · Spillets forløb · Prøver `military-win.1` til `military-win.4`

Kontrollér fire af fem uafbrudt. Start på nul, afgør ved 90. Færre end fire nulstiller straks.

**Forudsætning** — Spilform, hold, ruter og målmængde er låst. Afgørelsen læser afsluttede begivenheder i dette interval.

**Afhænger af** — [Overtagelse af anlæg](../gdd-graph.md#gdd-node-action.transfer)

| Prøve | Før | Handling | Forventet resultat |
| --- | --- | --- | --- |
| [Almindelig](../gdd-graph.md#gdd-node-scenario.military-win.normal) | Varslet står på 89 og fire byer beholdes. | Gå ét sekund frem. | Militær sejr. |
| [Modprøve](../gdd-graph.md#gdd-node-scenario.military-win.control) | Varslet står på 89 og fire byer beholdes. Ændr forsøget. En afgørende by skifter ejer i dette sekund, kun tre tilbage. | Gå ét sekund frem. | Uret er væk og der er ingen sejr. |

**Fejl der skal fanges** — Sammenhold resultatet for militært varsel med hvert scenarie. Modprøven skal opdage følgende ændring. Brug antallet fra før ejerskiftet.

[Til kapitlerne](#handlinger-og-modprøver)

### Pant og adgang til handelssejr

[`action.pledge`](../gdd-graph.md#gdd-node-action.pledge) · [Krav](../gdd-graph.md#gdd-node-rule.pledge) · Arbejde og økonomi · Prøver `pledge.1` til `pledge.4`

Første handelsvarsel kræver alle tre ordnede par og mindst 40 sølv. Bind beløbet en gang, begynd med tomt nyt sæt.

**Forudsætning** — Spilform, hold, ruter og målmængde er låst. Afgørelsen læser afsluttede begivenheder i dette interval.

**Afhænger af** — [Én virkelig levering](../gdd-graph.md#gdd-node-action.delivery)

| Prøve | Før | Handling | Forventet resultat |
| --- | --- | --- | --- |
| [Almindelig](../gdd-graph.md#gdd-node-scenario.pledge.normal) | Tre navngivne ruter er leveret og der står præcis 40. | Anmeld forsøget. | Nul sølv disponibelt og 40 i pant. |
| [Modprøve](../gdd-graph.md#gdd-node-scenario.pledge.control) | Tre navngivne ruter er leveret og der står præcis 40. Ændr forsøget. Kun én rute har tre kvitteringer. | Anmeld forsøget. | Ingen reservation og stadig 40 sølv. |

**Fejl der skal fanges** — Sammenhold resultatet for pant og adgang til handelssejr med hvert scenarie. Modprøven skal opdage følgende ændring. Lad tre ens ruter starte varslet.

[Til kapitlerne](#handlinger-og-modprøver)

### Nye ruter under handelsvarslet

[`action.trade-win`](../gdd-graph.md#gdd-node-action.trade-win) · [Krav](../gdd-graph.md#gdd-node-rule.trade-win) · Spillets forløb · Prøver `trade-win.1` til `trade-win.5`

Ved udløb tæller kun forskellige gyldige ruter i intervallet efter start til og med 90 sekunder senere. Et mislykket forsøg koster pantet.

**Forudsætning** — Spilform, hold, ruter og målmængde er låst. Afgørelsen læser afsluttede begivenheder i dette interval.

**Afhænger af** — [Én virkelig levering](../gdd-graph.md#gdd-node-action.delivery) · [Pant og adgang til handelssejr](../gdd-graph.md#gdd-node-action.pledge)

| Prøve | Før | Handling | Forventet resultat |
| --- | --- | --- | --- |
| [Almindelig](../gdd-graph.md#gdd-node-scenario.trade-win.normal) | Start 100, tre forskellige ruter ved 101, 140 og 190. | Vurdér ved 190. | Tre nye beviser giver sejr. |
| [Modprøve](../gdd-graph.md#gdd-node-scenario.trade-win.control) | Start 100, tre forskellige ruter ved 101, 140 og 190. Ændr forsøget. Den første levering er tidsstemplet 100. | Vurdér ved 190. | Kun to, tabt pant og ingen sejr. |
| [Samtidig](../gdd-graph.md#gdd-node-scenario.trade-win.simultaneous) | Den tredje rute ankommer i det sidste tilladte sekund. | Behandl levering før varslets udløb. | Sejr med alle tre ruter. |

**Fejl der skal fanges** — Sammenhold resultatet for nye ruter under handelsvarslet med hvert scenarie. Modprøven skal opdage følgende ændring. Genbrug tidligere ruter eller afvis sidste sekund.

[Til kapitlerne](#handlinger-og-modprøver)

### Kongevalg ved fristen

[`action.vote-win`](../gdd-graph.md#gdd-node-action.vote-win) · [Krav](../gdd-graph.md#gdd-node-rule.vote-win) · Spillets forløb · Prøver `vote-win.1` til `vote-win.4`

Kræv tre ved indkaldelse og igen ved præcis frist efter udløb og brud. Et midlertidigt dyk annullerer ikke forsøget.

**Forudsætning** — Spilform, hold, ruter og målmængde er låst. Afgørelsen læser afsluttede begivenheder i dette interval.

**Afhænger af** — [Valgkongedømme](../gdd-graph.md#gdd-node-action.election) · [Brud, udløb og stemmetal](../gdd-graph.md#gdd-node-action.promise)

| Prøve | Før | Handling | Forventet resultat |
| --- | --- | --- | --- |
| [Almindelig](../gdd-graph.md#gdd-node-scenario.vote-win.normal) | Valget blev indkaldt med tre. Undervejs var to tilbage, nu er der igen tre. | Tæl ved 90 sekunder. | Kandidaten vælges. |
| [Modprøve](../gdd-graph.md#gdd-node-scenario.vote-win.control) | Valget blev indkaldt med tre. Undervejs var to tilbage, nu er der igen tre. Ændr forsøget. Det tredje tilsagn udløber ved fristen. | Tæl ved 90 sekunder. | To gyldige, luk valget uden sejr. |

**Fejl der skal fanges** — Sammenhold resultatet for kongevalg ved fristen med hvert scenarie. Modprøven skal opdage følgende ændring. Lad oprindeligt flertal eller et udløbet tilsagn tælle.

[Til kapitlerne](#handlinger-og-modprøver)

### Fælles afgørelse og slutlås

[`action.result`](../gdd-graph.md#gdd-node-action.result) · [Krav](../gdd-graph.md#gdd-node-rule.result) · Spillets forløb · Prøver `result.1` til `result.3`

Filtrér efter aktiv spilform, løs hold, fjern gentagelser og sortér inden afslutning. Et resultat er uforanderligt.

**Forudsætning** — Spilform, hold, ruter og målmængde er låst. Afgørelsen læser afsluttede begivenheder i dette interval.

**Afhænger af** — [Militært varsel](../gdd-graph.md#gdd-node-action.military-win) · [Prøvekampens afslutning](../gdd-graph.md#gdd-node-action.mission) · [Nye ruter under handelsvarslet](../gdd-graph.md#gdd-node-action.trade-win) · [Hele landet](../gdd-graph.md#gdd-node-action.unite) · [Sejrsvilkår](../gdd-graph.md#gdd-node-action.victory) · [Kongevalg ved fristen](../gdd-graph.md#gdd-node-action.vote-win)

| Prøve | Før | Handling | Forventet resultat |
| --- | --- | --- | --- |
| [Almindelig](../gdd-graph.md#gdd-node-scenario.result.normal) | Både 3 og 1 opfylder tilladte mål, 1 endda to. | Afslut kampintervallet. | Delt sejr til 1 og 3 én gang hver. |
| [Modprøve](../gdd-graph.md#gdd-node-scenario.result.control) | Både 3 og 1 opfylder tilladte mål, 1 endda to. Ændr forsøget. Et nyt krav fra 2 kommer efter sluthændelsen. | Afslut kampintervallet. | Det gamle resultat står ved magt. |
| [Samtidig](../gdd-graph.md#gdd-node-scenario.result.simultaneous) | To spillere opfylder hver sit tilladte mål i samme sekund. | Prøv begge gennemløbsordener. | Begge er med i det samme sorterede resultat. |

**Fejl der skal fanges** — Sammenhold resultatet for fælles afgørelse og slutlås med hvert scenarie. Modprøven skal opdage følgende ændring. Lad første kontrollerede vej vinde alene.

[Til kapitlerne](#handlinger-og-modprøver)

### Udtræden og tilbageværende hold

[`action.exit`](../gdd-graph.md#gdd-node-action.exit) · [Krav](../gdd-graph.md#gdd-node-rule.exit) · Spillets forløb · Prøver `exit.1` til `exit.3`

Udtræd ved opgivelse eller ved ingen by og ingen levende personer på land eller til søs. Bevar øvrige holds rettigheder.

**Forudsætning** — Spilform, hold, ruter og målmængde er låst. Afgørelsen læser afsluttede begivenheder i dette interval.

**Afhænger af** — [Samtidig skade og dødsfald](../gdd-graph.md#gdd-node-action.volley)

| Prøve | Før | Handling | Forventet resultat |
| --- | --- | --- | --- |
| [Almindelig](../gdd-graph.md#gdd-node-scenario.exit.normal) | Et rige står uden byer og uden overlevende. | Afprøv udtræden. | Fjern støtte og frigiv kontrollen. |
| [Modprøve](../gdd-graph.md#gdd-node-scenario.exit.control) | Et rige står uden byer og uden overlevende. Ændr forsøget. En levende bonde er stadig om bord. | Afprøv udtræden. | Ingen udtræden uden opgivelse. |

**Fejl der skal fanges** — Sammenhold resultatet for udtræden og tilbageværende hold med hvert scenarie. Modprøven skal opdage følgende ændring. Glem overlevende passagerer.

[Til kapitlerne](#handlinger-og-modprøver)

## 15 · Kampagner, computer og flere spillere

### Computerens ordre

[`action.ai-order`](../gdd-graph.md#gdd-node-action.ai-order) · [Krav](../gdd-graph.md#gdd-node-rule.ai-order) · Spillets forløb · Prøver `ai-order.1` til `ai-order.3`

En målrettet ordre tillades præcis når den er lovlig og målet er kendt af den computerstyrede spiller.

Kontrollér både, at ordren er lovlig, og at den pågældende spiller kan se målet. Tillad kun ordren, hvis begge kontroller lykkes.

**Forudsætning** — Prøven gælder en ordre rettet mod en bestemt enhed. De lovlige ordrer og kendte mål er beregnet for samme side og spiltrin.

**Afhænger af** — [Afsender og gengangere](../gdd-graph.md#gdd-node-action.order) · [Krigståge](../gdd-graph.md#gdd-node-action.visibility)

| Prøve | Før | Handling | Forventet resultat |
| --- | --- | --- | --- |
| [Almindelig](../gdd-graph.md#gdd-node-scenario.ai-order.normal) | En computerstyret hær ser en fjendtlig enhed og har en lovlig angrebsordre. | Vurder angrebsordren. | Ordren kan vælges. |
| [Modprøve](../gdd-graph.md#gdd-node-scenario.ai-order.control) | En skjult enhed findes kun i den samlede spiltilstand. | Lad computeren foreslå en ellers lovlig ordre mod enheden. | Ordren afvises. |

**Fejl der skal fanges** — Afprøv begge scenarier. Indfør denne fejl i en kopi og forvent afvisning. Giv computeren adgang til alle fjendens enheder gennem det fælles verdenskort.

[Til kapitlerne](#handlinger-og-modprøver)

### Særlige kampagnemål

[`action.campaign`](../gdd-graph.md#gdd-node-action.campaign) · [Krav](../gdd-graph.md#gdd-node-rule.campaign) · Spillets forløb · Prøver `campaign.1` til `campaign.3`

Afgør kun det aktive scenaries krav. Ved Grevens Fejde vurderes Aalborg og to unikke madleverancer ved sekund 600.

**Forudsætning** — Brug den fælles regelversion og fuldstændige registrerede hændelser for den aktuelle spilform.

**Afhænger af** — [Erobring af byer](../gdd-graph.md#gdd-node-action.capture) · [Én virkelig levering](../gdd-graph.md#gdd-node-action.delivery)

| Prøve | Før | Handling | Forventet resultat |
| --- | --- | --- | --- |
| [Almindelig](../gdd-graph.md#gdd-node-scenario.campaign.normal) | Aalborg og leverancer 4 og 5 til Randers ved 600. | Afgør Grevens Fejde. | Clement vinder. |
| [Modprøve](../gdd-graph.md#gdd-node-scenario.campaign.control) | Aalborg og leverancer 4 og 5 til Randers ved 600. Ændr forsøget. Samme levering 4 er registreret to gange. | Afgør Grevens Fejde. | Modparten vinder. |

**Fejl der skal fanges** — Sammenhold resultatet for særlige kampagnemål med hvert scenarie. Modprøven skal opdage følgende ændring. Giv sejr blot for at holde Aalborg.

[Til kapitlerne](#handlinger-og-modprøver)

### Maskinens beslutning

[`action.ai-plan`](../gdd-graph.md#gdd-node-action.ai-plan) · [Krav](../gdd-graph.md#gdd-node-rule.ai-plan) · Spillets forløb · Prøver `ai-plan.1` til `ai-plan.2`

Brug kun egne oplysninger og offentlige frister på 2, 5 eller 10 sekunders rytme. Vælg første lovlige prioritet.

**Forudsætning** — Brug den fælles regelversion og fuldstændige registrerede hændelser for den aktuelle spilform.

**Afhænger af** — [Computerens ordre](../gdd-graph.md#gdd-node-action.ai-order) · [Brud, udløb og stemmetal](../gdd-graph.md#gdd-node-action.promise) · [Aktuelt syn og gammel markør](../gdd-graph.md#gdd-node-action.sight)

| Prøve | Før | Handling | Forventet resultat |
| --- | --- | --- | --- |
| [Almindelig](../gdd-graph.md#gdd-node-scenario.ai-plan.normal) | Normal computer ser både madmangel og mulig standsning af handelssejr ved 25. | Vælg ordre. | Det lovlige modsvar til fristen vælges først. |
| [Modprøve](../gdd-graph.md#gdd-node-scenario.ai-plan.control) | Normal computer ser både madmangel og mulig standsning af handelssejr ved 25. Ændr forsøget. Tidspunkt 24. | Vælg ordre. | Ingen ny maskinbeslutning. |

**Fejl der skal fanges** — Sammenhold resultatet for maskinens beslutning med hvert scenarie. Modprøven skal opdage følgende ændring. Giv frie ordrer mellem to beslutninger.

[Til kapitlerne](#handlinger-og-modprøver)

### Genforbindelse og overtagelse

[`action.session`](../gdd-graph.md#gdd-node-action.session) · [Krav](../gdd-graph.md#gdd-node-rule.session) · Spillets forløb · Prøver `session.1` til `session.2`

Tillad genforbindelse til fælles tilstand før 60 fraværssekunder. Derefter beholder computeren styringen til slut.

**Forudsætning** — Brug den fælles regelversion og fuldstændige registrerede hændelser for den aktuelle spilform.

**Afhænger af** — [Afsender og gengangere](../gdd-graph.md#gdd-node-action.order) · [Genafspilning og versionskontrol](../gdd-graph.md#gdd-node-action.replay) · [Ét sekund og pause](../gdd-graph.md#gdd-node-action.tick)

| Prøve | Før | Handling | Forventet resultat |
| --- | --- | --- | --- |
| [Almindelig](../gdd-graph.md#gdd-node-scenario.session.normal) | Forbindelsen kommer igen efter 59 med gyldig log. | Vurdér pladsen. | Spilleren kan igen styre egne enheder. |
| [Modprøve](../gdd-graph.md#gdd-node-scenario.session.control) | Forbindelsen kommer igen efter 59 med gyldig log. Ændr forsøget. Fraværet er 60 sekunder. | Vurdér pladsen. | Computeren beholder pladsen. |

**Fejl der skal fanges** — Sammenhold resultatet for genforbindelse og overtagelse med hvert scenarie. Modprøven skal opdage følgende ændring. Brug større end i stedet for mindst 60.

[Til kapitlerne](#handlinger-og-modprøver)

### Genafspilning og versionskontrol

[`action.replay`](../gdd-graph.md#gdd-node-action.replay) · [Krav](../gdd-graph.md#gdd-node-rule.replay) · Spillets forløb · Prøver `replay.1` til `replay.3`

Gendan kun en komplet afsluttet tilstand med samme regelsæt og bevar alle udbetalingsnøgler i loggen.

**Forudsætning** — Brug den fælles regelversion og fuldstændige registrerede hændelser for den aktuelle spilform.

**Afhænger af** — [Afsender og gengangere](../gdd-graph.md#gdd-node-action.order) · [Ét sekund og pause](../gdd-graph.md#gdd-node-action.tick)

| Prøve | Før | Handling | Forventet resultat |
| --- | --- | --- | --- |
| [Almindelig](../gdd-graph.md#gdd-node-scenario.replay.normal) | En kamp er gemt efter betaling af tur 17. | Gendan og send samme passage igen. | Samme saldo før og efter genafspilning. |
| [Modprøve](../gdd-graph.md#gdd-node-scenario.replay.control) | En kamp er gemt efter betaling af tur 17. Ændr forsøget. Gemte tur-id'er mangler. | Gendan og send samme passage igen. | Afvis før nogen ændring af aktuel kamp. |

**Fejl der skal fanges** — Sammenhold resultatet for genafspilning og versionskontrol med hvert scenarie. Modprøven skal opdage følgende ændring. Genstart med tomt register for ture.

[Til kapitlerne](#handlinger-og-modprøver)

### Efterkampens regnskab

[`action.stats`](../gdd-graph.md#gdd-node-action.stats) · [Krav](../gdd-graph.md#gdd-node-rule.stats) · Spillets forløb · Prøver `stats.1` til `stats.2`

Vis unikke kvitteringer og tab med låst resultat. Statistik kan aldrig give adgang til forskning eller en anden vinder.

**Forudsætning** — Brug den fælles regelversion og fuldstændige registrerede hændelser for den aktuelle spilform.

**Afhænger af** — [Fælles afgørelse og slutlås](../gdd-graph.md#gdd-node-action.result)

| Prøve | Før | Handling | Forventet resultat |
| --- | --- | --- | --- |
| [Almindelig](../gdd-graph.md#gdd-node-scenario.stats.normal) | Tur 17, 18 og én tabt enhed, vinder 2. | Optæl efter kamp. | To ture, ét tab og vinder 2. |
| [Modprøve](../gdd-graph.md#gdd-node-scenario.stats.control) | Tur 17, 18 og én tabt enhed, vinder 2. Ændr forsøget. Indlæs tur 17 igen. | Optæl efter kamp. | Uændret optælling og vinder. |

**Fejl der skal fanges** — Sammenhold resultatet for efterkampens regnskab med hvert scenarie. Modprøven skal opdage følgende ændring. Tæl en dublet eller ændr vinderen ved højere indtægt.

[Til kapitlerne](#handlinger-og-modprøver)

### Faktisk militær rækkevidde

[`action.power`](../gdd-graph.md#gdd-node-action.power) · [Krav](../gdd-graph.md#gdd-node-rule.power) · Spillets forløb · Prøver `power.1` til `power.2`

Vis lokalt fodfolk særskilt fra unikke beordrede personer med lovlig rute og tilstrækkelig tid eller søplads.

**Forudsætning** — Brug den fælles regelversion og fuldstændige registrerede hændelser for den aktuelle spilform.

**Afhænger af** — [Aktuelt syn og gammel markør](../gdd-graph.md#gdd-node-action.sight) · [Afgang, ventetid og skibstab](../gdd-graph.md#gdd-node-action.voyage) · [Ruter og fart](../gdd-graph.md#gdd-node-action.waypoint)

| Prøve | Før | Handling | Forventet resultat |
| --- | --- | --- | --- |
| [Almindelig](../gdd-graph.md#gdd-node-scenario.power.normal) | Tre på torvet. To af seks andre kan nå frem før eller ved fristen. | Vis oversigten. | Tre her og to i tide. |
| [Modprøve](../gdd-graph.md#gdd-node-scenario.power.control) | Tre på torvet. To af seks andre kan nå frem før eller ved fristen. Ændr forsøget. Den ene af de to mister sin plads på færgen. | Vis oversigten. | Tre her og én mulig forstærkning. |

**Fejl der skal fanges** — Sammenhold resultatet for faktisk militær rækkevidde med hvert scenarie. Modprøven skal opdage følgende ændring. Antag alle ni kan forsvare torvet.

[Til kapitlerne](#handlinger-og-modprøver)

### Disponibelt og bundet

[`action.economy-view`](../gdd-graph.md#gdd-node-action.economy-view) · [Krav](../gdd-graph.md#gdd-node-rule.economy-view) · Arbejde og økonomi · Prøver `economy-view.1` til `economy-view.2`

Vis de seks disponible beløb og det allerede bundne særskilt. Beregn netto pr. vare mod beholdning for 60 sekunder siden, tidligst kampstart.

**Forudsætning** — Brug den fælles regelversion og fuldstændige registrerede hændelser for den aktuelle spilform.

**Afhænger af** — [Pant og adgang til handelssejr](../gdd-graph.md#gdd-node-action.pledge) · [Kø, afbrydelse og tab](../gdd-graph.md#gdd-node-action.queue)

| Prøve | Før | Handling | Forventet resultat |
| --- | --- | --- | --- |
| [Almindelig](../gdd-graph.md#gdd-node-scenario.economy-view.normal) | 80 sølv for et minut siden og 40 nu, herudover 40 i pant. | Aflæs ændring i sølv. | 40 til rådighed, ændring minus 40. |
| [Modprøve](../gdd-graph.md#gdd-node-scenario.economy-view.control) | 80 sølv for et minut siden og 40 nu, herudover 40 i pant. Ændr forsøget. Pantet vises også i statusfeltet. | Aflæs ændring i sølv. | Disponibelt forbliver 40, intet trækkes igen. |

**Fejl der skal fanges** — Sammenhold resultatet for disponibelt og bundet med hvert scenarie. Modprøven skal opdage følgende ændring. Træk pantet endnu en gang ved visning.

[Til kapitlerne](#handlinger-og-modprøver)

### Overgang mellem scenarier

[`action.carry`](../gdd-graph.md#gdd-node-action.carry) · [Krav](../gdd-graph.md#gdd-node-rule.carry) · Spillets forløb · Prøver `carry.1` til `carry.3`

Sejr åbner næste opstilling. Overfør højst én gyldig aftale mellem to deltagere med 60 sekunders rest.

**Forudsætning** — Brug den fælles regelversion og fuldstændige registrerede hændelser for den aktuelle spilform.

**Afhænger af** — [Særlige kampagnemål](../gdd-graph.md#gdd-node-action.campaign) · [Tilbud, fred og alliance](../gdd-graph.md#gdd-node-action.treaty)

| Prøve | Før | Handling | Forventet resultat |
| --- | --- | --- | --- |
| [Almindelig](../gdd-graph.md#gdd-node-scenario.carry.normal) | Vundet slag og samme partner i næste opstilling. | Start det efterfølgende scenarie. | Én aftale og 60 sekunder. |
| [Modprøve](../gdd-graph.md#gdd-node-scenario.carry.control) | Vundet slag og samme partner i næste opstilling. Ændr forsøget. Modparten er ikke med igen. | Start det efterfølgende scenarie. | Ingen aftale, intet arvet lager. |

**Fejl der skal fanges** — Sammenhold resultatet for overgang mellem scenarier med hvert scenarie. Modprøven skal opdage følgende ændring. Kopier hele rigets tidligere beholdning.

[Til kapitlerne](#handlinger-og-modprøver)

## 17 · Danernes Krønike

### Før kampstart

[`action.chronicle-frame`](../gdd-graph.md#gdd-node-action.chronicle-frame) · [Krav](../gdd-graph.md#gdd-node-rule.chronicle-frame) · Danernes Krønike · Prøver `chronicle-frame.1` til `chronicle-frame.5`

Grevens Fejde er alternativ historie med H09, også uden frivillige opslag. Harald og sundet har hver sin præmis. Ukendte opstillinger får kun spilreglens rubrik.

Vælg en kildebelagt præmis før kampstart. Den må ikke gemmes bag frivillige beskeder.

**Forudsætning** — Brug opstillingens faste id, før kampens første ordre er afgivet.

**Afhænger af** — [Særlige kampagnemål](../gdd-graph.md#gdd-node-action.campaign) · [Valg og låsning af kamp](../gdd-graph.md#gdd-node-action.setup)

| Prøve | Før | Handling | Forventet resultat |
| --- | --- | --- | --- |
| [Almindelig](../gdd-graph.md#gdd-node-scenario.chronicle-frame.normal) | Spilleren vælger Grevens Fejde. | Vis præmissen. | Alternativ historie og H09 skelner Christian 4. fra Rantzaus felttog i 1534. |
| [Modprøve](../gdd-graph.md#gdd-node-scenario.chronicle-frame.control) | Spilleren har fravalgt beskeder. | Start samme opstilling. | Rubrik og tidsforskel vises stadig før første ordre. |
| [Grænse](../gdd-graph.md#gdd-node-scenario.chronicle-frame.extra1) | Dannebrog udløses i Haralds kampagne. | Åbn oplysningen. | Sagn, den senere tid og H05 er synlige. Der gives ingen ny bonus. |

**Fejl der skal fanges** — Sammenhold visningen med de angivne scenarier. Indfør denne fejl i en kopi og forvent afvisning. Navngiv Christian 4. som den historiske modstander i 1534.

[Til kapitlerne](#handlinger-og-modprøver)

### Opdag et opslag

[`action.chronicle-discover`](../gdd-graph.md#gdd-node-action.chronicle-discover) · [Krav](../gdd-graph.md#gdd-node-rule.chronicle-discover) · Danernes Krønike · Prøver `chronicle-discover.1` til `chronicle-discover.34`

Kun egne synlige og vellykkede hændelser i en levende kamp kan tilføje et kendt id. Bevar alle tidligere fund som en sorteret mængde. Samme opslag må aldrig give en ny besked i samme kamp. Et fravalgt tilbud undertrykker beskeden og bevarer selve fundet.

Registrér et nyt opslag én gang efter et synligt og vellykket trin for den berørte spiller.

**Forudsætning** — Ét allerede afgjort trin. Brug kampens lokale mængde af kendte id'er. Syn og tilknytning til spilleren afgøres opstrøms.

**Afhænger af** — [Erobring af byer](../gdd-graph.md#gdd-node-action.capture) · [Én virkelig levering](../gdd-graph.md#gdd-node-action.delivery) · [Valgkongedømme](../gdd-graph.md#gdd-node-action.election) · [Fest og moral](../gdd-graph.md#gdd-node-action.festival) · [Skibe og landgang](../gdd-graph.md#gdd-node-action.fleet) · [Automatisk indsamling](../gdd-graph.md#gdd-node-action.gather) · [Høst og indkaldelse](../gdd-graph.md#gdd-node-action.harvest) · [Ledingen](../gdd-graph.md#gdd-node-action.levy) · [Pladser og last](../gdd-graph.md#gdd-node-action.load) · [Opgave og eksklusiv stemme](../gdd-graph.md#gdd-node-action.mandate) · [Byg og uddan](../gdd-graph.md#gdd-node-action.production) · [Heling og reparation](../gdd-graph.md#gdd-node-action.repair) · [Genafspilning og versionskontrol](../gdd-graph.md#gdd-node-action.replay) · [Valg og låsning af kamp](../gdd-graph.md#gdd-node-action.setup) · [Byggegrund og fundament](../gdd-graph.md#gdd-node-action.site) · [Skat og uro](../gdd-graph.md#gdd-node-action.tax) · [Ét sekund og pause](../gdd-graph.md#gdd-node-action.tick) · [Øresundstold](../gdd-graph.md#gdd-node-action.toll) · [Opførsel og uddannelse](../gdd-graph.md#gdd-node-action.train) · [Tilbud, fred og alliance](../gdd-graph.md#gdd-node-action.treaty) · [Krigståge](../gdd-graph.md#gdd-node-action.visibility) · [Monumentalbyggeri](../gdd-graph.md#gdd-node-action.wonder) · [Arbejdsplads og leverance](../gdd-graph.md#gdd-node-action.work)

| Prøve | Før | Handling | Forventet resultat |
| --- | --- | --- | --- |
| [Almindelig](../gdd-graph.md#gdd-node-scenario.chronicle-discover.normal) | Egen synlig told i alder IV. | Modtag B04 første gang. | Kun B04 tilføjes og tilbydes en gang. |
| [Modprøve](../gdd-graph.md#gdd-node-scenario.chronicle-discover.control) | En modspiller handler i tågen. | Forsøg at udløse samme opslag. | Ingen ny post, markering eller synlig følge. |
| [Grænse](../gdd-graph.md#gdd-node-scenario.chronicle-discover.extra1) | Posten findes allerede i samme gemte kamp. | Indlæs og gentag. | Uændret mængde og ingen gentagen besked. |
| [Samtidig](../gdd-graph.md#gdd-node-scenario.chronicle-discover.extra2) | To synlige hændelser i samme sekund. | Behandl begge og gentag den første. | To forskellige id’er, begge bevaret, ingen dublet eller omsortering af kampordrer. |
| [Grænse](../gdd-graph.md#gdd-node-scenario.chronicle-discover.extra3) | Eget resultat med beskeder slået fra. | Genafspil derefter forløbet. | Fundet blev gemt uden besked i den oprindelige kamp. Genafspilning giver ingen ny tilstand. |

**Fejl der skal fanges** — Sammenhold visningen med de angivne scenarier. Indfør denne fejl i en kopi og forvent afvisning. Vis en markering ved skjult aktivitet eller giv en ny besked efter indlæsning.

[Til kapitlerne](#handlinger-og-modprøver)

### Find et emne

[`action.chronicle-index`](../gdd-graph.md#gdd-node-action.chronicle-index) · [Krav](../gdd-graph.md#gdd-node-rule.chronicle-index) · Danernes Krønike · Prøver `chronicle-index.1` til `chronicle-index.9`

Brug snittet af filtre. Ukendte id'er vises aldrig. Resultatet er sorteret uden dubletter. H-serien kan læses uden en kamp, men får hverken en fast alder eller en plads blandt de automatiske opdagelser.

Filtrér bogen på emne, spilalder og egne opdagelser i denne kamp.

**Forudsætning** — Indlæst lokalt register. Alder 0 omfatter alle aldre. Emnet alle omfatter også øvelser.

**Afhænger af** — [Opdag et opslag](../gdd-graph.md#gdd-node-action.chronicle-discover)

| Prøve | Før | Handling | Forventet resultat |
| --- | --- | --- | --- |
| [Almindelig](../gdd-graph.md#gdd-node-scenario.chronicle-index.normal) | Hele bogen er tilgængelig. | Vælg søfart uden aldersfilter. | S01 til S04 i rækkefølge. |
| [Modprøve](../gdd-graph.md#gdd-node-scenario.chronicle-index.control) | Kun A02 er opdaget. | Vælg søfart i alder II og Min kamp. | Listen er tom. Ingen anden profils opdagelser vises. |
| [Grænse](../gdd-graph.md#gdd-node-scenario.chronicle-index.extra1) | Kun gamle øvelser er valgt. | Afgræns til alder III. | Tom liste. Der gættes ingen alder ud fra datoen. |

**Fejl der skal fanges** — Sammenhold visningen med de angivne scenarier. Indfør denne fejl i en kopi og forvent afvisning. Vis A02 i listen for søfart, eller læg H09 i en anden spillers fund.

[Til kapitlerne](#handlinger-og-modprøver)

### Læs og prøv selv

[`action.chronicle-read`](../gdd-graph.md#gdd-node-action.chronicle-read) · [Krav](../gdd-graph.md#gdd-node-rule.chronicle-read) · Danernes Krønike · Prøver `chronicle-read.1` til `chronicle-read.4`

Et kendt id viser spørgsmålet. Et ukendt viser hverken spørgsmål eller svar. Svaret er synligt præcis når et kendt opslag er åbnet med aktivt svarvalg.

Vis et spørgsmål med periode og kontekst. Afslør kun svaret på anmodning.

**Forudsætning** — Id'et slås op lokalt. Spørgsmål og svar til et kendt id er allerede skrevet.

**Afhænger af** — [Find et emne](../gdd-graph.md#gdd-node-action.chronicle-index)

| Prøve | Før | Handling | Forventet resultat |
| --- | --- | --- | --- |
| [Almindelig](../gdd-graph.md#gdd-node-scenario.chronicle-read.normal) | B04 er åbnet. | Vælg Vis svar. | Vis forskellen mellem Nyborg i 1560 og spillets eneste toldsnit. |
| [Modprøve](../gdd-graph.md#gdd-node-scenario.chronicle-read.control) | B04 har haft åbent svar. | Luk og åbn opslaget igen. | Svaret starter skjult og åbning giver ingen ny opdagelse. |
| [Grænse](../gdd-graph.md#gdd-node-scenario.chronicle-read.extra1) | Et opslag er åbent midt i erobringen. | Afspil samme ordrelog med og uden genlæsning. | Efter hvert sekund er verden, udsyn, ressourcer, timer og sejr identiske. Et åbent opslag skaber ingen pause. |

**Fejl der skal fanges** — Sammenhold visningen med de angivne scenarier. Indfør denne fejl i en kopi og forvent afvisning. Lad genåbning arve et svar eller låse et opslag til en bestemt kamp.

[Til kapitlerne](#handlinger-og-modprøver)

### Se kilden

[`action.chronicle-source`](../gdd-graph.md#gdd-node-action.chronicle-source) · [Krav](../gdd-graph.md#gdd-node-rule.chronicle-source) · Danernes Krønike · Prøver `chronicle-source.1` til `chronicle-source.5`

Kendte opslag bevarer den lokale kildenote ved udfald. Kun en udtrykkelig anmodning om en tilgængelig kilde i et kendt opslag kan give ekstern adgang.

Vis kildens lokale beskrivelse. Tillad kun åbning af en ekstern kilde efter en bevidst handling.

**Forudsætning** — Online betyder her, at den valgte kilde kan nås. Resultatet giver alene tilladelse. Intet netkald udføres.

**Afhænger af** — [Læs og prøv selv](../gdd-graph.md#gdd-node-action.chronicle-read)

| Prøve | Før | Handling | Forventet resultat |
| --- | --- | --- | --- |
| [Almindelig](../gdd-graph.md#gdd-node-scenario.chronicle-source.normal) | Støbeformen R01 er åbnet. | Vælg en kilde som kan nås. | Lokal note bevares, og kun det valgte link kan åbnes. |
| [Modprøve](../gdd-graph.md#gdd-node-scenario.chronicle-source.control) | Artiklen kan ikke nås. | Vælg link fra H02. | Bevar lokal henvisning og forklaring. Ingen ny søgning. |
| [Grænse](../gdd-graph.md#gdd-node-scenario.chronicle-source.extra1) | En tilgængelig artikel er vist i en note. | Læs uden at vælge linket. | Ingen ekstern adgang. |

**Fejl der skal fanges** — Sammenhold visningen med de angivne scenarier. Indfør denne fejl i en kopi og forvent afvisning. Åbn automatisk en artikel eller fjern kildenoten uden net.

[Til kapitlerne](#handlinger-og-modprøver)

### Sammenlign efter kampen

[`action.chronicle-report`](../gdd-graph.md#gdd-node-action.chronicle-report) · [Krav](../gdd-graph.md#gdd-node-rule.chronicle-report) · Danernes Krønike · Prøver `chronicle-report.1` til `chronicle-report.7`

Et foreløbigt udfald giver ingen slutrapport. Efter slut vises det modtagne udfald uændret. Historiehenvisningen afgøres af opstilling alene og må hverken følge vinderen eller opfindes for ukendte opstillinger.

Vis den afsluttede kamps resultat ved siden af et uafhængigt historisk opslag.

**Forudsætning** — Resultatet er det offentlige udfald set fra denne spiller. Startopstillingen er den samme som ved kampstart.

**Afhænger af** — [Særlige kampagnemål](../gdd-graph.md#gdd-node-action.campaign) · [Før kampstart](../gdd-graph.md#gdd-node-action.chronicle-frame) · [Fælles afgørelse og slutlås](../gdd-graph.md#gdd-node-action.result)

| Prøve | Før | Handling | Forventet resultat |
| --- | --- | --- | --- |
| [Almindelig](../gdd-graph.md#gdd-node-scenario.chronicle-report.normal) | Clement vinder sin kamp. | Læs slutrapporten. | Sejr og H09 vises adskilt. Historisk faldt byen. |
| [Modprøve](../gdd-graph.md#gdd-node-scenario.chronicle-report.control) | Clement taber i den samme opstilling. | Sammenlign med sejr. | Kun spillerresultatet ændres. H09 er uændret. |
| [Grænse](../gdd-graph.md#gdd-node-scenario.chronicle-report.extra1) | Kampen er ikke slut. | Forsøg at læse foreløbigt resultat. | Begge felter er tomme. |

**Fejl der skal fanges** — Sammenhold visningen med de angivne scenarier. Indfør denne fejl i en kopi og forvent afvisning. Omskriv stormen i 1534 efter sejr eller røb et foreløbigt nederlag.

[Til kapitlerne](#handlinger-og-modprøver)

## 18 · Vejen til kronen

### Åbn spillet

[`action.boot`](../gdd-graph.md#gdd-node-action.boot) · [Krav](../gdd-graph.md#gdd-node-rule.boot) · Vejen til kronen · Prøver `boot.normal` til `boot.turn`

Vis reel ventestatus og åbn først titlen i bredformat.

Vis reel ventestatus og åbn først titlen i bredformat. En indlæsningsfejl skal give en vej tilbage uden at starte tid.

**Forudsætning** — En hel spilfil åbnes lokalt. Klienten har kun adgang til det frigivne udsnit og lokale valg.

**Afhænger af** — [Valg og låsning af kamp](../gdd-graph.md#gdd-node-action.setup) · [Ét sekund og pause](../gdd-graph.md#gdd-node-action.tick)

| Prøve | Før | Handling | Forventet resultat |
| --- | --- | --- | --- |
| [Almindelig](../gdd-graph.md#gdd-node-scenario.boot.normal) | En hel spilfil åbnes lokalt. | Vent på grafik og motor. | Titlen er synlig med uret på nul. |
| [Modprøve](../gdd-graph.md#gdd-node-scenario.boot.control) | Grafikken er beskadiget. | Åbn filen. | Forklaring og prøv igen, ingen fremrykning. |
| [Samtidig](../gdd-graph.md#gdd-node-scenario.boot.turn) | Filen åbner i højformat. | Vend to gange. | Ét startvalg og nul sekunder. |

**Fejl der skal fanges** — Kør riget/tests/spilstart.cjs. En indlæsningsfejl skal give en vej tilbage uden at starte tid.

[Til kapitlerne](#handlinger-og-modprøver)

### Vælg eller fortsæt

[`action.start-menu`](../gdd-graph.md#gdd-node-action.start-menu) · [Krav](../gdd-graph.md#gdd-node-rule.start-menu) · Vejen til kronen · Prøver `start-menu.normal` til `start-menu.file`

Vis kampens mål, filvalg, indstillinger og en sikker vej til sidste gemning.

Vis kampens mål, filvalg, indstillinger og en sikker vej til sidste gemning. Luk, en ugyldig fil og gentagne valg må ikke kassere den gamle kamp.

**Forudsætning** — Lillebælt er gemt. Klienten har kun adgang til det frigivne udsnit og lokale valg.

**Afhænger af** — [Åbn spillet](../gdd-graph.md#gdd-node-action.boot) · [Før kampstart](../gdd-graph.md#gdd-node-action.chronicle-frame) · [Genafspilning og versionskontrol](../gdd-graph.md#gdd-node-action.replay)

| Prøve | Før | Handling | Forventet resultat |
| --- | --- | --- | --- |
| [Almindelig](../gdd-graph.md#gdd-node-scenario.start-menu.normal) | Lillebælt er gemt. | Tryk Fortsæt. | Gendan den gemte tid på pause uden film. |
| [Modprøve](../gdd-graph.md#gdd-node-scenario.start-menu.control) | Nyt besøg uden kamp. | Tryk Escape. | Titlen bliver stående uden bagvedliggende spilvalg. |
| [Samtidig](../gdd-graph.md#gdd-node-scenario.start-menu.touch) | 568 × 320 eller 844 × 390. | Åbn menuen igen under en størrelsesændring. | Fil og de primære valg kan nås uden rulning. |
| [Modprøve](../gdd-graph.md#gdd-node-scenario.start-menu.file) | En god gemning findes. | Vælg en uforenelig fil. | Fejlmelding og gyldig gemning bevaret. |

**Fejl der skal fanges** — Kør riget/tests/spilstart.cjs. Luk, en ugyldig fil og gentagne valg må ikke kassere den gamle kamp.

[Til kapitlerne](#handlinger-og-modprøver)

### Følg fortællingen

[`action.intro`](../gdd-graph.md#gdd-node-action.intro) · [Krav](../gdd-graph.md#gdd-node-rule.intro) · Vejen til kronen · Prøver `intro.normal` til `intro.silent`

Giv kontrol over dansk v4-tale, undertekster, animation, pause og spring over.

Giv kontrol over dansk v4-tale, undertekster, animation, pause og spring over. En stoppet film må hverken afgive lyd eller flytte hæren.

**Forudsætning** — Spilleren vælger introduktionen. Klienten har kun adgang til det frigivne udsnit og lokale valg.

**Afhænger af** — [Zoom og panorering](../gdd-graph.md#gdd-node-action.camera) · [Vælg eller fortsæt](../gdd-graph.md#gdd-node-action.start-menu) · [Krigståge](../gdd-graph.md#gdd-node-action.visibility)

| Prøve | Før | Handling | Forventet resultat |
| --- | --- | --- | --- |
| [Almindelig](../gdd-graph.md#gdd-node-scenario.intro.normal) | Spilleren vælger introduktionen. | Følg fortællingen. | Undertekster uden tags og første øvelse ved Fredericia. |
| [Modprøve](../gdd-graph.md#gdd-node-scenario.intro.control) | Fortælleren taler. | Spring over. | Talen stopper. Ingen angrebslyd eller ekstra spilsekund. |
| [Samtidig](../gdd-graph.md#gdd-node-scenario.intro.pause) | Filmen er aktiv. | Vend skærmen og vend tilbage. | Afspilning bliver på pause. |
| [Grænse](../gdd-graph.md#gdd-node-scenario.intro.silent) | Reduceret bevægelse og slukket lyd. | Åbn filmen. | Stille billede, læsbar tekst og vej til øvelsen. |

**Fejl der skal fanges** — Kør riget/tests/spilstart.cjs. En stoppet film må hverken afgive lyd eller flytte hæren.

[Til kapitlerne](#handlinger-og-modprøver)

### Lær at spille

[`action.tutorial`](../gdd-graph.md#gdd-node-action.tutorial) · [Krav](../gdd-graph.md#gdd-node-rule.tutorial) · Vejen til kronen · Prøver `tutorial.normal` til `tutorial.battle`

Afvent rigtig levering, uddannelse eller holdt forsvar i en særskilt øvestilling.

Afvent rigtig levering, uddannelse eller holdt forsvar i en særskilt øvestilling. Stop før første levering eller ryd planen. Ingen fremrykning på kladde, tid eller klik alene.

**Forudsætning** — Fredericia har 36 træ og en valgt ledig bonde. Klienten har kun adgang til det frigivne udsnit og lokale valg.

**Afhænger af** — [Varsling og kortfokus](../gdd-graph.md#gdd-node-action.alerts) · [Markering og ordrekø](../gdd-graph.md#gdd-node-action.commands) · [Første spillerhandling](../gdd-graph.md#gdd-node-action.first-action) · [Automatisk indsamling](../gdd-graph.md#gdd-node-action.gather) · [Følg fortællingen](../gdd-graph.md#gdd-node-action.intro) · [Kø, afbrydelse og tab](../gdd-graph.md#gdd-node-action.queue) · [Overtagelse af anlæg](../gdd-graph.md#gdd-node-action.transfer) · [Arbejdsplads og leverance](../gdd-graph.md#gdd-node-action.work)

| Prøve | Før | Handling | Forventet resultat |
| --- | --- | --- | --- |
| [Almindelig](../gdd-graph.md#gdd-node-scenario.tutorial.normal) | Fredericia har 36 træ og en valgt ledig bonde. | Hug træ. | Henter træ ved 36 og først efter levering 38. |
| [Modprøve](../gdd-graph.md#gdd-node-scenario.tutorial.control) | Bonden har endnu ikke leveret. | Stop og lad en anden levere. | Første bonde har ikke leveret. Ingen godkendelse af trinnet. |
| [Samtidig](../gdd-graph.md#gdd-node-scenario.tutorial.plan) | Pause og ledig vagtstue. | Planlæg, ryd, planlæg igen og fortsæt. | Kun én betaling og én ny øksekriger efter ti sekunder. |
| [Grænse](../gdd-graph.md#gdd-node-scenario.tutorial.battle) | Tre sekunder før varslet. | Flyt hæren til Kolding og forsvar. | Først ved holdt by er øvelsen vundet. |

**Fejl der skal fanges** — Kør riget/tests/spilstart.cjs. Stop før første levering eller ryd planen. Ingen fremrykning på kladde, tid eller klik alene.

[Til kapitlerne](#handlinger-og-modprøver)

### Afslut øvelsen

[`action.tutorial-return`](../gdd-graph.md#gdd-node-action.tutorial-return) · [Krav](../gdd-graph.md#gdd-node-rule.tutorial-return) · Vejen til kronen · Prøver `tutorial-return.normal` til `tutorial-return.again`

Vend tilbage uden at ændre en anden kamp eller dens gemning.

Vend tilbage uden at ændre en anden kamp eller dens gemning. En afbrudt øvelse må aldrig skrives i kampens log eller gentage et gammelt signal.

**Forudsætning** — Spilleren har en åben kamp. Klienten har kun adgang til det frigivne udsnit og lokale valg.

**Afhænger af** — [Genafspilning og versionskontrol](../gdd-graph.md#gdd-node-action.replay) · [Ét sekund og pause](../gdd-graph.md#gdd-node-action.tick) · [Lær at spille](../gdd-graph.md#gdd-node-action.tutorial)

| Prøve | Før | Handling | Forventet resultat |
| --- | --- | --- | --- |
| [Almindelig](../gdd-graph.md#gdd-node-scenario.tutorial-return.normal) | Spilleren har en åben kamp. | Åbn og forlad træning. | Den samme kamp står på pause. |
| [Modprøve](../gdd-graph.md#gdd-node-scenario.tutorial-return.control) | Kampen er gemt. | Udfør en øvelsesordre og afbryd. | Samme gemte fil før og efter. |
| [Samtidig](../gdd-graph.md#gdd-node-scenario.tutorial-return.again) | Trin er afsluttet. | Vælg igen. | Kun den nye øvelses tilstand er aktiv. |

**Fejl der skal fanges** — Kør riget/tests/spilstart.cjs. En afbrudt øvelse må aldrig skrives i kampens log eller gentage et gammelt signal.

[Til kapitlerne](#handlinger-og-modprøver)
