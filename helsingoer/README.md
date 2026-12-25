# Hold Helsingør

**Danernes Tidsalder · M2** er en lokal solokamp mod computeren. Åbn `Hold-Helsingoer.html` i en browser i bredformat. Hele spillet ligger i den ene fil. Den første gyldige ordre starter uret. I stående eller kvadratisk format går kampen i stå, indtil vinduet er bredt igen. En manuel pause bevares.

## Den første kamp

1. **Saml hæren.** Tryk to gange på Øksekriger og to gange på Musketer. Det fylder alle fire pladser i vagtstuen. Du starter med én øksekriger. Brug Spejd, mens du venter. Fra vadet kan spejderen se torvet og vagtskibet.
2. **Kryds vadet.** Når fem soldater står klar efter 50 spilsekunder, vælg Ryk frem. De bruger 16 sekunder på turen. Én øksekriger tager 4 mad med. Musketererne kan skyde på skibe og støtte angrebet på værnet.
3. **Hold torvet.** Værnet skal ned fra 12 til 0. Du skal have flere øksekrigere end forsvareren i 45 forsynede sekunder. Lige styrke nulstiller uret. Mangler du mad, går uret i stå. Vælg Færge og Proviant for at sende mere.
4. **Få tolden.** Efter ejerskiftet skal en neutral købmand passere en åben kaj. Du vinder ved den første betaling på 2 sølv. En ny købmand forsøger hvert 30. sekund, også ved 600. En fjendtlig overvægt af vagtskibe i nærheden lukker kajen.

Tryk på resultatet for at se tidspunkter, tab og told. Vælg **Danernes Krønike** efter kampen for at undersøge, hvorfor begyndelsen på tolden og det første år i arkivlisten kan være forskellige. Opslaget bygger på [H08](../kilder/historie/laering.md#h08-hvornår-begyndte-tolden) og [kilderne om Øresundstold](../kilder/historie/riget.md#øresundstold). Kortet og slaget er fiktion.

## En anden vej over sundet

Flyt én bonde fra en gård til skoven under Byen. Hverv en ekstra øksekriger og bestil et vagtskib under Flåde. Byg endnu et, når træet kommer ind. Vælg Eskorte, når begge er klar. Lad dem trænge frem, og vælg derefter Færge og Sæt over. Når den tomme færge er hjemme, send Proviant. To soldater og fire mad kræver hver sin tur. En færge med to sild kan i stedet sejle til handelsbyen og indbringe 6 sølv. Egne handler tæller aldrig som den neutrale passage.

## Styring

| Ønske | Betjening |
| --- | --- |
| Giv ordrer | Vælg Hær, Flåde, Færge eller Byen. Tryk på et ordrekort. På tastatur vælger Q, W, E og R menuerne, 1–4 vælger kort. |
| Se by, værn eller styrke | Tryk på byskiltet, den øverste del af borgen eller en enhed. Klik på købmandens ur for at se sidste passage. |
| Flyt kortet | Zoom med to fingre, hjul eller + og −. Træk i kortet eller brug pilene. Tryk på minikortet for at se et sted tættere på. Målknappen nulstiller kameraet. |
| Skift fart og hold pause | Vælg 1×, 2×, 4× eller 8×. Mellemrum eller pauseknappen stopper tiden. Ordrer planlagt under pausen vurderes først ved fortsættelse. Esc rydder planlagte ordrer. |
| Se økonomi og aflys køb | Tryk på lageret øverst eller en synlig kø. En ordre uden påbegyndt arbejde kan refunderes. H åbner hjælp. |

## Byg fra projektroden

Har du allerede bygget [Sydhavn](../sydhavn/README.md), kan du genbruge værktøjerne. Den lokale bygger anvender Rust, Cargo, Python 3 og wasm-bindgen-cli 0.2.130. Med fyldt Cargo-cache kan du tilføje `--offline`. Du kan også vælge en installeret fil med `--bindgen`.

```sh
rustup target add wasm32-unknown-unknown
cargo install wasm-bindgen-cli --version 0.2.130 --locked --root sydhavn/target/vaerktoej
python3 helsingoer/byg.py
```

[Byggeren](byg.py) samler Rust med Bevy ECS, JavaScript, stilark og [grafik](assets/README.md) i `helsingoer/dist/Hold-Helsingoer.html`. På en telefon kan en filviser nøjes med at vise et eksempel. Åbn filen i en browser. På et privat netværk kan du også dele mappen fra computeren med `python3 -m http.server 8040 --directory helsingoer/dist` og åbne `http://<computerens lokale IP>:8040/Hold-Helsingoer.html`. Stop serveren med Ctrl+C.

## Efterprøv kampen

[Prøveplan](proeve.md) · [Spilkontrol](../kontrol/helsingoer.md) · [Spilleregler](../regler/spilleregler.md)

```sh
cargo test --locked --manifest-path helsingoer/Cargo.toml
cargo run --locked --quiet --manifest-path helsingoer/Cargo.toml --example kampspor > helsingoer/target/spor.jsonl
npm install --prefix sydhavn/target/klienttest playwright-core@1.62.1
sydhavn/target/klienttest/node_modules/.bin/playwright-core install chromium
SPOR=helsingoer/target/spor.jsonl NODE_PATH=sydhavn/target/klienttest/node_modules node helsingoer/tests/browser.cjs
```

`SPOR` sammenholder den færdige fil med Rusts spillerbillede ved start og efter hvert af de 120 sekunder. Udelad variablen for kun at spille browserprøverne. Vælg en anden installeret motor med `BROWSER=firefox` eller `BROWSER=webkit`. Brug eventuelt `BROWSER_BIN` til stien og `BILLEDER` til en lokal mappe med skærmbilleder.
