# Viden på kysten og Rivaliserende kongeriger

Åbn **Danernes-Tidsalder.html** i en browser i bredformat. Spillet kører lokalt uden net. Vælg **Viden på kysten** til et kapløb mod Helsingør eller **Rivaliserende kongeriger** til en kamp på hele Danmarkskortet. På samme startskærm ligger [Kampen om kronen](kampen-om-kronen.md), **Saml Danmark** og **Hold Helsingør**. Introduktionen **Fra skov til skib** ligger i sin egen HTML-fil i spilpakken.

Brug **?** til hjælp. Den første ordre starter tiden. Skift mellem 1× og 16×, og brug pauseknappen, når du giver flere ordrer. Menuer, skjult fane og stående skærm standser kampen. På pc åbner F forskningen, 1–3 vælger en gruppe, B viser bylisten, og mellemrum holder pause.

## M3 · Viden på kysten

I Sydhavn skal du nå tidlig middelalder før din rival i Helsingør. Begge kan sælge sild i handelsbyen. Hvis I skifter alder i samme sekund, deler I sejren. En lærd arbejder på ét projekt ad gangen. Hvert koster 20 sølv og 60 arbejdssekunder. En pause bevarer både arbejdet og betalingen.

| Projekt | Gren | Hvad får du? |
| --- | --- | --- |
| Bavner | Krigskunst | Ti sekunders varsel ved en synlig fjendtlig landgang. Et vagtskib udløser ikke varslet. |
| Ledingsliste | Ting og lov | Indkald bønderne samlet. Send dem hjem efter angrebet, så de høster igen. |
| Færgeleje | Søhandel | Færgen kan gentage en fast rute. Byg en fiskerbåd på kysten for at skaffe flere sild. |
| Søkort | Lærdom | Se, hvornår skibet kommer frem. Den første levering giver 15 sekunders arbejde til Søkort én gang. |

### En vej til sejr

1. Vælg **Fredelig kyst**. Start **Søkort** og tryk **Sælg sild** med det samme. En last på to sild giver seks sølv ved ankomst efter 12 sekunder.
2. Ved 00:24 er færgen hjemme. Sælg igen. Vælg **Ledingsliste**, når Søkort er færdigt ved 00:45.
3. Vent til 02:00. De to grene er færdige, og du har råd til **Saml rådet**. Det koster 60 mad og 20 sølv. Mødet tager 45 sekunder. Med den rækkefølge kan du vinde ved 02:45.

Prøv derefter **Truet kyst**. Bestil et **Vagtskib** ved starten for 12 træ. Det tager 12 sekunder at bygge og får færgen forbi blokaden fra 00:30 til 02:00. Ved 01:20 kommer en særskilt landgang. Vælg **Leding**, og indkald mindst to bønder inden 01:30. Send dem hjem, når faren er drevet over. Uden forsvar går to gårde i stå i 60 sekunder. Vil du bruge varslet fra Bavner, så vælg det som første projekt i et nyt forsøg.

## M4 · Rivaliserende kongeriger

Vælg Harald Blåtand i Jelling, Svend Tveskæg i Roskilde, Knud den Hellige i Odense eller Skipper Clement i Aalborg. De øvrige tre herskere samler selv ressourcer, forsker, hverver og sender styrker ud. De kan generobre dine byer.

**Hold fire af de fem nøglebyer i 90 sammenhængende sekunder.** Det er Aalborg, Odense, Roskilde, København og Helsingør. Mister du din fjerde by, starter tælleren forfra. Du vinder også som sidste tilbageværende rige.

