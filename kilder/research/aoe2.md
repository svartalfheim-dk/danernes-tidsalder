# Age of Empires II som designreference

Kildenote fra 24. december 2026. Udgangspunktet er The Age of Kings og den almindelige kamp i Definitive Edition med udvalgte udvidelser. Mekanikker, spilformer og strategier beskrives på forskelligt niveau. En bestemt versions tal gælder kun i den angivne sammenhæng. Designforsøgene er egne idéer til Danernes Tidsalder.

Mikkels [Wikipedia-link](https://en.wikipedia.org/wiki/Age_of_Empires_II) er brugt til overblik og afgrænsning af originalen. [Fandom-linket](https://ageofempires.fandom.com/wiki/Age_of_Empires_II) blev forsøgt åbnet, men adgangen var blokeret. Ingen af beskrivelserne afhænger af den side. Den originale manual er læst i en [offentlig arkivkopi](https://manuals.plus/m/bede02f48ca7b2aae252168379555520636b871dcd6c6fdba8ba2766ea0186e2.pdf). Sidetal følger manualens kapitler, som kan være forskudt i PDF-læseren.

Kortlægningen dækker de centrale systemer, samspillet mellem dem og alle tilgængelige teknologier i det afgrænsede datasæt. Den udelader en fuldstændig registrering af individuelle kampagnescripts, særregler for hvert kort, alle ændringer gennem tiden og modifikationer. [Teknologinoten](teknologier.md) og [kodenoten](kode.md) angiver de undersøgte revisioner.

## Hvad kan man udvikle?

I den almindelige kamp i Age of Empires II er der forskel på at åbne nye muligheder, forbedre en bestemt type enhed, styrke sin faktiske position og få point. En spiller med den største hær kan være bagud i forskning. En teknologisk førende spiller kan stå uden en hær til at udnytte det.

### Fire tidsaldre

Som udgangspunkt foregår skiftet ved bycentret. Her er [de officielle grundpriser og eksempler på adgangskrav](https://www.ageofempires.com/learn-to-play/advancing-aoe2/). Priser og krav kan afvige med civilisation, indstillinger eller scenarie. Tallene er referenceværdier fra Age of Empires II.

| Trin | Grundpris | Eksempel på adgang | Nyt strategisk valg |
| --- | --- | --- | --- |
| Mørk tidsalder | Start i et almindeligt parti | Grundlæggende bebyggelse | Mere arbejdskraft, spejding eller sikring af basen? |
| Feudaltid | 500 føde | To kvalificerende bygningstyper, fx mølle og tømmerlejr | Tidligt pres, skytter, rytteri, smedje eller forsvar? |
| Borgtid | 800 føde og 200 guld | Fx smedje og stald | Flere bycentre, riddere, borge, klostre eller belejring? |
| Kejsertid | 1.000 føde og 800 guld | Fx universitet og belejringsværksted eller én borg | Avancerede våben, dyre sluttrin eller et vidunder? |

Ved grundpriserne er det 2.300 føde og 1.000 guld for alle tre skift. Dertil kommer kravet om bygninger og den tid, hvor køen er optaget. En modstander kan bygge sin hær for de samme ressourcer, mens man venter.

### Forskellige slags fremskridt

| Hvad rykker sig? | Hvad investerer man i? | Hvad bør spilleren kunne aflæse? |
| --- | --- | --- |
| Civilisationens alder | Bygninger, opsparing og tid | Nye muligheder og resterende ventetid |
| Arbejdsproduktivitet | Redskaber, ganghastighed, bæring, landbrug, fiskeri og minedrift | Leveret mængde pr. minut, med rejsetid |
| Produktionskraft | Parallelle bygninger og kortere produktionstid | Hvor mange enheder økonomien reelt kan levere |
| Enhedslinje | Fx bueskytte til armbrøstskytte eller ridder til et højere ryttertrin | Hvilke eksisterende og fremtidige styrker investeringen gavner |
| Fælles forbedring | Smedjens kampværdier og specialforskning | Alle berørte typer, også forsvar eller skibe, hvor det gælder |
| Nye evner | Fx bedre sigte mod bevægelse eller nye mål for munke | Hvad der nu er muligt, ud over talændringen |
| Forsvar og kortviden | Udsyn, tårne, mure og efterretninger | Hvor meget tidligere man kan reagere |
| Marked og diplomati | Handelsnet, logistik og billigere tribut | Nettoindtægt, omkostning og følsomhed over for afbrydelse |
| Særvalg | Civilisationens egne teknologier og alternativer | Hvilke økonomiske og militære begrænsninger ændres |
| Faktisk militær magt | Antal, sammensætning, placering, terræn, tempo og forsyning | Hvad der kan nås og forsvares inden for et bestemt tidsrum |

Se [teknologitræ og civilisationer](https://www.ageofempires.com/learn-to-play/civilizations-game-modes-aoe2/), [økonomi og militær](https://www.ageofempires.com/learn-to-play/military-and-economy-aoe2/), [detaljer om flåden](https://www.ageofempires.com/news/a-new-naval-warfare-in-age-of-empires-ii-definitive-edition/) og [den analyserede dataversion](https://github.com/SiegeEngineers/aoe2techtree/blob/e56728e76b7d08301fba7b18d5f16bc8554c109a/data/data.json). Det sidste punkt er en strategisk vurdering. Hvis ti ryttere står på den forkerte side af et bælt, kan fem spydfolk ved havnen være den stærkere lokale styrke.

## Point og magt

I det klassiske slutregnskab er **Military, Economy, Technology og Society** kategorier. Man køber opgraderinger via bygninger og betaler med ressourcer. En stigning i kategorien teknologi udløser ikke automatisk næste tidsalder.

| Kategori | Hvad afspejler den i grove træk? | Hvor kan spilleren tage fejl? |
| --- | --- | --- |
| Militær | Tab man påfører modstanderen, herunder besejrede eller overtagne styrker | Tidligere sejre fortæller ikke, hvor meget der står klar nu |
| Økonomi | Beholdninger og værdi bundet i imperiet | Høj opsparing kan også være ubrugte muligheder |
| Teknologi | Gennemført forskning og udforskning | Mere kortkendskab kan løfte stillingen uden et nyt våben |
| Samfund | Bl.a. værdien af borge og vidundere | Et kostbart monument siger lidt om et akut angreb |

Den [oprindelige manual, afsnittet om pointsejr](https://manuals.plus/m/bede02f48ca7b2aae252168379555520636b871dcd6c6fdba8ba2766ea0186e2.pdf#page=18) forklarer, hvordan bl.a. oplagring, anvendelse af varer, tab og kortopdagelse påvirker stillingen. [Den officielle DE-vejledning](https://www.ageofempires.com/learn-to-play/ending-a-match-aoe2/) advarer mod at læse for meget ud af en mindre pointforskel. [Spillernes gennemgang af de fire kategorier](https://gaming.stackexchange.com/questions/16783/age-of-empires-2-score-system/16784) er en sekundær kilde. Vi bruger kategorierne som forklaring og undgår en fælles præcis formel på tværs af udgaver.

En valgt pointsejr gør scoren til et mål. [Elo i rangerede holdkampe](https://www.ageofempires.com/news/updates-to-ranked-team-game-elo-calculation/) hører til spillerens vurdering på tværs af partier. I almindeligt AoE II køber man typisk enhedsforbedringer for hele linjen. Et individuelt erfaringsniveau for hver almindelig soldat er en anden mekanik.

## Hvor kommer Knowledge ind?

I [Rise of Nations-manualen](https://steamcdn-a.akamaihd.net/steam/apps/287450/manuals/Manual.PDF) beskriver afsnittene *Knowledge* og *Library* en særlig god parallel. Lærde på universiteter producerer viden. Biblioteket rummer tidsaldre og fire separate forskningsrækker. Viden er råstoffet. De fire rækker er valgmulighederne. Det kan være dette system, du husker, men erindringen kan ikke knyttes sikkert til ét spil.

| System | Sådan flyttes grænsen for rigets muligheder |
| --- | --- |
| Rise of Nations · Military | Udvid den militære kapacitet og befolkningsrammen |
| Rise of Nations · Civic | Udbyg samfundet med flere byer og territorial udvikling |
| Rise of Nations · Commerce | Hæv loftet over økonomisk aktivitet og udvid handelen |
| Rise of Nations · Science | Gør videre udvikling mere effektiv og åbn nye muligheder |
| Age of Empires III DE | Erfaring under kampen giver mulighed for forsyninger og fordele fra hjembyen |
| Age of Empires IV · abbasiderne | Vælg fløje i Visdommens Hus og opbyg samtidig en guldalder gennem bebyggelsen |
| 0 A.D. | En enhed med en forfremmelsesregel kan optjene erfaring og passere personlige tærskler |

Sammenlign [Rise of Nations, forskningsrækker](https://gamefaqs.gamespot.com/pc/556040-rise-of-nations/faqs/23561), [Age III og forsyninger](https://www.ageofempires.com/news/aoe3de-inside-overview/), [abbasidernes særlige udvikling](https://www.ageofempires.com/games/age-of-empires-iv/civilizations/abbasid-dynasty/) og [0 A.D.s kode for erfaring](https://github.com/0ad/0ad/blob/61a3b9507d974084e6badb88a0826bd89a6d5b8b/binaries/data/mods/public/simulation/components/Promotion.js#L57-L98).

## Hvad gjorde spillet godt?

Ensemble Studios [beskriver selv](https://www.gamedeveloper.com/design/postmortem-ensemble-studio-s-age-of-empires-ii-age-of-kings), hvordan et meget bredt første oplæg mistede fokus. Holdet prioriterede bl.a. computermodstandere, fælles bevægelse, en synlig teknologioversigt, automatisk formation og lettere håndtering af arbejdere. Min fortolkning er, at mindre besvær ved rutinearbejde gav mere plads til langsigtede valg.

**Tre hypoteser for Danernes Tidsalder**

1. En synlig pris er mere interessant end et usynligt tillæg. Når ledingen indkaldes, skal man kunne se både hærens vækst og den mistede høst.
2. En fordel er værd at spille om, hvis flere modtræk er mulige. Mod en stærk toldmagt kan man omdirigere handelen, indgå en aftale eller erobre havnen.
3. En udviklingsgren skal ændre en beslutning. Hvis to investeringer altid er gode i samme rækkefølge, er der ringe grund til at gøre begge obligatoriske. Prøv dem på en sikker og en truet kyst.

## Grundvilkår og kampstart

[Age of Kings, spilformer](https://manuals.plus/m/bede02f48ca7b2aae252168379555520636b871dcd6c6fdba8ba2766ea0186e2.pdf#page=15), [DE om civilisationer og kampe](https://www.ageofempires.com/learn-to-play/civilizations-game-modes-aoe2/), [Wikipedia om seriens anden udgave](https://en.wikipedia.org/wiki/Age_of_Empires_II#Gameplay) og [den officielle introduktion](https://www.ageofempires.com/learn-to-play/getting-started-aoe2/).

| Nr. | Mekanik | Hvad gør den ved spillerens valg? | Forsøg i Danernes Tidsalder |
| --- | --- | --- | --- |
| 1 | Realtid | Økonomi og kamp fortsætter samtidigt. Opmærksomhed bliver en knap ressource. | Lad et fiskeri fortsætte under en belejring. Kan spilleren opdage et nyt angreb uden at forlade det første? |
| 2 | Startposition | De første træer, fødekilder, fjender og passager giver samme civilisation forskellige muligheder. | Kan to starter i Jylland give forskellige fornuftige åbninger? |
| 3 | Korttype | Åbne områder øger værdien af tidlig mobilitet. Flaskehalse og øer giver tid til at investere. | Sammenlign et landfast startområde med Bornholm uden at kopiere priserne mellem kort. |
| 4 | Kortvariation | En tilfældig kortopsætning gør spejderen relevant selv for erfarne spillere. | Bevar kysterne. Variér indlandets ressourcer og kontrollér adgangen til basale varer. |
| 5 | Civilisation | Startfordele, rabatter og særregler ændrer hvad en god åbning er. | Lad to herskere løse samme problem med forsvar henholdsvis handel. |
| 6 | Begrænset teknologitræ | Manglende sluttrin giver et tidspunkt, hvor man bør skifte hærtype. | Kan spilleren se en svaghed ved sin hersker før den første dyre investering? |
| 7 | Holdbonus | En egenskab kan gøre en partner stærkere, selv når egne enheder ikke er til stede. | Prøv en handelsfordel og undersøg, om den anvendes præcis én gang pr. deltager. |
| 8 | Scenarieregler | Startalder, startmidler, befolkning og sejrsmål kan flytte hele kampens fokus. | Vis forskellen på en åben samling af riget og en kampagne med et bestemt mål. |

## Udsyn, ordrer og opmærksomhed

[Spejder og åbning](https://www.ageofempires.com/learn-to-play/expanding-your-empire-aoe2/), [betjening og mål](https://www.ageofempires.com/learn-to-play/match-goals-aoe2/), [manualens oversigt over ordrer](https://manuals.plus/m/bede02f48ca7b2aae252168379555520636b871dcd6c6fdba8ba2766ea0186e2.pdf#page=39) og [openages observationer om delmål](https://github.com/SFTtech/openage/blob/600a29efc622c575f92668ac98b6e09b2ef1843c/doc/reverse_engineering/game_mechanics/waypoints.md).

| Nr. | Mekanik | Hvad gør den ved spillerens valg? | Forsøg i Danernes Tidsalder |
| --- | --- | --- | --- |
| 9 | Udforskning | Et ukendt kort gør tid brugt på spejdere til en investering. | Kan et fund af en ubeskyttet havn ændre planen for en invasion? |
| 10 | Krigståge | Udforsket land og aktuelle fjendepositioner er forskellige oplysninger. | En fjendtlig rytter forlader synsfeltet. Dens videre vej forbliver ukendt. |
| 11 | Spejderens dobbeltrolle | Hurtige enheder finder føde, fjendtlige lejre og muligheder for chikane. En tabt spejder koster information. | Mål hvor længe et nyt skibsværft forbliver uopdaget. |
| 12 | Automatisk spejding i DE | Automatik frigør tid, mens manuel styring giver mere præcise svar. | Sammenlign søgning langs en valgt kyst med automatisk afdækning. |
| 13 | Forvarsling | Tårne, boliger og udsynsteknologi udvider det område, hvor man kan reagere. | Kan en vagtpost ved et sund give tid til at redde fiskerne? |
| 14 | Minikort | Kort over hændelser og enheder gør det muligt at skifte front på få øjeblikke. | Vis et angreb på Fyn under et togt ved Roskilde og mål, om spilleren finder stedet. |
| 15 | Gruppevalg og genveje | En fast gruppe kan genkaldes uden at miste fokus på en anden opgave. | Skift mellem flåde og hær uden at medtage en tilfældig bonde. |
| 16 | Mødesteder | Et produktionssted kan sende nye enheder direkte til arbejde eller fronten. | En ny landsbyboer går mod den anviste skov. Vis en blokeret vej. |
| 17 | Delmål og ordrekø | Flere planlagte stop giver kontrol over ruten og sparer gentagne klik. | Lad en flåde sejle uden om en toldhavn og derefter gå i land. |
| 18 | Ledige arbejdere | En genvej hjælper spilleren tilbage til en afbrudt arbejdsopgave. | En skov udtømmes under kamp. Kan spilleren finde alle ledige? |
| 19 | Synsfelt som vare | En sen, dyr spionteknologi kan omdanne rigdom til oplysninger. | Kan en efterretning afsløre en flåde i et tidsrum uden at give evigt udsyn? |

## Fra føde til arbejdskraft

[Råstoffer og kontrol](https://www.ageofempires.com/learn-to-play/control-resources-aoe2/), [ekspansion](https://www.ageofempires.com/learn-to-play/expanding-your-empire-aoe2/), [økonomi og hær](https://www.ageofempires.com/learn-to-play/military-and-economy-aoe2/), [Age of Kings om arbejdere](https://en.wikipedia.org/wiki/Age_of_Empires_II#Gameplay) og [spillets registrerede økonomiteknologier](https://github.com/SiegeEngineers/aoe2techtree/blob/e56728e76b7d08301fba7b18d5f16bc8554c109a/data/data.json).

| Nr. | Mekanik | Hvad gør den ved spillerens valg? | Forsøg i Danernes Tidsalder |
| --- | --- | --- | --- |
| 20 | Landsbyboerproduktion | Føde brugt på endnu en arbejder giver fremtidigt afkast og færre soldater lige nu. | Sammenlign et ekstra hold bønder med et tidligt forsvar. |
| 21 | Bycentrets tid | Et centralt produktionssted kan være optaget af fremgang i stedet for nye arbejdere. | Vis, hvem der venter, når en større investering tager køen. |
| 22 | Befolkningsloft | Huse kræver træ og byggetid. For sen udvidelse stopper nye enheder. | Prøv at nå loftet et sekund før en soldat er klar. |
| 23 | Civil eller soldat | De samme pladser kan finansiere større produktion eller beskytte den. | Kør samme forsvar med flere bønder, men færre permanente soldater. |
| 24 | Husdyr og bær | Nær føde er bekvem og begrænset. En let åbning skal afløses af vedvarende forsyning. | Lad det tidlige forråd slippe op midt i et byggeri. |
| 25 | Jagt og lokning | En hurtig fødekilde kan kræve styring og sætte en arbejder på spil. | Kan spilleren vælge en sikker langsom eller en udsat hurtig løsning? |
| 26 | Fiskeri | Arbejdet kan flyttes til vandet og dele kapacitet med den senere flåde. | Hvor meget koster det at forsvare en produktiv sildebanke? |
| 27 | Marker og gensåning | Træ omsættes til en løbende strøm af føde. Gensåning kan opsluge en byggereserve. | Giv kun træ til ét valg mellem såning og en ny båd. |
| 28 | Træ | Tømmer er fælles indgang til huse, militærbyggeri, skibe og ny føde. | Skal den sidste last gå til transport eller til mad næste vinter? |
| 29 | Guld | Knap betaling til eliteenheder og teknologi fremkalder kamp om ressourcer senere i spillet. | Prøv sølv som handelsvare og som betaling for lejesoldater. |
| 30 | Sten | Store forsvarsværker kræver særskilt indsamling og dermed et fravalg i resten af økonomien. | Kan man aflæse en forestående borg på modstanderens stenbrud? |
| 31 | Bæring og aflevering | Indsamlet last kan befinde sig mellem kilden og et afleveringssted. Gangtid ændrer reelt udbytte. | Forsvinder tømmer, hvis lagerbygningen falder under hjemturen? |
| 32 | Placering af lejre | Korte ruter kan være en bedre investering end øget arbejdshastighed. | Sammenlign en ny lejr med en bedre økse ved samme skov. |
| 33 | Udtømning | En tilbagetrukket skovkant eller en tom mine kræver nye investeringer og flytter konflikten. | To bønder når det sidste træ. Der kan højst afleveres det, der fandtes. |
| 34 | Flere bycentre | Parallel befolkningsvækst kan give et forspring, hvis føde og forsvar kan følge med. | Hvad mister spilleren ved at starte en ekstra købstad under et angreb? |

## Byggeri og forsvar

[Forsvar af økonomien](https://www.ageofempires.com/learn-to-play/defending-your-empires-aoe2/), [manualens ordreoversigt](https://manuals.plus/m/bede02f48ca7b2aae252168379555520636b871dcd6c6fdba8ba2766ea0186e2.pdf#page=37), [byggehastighed](https://github.com/SFTtech/openage/blob/600a29efc622c575f92668ac98b6e09b2ef1843c/doc/reverse_engineering/game_mechanics/build_speed.md), [reparation](https://github.com/SFTtech/openage/blob/600a29efc622c575f92668ac98b6e09b2ef1843c/doc/reverse_engineering/game_mechanics/repair.md), [garnison](https://github.com/SFTtech/openage/blob/600a29efc622c575f92668ac98b6e09b2ef1843c/doc/reverse_engineering/game_mechanics/garrison.md) og [byklokke](https://github.com/SFTtech/openage/blob/600a29efc622c575f92668ac98b6e09b2ef1843c/doc/reverse_engineering/game_mechanics/town_bell.md) i openages mekaniknoter.

| Nr. | Mekanik | Hvad gør den ved spillerens valg? | Forsøg i Danernes Tidsalder |
| --- | --- | --- | --- |
| 35 | Bygningens placering | Produktion tæt ved fronten forkorter forstærkningsvejen og sætter bygningen i fare. | Kan en havn beskydes fra modsatte kyst på et komprimeret kort? |
| 36 | Flere bygmestre | Ekstra arbejdere kan forkorte byggetiden med faldende gevinst pr. person. | Vil fire bønder på en vold gøre forskel inden hæren når frem? |
| 37 | Fundament | Et igangsat byggeri optager plads, mens det stadig kan blive afbrudt. | Fjern et påbegyndt tårn. Giv byggefeltet tilbage uden en færdig garnison. |
| 38 | Parallelt byggeri | Endnu en kaserne gør køerne hurtigere samlet, hvis økonomien kan føde dem. | Kan dobbelte værfter holdes i gang gennem et helt togt? |
| 39 | Palisade og stenmur | En billig forsinkelse kan købe tid til dyrere beskyttelse. | Hvad giver først værdi i en udsat jysk landsby? |
| 40 | Porte og huller | Åbninger afgør, om en mur faktisk ændrer ruten. | En venlig vogn og en fjendtlig rytter kommer samtidigt til en port. |
| 41 | Sammenhængende forsvar | Skov, vand og bygninger mindsker antallet af nødvendige murstykker. | Hvad sker der, hvis skoven i forsvarslinjen fældes? |
| 42 | Tårne og borge | Stationær ild dækker et begrænset område. Placering kan være mere værd end antal. | Lad en borg kontrollere en handelsvej, som også kan omgås. |
| 43 | Garnison | Arbejdere kan reddes og nogle forsvarsværker får større ildkraft. Arbejdet står stille imens. | Undersøg, om høsten stopper under et angreb og genoptages efter faren. |
| 44 | Alarm og tilbagevenden | En bred alarm er hurtig, men kan forstyrre mange fredelige opgaver. | Sammenlign én landsbys klokke med en lokal evakuering af kun fiskerne. |
| 45 | Reparation og heling | Vedligeholdelse af bygninger, maskiner og skibe koster arbejde. Heling har andre mål. | Skal en håndværker reparere havnen eller færdiggøre det næste transportskib? |
| 46 | Minimumsafstand | Fjender kan udnytte et forsvarsværks blinde vinkel, indtil teknologien ændrer den. | Kan angriberen nå helt ind til muren og stadig rammes? |

## Marked, sølv og samarbejde

[Age of Kings om diplomati, tribut og handel](https://manuals.plus/m/bede02f48ca7b2aae252168379555520636b871dcd6c6fdba8ba2766ea0186e2.pdf#page=45), [DE om handel og guld](https://www.ageofempires.com/learn-to-play/military-and-economy-aoe2/), [Wikipedias gennemgang](https://en.wikipedia.org/wiki/Age_of_Empires_II#Gameplay) og [observationer om markedet](https://github.com/SFTtech/openage/blob/600a29efc622c575f92668ac98b6e09b2ef1843c/doc/reverse_engineering/game_mechanics/market.md).

| Nr. | Mekanik | Hvad gør den ved spillerens valg? | Forsøg i Danernes Tidsalder |
| --- | --- | --- | --- |
| 47 | Direkte veksling | Ressourcer kan byttes med guld på markedet. En akut mangel kan løses til en pris. | Kan man købe de sidste sten til en borg uden selv at eje et stenbrud? |
| 48 | Prispres | Gentagen handel flytter kursen. En stor sælger reducerer værdien af senere salg. | Lad to spillere sælge sild efter hinanden og vis, hvem der påvirker hvem. |
| 49 | Handelsomkostninger | Forbedringer kan gøre omvejen gennem markedet mindre dyr. | Kan en købmand betale en investering hjem gennem mange små handler? |
| 50 | Handelsvogne | En tilbagevendende rute mellem markeder giver indtægt, så længe den kan holdes åben. | Afbryd ruten undervejs. Ingen gratis indtægt fra en aflyst tur. |
| 51 | Handelsskibe | Havne leverer en alternativ rute, som er udsat for andre angreb end landevejen. | Prøv handel med og uden kontrol over Øresund. |
| 52 | Afstand og tid | En lang rute kan betale mere pr. tur. Rejsetid og tab afgør gevinsten pr. minut. | Sammenlign sølv pr. minut for en kort sikker og en lang udsat rute. |
| 53 | Blokade | Man kan svække en rig modstander ved at ramme trafikken eller et endepunkt. | Brænd én havn. Besætningerne får en tydelig besked og en ny mulighed. |
| 54 | Tribut | En allieret kan få øjeblikkelig hjælp mod en omkostning. Teknologi kan sænke den. | Kan en sølvstærk hersker finansiere et fælles forsvar, før fjenden når kysten? |
| 55 | Diplomatisk holdning | Allieret, neutral eller fjende ændrer samspillet mellem styrker. Låste hold ændrer risikoen for forræderi. | Vis konsekvensen før en alliance brydes, også for igangværende handel. |
| 56 | Signaler og holdsejr | Kortsignaler og fælles mål kan koordinere hære uden fælles ejerskab. | En allieret peger på en landingsplads. Signalet giver ingen kontrol over fremmede soldater. |

## Fra våben til militær magt

[DE om militær og økonomi](https://www.ageofempires.com/learn-to-play/military-and-economy-aoe2/), [teknologitræ og asymmetri](https://www.ageofempires.com/learn-to-play/civilizations-game-modes-aoe2/), [forsvar](https://www.ageofempires.com/learn-to-play/defending-your-empires-aoe2/) og [mekaniknoter om kamp](https://github.com/SFTtech/openage/blob/600a29efc622c575f92668ac98b6e09b2ef1843c/doc/reverse_engineering/game_mechanics/damage.md).

| Nr. | Mekanik | Hvad gør den ved spillerens valg? | Forsøg i Danernes Tidsalder |
| --- | --- | --- | --- |
| 57 | Enhedslinjer | En opgradering løfter en hel type. Mange eksisterende enheder gør investeringen mere værd. | Sammenlign én og tyve bueskytter ved samme forskningspris. |
| 58 | Fælles forbedringer | Samme smedeteknologi kan gavne flere typer. En bred hær deler nogle investeringer. | Kontrollér en beslægtet enhed og en type, der skal være uberørt. |
| 59 | Modenheder | En billig specialisering kan standse en dyrere modstander. Det gør spejding værdifuld. | Giv en lille spydstyrke og et rytterhold samme budget. |
| 60 | Pansringsklasser | Nærkamp, projektiler og særlige bonusser har forskellig virkning mod forskellige mål. | Vis hvorfor en pil og en økse ikke virker ens mod skjolde. |
| 61 | Let rytteri | Fart giver adgang til baglandet og en vej ud, hvis fremrykningen lykkes. | Er det bedre at ramme forsyninger end at møde fronten? |
| 62 | Tungt rytteri | Kraftige enheder samler styrke på få pladser, men binder store værdier. | Mål tabet i sølv, hvis rytterne løber ind i en billig modstyrke. |
| 63 | Infanteri | Fodsoldater kan holde et smalt område og beskytte andre våbenarter. | Hold en rampe ved kysten længe nok til at landsætte næste gruppe. |
| 64 | Bueskytter | Afstand og samlet ild kan afgøre kampen, inden fjenden når frem. | Sammenlign åbent land med en beskyttet position bag en vold. |
| 65 | Kastevåben og skjolde | En specialiseret modvægt til skytter kan være sårbar over for hurtig nærkamp. | Kan en blandet hær stadig overraske en forsvarer med ensidig rustning? |
| 66 | Særstyrker | En civilisations egne enheder giver et særpræg og kan kræve en kostbar bygning. | Kan man genkende en herskers strategi på det, der kommer ud af en borg? |
| 67 | Guldfri reserver | Enheder uden guldpris får ny betydning, når let tilgængelige miner tømmes. | Kan spilleren stadig kæmpe efter tab af sin sidste sølvrute? |
| 68 | Skift af hærtype | En modstander, der investerer tungt i én løsning, kan blive fanget af et sent skift. | Er der tid og en realistisk økonomi til et modtræk? |
| 69 | Produktionsbygninger som mål | At ødelægge produktionskapacitet kan svække de næste kampe, selv hvis hæren overlever. | Sammenlign værdien af at ødelægge to værfter med værdien af at sænke to skibe. |

## Slagets geometri og styring

[Manualen om styring og kamp](https://manuals.plus/m/bede02f48ca7b2aae252168379555520636b871dcd6c6fdba8ba2766ea0186e2.pdf#page=40), [projektiler](https://github.com/SFTtech/openage/blob/600a29efc622c575f92668ac98b6e09b2ef1843c/doc/reverse_engineering/game_mechanics/accuracy.md), [højdeforskel](https://github.com/SFTtech/openage/blob/600a29efc622c575f92668ac98b6e09b2ef1843c/doc/reverse_engineering/game_mechanics/damage.md) og [formationer](https://github.com/SFTtech/openage/blob/600a29efc622c575f92668ac98b6e09b2ef1843c/doc/reverse_engineering/game_mechanics/formations.md). De præcise skadetal varierer mellem udgaver.

| Nr. | Mekanik | Hvad gør den ved spillerens valg? | Forsøg i Danernes Tidsalder |
| --- | --- | --- | --- |
| 70 | Angrebsstilling | Aggressiv forfølgelse kan trække enheder ud af en god position. | Lok en vagt væk fra kongens følge og se, om det var bevidst. |
| 71 | Defensiv stilling | En begrænset reaktion og tilbagevenden kan holde en passage dækket. | En fjende vender om. Hvor står vagten efter forfølgelsen? |
| 72 | Hold position | Skytter kan blive ved deres dækning i stedet for at bryde rækken. | Kan en svag fjende lokke forsvarerne ned fra en høj? |
| 73 | Passiv ordre | Spilleren kan ønske at undlade selv et muligt angreb. | Lad en skjult gruppe vente på signal ved en kystvej. |
| 74 | Patrulje og bevogtning | En rute eller en ledsaget enhed kan have brug for vedvarende beskyttelse. | Sammenlign fast vagt og patrulje på en handelsvej med to sårbare led. |
| 75 | Formation | Linje, tæt gruppe, spredning og flanker fordeler front og sårbarhed forskelligt. | Lad en samlet og en spredt gruppe møde samme kastemaskine. |
| 76 | Rute og sammenstød | En stor styrke kan sidde fast i en flaskehals, hvor få enheder får kontakt. | Kan en port forsvares mod en større hær uden usynlige blokeringer? |
| 77 | Højde | Terræn kan give værdi ud over afstand og antal. | Lad samme to styrker bytte plads på en skråning. |
| 78 | Rækkevidde og rytme | Første skud og tiden mellem skud kan udnyttes ved at flytte enheden. | Kan en let styrke vinde tid uden at få gratis angreb under bevægelse? |
| 79 | Projektilflugt | Præcise skud kan ramme et sted, målet har forladt. Forudsigelse kan ændre det. | Lad en rytter skifte retning efter affyring. |
| 80 | Koncentreret ild | At fjerne ét mål hurtigt reducerer modild. Overflødige skud spilder tid. | Sammenlign samlet beskydning med to grupper mod næsten besejrede mål. |
| 81 | Angreb mod jorden | Et område kan beskydes før en fjende når det. En dårlig forudsigelse koster en salve. | Skyd mod en tom landingsplads og kontrollér, at ingen usynlig enhed forfølges. |

## Belejring og søkrig

[DE om belejring](https://www.ageofempires.com/learn-to-play/military-and-economy-aoe2/), [manualen om søveje](https://manuals.plus/m/bede02f48ca7b2aae252168379555520636b871dcd6c6fdba8ba2766ea0186e2.pdf#page=48), [ændringer i flåden i DE](https://www.ageofempires.com/news/a-new-naval-warfare-in-age-of-empires-ii-definitive-edition/) og [træets enheder](https://github.com/SiegeEngineers/aoe2techtree/blob/e56728e76b7d08301fba7b18d5f16bc8554c109a/data/data.json). Beskrivelsen af fælles flådetrin og havnegarnison gælder den offentliggjorte DE-ændring.

| Nr. | Mekanik | Hvad gør den ved spillerens valg? | Forsøg i Danernes Tidsalder |
| --- | --- | --- | --- |
| 82 | Rambuk | Kan modstå pile på vejen frem, men kræver beskyttelse mod nærkamp. | Kan en bonde eller vagt true en rambuk, selv når tårnet ikke kan? |
| 83 | Kastemaskine | Områdeskade straffer tætte formationer og kan bringe venner i fare. | Send egne tropper ind i nedslagsområdet efter affyring. |
| 84 | Gennemtrængende skud | En lang række giver et andet mål end en spredt front. | Byt retningen på forsvarslinjen i en snæver port. |
| 85 | Langtrækkende belejring | En belejrer kan tvinge forsvareren ud af sikkerhed, når et våben rækker længere end borgen. | Kan et udfald afbryde belejringen inden næste skud? |
| 86 | Opstilling og nedpakning | Den stærke position kan ikke flyttes øjeblikkeligt. | Et våben under flytning får et angrebsmål. Skal det standse først? |
| 87 | Krudt | Sen udvikling kan åbne nye midler mod befæstninger og ændre kortets balance. | Giver en dyr renæssanceinvestering et kort vindue for gennembrud? |
| 88 | Havnens kø | Fiskerbåde, handelsfartøjer og krigsskibe konkurrerer om tid og træ. | Et skib er nødvendigt nu, men værftet har en økonomisk ordre i gang. |
| 89 | Søtransport | En hær kan krydse en barriere, men koncentrerer risiko i et fartøj. | Afprøv kapacitet, last, en besat kyst og en aflyst landgang. |
| 90 | Flådekamp | Galejernes rækkevidde, ildskibenes angreb og pansrede nærkampsskibe stiller forskellige krav til afstanden. | Hvad ændrer sig i en smal fjord, hvor man ikke kan holde afstand? |
| 91 | Sprængskibe | Et tab kan være en gevinst, hvis modstanderen har samlet hele flåden. | Kan en spredt eskorte reducere tabet? |
| 92 | Kystbeskydning | Søherredømme kan true befæstninger, selv før landgangen er mulig. | Kan et skib lukke en kyststilling uden også at beherske hele indlandet? |
| 93 | Delt flådeopgradering | Flere skibsfamilier løftes ved én investering. Andre specialskibe står udenfor. | Kontrollér, at transportkapacitet ikke vokser ved en ren kampforbedring. |
| 94 | Havnen som tilflugt | I den beskrevne DE-ændring kan fiskerbåde gå i ly og bidrage til havnens ild. | Mål prisen i tabt fiskeri, mens forsvaret er aktivt. |

## Tidsaldre og specialisering

[Officiel vejledning om tidsaldre](https://www.ageofempires.com/learn-to-play/advancing-aoe2/), [civilisationernes teknologitræer](https://www.ageofempires.com/learn-to-play/civilizations-game-modes-aoe2/), [marked og hær](https://www.ageofempires.com/learn-to-play/military-and-economy-aoe2/) og [data fra træerne](https://github.com/SiegeEngineers/aoe2techtree/blob/e56728e76b7d08301fba7b18d5f16bc8554c109a/data/data.json).

| Nr. | Mekanik | Hvad gør den ved spillerens valg? | Forsøg i Danernes Tidsalder |
| --- | --- | --- | --- |
| 95 | Aldersskift | Fremgang koster opsparing, adgang til bygninger og tid ved bycentret. Det åbner muligheder uden at levere en færdig hær. | Er den, der skifter først, udsat lige inden resultatet kommer? |
| 96 | Alternative adgangskrav | Ét dyrt anlæg kan i en bestemt overgang erstatte to forskellige anlæg. | Sammenlign en borg med to funktionelt forskellige investeringer. |
| 97 | Samtidig forskning | Forskellige bygninger kan forbedre flere dele af riget på samme tid. Hver enkelt har begrænset kapacitet. | Kan en forbedring af fiskeri køre parallelt med en rustning? |
| 98 | Specialiserede bygninger | Smedje, universitet, kloster, marked og værft giver forskellige indgange til fremskridt. | Vis forskning tæt på det problem, den løser. |
| 99 | Teknologikæder | Et sent trin giver tidligere trin værdi og skaber et behov for planlægning. | Vis manglende trin og omkostning direkte ved målet. |
| 100 | Produktivitetsforbedringer | En forbedring pr. arbejder vokser i værdi med antallet af arbejdere og den resterende spilletid. | Hvornår betaler nye redskaber sig før et planlagt togt? |
| 101 | Opgradering eller antal | Samme midler kan give flere svage enheder eller færre stærke. | Lad spilleren se, hvor mange aktive enheder en teknologi vil påvirke. |
| 102 | Unikke teknologier | Særvalg kan ændre en regel, f.eks. betalingsmiddel, adgang til en enhed eller en egenskab ved lavt helbred. | Giv en hersker en ændret beslutning frem for kun et højere tal. |
| 103 | Engangseffekt | En teknologi kan udløse mobilisering nu frem for et varigt tillæg. | Hvor meget koster det at forvandle arbejdere til soldater midt i høsten? |
| 104 | Fremgang gennem terræn og information | Mere udsyn, nye passager eller en sikker handelsrute kan øge den faktiske magt uden et teknologisk trin. | Sammenlign rigets muligheder før og efter kontrol over ét sund. |

## Klostre, relikvier og magtskifte

[Manualen om heling og relikvier](https://manuals.plus/m/bede02f48ca7b2aae252168379555520636b871dcd6c6fdba8ba2766ea0186e2.pdf#page=40), [sejrsvilkår](https://en.wikipedia.org/wiki/Age_of_Empires_II#Gameplay), [klosterteknologier](https://github.com/SiegeEngineers/aoe2techtree/blob/e56728e76b7d08301fba7b18d5f16bc8554c109a/data/locales/en/strings.json) og [openages observationer om omvendelse](https://github.com/SFTtech/openage/blob/600a29efc622c575f92668ac98b6e09b2ef1843c/doc/reverse_engineering/game_mechanics/monk_conversion.md).

| Nr. | Mekanik | Hvad gør den ved spillerens valg? | Forsøg i Danernes Tidsalder |
| --- | --- | --- | --- |
| 105 | Heling i felten | En dyr, såret enhed kan bevares, hvis spilleren får den ud af kampen. | Kan redning af en erfaren styrke betale sig målt mod genanskaffelse? |
| 106 | Omvendelse | En modstanders enhed kan skifte side. Det ændrer begge hære med én handling. | Afprøv sideskift som frivillig afhoppelse med tydelig varsling. |
| 107 | Genopladning | Efter et heldigt forsøg kan støttefiguren være ude af stand til at gentage det med det samme. | Kan modparten se sit tidsvindue til et fremstød? |
| 108 | Måltyper | Forskning udvider hvilke mål, der kan påvirkes. | Vis præcist hvorfor en særlig fæstning er undtaget. |
| 109 | Modstand og modtræk | En investering kan mindske risikoen for at miste en styrke eller forhindre fjenden i at overtage den. | Afprøv politisk loyalitet som alternativ til en militær bonus. |
| 110 | Transport af relikvier | En langsom bærer skal eskorteres til et gyldigt opbevaringssted. | Hvem forsvarer en udsat konvoj med kongelige regalier? |
| 111 | Passiv indtægt | Sikrede relikvier giver løbende guld, også når minerne er ved at slippe op. | Er en vedvarende indtægt stærk nok til at tiltrække et modangreb? |
| 112 | Samlet kontrol | I bestemte opsætninger udløser kontrol over alle relikvier en synlig nedtælling. | Test tab af netop ét mål et øjeblik inden den forventede sejr. |

## Sejr, kampformer og læring

[Den originale manuals sejrsvilkår](https://manuals.plus/m/bede02f48ca7b2aae252168379555520636b871dcd6c6fdba8ba2766ea0186e2.pdf#page=17), [afslutningen på en kamp i DE](https://www.ageofempires.com/learn-to-play/ending-a-match-aoe2/), [Empire Wars](https://www.ageofempires.com/games/aoeiide/empire-wars), [Battle Royale](https://www.ageofempires.com/news/aoe2de-update-42848/), [kampe og kampagner](https://www.ageofempires.com/learn-to-play/civilizations-game-modes-aoe2/), [Elo](https://www.ageofempires.com/news/updates-to-ranked-team-game-elo-calculation/), [genafspilning](https://support.ageofempires.com/hc/en-us/articles/9897722830100-Age-II-DE-Replays-on-PC) og [scenarier](https://support.ageofempires.com/hc/en-us/articles/360050397471-Scenario-Mods-Download-and-Installation-Instructions).

| Nr. | Mekanik | Hvad gør den ved spillerens valg? | Forsøg i Danernes Tidsalder |
| --- | --- | --- | --- |
| 113 | Erobring | En militær afgørelse kræver, at modstanderens relevante kapacitet fjernes. Små rester kan trække en afgjort kamp ud. | Kan erobring af byer afslutte kampen uden jagt efter den sidste båd? |
| 114 | Vidunder | Et meget dyrt byggeri kan starte en nedtælling. Forsvareren tvinger de andre til at angribe. | Skal et kroningssted være synligt for alle under et valg? |
| 115 | Pointmål | En valgt grænse kan gøre flere slags aktivitet relevante for sejr. | Hvad sker der, hvis forrådet alene står for den afgørende stigning? |
| 116 | Tidsgrænse | Højeste score på et bestemt tidspunkt ændrer værdien af en sen investering. | Vis stillingen før sidste vinter og gør pointreglerne gennemskuelige. |
| 117 | Kongemord | En beskyttet nøglefigur gør et gennembrud eller snigangreb afgørende. | Kan en konge flygte fra et tabt slot, og er konsekvensen tydelig? |
| 118 | Ressourcerig start | Death Match flytter udfordringen fra opsparing til hurtig produktion og kamp. | Brug den til at undersøge, om kampene fungerer uden ventetid på opbygning. |
| 119 | Udbygget start | Empire Wars starter med en fungerende økonomi og en senere tidsalder. | Prøv en købstad med bønder i arbejde og se, om spilleren hurtigt kan aflæse den. |
| 120 | Indsnævring | Battle Royale presser deltagerne sammen i et mindre område. | Kan vinter eller et kommende rigsmøde skabe et naturligt tidspres? |
| 121 | Kampagnemål | Kort, fortælling og særlige opgaver kan vende en grundregel på hovedet. | Brug et forsyningstogt som mål i ét scenarie, mens åben krig er for dyr. |
| 122 | AI og sværhedsgrad | Træning mod computeren giver gentagelige forsøg uden krav om en menneskelig modstander. | Se om to sværhedsgrader viser forskellige planer uden at kende skjulte enheder. |
| 123 | Flerspiller og alliancer | Flere beslutningstagere kan specialisere sig og angribe samtidigt. | Hvor meget betyder fælles planlægning sammenlignet med delte ressourcer? |
| 124 | Opgivelse | En spiller kan afslutte et tabt parti. Dermed kan man hurtigt prøve en anden strategi. | Gør konsekvensen tydelig ved holdspil, før ordren gennemføres. |
| 125 | Slutstatistik | Udvikling, økonomi og militære tab fortæller forskellige historier om det samme parti. | Vis hvornår faldet i føde begyndte i forhold til ledingen. |
| 126 | Genafspilning | En spiller kan undersøge en beslutning efter kampen og se oversete muligheder. | Genskab tidspunktet for en mislykket landgang. |
| 127 | Rangliste | En vurdering uden for det enkelte parti bruges til at sammenligne spillere. | Hold matchmaking adskilt fra styrke og adgang til teknologi i næste kamp. |
| 128 | Egne scenarier | Brugere kan skabe og dele andre mål end standardkampens. | Kan man beskrive en belejring og en handelsopgave uden at ændre grundsystemerne? |

## Strategier, der opstår af reglerne

Her er analysen min. Strategierne er mulige følger af reglerne. Se [officielle mål for kampens faser](https://www.ageofempires.com/learn-to-play/match-goals-aoe2/), [tidlig økonomi og spejdere](https://www.ageofempires.com/learn-to-play/expanding-your-empire-aoe2/), [forsvar](https://www.ageofempires.com/learn-to-play/defending-your-empires-aoe2/) og [Ensemble Studios’ tilbageblik på designarbejdet](https://www.gamedeveloper.com/design/postmortem-ensemble-studio-s-age-of-empires-ii-age-of-kings).

| Nr. | Mekanik | Hvad gør den ved spillerens valg? | Forsøg i Danernes Tidsalder |
| --- | --- | --- | --- |
| 129 | Byggerækkefølge | En indøvet åbning frigør opmærksomhed til afvigelser. Kortet skal kunne forstyrre planen. | Lad en manglende sikker skov ændre den bedste rækkefølge. |
| 130 | Tidligt pres | En tidlig lille hær kan betale sig alene ved at holde arbejdere væk fra arbejdet. | Mål tabt arbejdstid ved siden af tabte enheder. |
| 131 | Økonomisk vækst | Flere køer og arbejdere kan vinde en lang kamp på bekostning af det første forsvar. | Sammenlign åbninger efter både fem og femten minutter. |
| 132 | Hurtigt aldersskift | Spilleren kan springe en investering i den nuværende hær over for at nå et stærkere våben først. | Kan en billig blokade straffe den optimistiske plan? |
| 133 | Forsvarsorienteret vækst | Mure og udsyn køber tid. Passivitet kan afgive miner, havne og nyt land. | Kan en indhegnet spiller stadig tvinges til at åbne porten? |
| 134 | Angreb i et tidsvindue | En ny teknologi giver et forspring, indtil modstanderen har fundet et svar. | Se om spilleren kan omsætte teknologien til et angreb, før svaret er klart. |
| 135 | Afskæring | Kontrol over en nøglevej kan være billigere end et direkte angreb. | Prøv at afskære sølv fra øst uden at indtage København. |
| 136 | Afledningsmanøvre | Et mindre angreb kan flytte en større hær væk fra den egentlige landgang. | Mål om spejdere kan opdage vildledningen i tide. |
| 137 | Tilbagekomst | Skift af ressource, styrketype eller rute kan skabe et svar efter tabet af en nøgleposition. | Kan man fortsætte efter tab af Helsingør med en anden havn, en alliance eller et togt? |
