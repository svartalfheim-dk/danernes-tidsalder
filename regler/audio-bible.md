# Audio Bible for Danernes Tidsalder

**M8.5 · Et levende Danmark · Striden om Lillebælt**

En spiller, der kigger på en gård, skal kunne høre, når Kolding får brug for hjælp. En spiller med lyden slået fra skal kunne opdage præcis den samme fare, se hvor den kommer fra, og nå at flytte hæren. Det er målestokken for hvert klip.

Mikkel valgte M8.5 og godkendte én ny fiktiv dansk rådgiverstemme. Replikker, rolle, signaler, farver, styrker og tidsmarkører nedenfor er designvalg for prøven. Hornet er et spilsignal. Rådgiveren citerer ingen historisk person. Kysten er en fortolkning af et sted ved Lillebælt. Historiske oplysninger hører hjemme i [Danernes Krønike](../kilder/kroenike/byer.md).

## Kontrakt for syn og tid

Denne regel supplerer [Art Bible](art-bible.md#bevægelse-og-virkning), [kampsekundet](rust-og-bevy.md#et-kampsekund) og [kapitel 03 og 15](spilleregler.md). Se [målet og modprøverne](../riget/maal-m85.md) og [det versionsbundne grafudsnit](../udvikling/m85/README.md).

1. Rust afgør arbejde, syn, skader, fald, ejer og udfald. Browseren må alene bruge spillerens frigivne udsnit. Et skud kræver syn til begge ender. Et fald kræver et bekræftet tab på et synligt felt. En enhed, der forsvinder i tågen, må aldrig udløse et fald.
2. En ny meddelelse om mobilisering har kampagnens eget nummer. Et slag har sit sekund og sin plads i listen af synlige træffere. En virkning kan starte højst én gang pr. hændelse. En tegning flytter aldrig et livspoint, indsætter aldrig en vare og kan aldrig påvirke en maskinbeslutning.
3. Ved indlæsning eller åbning af et udsnit er øjeblikkets skud og fald brugt. Bevar selve tilstanden. Genopfør hverken varsel, gammel pil, resultat, fald eller stemme. Et efterfølgende nyt skud skal virke. Samme princip gælder ved tab af fokus og gentegning.
4. Manuel pause standser tid og lyd. Kamera og planlægning virker fortsat. Skift til højformat og skjul af fanen standser spillet. En ny meddelelsesboks fryser verden, mens dens eget signal og tale må høres. Når menuer åbnes, er der ro til at læse. Spilleren kan prøve hornet i indstillinger.
5. Ingen afspilning må udskyde et spiltik. En oversprunget tegnestilling må stadig udløse sit anslag ved passage af tidsmærket. Et manglende klip efterlader den synlige handling intakt. Spilsekunder, kamera og log må kunne gentages uden Web Audio.

## Hvad man skal kunne høre

Landskabet ligger lavt. Arbejde og ordrer lyder tættere på. Våben er korte og tydelige. Hornet skal bryde igennem én gang. Der er en lille pause, før rådgiveren tager over. Undgå uafbrudt tale under selve slaget. Militær situation og stednavne står altid i teksten.

| Hændelse | Lyd og rytme | Det synlige svar | Hvornår den ophører |
| --- | --- | --- | --- |
| Åbent kort eller landsby | Ét 15 s kystforløb med vand, vind og fjerne fugle. Landsbyen får 79 % af kortets miljøstyrke. | Kyst, vandløb, røg og spor på vandet | Menu, pause, rapport, skjult fane eller afslutning. Ingen parallelle kyster. |
| Sejlads | Én gentagelse af åreslag i vand, så længe et synligt skib sejler | Åreblade og krusninger ved spillerens eller en offentliggjort rivals færge | Ingen årer i værftet, på is, ved ruteplan eller efter ankomst |
| Feltordre eller rejse | Kort højt træklik for accept. Dybere dobbeltknæk for afvisning. | Besked med udfald eller konkret grund | Udføres ved motorens svar. En kladde er tavs. |
| Skovarbejde | To hug på skift. Højst ét pr. arbejdssekund for holdet. | Brunt skaft, lys æg, knæ og ryg følger hugget. Spåner ved kontakt. | Kun ved arbejdsstedet. Stop, ny ordre eller opbrugt skov standser slagene. |
| Bue eller nærkamp | Kort strengsmæld ved slip. Jernanslag ved kontakt. | Spændt bue, lys eller rød pil, udfald, reaktion og kort anslagsmærke | Højst ét pr. synlig hændelse. Ingen lyd af gamle observationer. |
| Fjendtlig mobilisering | Et sænket horn og en replik efter 1,42 s | By, modstander, antal, frist og to handlemuligheder | Ingen lyd før offentliggørelse eller når man åbner meldingen igen |
| Afsluttet slag | Hurtigere horn med træklik ved vundet slag. Langsomt horn ved tab. Kun ved forsvar følger tale. | By, udfald, tab, overtal og resterende varer | Ét resultat ved overgangen. En gemt beretning er tavs. |

### Rådgiverens manuskript

En opdigtet rådgiver taler tydeligt og tæt på spilleren. Han giver et kort varsel eller en melding om en afsluttet begivenhed. Han ved aldrig mere end kortet. Stemmeprøven er syntetisk dansk. Ordlyden står også i [meddelelserne](../riget/web/rivaler.js).

| Anledning | Replik | Kildelyd |
| --- | --- | --- |
| Offentlig trussel | »Fjenden nærmer sig. Gør klar til forsvar!« | [raad.mp3](../riget/assets/lyd/raad.mp3) |
| Holdt by | »Vi holdt stand. Fjenden trækker sig.« | [holdt.mp3](../riget/assets/lyd/holdt.mp3) |
| Mistet by | »Vi har mistet byen.« | [tabt.mp3](../riget/assets/lyd/tabt.mp3) |

## Bevægelse i samme sekund

[Figurerne](../riget/web/figurer.js) tegnes i Canvas som serier af stillinger. Figurerne har en fælles højde på 100 tegneenheder og et fast fodpunkt. Retningen vælges i otte trin med nord først, med uret. Hænder, fødder, hofte, ryg, hoved, klinge, skjold og streng tegnes i lag. Tilpas lagene ved vending, så højre hånd beholder våbnet. Blå og rød fodring angiver side. Fjendens trekant og bærerens 4-tal skal stadig kunne læses i lille format.

| Serie | Stillinger og tid i et spilsekund | Læsetegn og prøve |
| --- | --- | --- |
| Hvile | Seks, forskudt efter id | Rolig vejrtrækning med fødder i jorden. Stop straks ved gang. |
| Gang | Otte på 0,75 s | Modsatte arme og ben, knæ bøjes, den frie fod løftes. Sidste del af sekundet står figuren på destinationsfeltet. Ingen interpolation på tværs af manglende observationer. |
| Arbejde | Ti på 1 s | Sving om skulder, knæ og albue. Kontakt ved 0,60. Økse til skov, segl på marken og hoved af metal ved brud, byggeri og reparation. Kun skov har sit eget arbejdsklip i denne udgave. |
| Kamp | Otte på 0,75 s | Øksekrigeren fører skjoldet frem og lader øksen falde. Bueskytten løfter buen og spænder strengen. Pilens bane løber fra 0,25 til 0,54. Nærkampens kontakt er ved 0,38. |
| Reaktion | Tre fra 0,54 til 0,79 | Synligt mål trækker overkroppen væk et kort øjeblik. Livsbjælken følger hele tiden simulationen. |
| Fald | Otte på 0,80 s | Knæene synker. Figuren falder til siden og toner væk uden klikfelt. En skjult position giver ingen rest. |
| Overfart | Otte på 1 s | Årer drejer om rælingen. En kort krusning vises, når bladet er i vandet. Markøren følger ruten. |

**Reduceret bevægelse** starter med enhedens ønske, indtil spilleren selv vælger. Vis grundstilling, placering, ordrer, ringe, tal, farver og tekst. Frys røg og vand. Spring glid, partikler, udfald, fald og flyvende pile over. Opdatér ruten og personerne på hele spiltrin. Lydstyrken vælges særskilt.

## Mix og betjening

Åbn **Menu → Lyd og bevægelse** fra Danmarkskortet eller landsbyen. **Spillyd** slukker alle spor. **Prøv hornet** tester det valgte niveau. Valgene ligger lokalt under `danernes-tidsalder.lyd.1` og påvirker aldrig gemte ordrer. Hvis browseren afviser lokal lagring, gælder valget i den åbne spilfil.

| Spor | Start | Hører til |
| --- | ---: | --- |
| Vind og vand | 36 % | [Kyst](../riget/assets/lyd/kyst.mp3), [årer](../riget/assets/lyd/aarer.mp3) |
| Arbejde og kamp | 65 % | [Hug A](../riget/assets/lyd/hug1.mp3), [hug B](../riget/assets/lyd/hug2.mp3), [streng](../riget/assets/lyd/pil.mp3), [jern](../riget/assets/lyd/jern.mp3), [accept](../riget/assets/lyd/ja.mp3), [afslag](../riget/assets/lyd/nej.mp3) |
| Varsler | 72 % | [Horn](../riget/assets/lyd/horn.mp3) og klik ved vundet slag |
| Rådgiver | 80 % | De tre talte meldinger ovenfor |

Første valg af kamp aktiverer Web Audio. Ét afkodet klip deles mellem afspilninger. Hvert spor har sin egen styrke med korte glid ved ændring. En fælles kompressor dæmper spidser over −12 dB med forholdet 5 til 1. Ingen nye arbejdsslag eller kampanslag ved seks aktive kilder. Højst én instans af hvert klip. Saml ens anslag inden for 170 ms målt på klientens aktive tid. Det forhindrer en mur af slag ved 8× hastighed. Tale og horn har forrang og følger almindeligt taletempo.

## Fra optagelse til spilfil

1. Bestil hvert motiv separat. Beskriv materiale, afstand, rum og tydelig start og afslutning. Optag et stille kystmiljø uden tale. Hold rådgiveren tør og fri for baggrund. Brug den samme godkendte stemme til alle tre replikker.
2. Kontrollér varighed, toppenes niveau, stilhed og taleslutning. Lyt til hele optagelsen. Kassér utilsigtet tale, utydelige anslag og praktisk tavse forsøg. I denne prøve blev et næsten tavst pileskud fravalgt. Det valgte klip er et kort smæld.
3. Klip ved stille punkter. Kysten kom fra 16 sekunder, delt ved 8 og samlet i omvendt rækkefølge med 1 sekunds krydsfade. Arbejdshuggene er to separate kontakter. Rådgiverens klip begynder 0,38, 4,55 og 9,25 s inde i den første rene læsning og varer 3,55, 3,92 og 2,45 s.
4. Eksportér i 44,1 kHz. Kysten er stereo ved 128 kbit/s. Andre klip er mono ved 96 kbit/s. Lyt til hver færdig fil i hovedtelefoner og efterprøv senere på telefonhøjttaler. Gem kun brugte klip i [lydmappen](../riget/assets/lyd/). Den personlige stemme og fortsættelsesdata følger aldrig med et byg.
5. [Byggeværktøjet](../riget/byg.py) indlejrer filerne. Start uden server og netværk. Kør [browserprøven](../riget/tests/levende.cjs) og kontrollér [resultaterne](../kontrol/et-levende-danmark.md). Hvis et klip ændres, skal man sammenligne det med bestillingen og versionsbinde den nye udgave.

Effekter, kyst og tale er skabt til denne prøve med Sound. Ingen optagelser fra inspirationsspil indgår. Musik, flere stemmer, afstandsmix, særskilte lyde til hver erhvervsgruppe og en fuld produktion af grafikark er åbne muligheder. Replikker, overgange og læsbarhed skal også bedømmes af mennesker på fysiske enheder.
