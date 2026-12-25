# M8.5 · Lokal kontrol af Et levende Danmark

25. december 2026 · [Mål og modprøver](../riget/maal-m85.md) · [Spillervejledning](../riget/et-levende-danmark.md) · [Audio Bible](../regler/audio-bible.md) · [GDD og PDD](../udvikling/m85/README.md)

## Hvad ændrede de tre rettelser?

| Gentagelig situation | M8 før rettelsen | Afprøvet i M8.5 |
| --- | --- | --- |
| [Sekund 59](../riget/tests/M8-minut.json), 48 mad, ingen høst | 46 hjemme og 48 på march | 45 i begge tilfælde. 4 bønder i Kolding, 4 i Fredericia og 4 soldater koster 3 mad. Stadig 45 efter marchen. Også afgang ved 48 med ankomst ved 60 er prøvet. |
| Pause i Fredericia, én øksekriger | 34 træ, 42 mad og en påbegyndt ordre i pause | 36 træ, 48 mad, 8 sten og tom kø efter yderligere 1,1 s. Først efter fortsættelse 34, 42, 8 og 10 s i køen. Ved fem forsøg er fire betalt, den sidste afvist. |
| [Sekund 179](../riget/tests/M8-pil.json), gammelt skud i Kolding | Pilen blev tegnet igen | Samme afgjorte stilling, ingen pil og ingen ny kamplyd gennem 1,45 s pause og 0,7 spilsekund efter start. Fra 178 kom en ny pil og ét smæld trods syv ekstra tegninger. |

**Modprøver i midlertidige kopier.** Et udeladt måltid under rejse gav 48 i stedet for 45. Når syn i én ende var nok, slap to skjulte træffere igennem. Begge kopier fik [den tilsvarende Rust-prøve](../riget/src/vad/felttog/rivaler/tests.rs) til at fejle. Ved at fjerne udsættelsen af en pauseordre i en HTML-kopi fejlede sammenligningen af tilstanden. Uden mærket for en indlæst pil talte [browserprøven](../riget/tests/levende.cjs) tre tegnede pile mod forventet nul. Kopierne indgår ikke i spillet.

## Økonomi og gamle ordrer

[Regnskabet](../riget/src/vad/felttog/rivaler/forsyning.rs) følger de faktiske personer. Kontrollerne omfatter værft, færge, tropper i felten, madmangel, betalt kø og ny uddannelse ved næste fulde betaling. I søprøven kræver 14 personer fire mad. Når færgen faktisk sejler mod fjenden, forbruges yderligere fire i proviant.

| Minut på sejrsruten i Lillebælt | Levende personer i riget | Mad i M8.5 | Mad i gammel log |
| --- | ---: | ---: | ---: |
| 1 | 14 | 4 | 3 |
| 2 | 18 | 5 | 0 |
| 3 | 18 | 5 | 3 |
| 4 | 16 | 4 | 2 |
| I alt | | 18 | 8 |

[Den samme ordrefølge](../riget/src/vad/felttog/rivaler/tests.rs) ender med 18 træ, **6 mad** og 8 sten. Den historiske kontrol kræver stadig 16 mad. På [Fyn](../riget/src/vad/felttog/tests.rs) kræver 21 personer ved minut fire og 19 ved minut fem henholdsvis 6 og 5 mad. Der er kun 3 og 4 at tage af. Slutlageret har nul mad, og Fredericia har to uro. Den gamle kontrol kræver stadig to mad. Begge felttog har samme sejrstider som før.

## Spil, lyd og animation

Begge browserprogrammer for Lillebælt blev kørt lokalt med Chromium 151, Firefox 153 og WebKit 26.0. Hver motor blev afprøvet i **1440 × 900**, **1024 × 768**, **844 × 390** og **568 × 320**. Pc brugte mus, og de tre mindre formater brugte simuleret berøring. En samlet WebKit-kørsel blev afbrudt. De resterende prøver blev gennemført i mindre kørsler med samme spilfil og samme modprøver. Firefox afslørede et rullebehov i det mindste lydpanel. Efter en tilpasning kunne alle valg vises i det åbne vindue på de fire størrelser i alle tre browsere.

- [Kampagnen](../riget/tests/rivaler.cjs) tog Middelfart ved 102, forsvarede Kolding ved 187 og vandt i Jelling ved 288 med fire overlevende. I andre forløb faldt Kolding ved 192 og blev generobret ved 290, eller begge grænsebyer gik tabt ved 366. Gemning og genåbning under forsvar og søangreb, afviste ordrer, højformat og efterfølgende fortsættelse blev prøvet.
- [Lydprøven](../riget/tests/levende.cjs) målte faktisk afkodning af tolv lydfiler og afspilning med Web Audio. Ét horn og én rådgiver ved ny fare, ingen genudsendelse, separat varselstyrke, en miljøsløjfe, ingen årer i værftet og én åresløjfe under sejlads. Ved stop ophørte skovarbejde og hug. Valgene blev bevaret efter genåbning.
- I Kolding fra sekund 162 gav 4, 20 og 50 opdateringer pr. sekund samme 24 offentliggjorte tilstande og samme beretning ved 187. Det sidste forløb kørte med reduceret bevægelse og slukket lyd. Der blev hverken målt nye lydkilder eller tegnede pile i dette forløb. Billedprøven skelnede otte tegninger i otte retninger for hver af de tre roller.
- Lydklippene blev gennemlyttet efter klipning. En video på 24,6 s viser tre udsnit af spillet ved 20 billeder pr. sekund. Den bruger spillets egne lyde blandet ud fra de registrerede afspilninger. Klip mellem gemte stillinger springer i tid. Videoen måler ingen enheds ydeevne.

## Grundlag og grænser

| Kontrol | Resultat |
| --- | --- |
| Rust med låste afhængigheder | 94 bestået. 9 i spil, 4 i Sydhavn, 16 i Helsingør og 65 i riget. Formatering og Clippy bestod i alle fire pakker. |
| Python | 48 bestået. Versionskontrol, grafik, Krøniken, Bevy og Sydhavns arbejdspakke gennemført. |
| Tidligere klientprøver | Alle otte browserprogrammer for M1–M8 bestod i Chromium. Den nye prøve for M8.5 kørte desuden i alle tre motorer. |
| Regelkontrol | 32 af 353 faste eksempler i den isolerede Bevy-prøve og syv andre i Sydhavn. Tre supplerende svar i Sydhavn. 64 af 64 i Krønikens lokale reference. Ingen samlet adapter for alle eksempler i den integrerede klient. |
| GDD 2.5.0 | Grundmodel, visning, navigation og afgrænset arbejdsplan kontrolleret. Efter OpenWiki-opdateringen ændrede kun det observerede fingeraftryk af den vejledende side om regler og planens egen revision sig. Den afsluttende plan er verificeret. Lydtillæggets parathed er bestået. Historik i den afledte model og formel evidens står åbne. |
| OpenWiki | Otte sider behandlet. Tretten forældede henvisninger til kildeafsnit gennemgået. En ny side om [Et levende Danmark](../openwiki/arbejdsgange/et-levende-danmark.md). |

**Hovedfilens SHA-256** `1cf5523ec936ff0382bf4c68ba4ff767ca4fc0ea753208a967cde905fd01dc34`. Se [før](../udvikling/m85/foer.json) og [efter](../udvikling/m85/efter.json) for de enkelte kilder.

Fysiske telefoner og tablets, telefonhøjttalere, fem menneskers forståelse af byskifte og langsigtet balance er endnu ikke prøvet. Der er ikke kørt ekstern CI eller registreret samlet formel godkendelse af de 76 kontrolforpligtelser.
