# M8.5 · Et levende Danmark

Åbn **Danernes-Tidsalder.html** i en browser i bredformat. Vælg **Striden om Lillebælt**. Hovedfilen indeholder hele kampagnen med lyde, stemme og billeder. Spillet kører lokalt uden server. På en telefon eller tablet skal filen åbnes i en browser, der kan køre JavaScript og WebAssembly.

## Prøv de første 90 sekunder

1. Vælg **Fredericia**. Send en ledig bonde efter træ. Følg arbejdet ved skoven på venstre bred. Zoom med hjul eller to fingre. Øksen rammer flere gange, før arbejdet giver træ.
2. Vælg **Folk** og vagtstuen. Sæt tiden på pause og vælg **Øksekriger**. Uret, køen og lageret står stille. Vælg **Fortsæt** for at sætte ordren i gang. Du kan også vælge **Menu → Ryd plan**.
3. Bliv hjemme indtil det første varsel. Når Asger ruster sig, hører du horn og rådgiver. Vælg **Vis Kolding**, **Flyt til Kolding** og **Marchér**. Få hæren frem før afgangen. Uden forstærkninger må de lokale folk forsvare byen.
4. Vælg **Forsvar torvet** i slaget. Din by ligger ved langhuset til venstre. Bærerens gyldne 4-tal angiver den første portion mad. Bryd fjendens overtal, før deres ur når 45. Se [hele kampagnens spilleregler](striden-om-lillebaelt.md).

## Hop til en scene

Rul til **Åbn spilfil** i hovedmenuen. Vælg en medfølgende JSON-fil og tryk på **Fortsæt spillet**. Filerne er selvstændige. Flere af dem viser forskellige veje gennem kampagnen.

| Fil | Tid | Prøv |
| --- | --- | --- |
| `M85-Arbejde.json` | 00:04 | To skovhuggere og en bonde ved stenbruddet i Fredericia. Vælg en bonde og afbryd arbejdet. |
| `M85-Horn.json` | 01:18 | Fortsæt og vent tre spilsekunder på Asgers første varsel. |
| `M85-Varsel.json` | 01:21 | Varslet er allerede kendt. Find Kolding på kortet. Hornet gentages ikke. |
| `M85-Forsvar.json` | 02:42 | Vælg **Forsvar torvet** i pausen og fortsæt. Hæren kan holde Kolding ved 03:07. |
| `M85-Generobring.json` | 03:12 | Kolding er faldet. Forstærk hæren i Fredericia og prøv et modangreb. |
| `M8-minut.json` | 00:59 | Gammel stilling uden høst. Sammenlign at blive hjemme med at marchere til Kolding. Begge ender på 45 mad ved 01:00. |
| `M8-pil.json` | 02:59 | Der er netop affyret en pil. Ved indlæsning skal ingen pil eller skudlyd gentages. |

## Styring og lyd

**Menu → Lyd og bevægelse** har fire skydeknapper og en samlet afbryder. **Prøv hornet** spiller signalet med dit valgte niveau. Slå **Reduceret bevægelse** til for at følge landet uden glid og kampanimationer. Tekst, tal, figurer og varsler bevares. Ved højformat skal du vende enheden for at fortsætte. På pc sætter mellemrum tiden på pause. H vælger hæren på slagmarken.

Der kan ligge op til 32 planlagte ordrer i det åbne udsnit. De prøves i rækkefølge ved fortsættelse. Den første afvisningsgrund vises. Et tilbagetog afslutter slagets plan. Fortsæt eller ryd planen før skift mellem landsby og kort. **Kun udførte ordrer følger med en gemning.** Brug **Menu → Hent kopi** for at bevare flere forløb. En gammel M7- eller M8-fil genopbygges med sit hidtidige regnskab. Efter indlæsningen følger nye sekunder den rettede forsørgelse. Bevar den oprindelige fil, hvis du vil åbne den i en gammel udgave.

Hver gang uret passerer et helt minut, betaler hele riget én mad pr. påbegyndt gruppe på fire levende personer. Bønder i andre byer, tårnvagter og folk på march eller færger spiser med. Ved underskud stiger uro i hver ejet by, og ny uddannelse venter på et fuldt betalt minut. Betalt uddannelse fortsætter. Angrebets fire proviant afregnes særskilt.

## Byg og efterprøv

Følg [byggevejledningen til Lillebælt](striden-om-lillebaelt.md) med de samme låste afhængigheder. Kør fra projektroden med Playwright Core og tilhørende browsere tilgængelige.

```sh
python3 riget/byg.py
cargo test --manifest-path riget/Cargo.toml --locked
node riget/tests/rivaler.cjs
node riget/tests/levende.cjs
python3 -m pdd.levende --gdd
```

[Audio Bible](../regler/audio-bible.md) · [Mål](maal-m85.md) · [Versioner og PDD](../udvikling/m85/README.md) · [Kontrolresultater](../kontrol/et-levende-danmark.md)
