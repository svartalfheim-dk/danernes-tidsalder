# Art Bible for Danernes Tidsalder

**Arbejdsudgave 1 · 24. december 2026**  
[Alle motiver](grafik/katalog.md) · [Fra handling til billede](grafik/handlinger.md) · [Produktion](grafik/produktion.md) · [Prøver](../kontrol/grafik.md) · [OpenWiki](../openwiki/grafik/art-bible.md)

En bonde går mellem en mørk skov og stråtaget ved Sydhavn. På stranden står fire pæle. Først når dækket er lagt, arbejdspladsen er åben, og havnetegnet skifter, skal spilleren forvente at kunne bygge en færge. Selv med slukkede animationer skal det være tydeligt, om det er tid til at bygge, vente eller sejle.

[Mikkels opdrag](../kilder/grafik/opdrag.md) er at samle vores visuelle beslutninger. Ord som **skal** beskriver krav til denne arbejdsudgave. Tal om farver, vinkel, antal billeder og arbejdstegningers størrelse er udgangspunkter for prøver. Kampens tal kommer altid fra [spillereglerne](spilleregler.md). Ved konflikt rettes grafikken og dens prøver.

## Billedsprog og læsbarhed

Sigt efter et skråt set Danmark med håndmalede farveflader, synligt tømmer, lavtliggende græskyster og dybt vand. På langt hold læser man havnens tværgående dæk, langhusets lave ryg og den runde sten ved bruddet. På nært hold kan man se tjærespor, rebsnoninger og de enkelte planker. Byg formen op af en mørk side, en stor mellemfarve og en kort lys kant. Brug færre fine streger i landskabet end i illustrationerne til Krøniken.

![Farveprøve fra lageret](../kilder/grafik/DT-Ressourcer.png)

| Brug | Farver til første prøve | Hvad skal være synligt? |
| --- | --- | --- |
| Vand og afstand | `#20414B`, `#427478`, brænding `#B7CEC0` | Lav kontrast i havet. Ingen hvid bølge under et skjult skib. |
| Mark og skov | `#878C4D`, `#486442`, skygge `#273E35` | En arbejder skal kunne stå foran skoven med både mørkt og lyst tøj. |
| Træ, strå og tegl | `#77432B`, `#C58C4E`, `#DEB963`, `#A44B37` | Lange linjer langs planker og korte bundter på tag. Undgå gentaget højlys på alle sten. |
| Sten, frost og sne | `#607581`, `#94A8AC`, `#DBE6E0` | Brud har kantede flader. Is får brudlinje, overgangstegn og tidsangivelse. |
| Felt, skrift og ramme | `#12272B`, `#FFEBBA`, messing `#BF9756` | Lys brødtekst på mørkt felt. Messing markerer fokus og hierarki. |
| Advarsel og afslag | `#F0AB54`, `#FF826E` | Ur eller kryds, grund, sted og mulig handling. Vis aldrig et grønt eller rødt felt alene. |

**Spiller 1–4** får i første prøve henholdsvis blå rude `#61B8F4`, rød gaffel `#EF7669`, gylden cirkel `#EDC15B` og lyslilla tværstreg `#CAA5F1`. Gentag kombinationen på rundel, sejlstribe, byfane og minikort med mørk bund og lys kant. Neutral er grå med tom midte. Tilføj et håndtryk for en allieret, to krydsede våben for en synlig fjende og en brudt rand for oprør. Brug spillerens id til grundtegnet, herskeren til portrættet og forholdet til tillægstegnet. Ved ny alliance ændrer kun det sidste sig.

**Formprøve.** Tegn først silhuetten i én farve. Se den foran skov, vand, sne og naboens fane ved 0,5, 1 og 3. Bed en anden udpege type, ejer og aktuel ordre uden værktøjstip. Ved en fejl ændres først omrids eller mellemrum, dernæst værdi og farve. Gem fejlen med det konkrete motiv og baggrunden.

## Kamera og placering

