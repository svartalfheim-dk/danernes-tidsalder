# Sådan opdager vi en afvigelse

Start med [spillereglerne](../regler/spilleregler.md), [handlingen og dens modprøve](../regler/handlinger.md) og den tilhørende kontrakt i [grafen](../gdd-graph.md). I version 1 har hver spilhandling mindst to [maskinlæsbare eksempler](eksempler.json). Hvert eksempel er en afgrænset beregning på en kendt tilstand. Spilscenarierne i grafen dækker også længere forløb og samtidige hændelser.

## Spilstart og øvelser

[M8.7](../udvikling/m87/README.md) har 134 kontrolplaner. I [den aktuelle model](version.json) binder `rule.experience` den nye kontrol `play_tasks` til ti eksisterende handlinger. [Ti scenarier](../gdd/oplevelse.json) dækker betjening, betaling, retur til eget felttog, lyd og bevægelse. Fem er modprøver. Se [den lokale afprøvning](../kontrol/m87/README.md) og [den særskilte prøve med nye spillere](../udvikling/m87/android.md). Lokale resultater ændrer ikke grafens formelle evidensstatus.

[M8.6](../udvikling/m86/README.md) bandt 133 kontrolplaner til [den tidligere model](../kontrol/foer-m87/pdd/version.json). Fem nye handlinger har 18 scenarier for åbning, menu, film, undervisning og retur. Lydkravene fra M8.5 indgår nu i modellen. De faste svar for spillet og Krøniken er uændrede. Se [den første ordre i to opstillinger](../regler/vejen-til-kronen.md) og [modprøverne](../kontrol/vejen-til-kronen.md).

## Før ændring

Kør i projektmappen med Python 3.10 eller nyere. De to første kontroller kræver kun standardbiblioteket. Den fulde gennemgang bruger også GDD 2.5.0.

```sh
python3 -m pdd.kontrol
python3 -m unittest discover -s tests -p test_regler.py -v
gdd impact gdd.json --scope action.siege --format text
gdd pdd gdd.json --scope action.siege --format text
gdd validate gdd.json --profile model
gdd validate gdd.json --profile visualization --view graph.gddview
gdd wiki gdd.json --check --format text
python3 -m unittest discover -s tests -v
```

[Versionsfilen](version.json) binder modellen, herunder den normative regelbog og alle faste eksempler, til en bestemt GDD-revision. Den fastholder også kontrolplaner, katalog, kontrolprogrammer og arkiv. [De uafhængige tests](../tests/test_regler.py) fastholder samme revision og efterregner udvalgte virkninger. [Arbejdsgangen til GitHub](../.github/workflows/regelkontrol.yml) udfører de to første kommandoer ved push og ændringsforslag, hvis arbejdsgange er aktiveret i det pågældende depot. Den skriver intet tilbage.

## Sammenlign en kommende spilmotor

```sh
python3 -m pdd.kontrol --eksport > /tmp/danernes-proever.json
python3 -m pdd.kontrol --svar /tmp/danernes-svar.json
```

Mellem de to kommandoer skal en adapter til den konkrete motor udføre prøverne og levere svarfilen. Eksporten indeholder `revision` og `cases` med `id`, `action`, `input` og `context`. Den indeholder intet facit. Hver prøve starter med sin egen tilstand. Læs hele revisionen fra eksporten. Returnér ét JSON-objekt med samme `revision` og et objekt `results`. Hvert feltnavn i `results` er et prøve-id. Værdien er selve svaret fra handlingen.

