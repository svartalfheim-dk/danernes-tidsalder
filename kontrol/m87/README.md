# M8.7 · Fra første ordre til frit spil

**Lokal afprøvning den 25. december 2026.** Spilfilen gennemførte alle 18 kombinationer af seks skærmstørrelser og tre browsere samt tre ekstra telefonvisninger i Chromium. Ingen kendt blokering står åben i disse opgaver. Der deltog ingen forsøgspersoner. Om nye spillere forstår opgaven og kan gentage den på en fysisk Android-telefon er fortsat åbent.

[Spillevejledning](../../riget/fra-foerste-ordre.md) · [Krav](../../udvikling/m87/README.md) · [Kørselslog](proever.md) · [Feltprotokol](../../udvikling/m87/android.md) · [Observationsark](observationsark.md)

## Hvad ændrede sig i øvelse 2?

Mikkel kunne hente træ, men havde svært ved at gennemskue opgaven med krigeren. [Den oprindelige prøve](../../kilder/spiloplevelse-paa-android.md) fortæller ikke, hvor han gik i stå. Den gamle skærm viste bondens byggeordre **Vagtstue** samtidig med, at spilleren skulle finde det eksisterende hus via **Folk**.

I M8.7 er første valg selve huset eller skiltet over det. Spilleren prøver først en direkte ordre. Derefter giver en frisk opstilling mulighed for at lægge en plan uden at betale. I frit spil hedder bondens ordre **Byg vagtstue**.

| Fredericia i øvelse 2 ved 800 × 360 | M8.6 | M8.7 |
|---|---:|---:|
| Knapper, der kunne rammes i midten | 22 | 6 |
| Heraf med en side under 44 CSS-pixel | 20 | 0 |
| Tegnefladens andel af skærmen før knapper ovenpå | 54,6 % | 65,6 % |

**Før** · Chromium, M8.6 ved `099fcd8`. Øvelsens første landsbyvisning.

![Bonden er valgt. Et tryk på knappen Vagtstue vil bestille byggeri.](foer.png)

**Efter** · Chromium, samme størrelse. Skiltet måler 120 × 44.

![Vagtstuen ved åen kan vælges direkte.](vagtstue.png)

**Når huset er valgt** · Firefox ved 800 × 360. Læs pris og tid før bestilling.

![Hverv nu viser 2 træ, 6 mad og 10 sekunder](pris.png)

**Med pause** · WebKit ved 568 × 320. Begge valg og den uændrede beholdning kan ses samtidigt.

![Fortryd eller fortsæt og betal med 36 træ og 48 mad på lager](plan.png)

## Hvad blev afprøvet?

Hver række er et helt forløb fra **Lær at spille** til en forstærket hær i eget felttog. Størrelserne angiver CSS-pixel. Spillet kørte fra den lokale HTML-fil under Linux med Playwright Core 1.62.1. Testen afviste og registrerede eventuelle netkald. Der var ingen i opgaveforløbene.

| Visning | Input og indstilling | Chromium 151.0.7922.34 | Firefox 153.0 | WebKit 26.5 |
|---|---|---|---|---|
| 568 × 320 | Berøring, lyd og bevægelse | Bestået | Bestået | Bestået |
| 640 × 300 | Berøring, lydløs og reduceret bevægelse | Bestået | Bestået | Bestået |
| 800 × 360 | Berøring, lyd og bevægelse | Bestået | Bestået | Bestået |
| 844 × 390 | Berøring, dobbelt pixeltæthed, lyd og bevægelse | Bestået | Bestået | Bestået |
| 1024 × 768 | Berøring, lydløs og reduceret bevægelse | Bestået | Bestået | Bestået |
| 1440 × 900 | Tab, Skift+Tab og Enter, lyd og bevægelse | Bestået | Bestået | Bestået |
| 568 × 245, 740 × 320, 915 × 412 | Ekstra telefonprøver med berøring | Alle tre bestået | Uden for prøven | Uden for prøven |

I de 18 hovedforløb målte testen 579 knapflader med gentagelser. Hver skulle være aktiv, helt inden for skærmen og mindst 44 × 44. Den kontrollerede midten og fire punkter fem pixel fra hjørnerne før et eventuelt automatisk rul. Et hus tegnet på kortet blev prøvet med et tryk direkte på bygningen. Det indgår ikke som en målt knap. Optællingen for M8.6 og M8.7 ovenfor er en separat måling af alle aktive knapper med frit midtpunkt på ét skærmbillede.

