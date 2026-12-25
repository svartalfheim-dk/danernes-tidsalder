# Danernes Tidsalder på GitHub Pages

## Krav og afgrænsning

Fra forsiden kan spilleren åbne M8.6 i browseren, se introen og hente spilpakkerne eller ikonet. Siden kan læses i højformat. Selve spillet følger [klargøringen i action.boot](../regler/vejen-til-kronen.md#klargøring) og kræver bredformat. Samme HTML-fil følger med i ZIP og på Pages. Siden ændrer ingen spilleregler eller gemninger.

[Ønsket fra mobilprøven](../kilder/mobil-og-intro.md) beskriver, hvornår browseren behøver et tryk. Det er **spillets adresse** under `spil/`, man føjer til hjemmeskærmen. [Manifestet](manifest.webmanifest) åbner direkte i spillet og beder om fuldskærm og bredformat. Der er ingen tjeneste i baggrunden, som gemmer hele siden til offlinebrug. Brug den selvstændige HTML-fil til spil uden net.

## Byg fra projektroden

Hent M8.6 med GitHub CLI. Byg i en ny mappe, så tidligere filer ikke kan komme med ved en fejl.

```sh
mappe=$(mktemp -d)
gh release download m8.6 --dir "$mappe/filer" --pattern 'Danernes-Tidsalder-M86-spil.zip'
python3 hjemmeside/byg.py "$mappe/filer" "$mappe/web/danernes-tidsalder"
python3 -m http.server 8786 --bind 127.0.0.1 --directory "$mappe/web"
```

Åbn [den lokale forside](http://127.0.0.1:8786/danernes-tidsalder/). [Arbejdsgangen](../.github/workflows/hjemmeside.yml) henter kun den udgivne spilpakke. Ved en ny udgivelse skal version, kontrolsum, links og filstørrelser i siden, byggefilen og arbejdsgangen følges ad. Forkert SHA-256 eller forskellig kode til introen i spil og på forside skal standse bygningen.

## Afprøvning

Kør i en ny terminal med Node, Playwright Core og tilhørende browsere. [Prøven](proeve.cjs) åbner spillet fra undermappen og kontrollerer blandt andet billeder, intro, lydstop, undertekster, reduceret bevægelse, skærmskift, ikoner og første levering. Kald efter videofiler tæller som fejl. [Mobilprøven](../riget/tests/mobil.cjs) bruger Chromium med emuleret skærm. Kør også den [fysiske prøve](../kilder/mobil-og-intro.md#på-en-telefon) ved adgang til en telefon.

```sh
node hjemmeside/proeve.cjs
BROWSER=firefox node hjemmeside/proeve.cjs
BROWSER=webkit node hjemmeside/proeve.cjs
node riget/tests/mobil.cjs http://127.0.0.1:8786/danernes-tidsalder/spil/
```

## Billedkilder

**Se intro** åbner spillets [afspiller](../riget/web/film.js) og [scene](../riget/intro/scene.js). Kun dette valg henter model, kort og tale. Den oprindelige MP4 kan stadig hentes i udgivelsen. Ingen videofil indgår i webstedet.

Kortet i `billeder/kort.webp` kommer fra spillets eget terræn uden hære og felttogsdata. Når terrænet ændres, kan du gendanne det med `node hjemmeside/kort.cjs` efter et lokalt spilbyg. Bygninger og skibe er brikker fra `riget/assets/steder.png` og `helsingoer/assets/skibe.png`. Skærmbillederne i guiden er fra [spilstartprøven](../riget/tests/spilstart.cjs) i Chromium ved 1440 × 900. Motiverne viser Fredericia, planen ved vagtstuen og varslet fra Kolding. [Ikonet](../kilder/grafik/spilikon.md) følger med i størrelser til fanen og hjemmeskærmen.
