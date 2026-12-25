# Lær at spille med Marsken

## Mål og afgrænsning

I M8.7.2 skal en ny spiller kunne vælge én af tre øvelser og finde den næste handling uden en forklaring udefra. Mikkel bad den 25. december 2026 om en mere intuitiv vejledning med en stemme, der fortæller, hvad man skal gøre. [Marsken](../lyd/README.md) taler roligt og direkte på dansk. Ingen ny stemmeprofil, liveoplæsning eller netkald under spillet. M8.7.1 kan stadig hentes som tidligere udgivelse.

## GDD 2.5.0 og PDD før kode

Grundlaget er [versionen fra M8.7](../../pdd/version.json), [øvelsernes regler](../../regler/vejen-til-kronen.md#første-ordre-og-øvelser), [handlingskataloget](../../regler/handlinger.md), [Audio Bible](../../regler/audio-bible.md) og [brugbarhedskravene](../../udvikling/m87/README.md). Brug kun frigivet tilstand og de eksisterende knapper. Bevar Rust, Bevy, spilsekunder, pris, krav til sejr og alle gemninger. De lokale prøver giver ikke i sig selv formel evidens i grafen.

| Handling | Krav | Modprøve |
|---|---|---|
| `action.start-menu`, `action.intro` | Lær at spille viser, hvad øvelserne går ud på, og hvordan man får en besked igen. Begynd direkte eller efter introen. | Ingen talte ordrer på titlen, mens introen taler eller i frit spil. |
| `action.tutorial` · træ | Åbn Fredericia, vælg Hug træ, vent på levering. Vis, hvor langt du er, og markér én ting ad gangen. | Stop, vælg en anden bonde eller genstart. Kun den oprindelige bondes levering tæller. |
| `action.tutorial` · kriger | Skeln mellem at hverve nu og at planlægge under pause. Vis, hvornår de 2 træ og 6 mad trækkes fra lageret. Tæl ned, når krigeren trænes. | Fortryd giver hverken forbrug eller soldat. Et sekundskift må ikke genstarte indtalingen. |
| `action.alerts`, `action.tutorial` · Kolding | Lad horn og varsel få plads. Vis næste ordre i den åbne dialog. Gå fra Vis Kolding til Flyt til Kolding, Marchér, Før forsvaret og Forsvar torvet. | Luk eller fortryd, skift by eller forsink et lydklip. Ingen gammel besked må overdøve den næste. |
| `action.tutorial-return`, `action.replay` | Afbryd stemmen ved afslutning, genstart, menu, højformat eller skjult fane. Gentag den aktuelle besked på eget initiativ. | Lydløs, tale på nul og manglende lyd skal alle lade spilleren læse og handle. Ingen ændringer i en gemt kamp. |

## Stemme og betjening

Brug ElevenLabs v4 med Audio Tags. Vejledningen følger spillyd og styrken for tale. Den aktive opgave skal kunne aflæses uden lyd. Man kan handle, før en sætning er færdig. Brug samme ord i replikken, teksten og på knappen. Hold kyst, gård og kamp i ro ved pause. I anden øvelses planlægningsdel må Marsken som eneste lyd forklare knapperne på den standsede skærm. I en almindelig pause skal der være stille.

## Sådan spiller du

Gå til **Lær at spille → 2. Hverv en kriger**. Følg den gyldne markering. Vælg højttaleren for at høre den aktuelle besked igen. Du kan slå **Talt hjælp** fra uden at slå varsler fra.

| Del | Handling | Virkning |
|---|---|---|
| 2A | Vælg Vagtstue ved åen og Hverv nu. | Du betaler straks. Lageret falder fra 36 træ og 48 mad til 34 træ og 42 mad. Efter ti spilsekunder kommer krigeren. |
| 2B | Vælg Prøv med pause. Vælg Vagtstue, Pause og Planlæg. | Du får et nyt lager. Fortryd beholder alle varerne. Marsken viser, hvordan du lægger en ny plan. |
| 2B | Vælg Fortsæt og betal. | Du betaler én gang og ser nedtællingen. Nu kan du fortsætte til Kolding. |

[Manuskript og ordtider](klip.json) angiver de 29 nye replikker, deres Audio Tags og kontrolsummer. [Spilbyggeren](../byg.py) lægger dem i HTML-filen. [Afspilleren](../web/vejleder.js) afkoder først en replik, når den bliver relevant. [Øvelserne](../web/oevelser.js) vælger beskeden ud fra spillerens handlinger. Varslet om Kolding får plads før næste besked. Ved hurtige tryk bortfalder den gamle besked.

## Udgivelse på GitHub

I [M8.7.2](https://github.com/svartalfheim-dk/danernes-tidsalder/releases/tag/m8.7.2) er kun versionslinjen og manifestets adresse ændret i forhold til den lokale spilfil. Udgivelsens HTML har SHA-256 `8436cd985a4c0caadfe0c534aff6084838426ca690c061276e8dbfa2b4decafe`. [Lydprøven](https://github.com/svartalfheim-dk/danernes-tidsalder/releases/download/m8.7.2/Hverv-en-kriger.mp3) samler ni af Marskens replikker uden spillets ventetid.

## Gentag prøven

Kør fra projektroden med [spillets byggeværktøjer og Playwright](../README.md#byg-fra-projektroden). Installér også Firefox og WebKit til prøver med alle tre motorer.

```bash
python3 riget/byg.py --offline --ud /tmp/danernes-oevelser.html
export NODE_PATH=sydhavn/target/klienttest/node_modules
for motor in chromium firefox webkit
do
  BROWSER="$motor" node riget/tests/vejledning.cjs /tmp/danernes-oevelser.html
  BROWSER="$motor" node riget/tests/brug.cjs /tmp/danernes-oevelser.html
  BROWSER="$motor" EKSTRA=1 node riget/tests/brug.cjs /tmp/danernes-oevelser.html
done
OMVEJ=1 BREDDE=915 HOEJDE=412 node riget/tests/vejledning.cjs /tmp/danernes-oevelser.html
```

[Stemmeprøven](../tests/vejledning.cjs) genkender lydene ved at sammenligne de faktiske MP3-data, der sendes til browserens lydafspiller. Den følger rækkefølgen, gentager en besked, fortryder en ordre og kontrollerer, at to stemmer aldrig taler samtidig i dette forløb. En særskilt gennemgang fremtvinger forsinket tale og en afkodningsfejl. [Pakkeprøven](../../tests/test_vejledning.py) kontrollerer alle 29 filer og afviser to ombyttede ordrer.

## Lokal kontrol den 25. december 2026

Den oprindelige prøvefils SHA-256 er `32e706f9da9893c611501171f40dbc8a9d497b4cd3370b9f2fb2b84b5306e0a6`.

- Chromium 151, Firefox 153 og WebKit 26.5 gennemførte stemmeprøven ved 568 × 320 med berøring. Gentagelse, lyd fra, tale på nul, forsinket klip, fejl i et klip, fortrydelse og skift til frit spil bestod.
- [Opgaveprøven](../tests/brug.cjs) bestod 27 gange i de tre browsere, hver med ni skærmstørrelser fra 568 × 245 til 1440 × 900. Forløbet omfattede tryk på forkert terræn, dobbelttryk, fortrydelse, levering, sejr i Kolding og overgang til frit spil. De målte trykflader var mindst 44 × 44 CSS-pixel.
- I Chromium ved 915 × 412 udløste omvejene alle 29 replikker. Prøven valgte et forkert hus, afbrød en bonde, skiftede bonde, holdt pause før valg af vagtstue, blev på kortet ved varslet og valgte langhuset under forsvaret. Spillet pegede videre i alle seks tilfælde.
- De eksisterende prøver for spilstart, lydmiljø, intro og fejl bestod i Chromium. Den første gennemgang afslørede, at introgenvejen manglede i øvelsesmenuen, og at årerne kunne lyde før kysten. Genvejen er tilbage. Ved langsom afkodning venter årerne op til et sekund på kysten.
- Alle 60 Python-prøver bestod. GDD-modellen og navigationen, PDD-versionen og den arkiverede M8.5-lydprøve blev kontrolleret. Ingen ændring i den formelle evidens.

Automatiske prøver viser, at man kan gennemføre opgaverne ved de testede skærmstørrelser. Det er stadig åbent, om en ny spiller selv opdager vagtstuen, forstår forskellen på Planlæg og Hverv nu og finder højttaleren på sin egen telefon.
