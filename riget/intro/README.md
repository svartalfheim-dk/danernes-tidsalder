# Hvem vogter Kolding?

Introduktionen til Vejen til kronen er en fiktiv situation fra spillet. Spillet og hjemmesiden bruger samme afspiller, JavaScript og tidslinje. Browseren tegner hvert billede undervejs. Den valgfrie MP4 i M8.7.1 bevarer billedsporet og har fået den nye danske indtaling. Titelskærmens skib og lys over vandet er en ny illustration skabt med OpenAI ImageGen til M8.6. Ingen historisk begivenhed dateres ud fra illustrationen.

## Billeder og tale

| Sekunder | Billede og lyd |
| --- | --- |
| 0–3,1 | Hav, årer, fugle og en kameratur langs broens virkelige 3D-geometri. |
| 3,1–6,45 | »Der er ikke langt til Fyn.« Broen forsvinder ud af billedet, og kysten går over i spillets Danmarkskort. |
| 6,45–9,6 | »Men sejler hæren mod Middelfart …« Den første by markeres. |
| 9,6–13,35 | »hvem vogter så Kolding?« Kameraet fører blikket mod vest. |
| 13,35–18 | »Din første ordre venter i Fredericia.« På skærmen bliver Fredericia det næste valg. |

Fra M8.7.1 fortæller [Krønikeskriveren](../lyd/klip/fortaeller.mp3) om Lillebælt. Den danske optagelse på 9,12 sekunder er indtalt med ElevenLabs v4 og Audio Tags. [Manuskript og ordtider](../lyd/klip.json) angiver de fire udsnit, som [scenen](scene.js) fordeler over 18 sekunder.

[Lyden af kysten](../lyd/klip/kyst.mp3) og [årerne](../lyd/klip/aarer.mp3) er fra ElevenLabs. Der er ingen musik. [Marsken og alarmhornet](../lyd/README.md) hører til varsler i spillet. [Afspiller](../web/film.js) og [indstillinger](../web/liv.js) deler styrker for tale og miljø.

[Den tidligere optagelse](fortaeller.mp3), [manuskriptet](fortaelling.txt) og [ordtiderne](ord.json) med Leif er bevaret til [den historiske kontrol af M8.6](../../udvikling/m86/intro.json). De bliver ikke medtaget i nye spilpakker eller på hjemmesiden.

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
