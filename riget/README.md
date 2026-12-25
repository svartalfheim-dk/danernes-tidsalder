# Saml Danmark

[M8.7 · Første ordre og frit spil](fra-foerste-ordre.md) · [M8.6 · Vejen til kronen](vejen-til-kronen.md)

Åbn `Danernes-Tidsalder.html` i en browser i bredformat og vælg **Andre spil → Saml Danmark** for at begynde i Jelling med Harald Blåtand. Se også [Viden på kysten og Rivaliserende kongeriger](viden-og-magt.md). Alt til selve spillet er i filen. Du vinder, når din fane står over alle 18 byer. Der er ingen tidsfrist.

## Fra Jelling til Aarhus

1. Vælg **Hent træ**, og tryk to gange på **Hverv**. Du begynder med én øksekriger. Hver ekstra koster 2 træ og 6 mad og tager 10 spilsekunder. Den første gyldige ordre starter uret. Tryk på **1×** for at sætte farten op.
2. **Aarhus** er valgt fra starten. Når begge krigere er klar, tryk på **Mod Aarhus**. Turen tager 12 sekunder. Hæren tager 4 mad med, angriber vagten og bryder værnet. Med overtal og proviant skal den holde torvet i 45 sekunder.
3. En blå fane markerer den erobrede by. Prøv den korte landvej til **Randers** eller sejl til **Helsingør** over Kattegat. Vælg et bynavn på kortet eller brug **Byliste**. Tryk på rejsetiden i sidepanelet for at sammenligne land og sø. Den tegnede rute viser hele vejen. Hæren standser ved første neutrale by.
4. Vælg **Rønne** for at finde vejen til Bornholm. Der går kun skibe fra **København** eller **Vordingborg**. Et tabt slag sender dig tilbage til den forrige by. Du kan hverve en ny styrke.

## Færger og vinter

To soldater kan dele en færge. Ved angreb skal de 4 mad om bord på en anden færge. Tre soldater, der angriber fra havet, kræver derfor tre færger. Havnen bruger først de skibe, der ligger ved kajen. Når du bekræfter rejsen, bygger den automatisk, hvad der mangler, for 10 træ og 10 sekunder pr. færge. Færgerne bliver ved den nye kaj. Tryk på lageret for at se, hvor de ligger.

Hvert tiende minut varsles frost ved 08:00 i perioden. Fra 08:20 til lige før 09:40 kan hæren gå mellem Fredericia og Middelfart. Der kommer et varsel om tø ved 09:20. Når underlaget skifter, bliver hæren sat på nærmeste bred. Præcis midtvejs kommer den tilbage til afgangsbyen. Storebælt og farvandet omkring Bornholm forbliver åbne.

## Styring på pc, tablet og telefon

| Det vil du | Sådan gør du |
| --- | --- |
| Skift hersker | Vælg **Menu → Ny kamp · Vælg hersker**. Du kan også trykke på din egen hersker. Valg af nyt hjemsted starter forfra. |
| Se byens historie | Vælg en by, og tryk på byens navn eller bogen i sidepanelet. Her står fire korte tekster fra Danernes Krønike, kilder og de nærmeste byer. Kildelinks kræver internet. |
| Skift kortudsnit | Træk kortet eller brug pilene. Zoom med to fingre, hjul eller + og −. Tryk på minikortet efter zoom. Målknappen viser hele landet. |
| Få overblik | Tryk på ruteforklaringen for at skifte kortlag. **B** åbner bylisten, **H** viser hjælp. Tryk på årstiden for at finde Lillebælt. |
| Styr tempoet | Vælg fra 1× til 16×. Mellemrum eller pauseknappen stopper uret. Menuer, skjult fane, højformat og kvadratisk vindue standser også tiden. |
| Hold øje med gårdene | Fire bønder høster 8 mad hver 30. sekund. En bonde i skoven sænker høsten til 6. Efter gangtiden skaffer bonden 2 træ for hvert femte arbejdssekund. Vælg **Til gård** for at få fuld høst igen. |
| Prøv et taktisk slag | Vælg **Menu → Hold Helsingør**. Danmarkskortet venter imens. Når du går tilbage til kortet, afsluttes det separate slag. |