Styringen brugte synlige knapper, berøring og tastatur. Metoden kender på forhånd de rigtige handlinger. Den aflæser spiltilstanden for at sammenligne med skærmen. Uret blev styret for at skelne mellem 9 og 10 spilsekunder. Der kan derfor ikke udledes menneskelig gennemførelsestid, fejlprocent eller tilfredshed. Firefox brugte den angivne visning og berøring uden særlig mobiltilstand i browseren. WebKit her er en Linux-udgave.

### Opgaver og modprøver

| Opgave og første handling | Kontrolleret resultat | Modprøve eller tilbagevej |
|---|---|---|
| Hent træ · Åbn Fredericia | **Hug træ** gav 36 → 38 ved levering i sekund 9. | Stop og vælg en anden bonde. Dennes levering opfylder ikke målet. Ingen levering i sekund 8. |
| Hverv straks · Vælg skiltet | 36 træ og 48 mad blev til 34 og 42 straks. Tre øksekrigere blev til fire efter 10 s. | Fejltryk på terrænet gav ingen ordre. Hurtigt andet tryk gav én ordre i kø og én betaling. Ingen ny soldat efter 9 s. |
| Hverv på pause · Vælg huset | **Pause → Planlæg** viste en ubetalt plan. **Fortsæt og betal** trak 2 træ og 6 mad én gang. | Vent 12 s på pause, drej, fortryd og planlæg igen. En ryddet plan gav hverken udgift eller soldat. |
| Red byen · Vis Kolding | Varsel ved 81, slag ved 117, bekræftet sejr ved 142. **Flyt til Kolding → Marchér → Før forsvaret → Forsvar torvet**. | Intet sejrsbudskab før afgørelsen. Et tab og en generobring blev gennemspillet i det frie felttog. |
| Gentag uden guide · Åbn Fredericia | Hæren gik fra 4 til 5 og dernæst 6 med direkte og planlagt ordre. Lageret endte på 32 træ og 36 mad. | Fortryd den første plan. Behold det eksisterende hus valgt og bestil uden nyt byggeri. Gå tilbage til kortet og kontrollér hæren. |
| Bevar eget felttog · Vælg øvelse fra menuen | En igangværende kamp kom tilbage på pause med samme log og tid. Den tidligere gemning var intakt. | Ugyldig import ændrede ingen gemning. M8- og M8.5-filer kunne åbnes. |

![Kamp om torvet på en telefon med reduceret bevægelse og slukket lyd](kolding.png)

![Frit felttog efter én færdig kriger. Fem soldater, én ubetalt plan.](felttog.png)

### Visuel gennemgang og rettelser

Jeg gennemgik skærmbilleder af øvelsesvalg, mål, priser, ventetid, varsler, slag, kort og fri hvervning på telefon, tablet og pc. Jeg fulgte desuden et frit felttog ved 800 × 360 med almindeligt ur og uden øvelsens anvisninger. Jeg valgte byggeordren ved en fejl, gik tilbage med Escape, valgte huset, ventede på den femte soldat og fortrød en ny plan. Kortet viste stadig fem soldater.

| Fund under arbejdet | Ændring og omprøve |
|---|---|
| Valget i øvelse 2 mistede sin forklaring på telefon. Knapperne var små, og hus og byggeri hed det samme. | Kort forklaring på valgskærmen, skilt over huset og én hovedhandling ved siden af hjælpen. Gennemgået på alle seks størrelser. |
| En lydknap målte kun 32 pixel. Beskeder kunne ligge oven i næste handling. | Større trykflade og særskilt plads til vejledningen. Muligt at vælge lyd fra, genindlæse og spille hele vejen. |
| Nedtælling og kø kunne være et sekund uenige. En planlagt ordre fremstod som ledig. | Samme tid som simulationen og synlig ubetalt plan. Ved 9 s viste guiden ét sekund tilbage. |
| Firefox kunne fastholde fokus efter husvalg. WebKit kunne miste det ved overgangen til frit spil. | Fokus følger den aktuelle handling. Hele pc-forløbet blev gentaget med tastatur i alle tre browsere. |
| En nødvendig handling ved Kolding blev beskåret med 245 pixel til rådighed i højden. | Mere plads ved lav højde. Alle tre øvelser og begge måder at hverve på gennemført ved 568 × 245. |
| Hjælpemidler fik navnet Slaget ved vadet i Fredericia. | Navnet følger nu Fredericia og Kolding. Teksten blev kontrolleret i begge visninger. En egentlig skærmlæserprøve er fortsat åben. |

