# Stemmer fra Lillebælt · M8.7.1

## Beslutning og afgrænsning

Efter en lokal lytteprøve valgte Mikkel den 25. december 2026 Krønikeskriveren og Marsken til Danernes Tidsalder. Fra M8.7.1 kommer både tale og effekter fra ElevenLabs. Den samme lyd følger med på [hjemmesiden](../../hjemmeside/README.md), i spillet og i den valgfri film. M8.7 kan stadig hentes i sin oprindelige udgave.

## Krav til optagelserne

- Bevar [fortælling og undertekster](../../regler/vejen-til-kronen.md#fortælling) og [rådgiverens manuskript](../../regler/audio-bible.md#rådgiverens-manuskript). Brug to helt nye, fiktive danske stemmer fra ElevenLabs Voice Design v4. Al indtaling skal komme fra ElevenLabs v4 med Audio Tags. Bevar naturlig dansk udtale og de afgørende stednavne.
- Krønikeskriveren er en aldrende fortæller, der taler lavt og nært med mørk bas og ru klang. Lad spørgsmålet om Kolding hænge, før han giver spilleren ordet. Marsken er en erfaren hærfører. Han varsler dæmpet og giver derefter en tydelig ordre. Sejr skal lyde som lettelse efter kamp, nederlag som en tung besked.
- Skift samtlige ti effekter til ElevenLabs. Følg [stedets lyd](../../regler/animation-bible.md#stedets-lyd). Kyst og gård skal være forskellige. Et horn skal give plads til den første stavelse. Lyde skal følge handlinger og det frigivne udsnit. Ingen musik eller tale i effekterne.
- Brug kun lokale lydfiler i klienten. Ingen nøgler, stemme-id’er eller tjenester i spillet. Bevar de fire lydvalg og muligheden for at spille i stilhed.

## Prøveplan for GDD 2.5.0 og PDD

Grundlag er den [versionsbundne model](../../pdd/version.json) ved M8.7. Brug `check.intro-m86`, `check.audio-m85-m86` og `check.experience-m87`. Vurder den nye klang ved lytning. Lad ikke en lokal spilprøve tildele formel evidens i grafen.

| Handling | Krav og modprøve |
|---|---|
| `action.intro` | Dansk tale følger fire undertekster i den 18 sekunder lange scene. Ingen tags på skærmen. Pause og spring over afbryder talen. Med lyden slået fra kan spilleren stadig begynde. |
| `action.alerts` | Ét horn og ét varsel. Sejr og nederlag bruger hver sit klip ved et afgjort forsvar. Åbning af en gammel melding må ikke udløse ny tale. |
| `action.tutorial` | Gård i Fredericia, kyst på kortet. Øvelse 3 skal kunne vindes uden lyd. |
| `action.replay` | Samme log med og uden lyd. Ingen ekstra betaling eller ændret kamp. |
| Lydkilder | Kontrollér alle 14 indlejrede lydfiler mod prøvens kontrolsummer. Afvis en ældre optagelse, en beskadiget fil og et spor med afskårne ord. |

Se [ElevenLabs om stemmedesign](https://elevenlabs.io/docs/api-reference/text-to-voice/design), [indtaling med ordtider](https://elevenlabs.io/docs/api-reference/text-to-speech/convert-with-timestamps) og [effekter](https://elevenlabs.io/docs/api-reference/text-to-sound-effects/convert).

## Hør de nye roller

| Rolle og situation | Lyt efter |
|---|---|
| [Krønikeskriveren ved Lillebælt](klip/fortaeller.mp3) | Hvordan stemmen går fra spørgsmålet om Kolding til den første ordre i Fredericia. I spillet ligger der længere pauser mellem sætningerne. |
| [Marsken varsler et angreb](klip/raad.mp3) | »Fjenden nærmer sig« bliver sagt tæt på, før han hæver stemmen til »Gør klar til forsvar!« |
| [Byen holder stand](klip/holdt.mp3) | Marsken skal lige have vejret igen, inden han kan give besked. |
| [Byen falder](klip/tabt.mp3) | Et lavt, kort budskab til spilleren. |

Begge stemmer er gemt privat hos ElevenLabs under spillets navn og rollen. [Klipoversigten](klip.json) indeholder stemmebeskrivelser, instruktioner til effekter, manuskripter med Audio Tags, ordtider i de klippede filer og kontrolsummer. De fire indtalinger er lavet med `eleven_v4`. De ti effekter er lavet med `eleven_text_to_sound_v3`. Ved gården er fugle og høns blandet sammen. En buestreng og en flyvende pil er samlet til ét skud. Musik er ikke en del af prøven.

## Spil og kontrollér lokalt

Kør fra projektmappen med [spillets byggeværktøjer](../README.md) og Playwright. Med en fyldt Cargo-cache kan du tilføje `--offline`. Der skal ingen adgang til ElevenLabs til for at bygge eller spille.

```sh
python3 riget/byg.py
python3 -m unittest discover -s tests -p test_lyd.py
export NODE_PATH=sydhavn/target/klienttest/node_modules
node riget/tests/lyd.cjs
node riget/tests/spilstart.cjs riget/dist/Danernes-Tidsalder.html
node riget/tests/brug.cjs riget/dist/Danernes-Tidsalder.html
node riget/tests/levende.cjs riget/dist/Danernes-Tidsalder.html
```

Åbn `riget/dist/Danernes-Tidsalder.html` i bredformat. Vælg **Se intro og begynd** for at høre fortælleren. Vælg **Lær at spille** og tredje øvelse for at høre Marsken. Lad varslet stå åbent, mens han taler. Indstillingerne for fortæller og rådgiver deles.

## Lokal afprøvning den 25. december 2026

Prøvens HTML-fil havde SHA-256 `e8b9924292e03ea55d9f556632b74eedd4b5c074a08d5b30e276e5ad263236ae`. Den almindelige udgave blev genbygget og sammenlignet byte for byte med M8.7. De var ens.

- Chromium 151, Firefox 153 og WebKit 26.5 afspillede de fire dele af fortællingen ved 844 × 390. Browserprøven kontrollerede alle 14 indlejrede filer, ord mod undertekster og de faktiske lydkilder ved varsel, gammel melding, vundet og tabt forsvar samt eget angreb. Ingen netkald.
- Alle tre øvelser og fri kamp bestod i Chromium ved 568 × 320, 640 × 300, 800 × 360, 844 × 390, 1024 × 768 og 1440 × 900. Ved 640 × 300 og 1024 × 768 var lyden slået fra og bevægelsen reduceret. Firefox og WebKit bestod ved 800 × 360.
- Ved 844 × 390 bestod begge lydudgaver prøven for introduktion, pause, drejning, spring over og lydløs i Chromium. Prøven for afbrudt arbejde, pile, lydvalg og gentagne logforløb bestod ved fire størrelser i den nye udgave.
- Fire nye modultest indgår i 58 beståede test. En gammel rådgiver, et ødelagt horn og et forkortet sidste stednavn blev afvist i hver sin testkopi. GDD-modellen, navigationen og de versionsbundne PDD-kontroller forblev intakte.

## Kontrol af udgivelsen

M8.7.1 viser udgaven på titelskærmen og bruger en versionsmærket adresse til hjemmeskærmen. [Browserprøven](../tests/lyd.cjs) sammenligner de faktiske MP3-filer med [kontrolsummerne](klip.json). Den tester også det talte manuskript mod de danske undertekster. I spilpakken og den fulde pakke har spilfilen SHA-256 `9db95f0bfa6ba3ab886c66f42d7ac3c055f268feb28527d0ef598828adf79f57`.

Ved overgangen fra M8.7 til M8.7.1 genoptog Chromium, Firefox og WebKit en gemt kamp på pause med identisk log og bevaret lydløs tilstand. I prøven af hjemmesiden blev den nye intro afspillet i alle tre browsere, og begge former for hvervning blev gennemført. Lyden på en fysisk Android-telefon er endnu ikke vurderet.