Brug et fast ortografisk kamera i første prøve med drejning 45° og højde 30° over horisonten. Det giver det klassiske 2,5D-udtryk med en rombe på 2 til 1. Ingen perspektivisk formindskelse eller krav om rotation. Koordinater i kampen er knuder, veje og fremskridt på veje. Der er ikke én fysisk meter pr. spilenhed.

En hjælperude i tegningen er 128 × 64 billedpunkter ved zoom 1. I det lokale tegneplan lægges et punkt (u,v) ved (64 × (u − v), 32 × (u + v)) med positiv billedhøjde nedad. (1,0) bliver (64,32) og (0,1) bliver (−64,32). Brug den samme projektion til valg, skygge og grafik. En stigning på skærmen kommer fra modellens projektion eller et tegnet løft. Bykortets visuelle afstande ændrer aldrig rejsetiden.

| Motiv | Første visuelle størrelse ved 1 | Fast holdepunkt |
| --- | --- | --- |
| Fodperson og rytter | Ca. 42 og 60 px høje, plads til våben i større ramme | Midt mellem fødder eller hove i kontakt med jorden. |
| Skib | 96–200 px langt afhængigt af rolle | Midt på vandlinjen. Stævnens retning og sted til last vises særskilt. |
| Anlæg | 1–3 hjælperuder i bredden | Midt på grunden med navngiven dør, arbejdssted og evt. kaj. |
| Vidunder | Op til fire hjælperuder i hovedformen | Samme grund i alle faser. Tårne må ikke flytte målet. |
| Tegn og markering | 32 px grundikon, kilder i 64 og 128 | Centrum af ikonet. Fokusramme i skærmkoordinater. |

Zoom gælder fra 0,5 til 3 i trin på 0,25 omkring markøren. Fjern først pynt, dernæst små detaljer. Bevar spillertegn, valgring, kritisk status og frist. Zoom eller panorering må hverken flytte den valgte enhed, ændre tidsforløbet eller bytte om på to klikmål. En gruppe på samme knude vises med samlemarkør, antal og en liste til entydigt valg. Små visuelle forskydninger ændrer ikke kampafstand.

Tegn bund, kyst, veje, grundskygger, vejtegn, figurer og huse, overliggende tagdele, virkninger og brugerflade i den rækkefølge. Sortér overlappende figurer og bygningsdele efter fodpunktets billedhøjde og ved lighed stabilt id. Del en bro i bagkant, dæk og forkant. Gør en dækkende forgrund lokal og delvist gennemsigtig ved et synligt valgt mål. Et tag, en skygge og skumsprøjt må aldrig opsluge et klik. Lad minikortet bruge de samme filtrerede positioner som scenen.

## Tidsaldre og kildevalg

| Alder | By og materialer | Mennesker og skibe | Tegn på fremskridt |
| --- | --- | --- | --- |
| I · Vikingetiden | Lave langhuse, buede langsider, jord, tømmer, strå, tjæret træ. | Uld, hør, skjolde, enkle værktøjer. Adskil bred fragtbåd og langt krigsskib. | Ristede linjer og en enkel knude på rådets tavle. |
| II · Tidlig middelalder | Trækirke eller tidlig stenfase efter sted, træborg, handelsbod, brygkar. | Hætte, bue, værkstedsredskaber, net ved kaj. | Bueåbning og segl. |
| III · Højmiddelalderen | Murpartier, høj port, tegl, spir og hvælv kun ved belæg. | Rytter, brynje, armbrøst, bredere handelsskrog i relevante kilder. | Takket skjoldrand og gotisk åbning. |
| IV · Renæssancen | Teglgavle, slot, batteri, værft og udbygget kaj. | Krudtvåben, røg, master og kanonporte. | Kobberkant og symmetrisk gavl. |

En alder låser muligheder op. En ældre gård kan fortsætte med sit gamle tag. Vis en erstatningsbygning først ved godkendt færdigmelding. Daterede kampagner bruger byens konkrete byggefase. Senmiddelalderlige eksempler kan optræde under III med deres egen dato. Undgå at tegne Jellings nuværende kirketårn som en del af Haralds anlæg. Ved uenighed om Koldinghus viser kildenoten begge dateringer. Ved manglende belæg vælges en neutral form eller et geografisk pejlemærke.