For eksempel har `siege.3` 44 sekunder på uret og intet madsekund. Dets resultat skal være `{"next":44,"food":0,"transfer":false}`. Uden mad er tiden stadig 44. Et nyt flertal til forsvareren nulstiller tiden i `siege.2`. Se [reglen](../regler/spilleregler.md#10--torv-forsyning-og-ejerskab).

| Afslutningskode | Betydning |
| --- | --- |
| 0 | Grundlag intakt ved lokal kontrol, eller alle krævede svar stemmer ved sammenligning. |
| 1 | Mindst ét svar er forkert, mangler eller har et ukendt id. |
| 2 | Forkert version, ændret grundlag, ulæseligt svar, gentaget felt eller anden formatfejl. |

Sammenligningen er eksakt, også for forskellen på sand og tallet 1. Feltrækkefølgen i objekter er fri. Lister har en rækkefølge. Sammenligningen viser, om de modtagne svar matcher. Den kan ikke attestere, at en bestemt spilmotor har produceret dem, eller opdage enhver fejl uden for prøverne. Den isolerede Bevy-prøve kører 32 faste eksempler. Sydhavns arbejdspakke kører syv andre. Den integrerede klient har endnu ingen samlet adapter til alle 353. Se [M8.5 og lydtillægget](../udvikling/m85/README.md). Brug også integrationstest på den færdige motor, og gem versionsbundet evidens gennem en betroet vært.

## Når en regel faktisk skal ændres

1. Gem gammel model, tilhørende normative filer, kontrolplaner og grundlag samlet, så den gamle revision kan gendannes. Angiv grunden, det hidtidige udfald, det nye udfald og berørte id'er i en kildenote. Brug [den tidligere model](../kontrol/foer-regelbog/gdd.json) som første sammenligning.
2. Beskriv scenariet og en fejl som skal afsløres før spillets adfærd ændres. Gennemgå de afhængige handlinger. Bevar id'er for samme begreber. Ret reglen ét sted i regelbogen og ret de tilsvarende kontrakter, scenarier og kontrolværdier i samme ændring.
3. Kontrollér alle kildeankre, JSON-positioner og kildeversioner efter redigeringen. Sammenlign de to modeller med `gdd diff`. Nye, aktuelle kontrolplaner skal have nye id'er og tilhøre den nye modelrevision. Bevar den ældre plan sammen med dens egen model. Ingen gamle måleresultater må flyttes med.
4. Generér kun den afledte oversigt med `python3 -m pdd.katalog`. Opdatér grafen med `gdd wiki gdd.json --publish-navigation` og `gdd view gdd.json --output graph.gddview`. Sammenhold den nye revision fra `gdd snapshot gdd.json` med planernes revision. Vurder ændringer af tal og testforventninger særskilt før versionsfil og den uafhængige versionskontrol ændres.
5. Gentag kontrollerne. Hvis selve reglen er uændret, skal en afvigelse rettes i implementeringen. En lokal versionskontrol er ingen spærring mod, at en person med skriveret bevidst ændrer både regel og kontrol. Et fælles depot kan kræve gennemgang og en bestået kontrol før sammenlægning.

## Rust og Bevy

Spillets kerne skal følge [motorreglen](../regler/rust-og-bevy.md). Den første afgrænsede [Rust-prøve](bevy/src/main.rs) bruger Bevy ECS 0.20.1. [Cargo.toml](bevy/Cargo.toml) og [Cargo.lock](bevy/Cargo.lock) fastholder prøvens afhængigheder. Projektets endelige udgave af Bevy vælges ved integrationen.

Kør fra projektmappen med Python 3.10 eller nyere og en aktuel stabil Rust med Cargo. Første kørsel kan hente afhængigheder og kompilere prøven. Kør også de generelle kontroller øverst på siden.

```sh
python3 -m unittest discover -s tests -p test_bevy.py -v
python3 -m pdd.bevyproeve
gdd pdd gdd.json --scope action.tick --format text
gdd diff kontrol/foer-bevy/gdd.json gdd.json --format json
```

[Sammenligningen](bevyproeve.py) sender kun de 32 inddata for de ni valgte handlinger og revisionen til Rust. Den kræver samtlige svar i dette udsnit og efterser tre afslutninger i Helsingør i begge oprettelsesordener. En bevidst forkert rækkefølge skal give told til B ved A's erobring. Modprøven fejler også, hvis den forkerte rækkefølge ikke kan skelnes fra den rigtige.

Prøven dækker tid, flertal, besættelsesur, forsyningspause, erobring, overtagelse, told, prøvens mål og kampresultat. I [den fulde sammenligning](#sammenlign-en-kommende-spilmotor) vil det samme udsnit mangle 321 svar. Den integrerede motor skal stadig demonstrere alle 353 svar, ens resultater med og uden grafik og korrekt genafspilning.

[Beslutningen](../kilder/teknologivalg.md) afgør `question.platform` gennem `decision.platform-bevy-kroenike-art-m86`. [Arkitekturkravet](../gdd/bevy.json) har fire scenarier under `rule.bevy`. [Den aktuelle plan](../records.json) hedder `check.bevy-core-v1-kroenike-art-m86`. De tidligere 112 kontroller har nye id'er med endelsen `-v1-bevy-kroenike-art-m86` og samme modprøver som i [arkivet](../kontrol/foer-bevy/records.json). Ingen af dem overtager tidligere evidens.

## Danernes Krønike

[Kapitel 17 i kataloget](../regler/handlinger.md#17--danernes-krønike) viser seks klienthandlinger med 20 scenarier. [Reglerne for Krøniken](../regler/kroenike.md) hører til samme samlede revision som simulationen, men har [64 egne eksempler](kroenike.json). En klient, der læser om tolden, må aldrig selv afregne den. Sammenlign derfor de to svarfiler hver for sig.

```sh
gdd pdd gdd.json --scope component.chronicle --format text
python3 -m pdd.kontrol --kroenike
python3 -m pdd.kroenike
python3 -m unittest discover -s tests -p test_kroenike.py -v
python3 -m pdd.kontrol --kroenike --eksport > /tmp/krønike-prøver.json
```

Brug samme svarformat og returstatus som ved kampprøverne. Når en klient har udført eksporten, køres `python3 -m pdd.kontrol --kroenike --svar /tmp/krønike-svar.json`. [Referencen](kroenike.py) læser opslagstabellen og efterregner valgene uden grafik. Den har ingen adgang til spiltilstand og må ikke bruges som attestation for klienten. [Kontrolnotatet](../kontrol/kroenike.md) beskriver grænserne.

Ved redaktionelle ændringer skal kilde og forbehold gennemgås igen. De seks nye kapitler, de ældre historienoter, reglen og kontrolværdierne er en del af modellen. Se [versionen før Krøniken](../kontrol/foer-kroenike/snapshot.json). Efter en godkendt ændring skal reglen, planen, de relevante forventninger og kildebindingerne vurderes hver for sig. Bevar de gamle svar ved uændret adfærd.

## Art Bible

Kør i projektroden. Det første program gennemgår filer og sammenhænge uden vindue. Testene bruger også bevidst beskadigede kopier. Den sidste kommando vælger de 18 handlinger, der udløser de otte målrettede grafikregler.

```sh
python3 -m pdd.grafik
python3 -m unittest discover -s tests -p test_grafik.py -v
gdd pdd gdd.json --scope action.age --scope action.alerts --scope action.camera --scope action.chronicle-frame --scope action.chronicle-read --scope action.chronicle-source --scope action.commands --scope action.damage --scope action.economy-view --scope action.gather --scope action.load --scope action.map --scope action.production --scope action.replay --scope action.sight --scope action.tick --scope action.visibility --scope action.wonder
```

[Prøveplanen](../kontrol/grafik.md) og [handlingsoversigten](../regler/grafik/handlinger.md) skal følges ved afprøvning i Bevy. Den [daværende models](../kontrol/foer-art/snapshot.json) 119 kontrolplaner og to beslutninger er videreført med nye id’er, der ender på `-art`. Grafikken tilføjer otte planer og beslutningen om Art Biblen. Den oprindelige produktionsplan dækkede 117 handlinger. [Kapitel 18](../regler/grafik/handlinger.md#18--vejen-til-kronen) tilføjer fem, så den aktuelle visuelle kontrol omfatter 122. I M8.6 slutter de nye id’er på `-m86`. En billedprøve kræver fortsat særskilt vurdering.

Ved ændringer sammenlignes modellen først med arkivet. Bevar kilderne, efterprøv modprøverne, og bind først derefter de gennemgåede filer til den nye revision. Hverken GDD-kontrol af planen eller overensstemmende filsummer godkender selve spillet.

## Sydhavn

Når [motoren](../spil/README.md) er bygget med `cargo build --manifest-path spil/Cargo.toml --locked`, er prøvegrupperne tilgængelige uden net. Start med [arbejdsplanen](../udvikling/README.md).

```sh
python3 -m pdd.sydhavn --klargoering
python3 -m pdd.sydhavn --pakke trae
python3 -m pdd.sydhavn --pakke arbejde
```

Den første kommando godkender selve udvekslingen, også når en hel gruppe svarer `pending`. Den må aldrig bruges som integrationskrav for en spilregel. De to sidste kommandoer kræver beregnede svar. Kode 0 betyder at det lokale udsnit stemmer, 1 er fejl og 2 betyder at kode mangler. Sammenligningen læser de versionsbundne forventninger uden for motoren og undersøger også en bevidst fejl i en kopi af svarene. [Prøverne af kontrollen](../tests/test_sydhavn.py) bruger kendte værdier og er ingen attest af spiladfærden.
