# Figurernes bevægelse i M8.7

[Animation Bible](../../regler/animation-bible.md) beskriver, hvad en spiller skal kunne aflæse. [Klientens figurtegner](../../riget/web/figurer.js) bruger kurver fra Blender til leddene i de eksisterende todimensionelle figurer i otte retninger. Rækkefølgen af armene afhænger af retningen. Den gamle gangcyklus bruges stadig ved march.

![Hvile, hug, udfald og bueskud tegnet i spillets klient](../../kontrol/m87/figurer.png)

| Handling i Blender | Længde | Kanaler | Kobling til spillet |
|---|---:|---:|---|
| Hvile | 6 s | 6 | Forskudt vejrtrækning, vægt, blik og våben pr. person. Fødderne bliver på jorden. |
| Hug | 1,65 s | 5 | Løft, bøjning og kontakt ved 0,60 af spilsekundet. Hugget betaler ingen varer. |
| Udfald | 2,40 s | 7 | Brug angrebsdelen i kampvinduet. Våbnet rammer ved 0,38 af spilsekundet. Figuren kan blive ramt eller falde. |
| Bueskud | 2,80 s | 4 | Træk, slip ved 0,25 af spilsekundet og bevægelse tilbage. Simulationens skud sætter tiden. |

## Gendan kurverne

Brug projektroden og Blender 4.0.2. [Kilden](bevaegelse.py) opretter fire handlinger på en tom scene med kun animationsdata. Scenen har ingen 3D-objekter. Den lokale afspiller har kun brug for den indlejrede [kurvetabel](../../riget/assets/kurver.json).

```sh
mappe=$(mktemp -d)
blender -b --factory-startup --python grafik/bevaegelse/bevaegelse.py -- "$mappe"
cmp "$mappe/kurver.json" riget/assets/kurver.json
```

Åbn `Bevaegelser.blend` fra mappen for at se nøglepunkterne. Tilpas dem i kilden for at bevare en gentagelig eksport. Eksporten kontrollerer at enderne mødes og læser hver kanal 60 gange i sekundet. Klienten interpolerer mellem to værdier. Skift ikke slagets tidspunkt ved at flytte en animationsnøgle. Byg en separat spilfil med den nye tabel. Kør [bevægelsesprøven](../../riget/tests/bevaegelse.cjs) og se både det forstørrede ark og spillet i telefonstørrelse.

## Lyden på gården

[Gaard.mp3](../../riget/assets/lyd/gaard.mp3) er en ny effekt til M8.7. To originale lyde fra Sound leverer løv i let vind og fjerne fugle med enkelte gårdlyde. De kraftige vindstød blev klippet væk. Det første lag består af 14,5 sekunder med to sekunders overlap mellem slutning og start. Laget gentages to gange. Fuglene kommer ind efter 1,2 sekund. Højpasfiltre ved 340 og 380 Hz dæmper rumlen. Den færdige løkke varer 25 sekunder og er gemt i mono ved 44,1 kHz og 96 kbit/s. Spillet bruger den færdige fil. Råoptagelserne ligger uden for projektet.

[Miljøskiftet](../../riget/web/liv.js) vælger gården i landsbyen, kysten på kortet og ingen baggrundsløkke under landkampen. Arbejde, varsel og kamp har deres egne signaler. Den nye regel for landsbyen står i [Stedets lyd](../../regler/animation-bible.md#stedets-lyd). Rådgiverens replikker er uændrede.
