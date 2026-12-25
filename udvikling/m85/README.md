# M8.5 med GDD 2.5.0 og PDD

[Spil](../../riget/et-levende-danmark.md) · [Mål før kode](../../riget/maal-m85.md) · [Audio Bible](../../regler/audio-bible.md) · [Resultater](../../kontrol/et-levende-danmark.md)

## Opdrag og versioner

Den 25. december 2026 bestilte Mikkel **M8.5 – Et levende Danmark**, rettelser af forsørgelse, planlægning og projektiler samt en Audio Bible med animationer og lyddesign. Han godkendte én ny fiktiv dansk rådgiverstemme i Sound. Arbejdet retter de tre fejl fra gennemgangen af M8 og gør Lillebælt til den første kampagne med lyd. M9 og netspil er udenfor.

Den lokale Git-revision `8990970` bevarer de 462 eksisterende filer ved M8. Den [første måling](foer.json) fastlægger kildeudsnittet før ændringen. GDD 2.5.0 gennemgik status, berørte noder, kontekst og PDD og verificerede en arbejdsplan inden første kodeændring. Den [endelige ordre](ordre.json) præciserer placeringen af forsyningskoden, kampagnevalget og de godkendte stemmeklip. Den har samme udgangspunkt, 46 handlinger og 76 kontrolforpligtelser. [Eftermålingen](efter.json) binder koden, browserprøver, gamle gemninger og brugte lyde.

Grundmodellen `sha256:47df97887cfb89dbf64c1a681ff6be88491c7da6effb48d28f02d18f5ba30a24` og dens [versionsbinding](../../pdd/version.json) er bevaret. [Lydtillægget](lyd.json) føjer én regel med syv scenarier til en afledt model. Det har sin egen [kontrolplan](kontrol.json). [De tolv klip](lydfiler.json) er bundet med filernes SHA-256. Kør [kontrollen](../../pdd/levende.py) for at genskabe modellen i en midlertidig mappe og sammenligne den med grundlaget.

## Tilstande og ansvar

| Før | Udløser | Efter | Hvad afvises |
| --- | --- | --- | --- |
| Landsby, værft, rute eller slag | Et helt minut efter arbejdstrinnet | [Forsørgelse pr. rige](../../riget/src/vad/felttog/rivaler/forsyning.rs) og eventuel uro | Ingen ekstra afgift for kortets kopi, færger eller ufærdig kø. Betalt uddannelse fortsætter. |
| Aktivt udsnit | Manuel pause | Tid og lyd står stille. Valg og kamera virker. | Ingen ressourcer trækkes for en plan. |
| Pause | Ryd, fortsæt eller indlæs | [Planen](../../riget/web/liv.js) slettes, prøves i rækkefølge eller erstattes af gemte ordrer | Ingen gamle kladder efter et nyt spil. Ugyldig ordre får en grund. |
| Offentlig tilstand | Nyt sekund | [Synlige træffere og fald](../../riget/src/vad/mod.rs) med samme id som kampens personer | En skjult deltager eller et uset felt frigiver ingen virkning. |
| Frigivet hændelse | Passeret tidsmærke | [Stillinger](../../riget/web/figurer.js), [tegning](../../riget/web/eng.js) og højst ét relevant anslag | Intet ekstra udbytte, skade eller slag ved gentegning. |
| Mobilisering eller rapport | Første offentliggørelse | Horn, synlig rådgivning og ved forsvar en replik | Intet lydspor af en hemmelig plan, gammel rapport eller gammel pil. |
| Indlæsning | Kendt log og gyldig grænse | [Genafspil](../../riget/src/vad/felttog/mod.rs) med den gamle økonomi til og med det gemte sekund | Ukendt version og en grænse i fremtiden afvises. |

Nye logfiler bruger `DT-47df97887cfb89db-M7-2` eller `DT-47df97887cfb89db-M8.5-1` med `gammel_til` lig nul. Ved indlæsning af en gammel M7-1 eller M8-1 bliver dens sluttid grænsen. Et senere genspil kan derfor også genskabe det gamle afsnit. Lyd, kamera, kladder og reduceret bevægelse er lokale valg.

## Gentag kontrollen

```sh
gdd --version
python3 -m pdd.kontrol
python3 -m pdd.levende --gdd
arbejde=$(mktemp -d)
gdd workflow plan gdd.json --request udvikling/m85/ordre.json --output "$arbejde/plan.json"
gdd workflow verify gdd.json --plan "$arbejde/plan.json"
cargo test --manifest-path riget/Cargo.toml --locked
python3 riget/byg.py
node riget/tests/levende.cjs
node riget/tests/rivaler.cjs
```

Den afledte models id er `sha256:cd1a47f8c4012e532cbf6e7a28fef5aa1b31dac4e2f7984b2507ec4ef503baf3`. Sammenligningen viser otte nye noder, tyve nye kanter og én ny kilde. Ingen tidligere erklæringer eller spørgsmål er ændret. `rule.audio` begrænser `action.alerts`, `action.session`, `action.replay`, `action.visibility`, `action.damage` og `action.gather`. PDD finder `check.audio-m85`.

GDD 2.5.0 kan ikke indlæse de historiske modeludgaver for de tre grundbeslutninger om motor, Krøniken og grafik, når de følger med ind i den afledte model. Derfor viser den samlede vurdering af tillægget `UNKNOWN`. De seks handlingers strukturelle parathed viser `PASS`. Kontrolprogrammet kontrollerer filbindinger og udskriver vurderingerne særskilt. En gennemført kørsel giver ingen automatisk formel godkendelse. Ingen ældre beslutning eller test er flyttet til en ny revision. [Grundgrafen](../../gdd-graph.md) bevarer også det åbne spørgsmål om første handling. Forløbet er efterprøvet lokalt uden tildeling til andre arbejdere.
