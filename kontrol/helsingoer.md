# Spilkontrol i Helsingør

**Hold Helsingør · M2 · 25. december 2026**  
[Spil og byg](../helsingoer/README.md) · [Plan og modprøver](../helsingoer/proeve.md) · [Motorregel](../regler/rust-og-bevy.md) · [Grafikplan](../regler/grafik/produktion.md)

`Hold-Helsingoer.html` er en lokal spilprøve. Den afprøvede fil fylder 10.895.973 byte og har SHA-256 `5cad0ef0be36631a2eacd689fc6dcfdff9affa5dc9c5cd895156c67aba12121d`. Kildegrundlaget er Spilleregler 1, revision `sha256:47df97887cfb89dbf64c1a681ff6be88491c7da6effb48d28f02d18f5ba30a24`.

## To gennemførte kampe

| Vej | Udført i den færdige fil | Observeret resultat |
| --- | --- | --- |
| Vadet | Bestil to øksekrigere, to musketerer og send spejderen til vadet ved start. Vælg Ryk frem ved 50. | Værnet faldt ved 67. Torvet skiftede ejer ved 111. Fjerde købmand betalte 2 sølv ved 120. Én soldat gik tabt. |
| Sundet | Flyt en bonde til skoven, bestil en øksekriger og et vagtskib ved start. Bestil andet vagtskib ved 13, send eskorten ved 25, to soldater ved 42 og proviant ved 63. | To fodfolk stod på torvet uden fremgang før maden. Byen faldt ved 117 og første betaling til blå kom ved 120. |

[Browserprøven](../helsingoer/tests/browser.cjs) gennemførte begge kampe i Chromium 151, Firefox 153 og WebKit 26.0. I alle tre motorer stemte spillerens observationer efter ordrerne ved start og efter samtlige 120 afsluttede sekunder på landvejen med [Rust uden grafik](../helsingoer/examples/kampspor.rs). Prøven aflæste spillet gennem det samme filtrerede svar, som bruges til tegning. Den sammenlignede også farven på vagtskibets plads på minikortet før og efter spejderens ankomst. Ingen forespørgsler til eksterne webadresser blev observeret.

Pc-prøven dækkede mus, hjælp, kamera, planlagt ordre, tilbagebetaling, omstart, uændret sejr efter læsning af H08 og nederlag ved 600. Tabletprøven brugte berøring ved 1024 × 768. Telefonprøven gennemgik ordrer ved 568 × 320, 667 × 375, 740 × 360, 812 × 375 og 844 × 390. Den gennemførte kampen ved 844 × 390 med rotation under uddannelse. Et kvadratisk vindue og manuel pause blev prøvet på pc. Enhederne er simuleret i Playwright. Fysisk betjening, batteriforbrug, lokale filvisere og ydeevne på rigtige telefoner og tablets er åbne.

## Sidste sekund

[Spilkernen](../helsingoer/src/tests.rs) blev også sat til sekund 599 med 44 optjente sekunder og brudt værn. En kopi af stillingen blev indsat i en ny Bevy-verden med normal og omvendt listerækkefølge. Samtlige nedenstående resultater blev målt. Genlevering af tur 20 ændrede ingen saldo. Et forsøg med bevidst for tidlig told gav pengene til rød og kunne derfor skelnes fra den korrekte afregning.

| Blå mod rød | Mad før skridtet | Ur efter skridtet | Modtager og rest | Vinder |
| --- | --- | --- | --- | --- |
| 2 mod 1 | 1 sekund | 0 efter skift | Blå fik 2, købmanden beholdt 4 | Blå |
| 2 mod 1 | 0 sekunder | 44 | Rød fik 2, købmanden beholdt 4 | Rød |
| 2 mod 2 | 60 sekunder | 0 efter nulstilling | Rød fik 2, købmanden beholdt 4 | Rød |

## Hvad prøven dækker

16 Rust-prøver i M2 og 48 eksisterende Python-prøver bestod lokalt. Rustfmt og Clippy bestod. Den [selvstændige Bevy-prøve](../pdd/bevyproeve.py) gennemførte sine 32 udvalgte svar ud af 353 samt seks slutforløb. Krønikens 64 referencesvar og grafikmodellen blev kontrolleret særskilt. GDD-modellens beredskab for det valgte udsnit er kontrolleret. Samlet evidens og formel accept står åbne.

Scenariet har én almindelig computer med lokale forsvarsvalg ved synlig trussel hvert femte sekund. Den køber forstærkninger, så længe værnet står. Efter erobringen handler resten af kampen om at få en åben passage. Der er intet særskilt modangreb på den erobrede by. Bønder, lærd og øvrige civile hører til byens drift og er ikke kampmål. Den navngivne handelspartner Lübeck er et fiktivt scenarievalg uden egen rute. Den frie købmand er uafhængig af den aftale. H08 kan læses efter kampen. Det fulde register og forskning hører til senere arbejde.

Prøven bruger gruppeordrer for hæren og flåden, fast retur for færgen og et udvalg af enhedstyper. Den omfatter ingen fri basebygning, vedvarende gemmefil, Danmarkskort eller netværk. Den fysiske forståelsesprøve med fem personer og den fulde visuelle godkendelse af Art Bible er ikke gennemført. Den tidligere [M1a-journal](m1a/status.md) følger stadig sin oprindelige kontrakt.
