# Start udviklingen af Danernes Tidsalder

**Aktuelt · [M8.5 · Et levende Danmark](m85/README.md)**. [Spil Lillebælt](../riget/et-levende-danmark.md) og følg [afprøvningen](../kontrol/et-levende-danmark.md). Forløbet nedenfor dokumenterer den første integration i Sydhavn.

**Sydhavn · spilprøve M1**  
[Fra skov til skib](../sydhavn/README.md) er spilbar i bredformat. De to pakker i [M1a](../kontrol/m1a/status.md) er integreret. Spilprøven bruger dem i den samme simulation i browser og Rust-prøver.

## Start her

Kør i projektets rod. På en klargjort maskine er den første kommando nok.

```sh
python3 -m udvikling
```

Kør `python3 -m udvikling klar` på den integrerede udgave for at bygge Rust-kernen, gentage de ti kontroller og teste de fire forløb i Sydhavn. En kopi uden den private journal sammenholder koden med [slutversionen](m1/integreret.json). Klargøringen genstarter ingen kodeagent og genskaber ingen historiske hændelser.

| Opgave | Kommando |
| --- | --- |
| Se status | `python3 -m udvikling` |
| Følg en eksisterende kørsel | `python3 -m udvikling foelg` |
| Test forbindelsen mellem PDD og Bevy | `python3 -m pdd.sydhavn --klargoering` |
| Afprøv træoverførslen | `python3 -m pdd.sydhavn --pakke trae` |
| Afprøv skovarbejde og gentag første pakke | `python3 -m pdd.sydhavn --pakke arbejde` |
| Åbn den samme journal i GDD Viewer | `gdd-viewer .gdd/m1/grundmodel/gdd.json --run .gdd/m1/journal` |

Nedenfor følger den oprindelige plan for M1a. Den lokale start er tilrettelagt med Python 3, GDD 2.4.0, Rust 1.100.1, Cargo, rustfmt, Clippy og Bevy ECS 0.20.1. Rust-afhængighederne er låst i `spil/Cargo.lock`. Første bygning kan hente dem. Selve prøverne kører offline. Den lokale Focus-opsætning bruger Docker Agent med Codex og `app-server-files`. Kontrollér andre maskiner med `gdd focus doctor --format json`. Uden Focus kan motor og regelkontrol stadig bygges med Cargo og Python.

## Hvad indeholdt den første integration?

| Rækkefølge | Skriveområde i spillet | Krav før integration |
| --- | --- | --- |
| 1 · `package.trae` | [src/trae.rs](../spil/src/trae.rs) | Fire faste prøver for `action.gather` og en ekstra levering i Sydhavn. En rest på 1 ved kapacitet 2 må kun tilføre 1. Lager 5 skal blive til 6. |
| 2 · `package.arbejde` | [src/arbejde.rs](../spil/src/arbejde.rs) | Gentag første pakke. Tilføj tre faste prøver for `action.work` og to målepunkter. Gåtiden er fire sekunder. Ved 8 er udbyttet stadig nul, ved 9 er det to. |

Begge funktioner returnerede ved oprettelsen `None`. Det betyder, at en regel mangler. Et rigtigt nulresultat skal returneres som et beregnet svar. Pakkerne har adgang til hver sin eksisterende kildefil og skriver deres Rust-tests i samme modul. Anden pakke må læse den integrerede træfunktion. Den [fælles Bevy-plan](../spil/src/lib.rs) og [den eksterne sammenligning](../pdd/sydhavn.py) ligger uden for begge skriveområder.

**Sådan læses resultaterne.** En ufuldstændig gruppe giver returkode 2 og `UNKNOWN`. Forkerte svar eller ugyldige data giver 1. Alle beregnede svar skal passe for at give 0. Ved `--klargoering` kan en korrekt markeret, helt uimplementeret gruppe også vise at forbindelsen virker. Værten bruger kun dette til opstart. Begge integrationskontroller kører uden dette flag.

