# Billeder og geografi på Danmarkskortet

[Spil Saml Danmark](../README.md) · [Geografisk udtræk](../geografi.py) · [Tegning af kortet](../web/kort.js)

## Hvad man kan læse af kortet

Kysterne er forenklede nutidskyster. Koordinaterne placerer de 18 byer. Kortet strækker blandt andet Fyn og Lillebælt og forkorter afstanden til Bornholm. Frederiksborg markerer et slot i Hillerød. Et bynavn kan dække et sted, før der var en købstad. Udsnittet af Sverige og Tyskland, skovene, møllerne og de mindre øer er pejlemærker. Placering af træer angiver ingen mængde tømmer. Tidsalder, statsgrænser og historisk bosætning kan ikke aflæses af farven på land.

[Spilleregler 1](../../regler/spilleregler.md) angiver de spilbare knudepunkter, ruterne og deres længder. [Rust](../src/kort.rs) afgør, om man kan rejse. Landeveje og sejllinjer er tegnede forløb mellem knuderne. Nogle bybrikker har en kort streg til stedets koordinat, så de kan adskilles i lille målestok.

## Kilder og bearbejdning

- [Natural Earth, Admin 0 Countries](https://www.naturalearthdata.com/downloads/10m-cultural-vectors/10m-admin-0-countries/) 5.1.1 og [Minor Islands](https://www.naturalearthdata.com/downloads/10m-physical-vectors/10m-minor-islands/) 4.1.0, begge 1 : 10.000.000. [Public domain](https://www.naturalearthdata.com/about/terms-of-use/). Vi klipper kystdata til kortets område, forenkler polygonerne og gemmer yderringe i [riget/assets/kyst.json](kyst.json). Småøernes farve er tilpasset kortets udsnit.
- [GeoNames](https://www.geonames.org/export/) har leveret byernes nutidige koordinater fra Danmark. [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Vi gemmer GeoNames-id og koordinater i rækkefølgen længdegrad, breddegrad i [riget/assets/byer.json](byer.json). Spillet ændrer skala stykkevis langs de to akser og forskyder udvalgte symboler.
- [Danernes Krønike om de atten steder](../../kilder/kroenike/byer.md#atten-steder-på-danmarkskortet) leverer de fire tekster og kildehenvisninger til hvert sted. I Kolding er henvisningen til teksten under tabellen erstattet med et kort resumé af [uenigheden om dateringen](../../kilder/kroenike/byer.md#hvor-gammelt-er-koldinghus). Byens hovedkilde og supplerende links kan åbnes fra spillet.

## Billedfiler i projektet

| Sti fra projektroden | Format og brug |
| --- | --- |
| [riget/assets/jord.png](jord.png) | 1774 × 887. Venstre halvdel er åbent land, højre halvdel er hav. Klienten tegner kysten fra polygonerne. |
| [riget/assets/steder.png](steder.png) | 1254 × 1254 med gennemsigtig baggrund. Ni felter til seks slags bebyggelse, to bevoksninger og landbrug. |
| [helsingoer/assets/skibe.png](../../helsingoer/assets/skibe.png) | Færgen viser hæren på vandet. Købmanden viser handelsforbindelser. Se [billedbeskrivelserne til Hold Helsingør](../../helsingoer/assets/README.md). |
| [grafik/proever/atlas/ressourcer-64.png](../../grafik/proever/atlas/ressourcer-64.png) | Seks varetegn til lageret. |

Både jord og steder er nye, originale 2D-billeder lavet med det indbyggede ImageGen-værktøj. Bygningstegnene er fortolkninger. De er ikke arkæologiske rekonstruktioner. Spillet tegner selv faner, navne, kompas, veje, linjer, is og minikort.

## Gendan geodata efter behov

De to JSON-filer følger med spillets kildekode. En almindelig bygning kan gennemføres uden opslag i geografiske tjenester. Ved ny udtrækning bruges Python 3 med pyshp 3.2.0 og Shapely 2.1.2. Hent følgende filer i én mappe. Dataleverandørerne kan opdatere filerne på samme adresser.

| Lokalt navn og download | SHA-256 ved udtræk |
| --- | --- |
| [lande.zip](https://naturalearth.s3.amazonaws.com/10m_cultural/ne_10m_admin_0_countries.zip) | `ce1ac7036499a0edd641fbc093cd209a98f96a49d2eca8480aaacad35138a7f6` |
| [smaa.zip](https://naturalearth.s3.amazonaws.com/10m_physical/ne_10m_minor_islands.zip) | `47c0b3ce26df7b4dbabdbb251023918cb2f5c83462a426288f1f253da7284db2` |
| [dk.zip](https://download.geonames.org/export/dump/DK.zip) | `dd2e702abcf7f216b6d4d28c98ed1882a58365589a1a404a7a8ca8026219a339` |

Kør `python3 riget/geografi.py /sti/til/mappen` fra projektroden. Det erstatter de to lokale JSON-filer. Kontrollér navne, kildehenvisninger og placeringer, og byg spillet igen. Udtrækket behøver hverken adgang til en billedtjeneste eller nye tegninger.

## Billedbeskrivelser som sendt til ImageGen

### Jord og vand

```text
Original landscape oriented, wide 2D game terrain texture atlas for a lavishly painted late medieval Danish strategy map. TWO different continuous terrains side by side covering EXACTLY half the sheet each with a razor straight vertical dividing line at x=50%, no borders, no empty space, no text. Top down from VERY high above looking straight down like a bird at an expansive countryside, a lush softly detailed painterly miniature world. The texture must be quiet, harmonious, matte, fully seamless in scale, small details, crisp. 
LEFT HALF: an enormous expanse of Danish summer patchwork countryside in a warm sunny old oil painting, very small organically irregular fields in a predominantly spring LEAF GREEN landscape covering every inch from top to bottom. Breezy rolling golden green meadow and fine dappled hand-stippled little tree canopies, loose tufts of woodland interspersed with strips of wheat and occasional dark green tiny tree rows forming field edges. Zoomed very far OUT so we see hundreds of tiny old meadows and patches of forest, with a natural irregular organic pattern. Keep light, luminous with bright fresh grass greens, straw, and moss green, avoid murky brown. NO roads or paths, no rivers, no water on this side, no buildings or mountains. 
RIGHT HALF: pure OCEAN WATER diffusely illuminated petrol blue and medium deep Prussian blue with touches of rich turquoise, tiny pale reflections here and there delicately painted with scattered short horizontal strokes of a brush. Variation in depth with a few large pools of more teal color and deeper blue color, like an old painted map. Gentle soft, velvety sea, water extends to the very edges. Absolutely no waves breaking, no ships nor land nor coasts in this half. Both halves orthographic top down view entirely flat and horizonless. NO geographic features, typography, frame, icons or shadows. Each half used as a tile clipped to geography in the game renderer.
```

### Steder

```text
Create one square high quality original game art SPRITE SHEET printed on entirely transparent alpha for a Danish history strategy game. Exactly NINE isolated compact icons placed carefully in an invisible, very regular THREE BY THREE equal grid. Each group centered in its tile, with safety margin on all four sides. Each miniature cluster must fit inside the central 80 percent of its own tile. All objects distinct fully visible with transparent whitespace around and between. Each miniature is a warm beautifully hand-painted miniature map landmark of Denmark, with a coherent color palette and a bird's-eye isometric three quarter angle looking down at roofs from about 38 degrees. Rich sunny ochre highlights from upper left, strong varied colors, warm pale walls, red fired clay tiled roofs, thatch, honey brown carved timber beams, deep green pine and deciduous trees. Readable, painterly and charming with clear dark contours. Each group short and wide. The largest building or feature of each icon occupies at least half the tile width. The scale of a board game piece on a world map. No flags, no lettering or labels, no people, no shield emblems, no ground tiles, no enclosing scenery, no shadows underneath, NO unrelated details. All nine subjects in this exact order.
ROW 1, top left: small Danish Renaissance stone CASTLE with two stout round red-roofed towers flanking a dark arched gate, two small half-timbered cottages in front. Top middle: a waterfront HANSEATIC TRADING PORT of three clustered colorful half timbered gables with steep red roofs, wood front pier, crates and short sailboat, no water. Top right: a tall elegant red-brick Danish CATHEDRAL with precisely two slender dark green copper spires and two tiny white homes beside its base. 
ROW 2, middle left: tiny Viking village, one large oak timber LONGHOUSE with steep straw thatch roof, smaller timber hut, a runestone, hint of grass under them. Center: three bright white and ochre Danish half-timbered town houses with scarlet tiled roofs in a cluster and a square stone WATCHTOWER. Middle right: substantial pale sandstone Renaissance PALACE with a green copper spire on a red roof, stone wall in front, Danish style.
ROW 3, bottom left: small dense cluster of dark green conifers mixed with two light green broadleaf trees, distinct crowns and short trunks. Bottom middle: farm with golden wheat furrows and a small timber Danish WINDMILL, four dark wood sails. Bottom right: one small tight group of mixed bright lime and deep emerald leafy deciduous trees, distinct crowns, visible brown trunks.
No background. No floor. No grid lines. Keep clear gaps!
```
