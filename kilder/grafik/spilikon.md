# Spilikon til Danernes Tidsalder

## Mikkels ønske den 25. december 2026

> Vi skal da lave et spilikon der følger med

## Krav og afgrænsning

Ikonet hører til G14 i [motivkataloget](../../regler/grafik/katalog.md) og den lokale [klargøring](../../regler/vejen-til-kronen.md#klargøring) i `action.boot`. Den selvstændige spilfil skal have et indlejret ikon, som virker uden net. En spilpakke skal desuden rumme ikonet som ICNS til Mac, ICO til Windows og PNG til andre genveje. Bevar gemninger, lydvalg og indlæsning. Arbejdet gælder grafik og pakning. Spillereglerne, de fem starthandlinger og modelrevisionen er uændrede.

## Modprøve

En spilfil med det gamle tomme `data:,` eller en løs billedsti skal falde i kontrollen, også hvis spillet starter. En pakke uden Mac-ikon skal ligeledes falde. Åbn den færdige spilfil alene og kontrollér både ikonets billedmål og en almindelig start.

## Billedvalg til gennemgang

Forslaget samler startskærmens krone og langskib i ét gyldent mærke over mørkt vand. Motivet er frit tegnet til spillet. Det forestiller ingen bestemt historisk krone.

## Ophav og eksport

Codex fremstillede [originalen](DT-Spilikon.png) på 1254 × 1254 billedpunkter med den indbyggede billedgenerator den 25. december 2026. Startskærmens farver og de to motiver indgik i beskrivelsen. Der blev ikke indlæst andre billeder i generatoren.

Kør `node grafik/spilikon/eksporter.cjs` fra projektroden med FFmpeg på systemstien, hvis originalen ændres. [Eksporten](../../grafik/spilikon/eksporter.cjs) gemmer størrelserne til browserfane, berøring og indlæsning samt ICNS, ICO og PNG i `grafik/spilikon/`. De færdige filer følger med kildekoden. Almindelig bygning kræver hverken billedgenerator, Node eller FFmpeg.

[Pakkeprøven](../../riget/tests/spilikon.py) sammenligner ikonerne med eksporten og fjerner Mac-ikonet i en kopi. [Browserprøven](../../riget/tests/spilstart.cjs) afkoder billederne i spilfilen og måler dem før første ordre.

## Lokal afprøvning den 25. december 2026

Den gamle fane blev afvist. Den nye spilpakke bestod, og prøverne opdagede både et tomt ikon, en løs billedsti og en manglende ICNS-fil. Den udpakkede HTML-fil alene bestod startprøven i Chromium, Firefox og WebKit på Linux ved 1440 × 900, 1024 × 768, 844 × 390 og 568 × 320. Alle syv ICO-billeder og elleve ICNS-poster kunne afkodes lokalt. Visning i Finder og på fysiske mobilenheder er endnu ikke prøvet.

## Original billedinstruktion

```text
Create a finished, original, premium square app icon for the Danish historical strategy game Danernes Tidsalder. Full-bleed opaque square artwork, 1:1. One unforgettable central heraldic silhouette: a glorious THREE-POINT GOLD CROWN that is also a Viking longship. This is a singular, compact, beautifully designed gold emblem against a deep midnight petrol-blue sea. The two outer points of the crown are the upcurved prows of the vessel, shaped like small, stylised carved Nordic dragon heads, facing outwards in perfect mirrored profile. One emphatic tall gold triangular center point. The crown's broad base is a single gently curved golden hull with a prominent faceted garnet-red diamond jewel set in the middle. Below the hull two simple elegant curling turquoise ocean waves with pale sea-foam edges. The large open V-shaped dark spaces between the three tips make the crown instantly readable as a silhouette. Absolutely iconic and bold, little internal detail. Make it read at 24 pixels and reward a close look at full size.
Art direction: lavish hand-painted strategy game key art with decisive graphic shapes, strong shadow blocks, short crisp warm ivory glints on burnished old gold, subtle hammer marks and bevels, deep amber shadow and restrained Nordic carved line accents. Rich warm gilded edges against cool inky teal. A soft painterly glow of deep ocean blue behind the gold, much darker towards the edges. Dramatic directional light from upper left. Strong contrast. Front-on, centered and balanced, the compact mark fills about 80 percent of the square in both dimensions. Keep all important features comfortably inside the image. Full bleed background right up to all four square corners. No lettering or numbers, no typography, no watermark, no frame or border, no container, no rounded corners, no platform mockup. No scenery, no horizon, no flags, no sails, no extra crown above, no shields, no people, no crossed weapons, no additional symbols, no thin lines or busy filigree.
```
