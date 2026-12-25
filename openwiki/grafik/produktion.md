---
type: concept
title: Fra skitse til spil
description: Et udfyldt arbejdskort til havnen og fremgangsmåden fra SolidCraft og vektorer til levering i Bevy.
tags: [produktion, grafik, solidcraft, blender, bevy]
verified:
  - by: openwiki/0.9.0
    at: 2026-12-25T12:38:32.945Z
sources:
  - id: openwiki-source-060d4a68d204f21206928c9a
    resource: repo://grafik/proever/README.md
  - id: openwiki-source-e66c9459c0702cf939be4688
    resource: repo://pdd/README.md
  - id: openwiki-source-63aa5933ca7d1e604923a15c
    resource: repo://regler/grafik/handlinger.md
  - id: openwiki-source-f8ed1c3162a8e4bdfac47b32
    resource: repo://regler/grafik/produktion.md
generated: { by: "codex", at: "2026-12-25T12:38:32.945Z" }
---

# Fra skitse til spil

[Art Bible](art-bible.md) · [Katalog](katalog.md) · [Handlinger](handlinger.md) · [Prøver](kontrol.md) · [Produktionsvejledning](../../regler/grafik/produktion.md)

Begynd ved den opgave, du har fået. Hvis du ændrer kajens form, skal du også se på last, valg og færdigmelding. Hvis du ændrer farve på lagerets ikoner, kan du begynde ved vektorerne.