På de laveste skærme kan andre ordrer i det frie spil kræve rul i sidepanelet. Kortets bynavne står tæt ved Lillebælt. Den særskilte byvælger giver endnu en vej til byen. Afklar på telefonen, om tommelfingeren dækker afgørende tekst, og om spilleren opdager valgmulighederne.

### Drejning, lyd og bevægelse

De 18 hovedforløb skiftede til højformat og tilbage under skovarbejde og med en ubetalt plan. Tiden stod stille, lyden standsede og planen var bevaret. En separat prøve med rigtigt ur i Chromium bestilte begge krigere med simulerede skærmkanter på 47 pixel i siderne og 21 pixel foroven og forneden. Efter drejning og før betaling var der stadig 36 træ, 48 mad, 8 sten og én plan. Efter godkendelse og træning var der 34 træ, 42 mad, 8 sten og ingen plan. De seks fuldskærmsprøver omfattede også afvist anmodning og manglende browserunderstøttelse.

![En ubetalt plan inden for de simulerede skærmkanter ved 844 × 390](drejning.png)

Prøven fulgte løbende lydkilder i Web Audio. På kortet spillede kysten i en løkke på 15 s. Ved indgangen til landsbyen overtog gården med en løkke på 25 s. Der var ingen baggrundsløkke under landkampen. Ved tilbagevenden til kortet hørtes kysten igen. Der startede ingen klip i de lydløse opgaveforløb. En separat kontrol fulgte hug, pile, signaler, lydstyrker og genindlæsning. Lydfilerne blev også gennemlyttet lokalt. Lydens tydelighed i en fysisk telefons højttaler mangler stadig at blive vurderet.

Bevægelsesprøven registrerede, hvilke positurer spillet faktisk tegnede ved 800 × 360. I hvile ændrede billedet sig, selv om simulationen ventede på første ordre. En bevidst pause fastholdt billedet. Reduceret bevægelse gav faste positurer. Kolding endte med den samme gemte log i begge gennemspilninger i hver browser. De fire kurver kunne gendannes byte for byte i Blender 4.0.2.

![Handlingsark fra klientens tegner. Hver række viser seks tidspunkter](figurer.png)

### Fejlkopier og tidligere spil

Otte opstartsprøver omfattede et ur, der begynder på nul, manglende grafik eller motor, ingen lyd, manglende bro og tale, beskadiget tale, manglende lokalt lager og en beskadiget gemning. Fejl ved indlæsning af grafik eller motor kunne genoprettes med en intakt fil og **Prøv igen**.

Syv midlertidige kopier fik hver sin fejl. Det relevante krav skulle brydes i hver kopi. Et vilkårligt browsernedbrud kunne ikke bestå kontrollen. Den oprindelige spilfil blev bevaret.

| Indført fejl | Måling som afslørede den |
|---|---|
| Tiden gik på titelskærmen | Uret før første ordre |
| En anden bonde opfyldte målet | Afbrudt skovarbejde efterfulgt af en anden levering |
| Dobbelt betaling med pause | Lager efter godkendelse |
| Dobbelt betaling uden pause | Lager straks efter direkte ordre |
| Kyst i landsbyen | Aktiv lydkilde efter skift af sted |
| Sejr ved tryk | Manglende kampresultat |
| Gemning slettet under øvelse | Sammenligning med den tidligere gemning |

Alle otte tidligere prøver bestod i hver af de tre browsere. De omfatter Danmarkskortet, Viden og magt, Kampen om kronen, Slaget ved vadet, Felttoget om Fyn, rivalerne, lyden og spilstarten. De to ældre baner **Fra skov til skib** og **Hold Helsingør** blev også bygget separat og prøvet i alle tre browsere. For Helsingør blev forløbet sammenlignet med et spor fra Rust.

