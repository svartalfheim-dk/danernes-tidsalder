# Danernes Tidsalder på GitHub Pages

## Krav og afgrænsning

Fra forsiden skal spilleren kunne åbne den udgivne M8.6 i browseren, se introfilmen og hente de to spilpakker eller ikonet. Siden må gerne læses i højformat. Selve spillet følger [klargøringen i action.boot](../regler/vejen-til-kronen.md#klargøring) og kræver bredformat. Samme HTML-fil skal følge med i ZIP og på Pages. Siden ændrer ingen spilleregler eller gemninger.

## Prøver og modprøver

Kontrollér en frisk hentning af udgivelsen mod kontrolsummerne, og sammenlign den udpakkede spilfil med `spil/index.html`. En forkert pakke eller film skal standse bygningen. Prøv forsiden fra undermappen `/danernes-tidsalder/` for at opdage links, der fejlagtigt regner med domænets rod. Afprøv menuen, film med lyd og lukning, tre øvelsesbilleder, download og spilstart. Vend telefonen til højformat midt i spillet og kontrollér, at den beder om bredformat.

## Byg fra projektroden

Hent M8.6 med GitHub CLI. Byg i en ny mappe, så tidligere filer ikke kan komme med ved en fejl.

```sh
mappe=$(mktemp -d)
gh release download m8.6 --dir "$mappe/filer" --pattern 'Danernes-Tidsalder-M86-spil.zip' --pattern 'Vejen-til-kronen.mp4'
python3 hjemmeside/byg.py "$mappe/filer" "$mappe/web/danernes-tidsalder"
python3 -m http.server 8080 --bind 127.0.0.1 --directory "$mappe/web"
```

Åbn [den lokale forside](http://127.0.0.1:8080/danernes-tidsalder/). [Arbejdsgangen](../.github/workflows/hjemmeside.yml) bruger kun offentliggjorte spilfiler. Ved en ny udgivelse skal version, kontrolsummer, links og filstørrelser i siden, byggefilen og arbejdsgangen følges ad.

## Billedkilder

Browseren kan afspille enten WebM eller MP4. Begge har dansk tale og undertekster. Lav webudgaven af en ny film fra den kontrollerede original.

```sh
ffmpeg -i "$mappe/filer/Vejen-til-kronen.mp4" -c:v libvpx-vp9 -b:v 0 -crf 31 -row-mt 1 -cpu-used 3 -threads 10 -tile-columns 2 -c:a libopus -b:a 112k -map_metadata -1 hjemmeside/intro.webm
```

Spillets [startscene](../riget/intro/README.md), [ikon](../kilder/grafik/spilikon.md) og lyden fra kysten genbruges. Bygninger og skibe er brikker fra `riget/assets/steder.png` og `helsingoer/assets/skibe.png`. Skærmbillederne i guiden er fra [spilstartprøven](../riget/tests/spilstart.cjs) i Chromium ved 1440 × 900. Motiverne viser Fredericia, planen ved vagtstuen og varslet fra Kolding.
