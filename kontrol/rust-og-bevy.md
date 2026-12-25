# Kontrol af motorvalget

Den 24. december 2026 valgte Mikkel [Rust og Bevy](../kilder/teknologivalg.md). [Den tekniske regel](../regler/rust-og-bevy.md) og [PDD-planen](../pdd/README.md#rust-og-bevy) følger den nye model. Spillets balance og facit er uændrede.

## Hvad ændrede beslutningen?

| Område | Kontrolleret ændring |
| --- | --- |
| [Spillets kerne](../gdd.json) | `component.game` kræver Rust og Bevy ECS. `question.platform` er afgjort ved `decision.platform-bevy`. Ni spørgsmål om godkendelse og ét om både implementering og godkendelse står åbne. |
| [GDD](../gdd/bevy.json) | `rule.bevy` og fire tekniske scenarier tilføjer fem noder og 21 forbindelser. I alt 518 noder og 1.110 forbindelser. Én eksisterende komponent ændret. Ingen fjernede noder eller forbindelser. |
| [Spilleregler 1](../regler/spilleregler.md) | 111 spilhandlinger, 254 spilscenarier og 353 faste facit uændret. Grafens 260 scenarier omfatter desuden de fire tekniske og de to til opslag i wikien. |
| [Kontrolplaner](../records.json) | 111 spilkontroller, én wikikontrol og én arkitekturkontrol. De 112 gamle planer er bevaret i [arkivet](foer-bevy/records.json). Nye id'er henviser til den nye modelrevision. |
| [Bevy-prøve](../pdd/bevy/src/main.rs) | Den tidligere engangsprøve er gjort genkørbar. Den beregner et udsnit uden grafik. Rust 1.100.1, Bevy ECS 0.20.1 og låste afhængigheder blev brugt lokalt. |

## Kontroller og resultater

- 27 lokale tests bestod, herunder [fem for motorvalget](../tests/test_bevy.py). De efterser blandt andet, at de gamle kontrakter, eksempler, kontrolmetoder og modprøver er bevaret, og at et delresultat afvises ved fuld sammenligning.
- Alle 32 udvalgte eksempler for ni handlinger gav de ventede svar i Bevy ECS. De resterende 321 blev ikke kørt i Rust. Python sendte kun revision og inddata til Rust og sammenlignede derefter svarene med facit.
- Tre varianter af sidste sekund i *Hold Helsingør* gav samme udfald med normal og omvendt oprettelsesorden. Med overtal og et sekund mad overtog A og fik 2 sølv. Uden mad beholdt B byen ved 44. Ved lige styrke beholdt B byen med nul på uret. I den bevidst ændrede rækkefølge vandt A stadig, mens B fik pengene. Kontrollen opdagede forskellen.
- De 480 personer og 20 skibe var oprettede poster. Kun tre eller fire personer stod på torvet. Der blev hverken målt billedhastighed, AI, trafik på netværket eller ydeevne under en kamp. Bevy-prøven omfatter kun den relevante del af kampsekundet.
- GDD 2.4.0 gav 15 beståede modelkontroller og 16 beståede kontroller af [visningen](../graph.gddview). På de 112 handlinger er 110 spilhandlinger og wikikontrollen klar ifølge GDD. `question.first-action` blokerer fortsat implementering og godkendelse af den første spillerhandling.
- Der er ingen attesteret kørsel af et færdigt spil. GDD viser `UNKNOWN` for implementering på alle handlinger. Den nye [kontrol i GitHub Actions](../.github/workflows/regelkontrol.yml) er kun afprøvet med lokale kommandoer. Ingen ændringer er sendt til en server.

## Sammenlign revisionerne

- [Før motorvalget](foer-bevy/snapshot.json) · `sha256:60383b2bf7326c1b28f510ea34143b426c2ae2f606e3e43cfbf3a12869c6ce85`
- [Med Rust og Bevy](../pdd/version.json) · `sha256:0744e8aeb198ff96ec46180c7ff7964784d1c5b0df7ee4a490684ef7300a18ef`

Arkivet rummer alle filer i den gamle modelrevision samt de gamle planer. Den relative henvisning til kildenoterne går til de fælles kilder. De normative filer i det gamle øjebliksbillede er kopieret særskilt. Ved sammenligning af de to modeller rapporterede GDD fuld dækning og ingen advarsler.

```sh
python3 -m pdd.kontrol
python3 -m pdd.bevyproeve
python3 -m unittest discover -s tests -v
cargo fmt --manifest-path pdd/bevy/Cargo.toml --check
cargo clippy --locked --manifest-path pdd/bevy/Cargo.toml -- -D warnings
gdd diff kontrol/foer-bevy/gdd.json gdd.json --format json
gdd validate gdd.json --profile model
gdd validate gdd.json --profile visualization --view graph.gddview
gdd validate gdd.json --profile records
gdd wiki gdd.json --check --format text
gdd pdd gdd.json --scope action.tick --format text
gdd pdd gdd.json --scope action.first-action --format text
```

Næste tekniske kontrol er at køre samme kamp i den integrerede kerne med og uden grafik og sammenligne genafspilningen sekund for sekund. [De fire tekniske scenarier](../gdd/bevy.json) angiver de krævede observationer.
