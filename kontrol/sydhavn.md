# Spilkontrol i Sydhavn

**Fra skov til skib · M1 · 24. december 2026**  
[Spil og byg](../sydhavn/README.md) · [Krav før kode](../sydhavn/proeve.md) · [Grafikprøve](grafik.md#målepunkter-i-sydhavn) · [Første integration](m1a/status.md)

Én gennemspilning med én skovarbejder nåede kajen efter 64 spilsekunder. En anden med tre skovarbejdere nåede den efter 36. Begge forløb blev gennemført i Rust uden vindue og fra en lokal HTML-fil i Chromium 151, Firefox 153 og WebKit 26.0. Ingen eksterne billed-, data- eller kodekald blev observeret. Filens SHA-256 er `292310f285a5dbf4888c7af45a435345e768cb85473e3c331516e3747742d073`.

## Én skovarbejder

[Browserprøven](../sydhavn/tests/browser.cjs) giver ordrer via knapper, kort og tastatur. Playwright styrer tiden. Prøven aflæser både lageret i betjeningen og tilstanden fra WebAssembly. [Rust-prøven](../sydhavn/tests/spil.rs) kører samme opstilling i Bevy ECS. Tallene nedenfor er observeret efter eventuelle ordrer ved sekundet.

| Sekund | Lager | Skov | Resultat |
| ---: | ---: | ---: | --- |
| 0 | 3 | 60 | Henter træ vises. Ingen gevinst. |
| 4 | 3 | 60 | Ankomst med nul arbejdssekunder. |
| 8 | 3 | 60 | Fire arbejdssekunder. |
| 9 | 5 | 58 | Første levering. |
| 28 | 11 | 52 | Mangler 1 træ. Ingen betaling eller reservation. |
| 29 | 1 | 50 | Byggeriet er betalt. |
| 41 | 5 | 46 | Færdig kaj. Ingen færge i kø. |
| 53 | 9 | 42 | Mangler 1 træ. Ingen betaling eller køplads. |
| 54 | 1 | 40 | Skovarbejdet er stoppet. Én færge i kø. |
| 64 | 1 | 40 | Én færge ved kajen. Tom kø. Tid og lager fastholdt. |

Ved tre samtidige skovarbejdere gav sekund 14 en saldo på 15 træ før betaling, og havnen blev færdig ved 26. Sejrstidspunktet følger dermed spillerens ordrer og arbejdsfordeling. I tre særskilte fejlkopier ændrede jeg henholdsvis gåtiden til tre sekunder, havneprisen til 11 og søsætningen til et sekund før tid. Rust-prøven afviste alle tre.

## Skærm og betjening

Spillet kræver [bredformat på pc, tablet og smartphone](../kilder/bredformat.md). På pc blev blandt andet 1440 × 900 og 1280 × 720 anvendt. Der er taget skærmbilleder ved prøvepunkterne i tre zoomtrin med Chromium. Der blev afprøvet gruppevalg, højreklik, pause, genstart og ændring af hastighed.

Chromium og WebKit gennemførte også prøver med simuleret berøring ved 568 × 320, 700 × 290, 844 × 390 og 1024 × 768. Ved 390 × 844 vises kun beskeden om at vende skærmen. Tastetryk og fem sekunders ventetid i højformat ændrede hverken arbejdstid, manuel pause, betaling eller byggeplads. En berøringsprøve startede på tablet og sluttede i telefonformat. Den anden blev gennemført i telefonformat. Zoom med to samtidige berøringer blev prøvet i Chromium. Der er ikke afprøvet fysiske telefoner eller tablets.

## Hvor langt rækker kontrollen?

- Ni prøver i [motorpakken](../spil/README.md) og fire i [spilprøven](../sydhavn/tests/spil.rs) bestod. Rustfmt og Clippy med advarsler som fejl bestod for begge pakker. M1a bestod syv faste og tre ekstra svar. Alle 48 eksisterende Python-prøver bestod.
- Den særskilte Bevy-prøve dækkede 32 af 353 eksempler. Den lokale Krønike-reference dækkede 64 svar. Kontrollen af grafikkataloget gennemgik 210 motivfamilier. Der er ingen samlet faglig godkendelse af billeder, historie eller alle spillets handlinger.
- Hovedmodellens integrerede mål er `action.gather` og `action.work`. Den strenge PDD-vurdering af dem melder `UNKNOWN` for evidens. For hele introduktionen melder den `FAIL` på parathed, fordi [question.first-action](../gdd-graph.md#gdd-question-question.first-action) fortsat er åben. Spilprøven afprøver træordren fra arbejdsreglerne i en særskilt klient. Den afgør ingen af de åbne produktbeslutninger. Ingen formel accept er registreret.

## Spilfilen til udlevering den 25. december

Efter første prøve blev pakketrinnet gjort uafhængigt af mappens navn. Da Cargo gav lokale pakker forskellige id'er, kunne filstørrelsen og de indlejrede symboler variere. [Byggeren](../sydhavn/byg.py) samler nu [begge pakker i et midlertidigt Cargo-workspace](../sydhavn/wasm.toml) og udelader den valgfrie navnesektion. Ingen spilregler blev ændret.

Den udleverede fil `Fra-skov-til-skib.html` har SHA-256 `50e06251b8b283cf12046bdcf7f9314720b9d10f22d2d622044d01404b12a2c6`. Den er bygget i projektmappen og i en separat mappe uden tidligere kompileringsfiler med Rust 1.100.1 og wasm-bindgen 0.2.130. De to filer er identiske byte for byte. Browserprøverne ovenfor blev gentaget på denne udgave og bestod i alle tre browsere. Den første fils aftryk øverst på siden gælder kun prøven den 24. december.