1. Prøv Svend. Vælg **Hent træ**, begynd på **Ledingsliste**, og tryk **Hverv** tre gange med Hær I valgt. Hver øksekriger koster to træ og seks mad og tager ti sekunder.
2. Send Hær I fra Roskilde til København ved 00:30. Vælg **Hær II** og din egen by Roskilde og hverv en ny styrke. Gå efter Odense med den. Lad første hær fortsætte mod Helsingør, så snart København er din.
3. Vælg **Spejder**, tryk på en by og bekræft rejsen. Spejderen undersøger et fremmed torv i 12 sekunder og går tilbage. Grå tegn viser, hvad du sidst så. En ukendt by kan have en vagt.
4. Bryd værnet og hold overtal på torvet i 45 sekunder med mad til styrken. Kontrollér provianten, hvis tiden står stille. En bueskytte kan støtte angrebet, men tæller ikke med i overtallet.
5. Forsvar de fire byer, når kravet på kronen bliver bekendtgjort. Brug **Byliste**, hvis byskiltene står tæt på en lille skærm. Du kan trække kortet og zoome med to fingre eller musehjulet.

En bonde på gården giver to mad pr. høst hvert halve minut. Bonden i skoven bruger sin tid på træ. Hvert minut betaler du for mandskabet og får seks sølv pr. by. Hold øje med lageret, inden du hverver eller samler rådet. Klik på enhedens status for at finde flere ordrer.

Du kan begynde på Ledingsliste inde i landet. De andre tre projekter kræver en havneby. Når du råder over to forbundne havne, kan en indenrigsfærge levere sild og give gennembrud til Søkort. Varerne bliver i dit rige, så du får intet sølv for turen. Aldersskiftet åbner for at hverve bueskytter. Kampen fortsætter.

## Gem eller flyt en kamp

Vælg **Menu → Gem kamp** i M3, M4 eller M5. De tre kampformer deler én plads i browseren. Vælg **Fortsæt gemt kamp** ved næste åbning eller **Menu → Indlæs kamp** undervejs. Tryk **Fortsæt spillet** efter indlæsning. Der gemmes kun, når du beder om det.

**Menu → Hent kopi** henter den aktuelle kamp som en JSON-fil. Brug **Åbn spilfil** i samme version af spillet på den anden enhed. Tag en kopi, før du skifter browser, flytter HTML-filen eller rydder browserens lager. Spillet genskaber kampen fra dine ordrer. Du kan vælge en anden hær og et andet kortudsnit efter indlæsning.

Hvis telefonens filviser kun viser et eksempel, så åbn filen i en browser med WebAssembly. Alternativt kan du dele mappen med HTML-filerne fra din pc på dit eget lokale netværk med `python3 -m http.server 8040`. Åbn `http://<pc'ens lokale IP>:8040/Danernes-Tidsalder.html` i telefonens browser. Stop serveren med Ctrl+C.

## Hvad prøverne omfatter

De to prøver dækker vikingetidens fire projekter og første aldersskift. På Danmarkskortet flytter du hære som grupper, og slag afgøres på torvene. Kortet viser soldater og skibe undervejs. De fire startsteder er spilvalg på tværs af århundreder. Prøverne dækker en del af herskerfordelene og økonomien. Flere tidsaldre, fri byudbygning, taktiske søslag på landskortet og netspil ligger senere. Til handelssejr og kongevalg skal du vælge [Kampen om kronen](kampen-om-kronen.md).

## Byg fra projektroden

Følg [byggevejledningen](README.md#byg-fra-projektroden) for Rust, WebAssembly og Playwright. [Målet](maal.md) beskriver regler og modprøver. [Spilkontrollen](../kontrol/viden-og-magt.md) viser resultaterne.

```sh
python3 riget/byg.py
cargo test --locked --manifest-path riget/Cargo.toml
NODE_PATH=sydhavn/target/klienttest/node_modules node riget/tests/magt.cjs
NODE_PATH=sydhavn/target/klienttest/node_modules node riget/tests/maaling.cjs
```

Brug `BROWSER=firefox` eller `BROWSER=webkit` til andre installerede Playwright-browsere i spilprøven. `BILLEDER` angiver en mappe til skærmbilleder. Filvælgeren og målingen bruger Chromium. Rapportér altid enhed og målemetode sammen med tallene.
