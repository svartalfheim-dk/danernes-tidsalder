# Danernes Tidsalder på GitHub Pages

## Krav og afgrænsning

Fra forsiden kan spilleren åbne M8.7.2 i browseren, se introen og hente spilpakkerne eller ikonet. Siden kan læses i højformat. Selve spillet følger [klargøringen i action.boot](../regler/vejen-til-kronen.md#klargøring) og kræver bredformat. Samme HTML-fil følger med i ZIP og på Pages. Siden ændrer ingen spilleregler eller gemninger.

[Ønsket fra mobilprøven](../kilder/mobil-og-intro.md) beskriver, hvornår browseren behøver et tryk. Det er **spillets adresse** under `spil/`, man føjer til hjemmeskærmen. [Manifestet](manifest.webmanifest) åbner direkte i spillet og beder om fuldskærm og bredformat. Der er ingen tjeneste i baggrunden, som gemmer hele siden til offlinebrug. Brug den selvstændige HTML-fil til spil uden net.

## M8.7.2 · Lær at spille med Marsken

Mikkel har bedt om at få [øvelserne med talt hjælp](../riget/vejledning/README.md) på GitHub efter den lokale prøve. Den nye spilpakke skal komme på Pages og i begge ZIP-filer. M8.7.1 bevares som selvstændig udgivelse.

- Følg samme GDD 2.5.0 og [PDD-version](../pdd/version.json) for spilstart, valg, intro, varsler, øvelser, retur og genoptagelse. Bevar gemninger, lydvalg og manifestets identitet. Brug versionsadressen `spil/?v=m8.7.2` på Android.
- Kontrollér, at alle 29 replikker i spillet svarer til optagelserne, at højttaleren gentager det aktuelle trin, og at de to dele af hvervningen fortsat har samme pris. Den almindelige spilfil og udgaven på Pages skal være identiske.
- Afvis en gammel ZIP eller et uvedkommende lydklip. En fortrudt ordre må ikke trække varer. Kontrollér både med og uden talt hjælp. Ingen ændring af regler, priser eller formel evidens.

## M8.7.1 · Stemmer fra Lillebælt

Efter lytning godkendte Mikkel begge roller og de ti effekter og bad om at få dem på GitHub, i udgivelsen og på telefonen. Det er en opdatering af lyden i M8.7. Den gamle udgivelse skal fortsat kunne hentes.

- **Krav** gælder `action.boot`, `action.intro`, `action.alerts`, `action.tutorial` og `action.replay` ved den uændrede [GDD- og PDD-version](../pdd/version.json). Brug den godkendte danske indtaling af Krønikeskriveren og Marsken samt de ti effekter fra ElevenLabs i standardbygningen. Spil, forside og MP4 deler introens fire replikker, kyst og årer.
- **På telefonen** skal den nye udgave kunne åbnes direkte med `?v=m8.7.1`. Versionsmærk også introens lyd og tidslinje, så en gammel fil fra browserens lager ikke flytter ordene. Bevar manifestets identitet, spillets gemninger, lydvalg og fuldskærm.
- **Modprøver** skal afsløre et forkert arkiv, gamle stemmer eller effekter, afkortede replikker og gentaget tale ved et gammelt varsel. Lydløs skal stadig kunne gennemføre øvelserne. Sammenlign HTML i begge arkiver og på Pages. Afprøv intro og Kolding med berøring i bredformat.
- **Afgrænsning** er de nye optagelser og distributionen. Ingen nye spilregler, ændrede facit eller private stemmeprofiler i udgivelsen. En browser med emuleret skærm dokumenterer ikke, hvordan lyden høres på fysiske telefoner.

## Tidligere udgivelse af M8.7

Efter den lokale milepæl bad Mikkel om at få M8.7 på GitHub og hjemmesiden til afprøvning på Android. [De lokale målinger](../kontrol/m87/README.md) er fra før offentliggørelsen. [Prøver med mennesker](../udvikling/m87/android.md) står stadig åbne.

- **Krav.** Brug den afprøvede spilfil i begge ZIP-filer og på Pages. Bevar adressen under `spil/`, manifestets identitet, ikoner, gemninger, lydvalg og M8.6 som tidligere udgivelse. Spilknappen bruger `?v=m8.7` for at undgå en gammel kopi i browseren.
- **Afprøvning.** Følg [klargøring, valg og øvelser](../regler/vejen-til-kronen.md) fra forsiden. Sammenlign SHA-256 for den publicerede HTML med den lokale. Drej skærmen og spil helt frem til den nye kriger, herunder den ubetalte plan og fortrydelse.
- **Modprøve.** En forkert pakke skal afvises ved bygning. En gammel spilfil eller henvisning til M8.6 skal opdages i sideprøven. En fortrudt plan må ikke trække varer.
- **Afgrænsning.** Udgivelsen ændrer hverken spillets regler eller den lokalt afprøvede HTML. Ingen ændring af historiske udgivelser.

## Byg fra projektroden

Hent M8.7.2 med GitHub CLI. Byg i en ny mappe, så tidligere filer ikke kan komme med ved en fejl.

```sh
mappe=$(mktemp -d)
gh release download m8.7.2 --dir "$mappe/filer" --pattern 'Danernes-Tidsalder-M872-spil.zip'
python3 hjemmeside/byg.py "$mappe/filer" "$mappe/web/danernes-tidsalder"
python3 -m http.server 8786 --bind 127.0.0.1 --directory "$mappe/web"
```

Åbn [den lokale forside](http://127.0.0.1:8786/danernes-tidsalder/). [Arbejdsgangen](../.github/workflows/hjemmeside.yml) henter kun den udgivne spilpakke. Ved en ny udgivelse skal version, kontrolsum, links og filstørrelser i siden, byggefilen og arbejdsgangen følges ad. Forkert SHA-256 eller forskellig kode til introen i spil og på forside skal standse bygningen.

## Afprøvning

Kør i en ny terminal med Node, Playwright Core og tilhørende browsere. [Prøven](proeve.cjs) åbner spillet fra undermappen og kontrollerer blandt andet billeder, intro, lydstop, undertekster, reduceret bevægelse, skærmskift, ikoner og første levering. Den gennemfører også begge dele af hvervningen i øvelse 2. Kald efter videofiler tæller som fejl. [Mobilprøven](../riget/tests/mobil.cjs) bruger Chromium med emuleret skærm. Kør også den [fysiske prøve](../kilder/mobil-og-intro.md#på-en-telefon) ved adgang til en telefon.

```sh
node hjemmeside/proeve.cjs
BROWSER=firefox node hjemmeside/proeve.cjs
BROWSER=webkit node hjemmeside/proeve.cjs
node riget/tests/mobil.cjs http://127.0.0.1:8786/danernes-tidsalder/spil/?v=m8.7.2
```

## Billedkilder

**Se intro** åbner spillets [afspiller](../riget/web/film.js) og [scene](../riget/intro/scene.js). Kun dette valg henter model, kort og tale. En MP4 med Krønikeskriverens stemme kan hentes i udgivelsen. Ingen videofil indgår i webstedet.

Kortet i `billeder/kort.webp` kommer fra spillets eget terræn uden hære og felttogsdata. Når terrænet ændres, kan du gendanne det med `node hjemmeside/kort.cjs` efter et lokalt spilbyg. Bygninger og skibe er brikker fra `riget/assets/steder.png` og `helsingoer/assets/skibe.png`. Skærmbillederne i guiden er fra [opgaveprøven](../riget/tests/brug.cjs) og [spilstartprøven](../riget/tests/spilstart.cjs) i Chromium ved 1440 × 900. Motiverne viser Fredericia, planen ved vagtstuen og varslet fra Kolding. [Ikonet](../kilder/grafik/spilikon.md) følger med i størrelser til fanen og hjemmeskærmen.
