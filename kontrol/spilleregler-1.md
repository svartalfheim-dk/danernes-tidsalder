# Fra de tre spil til spilleregler 1

Historisk kontrol den 24. december 2026 af [regelbogen](../regler/spilleregler.md), [de 111 handlinger](../regler/handlinger.md) og [PDD](../pdd/README.md) før motorvalget. Tallene nedenfor dokumenterer [den daværende revision](foer-bevy/gdd.json). Se [den efterfølgende kontrol af Rust og Bevy](rust-og-bevy.md) for det afgjorte motorvalg og de nye planer.

## Hvor endte oplæggets 14 designvalg?

Rækkerne følger [oplæggets sammenligning](../kilder/tre-spil.md#hvad-skal-vi-tage-med-fra-hvert-spil). Klik på kapitelnummeret for at se reglen eller på handlingen for at se dens afhængigheder i GDD. Sidste kolonne angiver konkrete id'er i [prøvesættet](../pdd/eksempler.json). Hver række følger en central beslutning. Hele mekanikken kan omfatte flere handlinger.

| Spørgsmål | Kapitel og handling | Forventet forskel | Faste eksempler |
| --- | --- | --- | --- |
| Hvem bestemmer tempoet? | [01](../regler/spilleregler.md#01--tid-gyldighed-og-rækkefølge) · [Tid og pause](../gdd-graph.md#gdd-node-action.tick) | Ved en pause står uret på 89. Ellers når det 90. | `tick.1`, `tick.2` |
| Hvad ved jeg? | [03](../regler/spilleregler.md#03--ordrer-bevægelse-og-oplysninger) · [Syn](../gdd-graph.md#gdd-node-action.sight) | Ved afstand 8 er målet synligt. Ved 9 er observationen tre sekunder gammel. | `sight.1`, `sight.2` |
| Hvorfor bygge netop her? | [05](../regler/spilleregler.md#05--byggeri-produktion-og-forbedringer) · [Specialisering af kajen](../gdd-graph.md#gdd-node-action.quay) | Et ledigt værft forkorter en ny byggetid fra 12 til 10. Uden en fri kaj afvises valget. | `quay.1`, `quay.2` |
| Hvad koster en hær? | [07](../regler/spilleregler.md#07--leding-skatter-og-hændelser) · [Leding](../gdd-graph.md#gdd-node-action.levy) | To af fire bønder indkaldes. Høsten falder fra 8 til 4. En ordre til fem afvises samlet. | `levy.1`, `levy.2` |
| Hvordan giver handel magt? | [09](../regler/spilleregler.md#09--levering-handel-og-told) · [Indtægt](../gdd-graph.md#gdd-node-action.export) | En gennemført eksport giver 4 efter told. Uden salg er indtægten 0. | `export.1`, `export.2` |
| Hvad giver viden? | [11](../regler/spilleregler.md#11--forskning-projekter-og-tidsaldre) · [Lærdes arbejde](../gdd-graph.md#gdd-node-action.scholar) | En afbrudt havn sætter arbejdet på pause ved 55. Uden forspring kan den lærde stadig nå 60. | `scholar.2`, `scholar.3` |
| Hvordan går tiden frem? | [11](../regler/spilleregler.md#11--forskning-projekter-og-tidsaldre) · [Skift af alder](../gdd-graph.md#gdd-node-action.advance) | K1 og T1 åbner rådet ved fuld betaling. To K1 eller ét sølv for lidt afvises. | `advance.1`, `advance.2`, `advance.3` |
| Hvad gør en god hær? | [06](../regler/spilleregler.md#06--styrker-slag-og-reparation) · [Våben og panser](../gdd-graph.md#gdd-node-action.damage) | Spydmanden gør 6 skade mod en ridder. I en separat prøve med tungt panser gælder minimum 1. | `damage.1`, `damage.2` |
| Hvad koster en overfart? | [08](../regler/spilleregler.md#08--færger-last-og-blokader) · [Konkurrence om pladser](../gdd-graph.md#gdd-node-action.load) | Fire mad og to fodfolk kræver hver sin tur. En blandet last skal afvises uden træk. | `load.1`, `load.3`, `load.4` |
| Hvornår ejer man en by? | [10](../regler/spilleregler.md#10--torv-forsyning-og-ejerskab) · [Kontrol af torvet](../gdd-graph.md#gdd-node-action.siege) | Ved 44 kan én gyldig opdatering overføre ejerskabet. Lige styrke sletter tiden, sult pauser den. | `siege.1`, `siege.2`, `siege.3` |
| Hvad gør diplomati nyttigt? | [12](../regler/spilleregler.md#12--aftaler-støtte-og-efterretning) · [Gyldige tilsagn](../gdd-graph.md#gdd-node-action.promise) | Tre tilsagn kan blive til to ved et brud eller et udløb i valgsekundet. | `promise.1`, `promise.2`, `promise.3` |
| Hvordan adskiller herskerne sig? | [13](../regler/spilleregler.md#13--herskere-og-vidundere) · [Haralds forsvar](../gdd-graph.md#gdd-node-action.perk) | Tårnets stenpris falder fra 4 til 3. En købstad får ingen tilsvarende rabat. | `perk.1`, `perk.2` |
| Hvad presser en førende spiller? | [14](../regler/spilleregler.md#14--sejr-nederlag-og-samtidighed) · [Afbrudt varsel](../gdd-graph.md#gdd-node-action.military-win) | Fire nøglebyer i det sidste sekund kan sikre sejren. Tre nulstiller hele forsøget. | `military-win.1`, `military-win.2` |
| Hvordan hænger flere slag sammen? | [15](../regler/spilleregler.md#15--kampagner-computer-og-flere-spillere) · [Næste kamp](../gdd-graph.md#gdd-node-action.carry) | Med en gyldig aftale og samme partner kan 60 sekunders aftale følge med. Mangler partneren, bliver den tilbage. | `carry.1`, `carry.2` |

## Oplæggets syv nye prøver

Alle syv [forsøg i oplægget](../kilder/tre-spil.md#nye-prøver-før-reglerne-vedtages) har nu fået egne handlinger, kontroller og mindst to regneeksempler. [Kontrollen](../tests/test_regler.py) tjekker, at hvert emne i begge tabeller findes i kilden, at handlingen findes i grafen, og at de nævnte id'er faktisk afprøver den handling.

| Forsøg | Kapitel og handling | Forventet forskel | Faste eksempler |
| --- | --- | --- | --- |
| Gennembrud | [11](../regler/spilleregler.md#11--forskning-projekter-og-tidsaldre) · [Søkort](../gdd-graph.md#gdd-node-action.breakthrough) | 20 bliver til 35. Hverken samme levering eller en ny tur giver endnu et forspring. | `breakthrough.1`, `breakthrough.2`, `breakthrough.3` |
| Pladser på færgen | [08](../regler/spilleregler.md#08--færger-last-og-blokader) · [Afvisning](../gdd-graph.md#gdd-node-action.load) | Når der kun er én plads fri til en madlast, må hverken mad eller kapacitet forsvinde. | `load.1`, `load.2`, `load.4` |
| Midlertidig kontrol | [10](../regler/spilleregler.md#10--torv-forsyning-og-ejerskab) · [Nulstilling](../gdd-graph.md#gdd-node-action.siege) | Tabt overtal ved 44 giver 0. En ny udfordrer kan kun optjene sit første sekund. | `siege.1`, `siege.2`, `siege.4` |
| Forsyningspause | [10](../regler/spilleregler.md#10--torv-forsyning-og-ejerskab) · [Stilstand](../gdd-graph.md#gdd-node-action.pause-siege) | Ti sekunders mad og tyve sekunders ventetid giver 10 på uret. Med ny mad kræves yderligere 35. | `pause-siege.1`, `pause-siege.3`, `pause-siege.4` |
| Ejer og told | [09](../regler/spilleregler.md#09--levering-handel-og-told) · [Passage 17](../gdd-graph.md#gdd-node-action.settle) | Ejeren modtager 2, købmanden har 4 tilbage. Gentagelse efter ejerskifte giver ingen ny betaling. | `settle.1`, `settle.2` |
| Løftebrud | [12](../regler/spilleregler.md#12--aftaler-støtte-og-efterretning) · [Mistet stemme](../gdd-graph.md#gdd-node-action.promise) | Ved samme tidspunkt og samme tre mandater falder tallet til 2, når det ene løfte brydes. | `promise.1`, `promise.2` |
| Ruter | [14](../regler/spilleregler.md#14--sejr-nederlag-og-samtidighed) · [Tre forskellige beviser](../gdd-graph.md#gdd-node-action.trade-win) | En for tidlig rejse tæller ikke. Tre laster ad samme rute giver ét bevis. En gyldig sidste levering på fristen tæller. | `trade-win.1`, `trade-win.2`, `trade-win.3`, `trade-win.5` |

## Et forløb fra første klik til færdig færge

Brug [Fra skov til skib](../regler/spilleregler.md#02--start-kort-og-prøveforløb). Én bonde går til skoven ved start og arbejder uafbrudt til sekund 54. En anden står på den ledige havnegrund og får byggeordren ved 29. De to sidste er ledige. Brug ingen rabatter eller andre ordrer. Tallene nedenfor er et regneeksempel til sammenligning med en kommende spiludgave.

| Kampur | Hvad skal kunne ses? | Træ på lager efter handlingen |
| ---: | --- | ---: |
| 0 | »Henter træ«. Ingen betaling eller udbytte. | 3 |
| 4 | Bonden har gået de fire afstandsenheder og når skoven. | 3 |
| 8 | Fire ud af fem arbejdssekunder er gået. | 3 |
| 9 | Det første udbytte går direkte på lageret. | 5 |
| 29 | Fem leverancer har givet 10 træ. Betal 12 af de 13 for havnen. | 1 |
| 41 | Havnen er færdig. Der er kommet to yderligere leverancer. | 5 |
| 54 | Ti leverancer i alt. Stop arbejdet og betal 10 af de 11 på lager for færgen. | 1 |
| 64 | Færgen er færdig. Prøven slutter. Skoven har stadig 40 af sine 60 træ. | 1 |

Ved sekund 28 er der kun 11 træ. En for tidlig byggeordre skal afvises uden betaling. Ved 53 er der 9 træ efter betalingen for havnen. En færge bestilt ét sekund for tidligt må heller ikke gå i kø. En krævet hjemtur ville forskyde begge ordrer.

## Hvad blev kontrolleret?

- 22 lokale tests bestod, herunder [de ti prøver af spilleregler 1](../tests/test_regler.py). De kan gentages med kommandoerne nedenfor.
- Modellen har 513 noder og 1.089 forbindelser. I forhold til [den gemte model](foer-regelbog/gdd.json) er der 406 nye og 102 ændrede noder, 903 nye forbindelser og ingen fjernede noder eller forbindelser. De 23 oprindelige spilhandlinger indgår stadig. Den tidligere [kontrolplan](foer-regelbog/records.json) er bevaret.
- 111 spilhandlinger har hver én blokerende regel og en tilknyttet plan med modprøve. Der er 254 spilscenarier og 353 faste inddata med forventede svar. Hertil kommer én kontrol af en wikihenvisning med to scenarier.
- 41 eksempler for otte handlinger er efterregnet med særskilte beregninger. Derudover blev besættelsesuret afprøvet for 45 starttider gange 121 forsyningsniveauer. Ved 5.445 kombinationer blev også nulstilling uden overtal kontrolleret. Kortprøven følger forbindelserne til alle 18 byer og efterser de tre særskilte handelsruter samt Bornholms to søveje.
- Syv forkerte svar blev indsat ét ad gangen i kunstige prøvesvar. Alle syv gav en afvigelse. Kommandoen til sammenligning gav kode 0 for et komplet kopieret facit, kode 1 for et falsk byskifte i `siege.3` og kode 2 for forkert regelversion. En separat eksport af samtlige prøver indeholdt ingen facitfelter.
- GDD 2.4.0 gav 14 beståede modelkontroller og 15 beståede kontroller af [visningen](../graph.gddview). Af 665 kontrollerede kildehenvisninger var 494 versionsbundne og 171 tilgængelige uden versionsbinding. OpenWiki kunne både finde og læse [den nye regelside](../openwiki/spil/regler.md#sådan-læses-en-regel).

## Hvad er stadig åbent?

**110 af 111 spilhandlinger** består GDD's kontrol af, om planen er klar til implementering. Også opslaget af projektnavnet består. [Den første ordre](../openwiki/projekt/beslutninger.md#første-spillerhandling) har en præcis arbejdsværdi, men det oprindelige spørgsmål blokerer formelt implementering og godkendelse. [Ti yderligere spørgsmål](../openwiki/projekt/beslutninger.md#andre-åbne-valg) gælder godkendelse. Ingen af de elleve er lukket på Mikkels vegne.

Alle 112 planer har status `UNKNOWN` for implementering i GDD. Der findes ingen attesteret kørsel af et spil, ingen færdig adapter og ingen spiltest af balancen. Den lokale kontrol dækker de registrerede regler og svar. Den kan hverken bevise, at alle tænkelige forløb er afprøvet, eller forhindre en person med skriveret i at ændre både regler og kontroller. [Arbejdsgangen til GitHub](../.github/workflows/regelkontrol.yml) er forberedt lokalt. Ingen fjernkørsel eller beskyttelsesregel for en gren er aktiveret her.

## Gentag kontrollen

Arbejdsversion 1 er bundet til `sha256:60383b2bf7326c1b28f510ea34143b426c2ae2f606e3e43cfbf3a12869c6ce85` i [versionsfilen](../pdd/version.json). Brug [vejledningen til fejl og regelændringer](../pdd/README.md#når-en-regel-faktisk-skal-ændres) ved en forskel.

```sh
python3 -m pdd.kontrol
python3 -m unittest discover -s tests -v
gdd diff kontrol/foer-regelbog/gdd.json gdd.json --format json
gdd validate gdd.json --profile model
gdd validate gdd.json --profile visualization --view graph.gddview
gdd validate gdd.json --profile records
gdd wiki gdd.json --check --format text
gdd pdd gdd.json --scope action.siege --format text
gdd pdd gdd.json --scope action.first-action --format text
```

Den sidste kommando skal fortsat vise det åbne spørgsmål, så længe beslutningen udestår.