Hver kontrol læser de låste eksempler. Den sender udelukkende id, handling, inddata og kontekst sammen med revisionen. Værten sammenligner svarene, indfører en forkert leverance i en kopi og kræver at fejlen bliver fundet. Prøverne af selve kontrollen tæller ikke som udførte spilfunktioner. Anden pakke dækker træ. Der mangler særskilte forløb for andre varer, afbrudt arbejde i en rigtig kamp og visning i klienten.

## Fra plan til godkendelse

1. **Find næste opgave.** [Anmodningen](m1/anmodning.json) angiver de to handlinger, deres filer og rækkefølgen. [Grundlaget](m1/grundlag.json) fastholder startfilerne. Focus foreslår kun træoverførslen først.
2. **Tildel under et aktuelt mandat.** [Kørselsgrænserne](m1/focus.json) er et forslag til første runde. Der er plads til én arbejder ad gangen, højst fire forsøg og højst 900 sekunder pr. forsøg inden for 3.600 sekunder. Der er afsat 80.000 tokens pr. forsøg og 320.000 samlet. Focus måler løbende. Et svar undervejs kan overskride grænsen. Foreløbig er der ingen tildelinger.
3. **Kontrollér afleveringen.** Værten skal bruge gennemgåede værktøjer i en isoleret kopi, kontrollere de faktiske ændrede filer og afprøve både Rust-tests, Clippy og [PDD](../pdd/README.md#sydhavn). Ved fejl bevares forsøget. Et nyt forsøg bruger et nyt id. Ret aldrig et fast svar for at få en afvigende beregning igennem.
4. **Integrér den gennemgåede version.** Først når første pakke er integreret, frigives anden pakke. Den lokale Focus-vært bevarer gennemgået kode i journalens `local-host/snapshots/`. Det er ikke en automatisk ændring af projektets Git-historik. Sammenlign den aktuelle integrerede revision med projektfilerne før overførsel.
5. **Efterprøv helheden.** GDD udleder 59 kontrolkrav fra de to mål og deres sammenhæng. De ti konkrete svar er en lokal kontrol. Efterprøv den samlede kode med aktuelle beviser for den pågældende revision, og afklar spørgsmål om accept før afslutning.

```sh
gdd workflow verify .gdd/m1/grundmodel/gdd.json --plan .gdd/m1/plan.json
gdd work .gdd/m1/grundmodel/gdd.json --run .gdd/m1/journal --format text
gdd pdd gdd.json --scope action.gather --scope action.work --require-evidence --format text
```

**Klargøringens grænse.** Journalen i `.gdd/m1/journal` skal bevares ved genstart. Den svarer til denne maskine og er udeladt fra Git. `.gdd/m1/forhaandskontrol.json` har ingen betroede beslutninger og tildeler ingen kørsel. Før faktisk start skal værten bruge det aftalte mandat for pakken, de kontrollerede grænser og aktuel kode. Kør forhåndskontrollen med den pågældende værtsopsætning. Del aldrig journalens private arbejdsmapper med en ny arbejder.

Ændres en normativ regel, en valgt kontrolplan eller det fastlåste grundlag, skal den nye version gennemgås. Opret den efterfølgende plan og journal ved siden af den gamle. [PDD-versionen](../pdd/version.json) fastholder de nuværende prøver, sammenligningen og den første arbejdsanmodning.

## Det spilbare forløb

[Spilkontrollen](../kontrol/sydhavn.md) viser forløbet ved 0, 4, 8, 9, 28, 29, 41, 53, 54 og 64 sekunder. Den faste opstilling lader os afprøve valget af bonde og skov. [Den permanente introduktion](../openwiki/projekt/beslutninger.md#første-spillerhandling) er stadig et åbent produktvalg. Hovedmodellens spærring er bevaret. Vurdér den afprøvede indledning og aflevering af træ før samlet accept.

## Læs den oprindelige journal

M1a blev integreret med bestemte uddrag fra OpenWiki. De senere beskrivelser af den færdige prøve har andre filaftryk. På udviklingsmaskinen læser status derfor den lokale kopi af modellen i `.gdd/m1/grundmodel/` sammen med journalen. Kontrollen af de aktuelle spilleregler læser fortsat projektroden. Ved nyt arbejde bruges den aktuelle model og en ny plan. Den historiske plan kan ikke genbruges med de nye wikiuddrag.
