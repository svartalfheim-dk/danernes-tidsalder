# M8 · Striden om Lillebælt

Åbn **Danernes-Tidsalder.html** i bredformat, og vælg **Striden om Lillebælt**. Tiden går fra start. Du har Kolding og Fredericia. Din hær står i Fredericia. Asger hersker i Jelling og Sigrid i Middelfart.

**Vind** ved at holde alle fire byer samtidig inden for en spiltime. **Du taber** straks, hvis både Kolding og Fredericia falder, også hvis du har erobret andre byer.

## Din første kamp

1. Åbn **Fredericia** i sidepanelet. Vælg **Folk** og vagtstuen. Bestil to øksekrigere. De koster tilsammen 4 træ og 12 mad og bliver klar på 20 spilsekunder. Vælg **Til kortet**.
2. Tryk på rivalernes skjolde for at åbne **Krigsråd**. Her kan du se, hvem der bygger, høster og uddanner soldater. Når du får besked om en trussel, står tiden stille, mens du læser.
3. Vælg **Vis Kolding**, **Flyt til Kolding** og **Marchér**. Turen tager 12 spilsekunder. Er du sent ude, kan du stadig hverve lokalt, når forsvaret begynder, hvis du har en vagtstue og varer nok.
4. Vælg **Før forsvaret** og **Forsvar torvet**. Torvet ligger ved dit langhus til venstre. Bæreren har et gyldent 4-tal, når du kan se ham. Vælg dine soldater og tryk på ham for at angribe. Du kan give ordrer i pause.
5. Se udfaldet og gå tilbage til kortet. Vælg en rival og angrib, før næste hær melder sig. Du kan også vælge en offensiv åbning og sejle til Middelfart som din første handling efter hvervning.

## Hvad får rivalerne lov til?

| Det du ser | Det der sker |
| --- | --- |
| Rødt og lilla skjold | Asger og Sigrid starter hver med fire bønder, én gård, 16 træ, 36 mad og 4 sten. De skal selv bygge vagtstuen og uddanne soldater. |
| Krigsråd | Hvert femte spilsekund vurderer høvdingen sine egne muligheder. Den korteste åbne vej til en af dine byer har forrang. Din skjulte hær og dit lager indgår ikke i valget. |
| Varsel med navn og tid | Asger kræver mindst fire soldater og Sigrid mindst fem. Der er 24 spilsekunder fra varslet vises, til hæren drager ud eller starter på værftet. Forsvareren kan flytte sin hær mellem egne byer, hvis den kan nå frem i tide uden at bygge færger. |
| Farvet rute og soldat eller skib | Et søangreb kan kræve færger. Hver ny færge koster 10 træ og tager 10 sekunder. Hæren forlader basen. De samme soldater går i land. En ændring i isen kan afbryde ruten. |
| Byen skifter fane | De overlevende besætter byen. En generobring kræver et nyt slag. Tager du en rivals base, kan høvdingen ikke længere rejse en ny hær. |

## På slagmarken

Ved angreb betaler hæren én portion på 4 mad ved afgang. Bæreren leverer 60 sekunders proviant til torvet. Bryd værnet og hold flere øksekrigere end fjenden på torvet eller lige ved siden af i 45 forsynede sekunder. Lige styrke nulstiller tiden. Manglende mad standser den. Forsvinder alle angribende øksekrigere fra torvet, går provianten tabt.

Når **du forsvarer**, er det fjendens ur, du ser. Dit mål er at holde det under 45. Slå bæreren ud før levering eller afskær fjenden fra torvet. Et forsvar holder også efter 150 sekunder uden erobring. Din hær i en anden by kommer kun til hjælp, hvis du har flyttet den dertil. Bønder, tårnvagter og byggeri hører til lokalt.

Når **du angriber**, ligger målet på højre bred. Vælg **Hær** og **Tag** efterfulgt af bynavnet. Brug **Menu** og **Træk hæren hjem**, hvis angrebet mislykkes. Forbrug og tab følger med. Tag en by, og du kan bruge dens færdige bygninger. Dit lager følger med hæren. Kun din aktive landsby arbejder, og på rejsen holder den pause.

## Gem og fortsæt

Brug **Menu → Gem felttog** til den lokale plads for M8. Brug **Hent kopi** for at bevare flere forløb eller skifte enhed. Vælg **Åbn spilfil** i hovedmenuen, og vælg en JSON-fil. Rul ned i menuen på en lille skærm. En indlæst kamp står på pause. Tryk på **Fortsæt spillet**, når du er klar. En gemt beretning skal kvitteres.

| Medfølgende fil | Prøv selv |
| --- | --- |
| `M8-Varsel.json` | 01:21 på kortet. Få de fire soldater fra Fredericia til Kolding i tide. |
| `M8-Forsvar.json` | 02:42 i Kolding. Du har allerede taget Middelfart. Tryk på **Forsvar torvet** og fortsæt. |
| `M8-Generobring.json` | 03:12 på kortet. Kolding er faldet. Hverv to øksekrigere i Fredericia og prøv et modangreb. |

På pc kan du bruge mellemrum til pause og H til hæren i slaget. På en berøringsskærm kan du trække kortet og knibe for at zoome. Ved højformat beder spillet dig dreje skærmen og sætter tiden i stå.

## Spil og historie

Kampagnen er et fiktivt møde mellem to høvdinger. Byernes samtidighed, priser, rejsetider og den fælles slagmark med en å er spildesign. Vælg en bys motiv på kortet for at læse dens særskilte historiske opslag. Kampagnen bruger det eksisterende rutenet med 18 byer. De fire nævnte byer afgør udfaldet. Der er plads til ét varslet angreb eller slag ad gangen.

## Byg fra projektroden

Følg [installation](README.md#byg-fra-projektroden) og [opsætning af browserprøven](README.md#gentag-prøverne). Åbn derefter `riget/dist/Danernes-Tidsalder.html`.

```sh
python3 riget/byg.py
cargo fmt --manifest-path riget/Cargo.toml --check
cargo clippy --locked --all-targets --manifest-path riget/Cargo.toml -- -D warnings
cargo test --locked --manifest-path riget/Cargo.toml
NODE_PATH=sydhavn/target/klienttest/node_modules node riget/tests/rivaler.cjs
```

Skift browser med `BROWSER=firefox` eller `BROWSER=webkit`. Vælg eventuelt stien med `BROWSER_BIN`. Sæt `BILLEDER` til en mappe for skærmbilleder og `GEM=/sti/til/M8-Felttog.json` i Chromium for at få de tre spilfiler fra prøven.

[Mål og PDD](maal-m8.md) · [GDD 2.5.0](../udvikling/m8/README.md) · [Spilkontrol](../kontrol/striden-om-lillebaelt.md)