Brug [stederne](../kilder/kroenike/byer.md#atten-steder-på-danmarkskortet), [personerne](../kilder/historie/personer.md), [dragterne](../kilder/kroenike/hverdag.md), [udstyret](../kilder/kroenike/militaer.md), [skibene](../kilder/kroenike/soefart.md), [magten](../kilder/kroenike/magt.md) og [byggefaserne](../kilder/kroenike/byggeri.md) ved hver skitse. En form fra et fund, en rekonstruktion, et sagn og en fri spilregel skal kunne skelnes med tekst. Der findes ét portrætgrundlag pr. hersker. Tilføj navn, relevant periode, kilde til dragten og usikkerhed om udseendet. Ingen opfundne citater eller historiske våbenmærker uden belæg.

## Bevægelse og virkning

Begynd med otte retninger i rækkefølgen nord, nordøst, øst, sydøst, syd, sydvest, vest, nordvest **på skærmen**. Hver række dækker én retning, kolonnerne er billeder i tid. Hold samme ramme og fodpunkt gennem hele klippet. Spejl kun hvis våbenhånd, sejl, skrift, lys og kendetegn stadig er korrekte. Brug markører for fodisæt, slip, anslag og hvile. Genbrug bevægelser på kompatible kroppe. Kontrollér både redskab, kontaktflade og læsbarhed ved udskiftning.

| Klip | Forslag til første billedserie | Start, stop og modprøve |
| --- | --- | --- |
| Hvile | 6 billeder ved 6 pr. sekund, sløjfe | Vægt fra hæl til tå. Stop straks ved ordre. En slukket sløjfe viser rolig grundstilling. |
| Gang, ridt, sejlads | 8 ved 10, 12 ved 12, 8 ved 8 | Fod, hov eller åre skal have kontakt. Farten følger vejen. Stands uden at glide ved ankomst eller blokade. |
| Arbejde | 10 ved 10 for hug, høst, byg og reparation | Redskabet møder sit arbejde. Skift på ny ordre. Anslaget giver aldrig udbytte af sig selv. |
| Angreb | 8 ved 12 for nærkamp og skud. 12 ved 12 for blide, kanon og bredside. | Spænd, slip og fald til ro. Ét bekræftet træf kan give én virkning. Ingen ny skade ved gentaget billede. |
| Træf og ophør | 3 ved 12 for reaktion, 8 ved 10 for fald eller forlis | Slut i en kort diskret rest uden klikmål. Fjern skjulte virkninger straks. |

Et klip med otte billeder og otte retninger har 64 felter. Ved 96 × 96 bruger de 2.359.296 byte i ukomprimeret RGBA8 uden ekstra kant eller mindre udgaver. Ét klip kan bruges af mange bønder. Lageret skal ikke vokse med 64 nye billeder pr. bonde. Hold udstyr og ejermærker adskilt, hvor de følger kroppen korrekt. Brug selvstændige felter til skiftende silhuetter. Ved tab af et klip vises en kendt hvilefigur og den aktive ordre som tegn.

Følg [motorreglens kampsekund](rust-og-bevy.md#et-kampsekund). Interpolér kun mellem oplysninger, spilleren må se. Ved pause fryses tidsafhængige effekter. Ved genindlæsning tegnes den frigivne tilstand på ny, uden ekstra betaling, lydsignal eller gentaget opdagelse. Brug en stabil kombination af kamp, interval og hændelse til kortvarige effekter. Forskellige billedhastigheder skal give samme resultat.

## Syn og hemmeligheder

| Oplysning | Tegn | Udelad |
| --- | --- | --- |
| Aldrig set | Neutral tåge og tilladte offentlige tekster | Terrændetaljer uden viden, position, id, spor, målfelt og forhåndsvisning. |
| Kendt landskab | Tidligere udforsket kort, dæmpet | Ny fældning, aktuel røg, spor og ændret aktivitet uden nyt syn. |
| Mål sidst set | Grå markør med type, sidste sted og observationstid | Aktuel bevægelse, skygge, liv, ejerændring, last og angrebsknap. Slet ved ny tom observation. |
| Synligt nu | Tilladt figur, tegn, liv og aktuel handling | Alt hvad spilleren eller en aktiv allieret ikke har udsyn til. |
| Offentlig undtagelse | Ved vidunder vises annonceret by og fremdrift. Vis også udtrykkeligt offentlige kampmål. | Arbejder, forsvar, andre byggerier og aktivitet i området forbliver under den normale synsregel. |

Filtrér inden dannelse af tegnelister, partikler, minikort, markør, hjælpetekst, tastaturfokus og Krønikens tilbud. Fjern også gamle kølvandsstriber og tilknyttede lys ved tab af syn. Sammenlign to ellers ens scener med og uden et skjult skib. Alle synlige lag og valg skal være identiske. Ved udløb af delt syn udføres samme kontrol i det afsluttede interval.

## Brugerflade og Krønike

**I kampen** ligger lager og befolkning i toppen, minikort ved nederste kant, det valgte mål med handlinger ved siden af og varsler i sit eget spor. Reservér plads til flere samtidige advarsler og en dansk årsag i fuld længde. Prioritér nærmeste frist, derefter laveste id. Et panel må ikke afsløre ukendte mål. Ved smal visning samles sekundære oplysninger bag et tekstnavngivet valg. En trussel, en frist og et afslag skal fortsat kunne ses.

**Tekst og betjening.** Brug som prøve en rolig antikva til titler og en enkel grotesk til tal og ordrer. Prøv dansk ÆØÅ, æøå, »citationstegn«, minus og tabellariske cifre. Start ved 16 px brødtekst og 20 px vigtige tal i en visning på 1.600 × 900. Afprøv også 1.280 × 720 og 200 % tekst. Lad indhold bryde eller rulle uden at skjule knapper eller ændre læserækkefølgen. Kontroller egen kontrastmålsætning på 4,5 til 1 for almindelig tekst og 3 til 1 for store tegn og kontrolkanter mod den faktiske baggrund. Giv fokus en dobbelt rand. Tilbyd stillestående varsler og roligt vand, når bevægelse er reduceret.

**Lageret** viser træ, mad, sten, sølv, sild og øl i den rækkefølge. Ved valg vises tilgængeligt, bundet og ændringen over 60 afsluttede sekunder hver for sig. Vis aldrig sild som automatisk mad. Hver ordre har ikon og tekst for ledig, valgt, i kø, under arbejde, sat på pause, blokeret med første grund eller afsluttet. Tastatur og markør skal tilbyde samme lovlige valg.

**Krøniken** bruger et roligt læsefelt med tid og sted, spørgsmål, kildebetegnelse, illustration med billedtekst og tydelig knap til svar. Placer forbeholdet sammen med svaret. Før svar vises kun den del af motivet, som spørgsmålet forudsætter. Tjek også alternativ tekst og billednavn. Gem ikke løsningen i en farve, en titel eller en kildeknap. Afspil aldrig et klip automatisk. [Krønikens regler](kroenike.md) afgør genåbning, lokale kilder, valg af netlink og forskellen på *Din kamp* og *Historien*.

## Omfang og godkendelse

Kataloget definerer grafiske familier. En række kan kræve mange retninger, byggefaser og filformater. Den samme brik kan løse flere behov. Den færdige mængde filer afgøres af de valgte varianter. De illustrative eksempler er mærket som prøver. Ingen går videre til udgivelse alene fordi der findes en PNG.

Følg [arbejdsrækkefølgen](grafik/produktion.md) og derefter [kontrollen](../kontrol/grafik.md). Kontroller den berørte række i [handlingsoversigten](grafik/handlinger.md). Hvis der ikke kan findes et synligt signal, dokumenteres den tilsigtede tavshed. Et nyt mål eller en ny effekt kræver sin egen regelændring.