### Sporbarhed

Krav og modprøver blev gemt før klientændringerne i `83f9a1e`. Projektets graf i GDD 2.5.0 har 633 noder og 1.397 forbindelser. [Den nye kontrol](../../gdd/oplevelse.json) dækker ti scenarier med fem modprøver. De 133 ældre kontrolplaner og fire beslutninger føres videre. Modellen har nu 134 kontrolplaner. Se [PDD](../../pdd/README.md) og [Animation Bible](../../regler/animation-bible.md).

- Model, navigation og grafvisning bestod lokal kontrol. Med den eksisterende beslutning om første ordre gav den afgrænsede PDD-gennemgang **Model PASS, Readiness PASS, Required checks UNKNOWN, Evidence gate UNKNOWN**. Der er ingen ny formel godkendelse.
- 54 Python-prøver, to ikonprøver og Rust-prøverne bestod. Rust havde 65 i Riget, 16 i Helsingør, 4 i Sydhavn og 9 i den tidligere simulation. Formatering og Clippy bestod i alle fire.
- Versionskontrollen omfatter 353 eksempler. Den separate Bevy-prøve kørte 32 af dem, som alle bestod. De øvrige 321 lå uden for den prøve. Krøniken gav 64 af 64 lokale referencesvar. Grafikkontrollen omfattede 210 motivfamilier og 122 handlinger. M8.5-kontrollen dækker de oprindelige 12 lydfiler. Klientprøven kontrollerede alle 13 med gården.
- HTML-filen kunne bygges igen med samme indhold. ZIP-filen blev pakket ud og indholdet sammenlignet. På prøvetidspunktet var pakken lokal. Den lille ZIP-fil er efterfølgende udgivet uændret med endelsen `-spil.zip`. [Udgivelsen](../../hjemmeside/README.md) har sin egen kontrol.

| Grundlag | SHA-256 |
|---|---|
| GDD og PDD | `16eded04014ecb860cef7c41d7aa55f4a400ea2071dadc6e6c67a45856294c44` |
| Danernes-Tidsalder.html | `5802de48a2c4c152b1850f7d5b06dafc98f077bd727239804d5c1add89e98559` |
| Danernes-Tidsalder-M87-spil.zip | `1e81f3f1e28414fde57e209d7bd532c0617e0b962557e2eada8bd165c04da685` |

### Gentag lokalt

Brug [byggevejledningen](../../riget/README.md) fra projektroden. Installér Playwright Core og de tre browsere med systembiblioteker. I dette miljø var Cargo-afhængighederne lokalt tilgængelige. Billedmappen er uden for projektet.

```sh
set -e
python3 riget/byg.py --offline
npm install --prefix sydhavn/target/klienttest playwright-core@1.62.1
sydhavn/target/klienttest/node_modules/.bin/playwright-core install chromium firefox webkit
export NODE_PATH="$PWD/sydhavn/target/klienttest/node_modules"
mappe=$(mktemp -d)
for motor in chromium firefox webkit
do
  for test in brug bevaegelse
  do
    BROWSER="$motor" BILLEDER="$mappe" node "riget/tests/$test.cjs"
  done
  for test in spilstart levende rivaler browser fyn krone vad magt
  do
    BROWSER="$motor" node "riget/tests/$test.cjs"
  done
done
mkdir "$mappe/ekstra"
EKSTRA=1 BILLEDER="$mappe/ekstra" node riget/tests/brug.cjs
BILLEDER="$mappe/ekstra" node riget/tests/mobil.cjs
node riget/tests/startfejl.cjs
python3 -m pdd.kontrol
python3 -m pdd.bevyproeve
python3 -m unittest discover -s tests -v
gdd validate gdd.json --profile model
gdd validate gdd.json --profile visualization --view graph.gddview
gdd wiki gdd.json --check --format text
```

[Den særskilte Android-prøve](../../udvikling/m87/android.md) foreslår fem nye spillere på mindst to telefoner. Før en udgivelsesbeslutning bør mindst fire af fem selv kunne hverve i frit spil og forklare betalingen. Der må ikke være en blokering på nogen telefon. Dette er et foreslået kriterium, og der er endnu ingen målinger fra spillere i M8.7.