**Saml Danmark gemmer ikke ved lukning eller genindlæsning.** M3, M4 og [M5](kampen-om-kronen.md) har en fælles gemmeplads og eksport til fil. Åbn filen i en browser med WebAssembly. Nogle telefoners filvisere viser kun et eksempel. På et privat netværk kan du dele spillemappen fra en computer med `python3 -m http.server 8040` i mappen med spilfilen og åbne `http://<computerens lokale IP>:8040/Danernes-Tidsalder.html` på telefonen. Stop serveren med Ctrl+C.

## Hvad kortet omfatter

Dette er det fulde rutenet fra kapitel 02 med 18 byer, 15 landveje og 11 søruter. Geografien er en forenkling af nutidens kyster. Afstande og bymotiver er tilpasset spillet. Læs om [kystdata, bypunkter og grafik](assets/README.md).

Kortet er spilbart i **Saml Danmark** med én felthær, fælles priser for alle ti herskere og neutrale byvagter, der forsvarer deres eget torv. I Saml Danmark er de tre gule handelsstræk kun markeret. I [Kampen om kronen](kampen-om-kronen.md) sejler du sild på dem og kan vinde gennem handel eller kongevalg. Handelssejr, kongevalg, herskerbonusser, selvstændige rivaler på landsplan, forskning og fri byudbygning indgår ikke i Saml Danmark. [Rivaliserende kongeriger](viden-og-magt.md) har fire konkurrerende riger og forskning. [Hold Helsingør](../helsingoer/README.md) har sin egen computerstyrede modstander og told. [Fra skov til skib](../sydhavn/README.md) følger som særskilt introduktion i spilpakken.

## Byg fra projektroden

Brug Rust med Cargo, Python 3 og wasm-bindgen-cli 0.2.130. [Byggeren](byg.py) genbruger værktøjerne fra Sydhavn. Hvis de allerede er installeret, kan du begynde med den sidste kommando.

```sh
rustup target add wasm32-unknown-unknown
cargo install wasm-bindgen-cli --version 0.2.130 --locked --root sydhavn/target/vaerktoej
python3 riget/byg.py
```

Byggeren lægger den selvstændige fil i `riget/dist/Danernes-Tidsalder.html`. Med fyldt Cargo-cache kan du bruge `--offline`. Med `--bindgen` kan du angive en anden sti til samme værktøjsversion. Den bygger også Hold Helsingør direkte fra kildekoden.

[Krønikeskriveren, Marsken og alle ti lydeffekter](lyd/README.md) følger med i spilfilen fra M8.7.1. Brug **Se intro og begynd** og **Lær at spille → 3. Forsvar Kolding** for at høre begge stemmer.

Fra M8.7.2 forklarer [Marsken hvert trin i Lær at spille](vejledning/README.md). Vælg **Talt hjælp** i øvelsesmenuen for at slå vejledningen til eller fra. Højttaleren gentager det aktuelle trin.

`riget/dist/Danernes-Tidsalder.zip` indeholder samme spilfil og [ikoner til Mac, Windows og Linux](../grafik/spilikon/Brug-ikonet.md). Ikonerne til fanen og indlæsningen ligger inde i HTML-filen. Med `--ud FIL` får du kun den selvstændige spilfil. [Motiv og eksport](../kilder/grafik/spilikon.md) beskriver, hvordan billedfilerne er lavet.

## Gentag prøverne

[Afgrænsning](proeve.md) · [Spilkontrol](../kontrol/danmarkskort.md) · [Spilleregler](../regler/spilleregler.md)

```sh
cargo fmt --manifest-path riget/Cargo.toml --check
cargo clippy --locked --all-targets --manifest-path riget/Cargo.toml -- -D warnings
cargo test --locked --manifest-path riget/Cargo.toml
python3 riget/tests/spilikon.py
npm install --prefix sydhavn/target/klienttest playwright-core@1.62.1
sydhavn/target/klienttest/node_modules/.bin/playwright-core install chromium
NODE_PATH=sydhavn/target/klienttest/node_modules node riget/tests/browser.cjs
```

Browserprøven bruger Chromium som standard. Brug `BROWSER=firefox` eller `BROWSER=webkit` sammen med den pågældende Playwright-browser og dens systembiblioteker. `BILLEDER` kan angive en mappe til billeder fra prøveforløbet.

Se [prøver af de tre øvelser og frit spil](../kontrol/m87/README.md) for kommandoerne til de tre browsere, telefonprøverne og [figurernes bevægelser](../grafik/bevaegelse/README.md).