| Opgave | Åbn først | Aflever |
| --- | --- | --- |
| Bygning, menneske, udstyr eller skib | [Bestilling](#bestil-en-familie) og [SolidCraft](#modellér-i-solidcraft) | Redigerbar kilde, mål, genkendelig form, delnavne og eksport. |
| Lys, materiale og bevægelse | [Materialer og lys](#materialer-og-lys) og [bevægelse](#bevægelse-og-pakning) | Lag med fælles holdepunkt, korrekt kontakt og prøver ved skift af retning. |
| Ikon, panel eller historiebillede | [Vektorer og billedtekst](#ikoner-paneler-og-historiebilleder) | Redigerbare lag, udgaver i spillets størrelse samt tekst ved spørgsmål og svar. |
| Integration og bedømmelse | [Bevy](#fra-fil-til-bevy) og [kontrol](kontrol.md) | Valgt variant i samme kamp før og efter, også ved en forventet fejl. |

| Modellen fra SolidCraft | Prøve med lys og materialer |
| --- | --- |
| ![Anløbsbroen set i SolidCraft](../../kilder/grafik/DT-SolidCraft.png) | ![Den samme bro efter gengivelse](../../kilder/grafik/DT-Anloebsbro.png) |

[Åbn kilderne til prøven](../../grafik/proever/README.md). Brug kun SolidCraft til at ændre selve geometrien. Ved en ny skibstype kan et smukkere lys ikke rette en forkert stævn.

## Planlæg efter en scene

Begynd med spørgsmålet, som billedet skal besvare. I Sydhavn er det, om havnen kan bygge en færge nu. Lav tre små tegninger af samme grund, først ledig, derefter under opførelse og til sidst klar. Sæt dem ved siden af hinanden i spillets størrelse. Hvis kun en byggeprocent gør dem forskellige, skal der ændres i omridset.

| Trin | Arbejd fra venstre mod højre | Gå videre når |
| --- | --- | --- |
| 1 · Fra skov til skib | Kyst, kamera og markering → bonde, langhus og skov → byggeriets lag og havn → færge → lager, ordre og hjælp | Hele forløbet kan bedømmes ved 0,5, 1 og 3. Begge for tidlige køb kan afvises uden billedrester. |
| 2 · Hold Helsingør | Torv og værn → fodfolk, spejder og skibe → last, told, syn, skader, besættelse og resultat | Slutsekundets tre udfald kan skelnes. En skjult båd røber sig ikke på minikortet. |
| 3 · Riget | Viden på kysten, alle projekttegn → Danmarkskort, is, magt og tre sejrsveje → Haralds samling og kildelæsning | Byerne kan findes i alle relevante tider. Et gammelt mål og et aktuelt mål forveksles ikke. |
| 4 · Hele udvalget | Resterende stedmotiver og profiler, renæssance, Grevens Fejde, alternativ historie, holdspil, afslutning og kreditering | Hver af de 210 familier har en afgørelse og de nødvendige leverancer. Alle handlingsrækker kan efterprøves. |

Den [oprindelige plan](../../regler/grafik/produktion.md) omfattede 117 handlinger. De fem nye ved [spilstart](../arbejdsgange/vejen-til-kronen.md) bringer tallet op på 122. Se [kapitel 18](handlinger.md#18--vejen-til-kronen) for de ekstra billedprøver.

Trinene styrer rækkefølgen. Brug midlertidige navneskilte til en afhængighed fra et senere trin. Prøven med den afhængighed forbliver åben. Den lærde E02 er derfor med i trin 2, så figuren kan genkendes, før vi tilføjer hele forskningsvisningen i trin 3.

## Bestil en familie

Kopiér skemaet til et Markdown-arbejdskort. Giv **hver konkret leverance** sit eget filnavn og sin egen status. Brug samme familie-id på alle afledninger. Skriv én grund til hvert bevidst fravalg.

| Felt | Eksempel på en udfyldt bestilling |
| --- | --- |
| Familie, scene og spillerbehov | B04 og D08 · C01 Sydhavn · Kan jeg bestille en færge? |
| Grundlag | [Byggereglen](../../regler/spilleregler.md#05--byggeri-produktion-og-forbedringer), [tidsforløbet](../../kontrol/spilleregler-1.md#et-forløb-fra-første-klik-til-færdig-færge), [havn og værft](../../kilder/kroenike/soefart.md#havn-og-værft-er-forskellige-steder). Sidste kilde er en begrebsforskel, ikke en tegning af Sydhavn. |
| Tid og usikkerhed | Tidlig havn i fælles prøve. Træværk, mål og tovvindinger er valgt til spillet. Ingen præcis historisk lokalitet. |
| Ophav og brug | Original grafikprøve fra projektet. Indfør skaber, dato og kilde pr. import. Afklar genbrug af alle overflader, skrifter og billeder inden udgivelse. |
| Leverancer | Grundmarkør, pæle, halvfærdigt og færdigt dæk, kajforkant, frigivet ordre, beskadiget tilstand, kortikon og dansk hjælpetekst. |
| Fælles mål | Centrum på den samme vandgrund. Hold kajpunkt, arbejdssted og adgang til søkanten uændret mellem faser. |
| Afhængigheder | J05, J06, M01, X01, X03, X13, G04, G07 og F01. Ingen automatisk lodsning eller ekstra havneplads. |
| Bevis | Billeder ved 28, 29, 41, 53, 54 og 64, ordrehistorik og sammenligning med samme kamp uden grafik. |
| Status | [Prøve af broen](../../grafik/proever/README.md). Resten af havnen og en afprøvning i Bevy udestår. |

Brug trinnene **beskrevet → skitse → prøve → til gennemgang → godkendt**. Ved fejl markeres den berørte variant med årsag og seneste brugbare version. En ramme kan være godkendt til teknik, mens historisk gennemgang stadig er åben. Angiv illustration, historisk kontrol, teknisk prøve og spiltest i separate felter med navn på bedømmer og dato, når de er udført.

## Kilder og billedvalg

1. Vælg et sted, en funktion og et tidsrum. Find den relevante kilde i Krøniken. Notér afsender, genstand eller tekst, præcist afsnit og hvad der faktisk støtter formen. En nutidig kopi af et skib kan forklare konstruktion uden at dokumentere metallet i de oprindelige nagler.
2. Markér på skitsen det iagttagne, det sandsynlige og det frie. Gem konkurrerende tolkninger ved reelt forskellige dateringer. Kontrollér byens fire tidsudsnit mod [stedtabellen](../../kilder/kroenike/byer.md#atten-steder-på-danmarkskortet). Indtegn først en senere mur eller bro, når perioden og kortet understøtter den.
3. Skeln retten til at bruge en illustration fra dens værdi som historisk belæg. Registrér ophav, kilde, aftalt brug, ændringer og kreditering separat for hver del. Brug egne nye former og teksturer. Et referencebillede, et skærmbillede fra et andet spil eller en fil uden afklaret ophav går ikke automatisk med i spilpakken.
4. Afprøv først omrids i sort, derefter tre lysværdier og så fuld farve. Sammenlign i gruppe med nabomotiver. Bevar en lille visning fra samme kamera sammen med hver korrektur.

## Modellér i SolidCraft

**Geometri.** Brug udelukkende SolidCraft via `solidcraft-cli` eller MCP til oprettelse, ændring, inspektion og eksport af 3D-modeller. Skriv forventede mål før arbejdet. Vælg et stabilt nulpunkt og navngiv hver del efter dens rolle. Brug parametre for gentagelser som spær, fag, planker og pæle. Bevar én redigerbar SC-kilde. Den bærer den geometriske historik.

**Prøv delene.** Sammenhold reelle mål med de aftalte. Tæl lukkede dele, undersøg samlinger og frigang og kør kontrol for overlap på hele modellen. Notér enhver tilsigtet gennemføring med delnavne og begrundelse. Uafklarede par er ikke et grønt resultat. Afprøv mindst én anden værdi for hvert vigtigt fælles mål, genskab den rigtige værdi og kontrollér efter genåbning. Prøv hele bevægelsen for port, slynge, ror eller roende arme. For figurer skal hænder møde værktøjet, fødder møde jorden og leddene kunne bevæges uden at bytte side.

**Overførsel.** Brug [GLB-eksporten](https://docs.solidcraft.io/guide/files.html). SolidCraft-kilden bruger mm og Z op. GLB leverer meter og Y op. Kontrollér én kendt afstand ved overførslen, stævnens retning eller figurens blikretning og om delnavne og grundfarver overlever. Ved 2.368 mm forventes 2,368 meter langs samme fysiske retning. Undgå en ekstra skalering med 1.000. Ret geometriske fejl i SolidCraft og eksportér på ny. Den tidligere [broprøve](../../grafik/proever/README.md) indeholder både kilden og en afledt GLB.

Kør følgende fra projektets rod med en ledig arbejdsmappe. Prøven er et eksempel på kommandoerne. Et nyt motiv skal altid have sit eget kort og egne mål.

```sh
arbejde=$(mktemp -d)
solidcraft-cli eval grafik/proever/bro/Anloebsbro.sc
solidcraft-cli run --in grafik/proever/bro/Anloebsbro.sc --out "$arbejde/bro.glb"
solidcraft-cli snapshot grafik/proever/bro/Anloebsbro.sc --out "$arbejde/kontrol.png" --view iso --no-grid --no-axes
```

## Materialer og lys

Giv grundfarve, glans, ruhed og retning et navn pr. overflade. Begynd med træets åretegning og en fugtig bund. Gentag samme overflade på tre naboplanker og se efter gennemgående sømme. Læg kun slid der, hvor fødder, fortøjning og værktøj kan ramme. Sammenlign med de store farveflader fra Art Biblen, før du lægger flere små detaljer på.

[MaterialCraft](https://github.com/storytold/materialcraft) og [TextureCraft](https://github.com/storytold/texturecraft) er kandidater til denne del. Afprøv én gentagelig egetræsflade og send den som `.mcmat` til overfladeprøven. Kontrollér UV-retning med et nummereret kvadratnet og plankernes ender. Gem farve i sRGB, normal og øvrige data som lineære værdier. Registrér hvilke kanaler der er brugt og kontrollér normalretningen med et strejflys. Materialeprøven må hverken flytte delene eller blive en afhængighed i selve spillet. Brug broens eksisterende overflade som reference, indtil udvekslingen er afprøvet.

[Blender](https://docs.blender.org/manual/en/latest/render/output/animation.html) bruges til lys, animation og gengivelse af de allerede modellerede dele. Gem lysretning, kamera, udsnit, farvevisning og trin i tid. Afgør ud fra [det medfølgende script](../../grafik/proever/bro/lys.py), om et forslag ændrer udtrykket. Lås kamera og lys mellem vinkler. En skygges retning skal blive i verden, når figuren vender sig. Skift posen, ikke personens mål. Ved uegnede led, bevægelige dele eller silhuetter går opgaven tilbage til SolidCraft.

Ved første gennemløb bruges selvstændige gennemsigtige billeder. Optag grundform, ejermaske, skygge og eventuelt forgrund som adskilte lag, hvor ejerskab eller dybde kan skifte. Kontroller lys og mørk baggrund for sorte eller lyse kanter. Undgå både indbrændt og dynamisk skygge på samme sted.

## Bevægelse og pakning

1. Lav stillingerne hvile, kontakt og afslutning. Ved et hug sættes fødderne først, overkroppen flytter vægten, hånden og redskabet følger, og bladet møder stammen. Stop og skift opgave i en mellemstilling. Ret springet ved at bevare fælles holdepunkt gennem hele klippet.
2. Tag de otte retninger fra [bevægelsesreglen](../../regler/art-bible.md#bevægelse-og-virkning). Nummerér billeder fra nul. I et ark med otte billeder pr. retning ligger første sydvendte billede ved indeks 32. Et andet antal billeder pr. retning kræver ny angivelse af kolonner.
3. Brug én konstant ramme gennem et klip med plads til højeste fane og længste spyd. Beskæring kræver en tilsvarende gemt forskydning pr. felt. Kopiér kantfarver ud i mellemrummet, hvor filtrering kan trække en nabo ind. Test lille størrelse og mindste zoom. Brug separate ark til det, der skal kunne frigives igen.
4. Gem anker i pixels fra øverste venstre kant, billedmål, rækker, kolonner, margen, mellemrum, klip og varighed, sløjfe eller engang, ejermaske, lag og ordnede overgangsbetingelser. Et tal for et anslag er en tegneanvisning. Det er aldrig et signal til simulationen.
5. Hvis et skib forsvinder, fjern også skum og alle tilknyttede lys i samme visning. En genbrugelig virkning skal kunne startes igen uden gammelt spor. Afprøv uden animation med et fast tegn og samme angivne frist.

## Ikoner, paneler og historiebilleder

[VectorCraft](https://github.com/storytold/vectorcraft) bruges til omrids og redigerbare vektorer. Bevar separate lag til opgave, ejer og tilstand. Tegn i et felt på 64 × 64 med et roligt yderområde. Brug første række i [lagerprøven](../../grafik/proever/atlas/ressourcer.svg) som sammenligning. Kontrollér ordenen før eksport. [FigCraft](https://github.com/storytold/figcraft) bruges til sammensætning og prøver af dansk tekst, antal cifre, alarm og tastaturfokus. Eksportér den valgte ramme med alfa. Hold tekst og tal som udskiftelige felter i Bevy.

```sh
vectorcraft-cli convert grafik/proever/atlas/ressourcer.svg "$arbejde/lager.png" --scale 1
figcraft-cli info grafik/proever/arbejdsfiler/ressourcer.figcraft
figcraft-cli export grafik/proever/arbejdsfiler/ressourcer.figcraft --node 2 --out "$arbejde/ramme.png"
```

Ramme 2 gælder netop denne fil. Se efter den rigtige ramme ved ny import. [ArtCraft](https://github.com/storytold/artcraft) og [PhotoCraft](https://github.com/storytold/photocraft) kan afprøves til farveskitser og billedkomposition. [AniCraft](https://github.com/storytold/anicraft) og [EffectCraft](https://github.com/storytold/effectcraft) er muligheder til små tegn og effekter. Ingen kræves til at afvikle spillet.

For en historisk illustration leveres et udsnit til spørgsmålet og et lag til forklaringen. Eksempelvis får O-B04 de to sejlruter først. Ved svar føjes Nyborg og årstallet til som historisk forklaring. Vis stadig kun ét toldsnit på selve spillekortet. Skriv billedtekst og alternativ tekst til begge faser. Læs dem højt i rækkefølge og kontroller, hvad man kan lære uden billedet.

## Fra fil til Bevy

Foreslået navn er `b04_havn_i_klar_sv_00.png`. Felterne er familie, motiv, spilalder, tilstand, retning og løbenummer. Brug `alle` og `fast` hvor alder eller retning ikke varierer. Bevar stabile id'er ved ny eksport. Angiv kildeversion og værktøjsversion i arbejdsnotatet. De tidligere prøver bevarer deres navne.

| Placering i en kommende produktion | Indhold |
| --- | --- |
| `grafik/kilder/b04/` | SC, tegning og tilladte arbejdsfiler. Kilder og redaktionelle valg i Markdown. |
| `grafik/arbejde/b04/` | Gengivelse, rå billeder, masker, sammenligninger og kasserede varianter. Hold dem ude af udgivelsen. |
| `assets/grafik/b04/` | Kun frigivne PNG-ark eller GLB, tilhørende metadata og nødvendige teksturer. |
| `grafik/proever/` | Medfølgende eksempler. De er adskilt fra en fremtidig kørende klient. |

**Valg af gengivelse.** Begynd med billeder til gentagne små elementer og et fast kamera. Sammenlign en [Bevy-scene med GLB](https://bevy.org/examples/camera/projection-zoom/) og [et billedark](https://bevy.org/examples/2d-rendering/sprite-sheet/) med samme målestok, lys, udsnit og antal. Mål kold start, billedtid for typiske og langsomme billeder, hukommelse, tegningskald og synlige fejl på oplyst maskine. Brug både én bro og en fyldt havn. Gentag med en tæt hær. Notér opløsning og zoom. Vælg efter måling og læsbarhed. Filstørrelse alene afgør ikke valget.

**Grænseflade.** Klienten læser endelige tilladte hændelser fra Rust og Bevy. Vælg familie efter offentlig type, variant efter alder, fase og sted, retning efter vej og klip efter kendt opgave. Slå filer op med stabilt id og en vedvarende reference. Én delt billedkilde kan have mange forekomster. Tilføj ejerfelt og markører til sidst. Animationstid, ventende billedindlæsning og reservegrafik må ikke ændre kampur, id'er, økonomi eller ordrer.

**Fejl.** Ukendt eller hemmelig genstand giver intet grafisk opslag. Mangler en fil til en kendt og synlig genstand, brug et neutralt typeikon med ejertegn og et tekstnavn. Bevar lovlig markering, undgå ugyldige arkfelter og indrapportér den manglende variant lokalt. Hvis data er utilstrækkelige til at fastslå syn, så vis intet. Et manglende motiv er en åben udgivelsesfejl, selv når reserven fungerer.

## Gennemgang og ændring

En ny variant gennemgår først kontrol af kilde og ophav, dernæst teknik, dernæst en person, som prøver at genkende den i en rigtig kampsituation. Ved tvivl om historien gennemgås sted, periode og sikkerhed særskilt. Ved tvivl om læsbarhed prøves den uden farver og på alle tre baggrunde fra stilprøven. Registrér svar, tidspunkt og hvad der blev forvekslet uden at give personen facit.

Sammenlign samme ordrelog med og uden grafik efter hvert sekund. Kontroller særligt tomt syn, ny ejer, pause, hurtig genindlæsning og samtidig afslutning. [Prøveplanen](../../kontrol/grafik.md) angiver de bevidste fejl, som skal opdages. En ny type kræver katalogrække, variant og handling før frigivelse. Hvis ændringen også ændrer kampadfærd, behandles det som en selvstændig regelændring. Bevar den forrige version og ret kilden frem for at male en fejl væk på et enkelt billede.
