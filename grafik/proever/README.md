# Grafikprøver fra Sydhavn

[Art Bible](../../regler/art-bible.md) · [Katalog](../../regler/grafik/katalog.md) · [Det oprindelige oplæg](../../kilder/grafik/foerste-oplaeg.md)

## Hvad har vi?

![Træ, mad, sten, sølv, sild og øl](../../kilder/grafik/DT-Ressourcer.png)

Seks originale symboler. De enkelte SVG-filer ligger i [svg](svg/). [Vektorrækken](atlas/ressourcer.svg) findes også i [VectorCraft](arbejdsfiler/ressourcer.vectorcraft) og [FigCraft](arbejdsfiler/ressourcer.figcraft). Billedarkene i [32](atlas/ressourcer-32.png), [64](atlas/ressourcer-64.png) og [128](atlas/ressourcer-128.png) har seks felter i én række. Indeks 0–5 følger spillereglernes lagervektor. Ingen ydre margen eller afstand mellem felterne. I 32-udgaven har hvert felt mindst to gennemsigtige pixels på alle fire sider. Vælg rammen ved eksport fra den afprøvede FigCraft-version. En almindelig konvertering gav hvid baggrund.

| SolidCraft | Blender |
| --- | --- |
| ![Broens geometri](../../kilder/grafik/DT-SolidCraft.png) | ![Broens overflade og lys](../../kilder/grafik/DT-Anloebsbro.png) |

[Redigerbar bro](bro/Anloebsbro.sc) · [GLB](bro/Anloebsbro.glb) · [Lille billede](bro/Bro-128.png) · [Stort billede](bro/Bro-512.png) · [Lys og kamera](bro/lys.py)

Broen har 46 grafiske dele og måler 2.368 × 3.000 × 1.280 mm. Den tidligere geometrikontrol, filstørrelser og grænser står i [prøvens beskrivelse](../../kilder/grafik/foerste-oplaeg.md#den-første-anløbsbro). Den viser én frit udformet anløbsbro. En komplet havn kræver også landfæste, arbejdsplads, byggefaser, kajvalg og statustegn.

## Genskab en prøve

Kør i denne mappe. Brug et separat output, så prøverne kan sammenlignes. Prøven brugte SolidCraft 0.68.0, Blender 4.0.2, VectorCraft 0.22.0 og FigCraft 0.15.1.

```sh
solidcraft-cli eval bro/Anloebsbro.sc
vectorcraft-cli convert atlas/ressourcer.svg /tmp/danernes-ikoner.png --scale 1
blender --background --factory-startup --disable-autoexec --threads 8 --python-exit-code 1 --python bro/lys.py
```

[Scriptet](bro/lys.py) læser den medfølgende GLB, bruger den gemte kameravinkel og skriver tre billeder i `bro/ny-rendering/`. Det genopbygger ikke modellen. Brug SolidCraft ved en ændring af formen. Den enkelte PNG, selve modellen og arbejdsgangen er endnu ikke godkendt til den kørende klient.
