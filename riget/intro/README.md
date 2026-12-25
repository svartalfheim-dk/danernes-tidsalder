# Hvem vogter Kolding?

Introduktionen til Vejen til kronen er en fiktiv situation fra spillet. Spillet og hjemmesiden bruger samme afspiller, JavaScript og tidslinje. Browseren tegner hvert billede undervejs. Den valgfrie MP4 i udgivelsen bevarer den oprindelige film. Titelskærmens skib og lys over vandet er en ny illustration skabt med OpenAI ImageGen til M8.6. Ingen historisk begivenhed dateres ud fra illustrationen.

## Billeder og tale

| Sekunder | Billede og lyd |
| --- | --- |
| 0–3,1 | Hav, årer, fugle og en kameratur langs broens virkelige 3D-geometri. |
| 3,1–6,45 | »Der er ikke langt til Fyn.« Broen forsvinder ud af billedet, og kysten går over i spillets Danmarkskort. |
| 6,45–9,6 | »Men sejler hæren mod Middelfart …« Den første by markeres. |
| 9,6–13,35 | »hvem vogter så Kolding?« Kameraet fører blikket mod vest. |
| 13,35–18 | »Din første ordre venter i Fredericia.« På skærmen bliver Fredericia det næste valg. |

ElevenLabs v4 (`eleven_v4`) har leveret dansk tale med katalogstemmen **Leif – Warm Nordic Storyteller**. [Manuskriptet](fortaelling.txt) bruger Audio Tags `[quietly]`, `[curious]` og `[confidently]`. [Ord og tider](ord.json) er renset for instruktioner. Tiderne gælder [originaloptagelsen](fortaeller.mp3) på knap 7,81 sekunder. [Scenen](scene.js) angiver de fire udsnit, pauserne og underteksterne i det samlede 18-sekunders forløb. [Kontrolsummer](../../udvikling/m86/intro.json) binder modellen til de anvendte filer. Ingen konto, privat stemmeprofil eller nøgle følger med.

Lydene [kyst](../assets/lyd/kyst.mp3) og [årer](../assets/lyd/aarer.mp3) kommer fra spillets Sound-optagelser. Der er ingen musik. Rådgiver og alarmhorn hører til rigtige varsler i spillet. [Audio Bible](../../regler/audio-bible.md) gælder fortsat for felttoget. [Afspiller](../web/film.js) og [indstillinger](../web/liv.js) deler tale og miljø. Lydsporet i eksporten følger standardstyrkerne. Den første replik er bevidst dæmpet.

## Fra kilde til levering

1. Kør `python3 riget/intro/bro.py` ved ændring af [SolidCraft-modellen](../../grafik/proever/bro/Anloebsbro.sc). [Eksporten](bro.py) bruger SolidCraft CLI og pakker modellens 7.072 trekanter i [bro.bin](bro.bin). De første fire bytes er antallet af hjørner. Hvert hjørne består af tre mm-koordinater (16 bit), tre normalkomponenter og tre farvekanaler (8 bit). Derefter følger trekantindeks på 16 bit. [WebGL](bro.js) beregner perspektiv og lys ved afspilning. Uden 3D ses kysten med fugle og lys. De ni WebP-ark med de 81 oprindelige billeder hører til arkivet og [kontrolsummerne](../../udvikling/m86/intro.json). De indgår hverken i spilbygningen, på hjemmesiden eller i nye eksporter.
2. [Kystillustrationen](baeltet.webp), spillets egne bybrikker og allerede byggede kort genbruges. [Cinzel](cinzel.woff2) kommer fra Fontsource under [SIL Open Font License](OFL.md). Spillets [bygger](../byg.py) indlejrer også licensen. Et almindeligt spilbyg kræver hverken Blender, HyperFrames eller ElevenLabs.
3. [Eksporten](film.cjs) læser det færdige kort fra den lokale spilfil med Playwright. Den lægger scenen, seks lydklip, skrifttype og billedfiler i en selvstændig HyperFrames-mappe. FFmpeg klipper først i optagelsen og sætter hvert klips tid til nul før lydens korte ind- og udtoning. Brug Node med Playwright Core, Chromium, GSAP 3.14.2, FFmpeg og HyperFrames 0.10.71.
4. Afprøv en hel afspilning med tale. Kontrollér bynavne ved alle tre kamerastop og lyt til hver replik i eksporten. I spillet kan undertekster og bevægelse ændres, og scenen kan afbrydes. MP4-filen har faste danske undertekster.

```sh
node riget/intro/film.cjs riget/target/film
cd riget/target/film
hyperframes check
hyperframes render --fps 30 -q high -o Vejen-til-kronen.mp4
```
