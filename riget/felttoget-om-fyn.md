# M7 · Felttoget om Fyn

Åbn `Danernes-Tidsalder.html` i en browser i bredformat. Vælg **Felttoget om Fyn**. Du begynder i Fredericia med fire bønder, tre øksekrigere, en bueskytte og tre færger. Tag **Middelfart, Odense og Nyborg** inden en spiltime. Hvis dit aktive langhus falder, taber du hele felttoget.

## Fra Fredericia til Middelfart

1. **Åbn landsby** fører dig til Fredericia. En bonde arbejder allerede på marken. Vælg en ledig bonde og **Hug træ**. Vil du have mere mad, kan en anden bonde bygge en gård. Vælg gården og bemand marken, når den er færdig.
2. **Folk** viser personer og bygninger. Vælg **Vagtstue** og tryk to gange på **Øksekriger**. Hver koster 2 træ og 6 mad og tager 10 sekunder. Du kan gå **Til kortet** imens. Vent på, at hæren tæller seks og eventuelt byggeri er færdigt.
3. Vælg **Middelfart** og **Angrib Middelfart**. Kontrollér rute, skibe og pris. Vælg **Sejl ud**. Med seks soldater skal værftet først bygge en fjerde færge. Du kan også vælge at sejle straks med de fire, du starter med.
4. Ved ankomst standser tiden. Læs ordren og vælg **Før hæren**. Hele felthæren er valgt. Tryk på **Tag Middelfart**. Du kan også vælge en mindre gruppe og sende den ad den anden vej. En øksekriger bærer allerede provianten.
5. Bryd værnet. Hav flere øksekrigere end fjenden på torvet eller ét felt fra det. Ved lige styrke eller undertal går erobringen tilbage til nul. Mangler du mad, standser tælleren. Send en øksekriger med ny proviant fra vest. Efter **45 sekunder med forsynet overtal** får du byen.
6. Læs beretningen og vælg **Til Danmarkskortet**. Middelfart er din nye base. Fyld hæren op i vagtstuen før marchen mod Odense. Gør det samme før Nyborg. Hold især øje med maden, når du har mange soldater.

## Hvad følger med?

| På Danmarkskortet | I landsbyen og i slaget |
| --- | --- |
| Hærens størrelse og soldaternes liv | De samme krigere tager skade, kan falde og følger dig videre. Kun folk uden tårnvagt rejser med. Ved langhuset kan sårede komme sig. |
| 36 træ, 48 mad, 8 sten fra start | Du bruger ét fælles lager til byggeri, hvervning, forsørgelse, færger og proviant. En ny by giver dig lokale bønder og huse. Lageret følger hæren. |
| En færge pr. to soldater, rundet op | Til et angreb over vand kræver maden yderligere én færge. Hver manglende færge koster 10 træ og 10 sekunder. Ved is kan du gå over Lillebælt. |
| Et angreb koster 4 mad ved afgang | Den første portion giver 60 sekunders forsyning, når bæreren kommer frem. Falder han, går portionen tabt. Forlader alle dine øksekrigere torvet, mister du maden dér. |
| 18 byer og ét aktivt bagland | Første fremmede by standser rejsen. Du kan flytte til en egen by. Dens bygninger, reserver og lokale folk er der stadig. Kun den aktive by arbejder. Under rejsen hviler landsbyen. |

Tryk på **Hær** på Danmarkskortet for at se de enkelte soldaters liv og byens bestillinger. Ved et slag er venstre bred din afgangsby og højre bred målet. Du kan bygge, hverve og forsvare hjemmet, mens hæren kæmper. Fjenden får forstærkninger fra 75 sekunder inde i slaget. Du kan dele hæren mellem bro og vadested eller lade nogen blive hjemme.

## Tid, tilbagetog og gemning

Kortet viser forløbet tid. Landsbyen viser tid tilbage af spiltimen. I et slag viser uret, hvor længe du har til at vinde, højst ti minutter. Menu, pause og højformat standser tiden. Tryk på hastigheden for at skifte tempo. Du kan give ordrer i pause. Med mus kan du trække en ramme og bruge Skift. Med berøring kan du vælge **Ramme** eller **+ Valg** og knibe for at zoome.

**Menu → Træk hæren hjem → Træk hjem** opgiver det aktuelle angreb. Ved tilbagetog eller lokalt tidsudløb vender de overlevende og færgerne tilbage. Byen forbliver fremmed. Brugte varer og faldne kommer ikke tilbage. Skaderne på værnet består. Du skal betale ny proviant ved næste angreb.

**Menu → Gem felttog** bruger én lokal plads til Fyn. **Hent kopi** giver en fil til senere eller til en anden enhed. Vælg **Åbn spilfil** eller **Fortsæt felttoget** for at genoptage. Spillet åbner i pause eller på den seneste beretning. Du kan gemme under sejlads, midt i kampen eller efter et slag. Gem selv før du lukker siden. Valg af personer, tempo og kamera kan ændre sig ved åbning.

## Spil og historie

Kampagnen er fri fiktion. Fredericia som udgangspunkt, modstanderne, tiden, terrænet og priserne er valgt til spillet. De samme to overgange bruges ved alle byer. Tryk på målbyens billede for at læse **Danernes Krønike** og se kilderne til stedets historie. Kildehenvisninger på nettet kræver forbindelse. Spillet kan køre lokalt.

M7 bruger [Danmarkskortets ruter](README.md), [landsbyens bygninger og ordrer](slaget-ved-vadet.md) og projektets [kortgrafik](assets/README.md). De tidligere spilformer kan fortsat vælges. Der er én menneskelig spiller og lokale forsvarere. Flådeslag under rejsen, netspil, nye tidsaldre og særskilt terræn for hver by ligger uden for M7.

## Byg fra projektroden

Følg [installation](README.md#byg-fra-projektroden) og [opsætning af browserprøven](README.md#gentag-prøverne). Åbn derefter `riget/dist/Danernes-Tidsalder.html`.

```sh
python3 riget/byg.py
cargo fmt --manifest-path riget/Cargo.toml --check
cargo clippy --locked --all-targets --manifest-path riget/Cargo.toml -- -D warnings
cargo test --locked --manifest-path riget/Cargo.toml
NODE_PATH=sydhavn/target/klienttest/node_modules node riget/tests/fyn.cjs
```

Brug `BROWSER=firefox` eller `BROWSER=webkit` med den pågældende browser installeret. Med `BILLEDER` gemmer prøven skærmbilleder i den angivne mappe. Angiv `GEM=/sti/til/M7-Felttog.json` i Chromium for også at få to gemninger fra gennemspilningen. Den anden hedder `M7-Nyborg.json`.

[Mål og PDD](maal-m7.md) · [GDD 2.5.0](../udvikling/m7/README.md) · [Spilkontrol](../kontrol/felttoget-om-fyn.md)
