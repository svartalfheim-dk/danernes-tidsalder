# Spilkontrol på Danmarkskortet

**Saml Danmark · 25. december 2026**  
[Spil, byg og gentag](../riget/README.md) · [Krav og modprøver](../riget/proeve.md) · [Grundlag](../regler/spilleregler.md) · [Billeder og geodata](../riget/assets/README.md)

Den afprøvede `Danernes-Tidsalder.html` er på 24.921.735 byte med SHA-256 `6af97468138e3e5b72ecdd24611ff66b8ee5a81fb013767de470bd35936f3a49`. Revisionen af Spilleregler 1 er `sha256:47df97887cfb89dbf64c1a681ff6be88491c7da6effb48d28f02d18f5ba30a24`.

## Resultat i den færdige spilfil

[Browserprøven](../riget/tests/browser.cjs) gennemførte samme felttog i Chromium 151.0.7922.34, Firefox 153.0 og WebKit 26.0. Fra Jelling gik det via blandt andet Ribe, Fredericia, Nyborg, Korsør, Helsingør og Rønne. Ved 1.870 spilsekunder stod alle 18 faner. Tiden svarer til 31:10 ved normal fart for netop disse ordrer og ventetider. Testen satte farten op til 16×. Den giver ingen vurdering af en spillers typiske gennemførselstid.

| Visning | Udført i alle tre browsere | Udfald |
| --- | --- | --- |
| Pc 1440 × 900 | Vælg hver af de 18 byer på kortet. Åbn alle 72 tidsaldertekster, kontrollér at kilder vises som links, og undersøg de to årstal ved Kolding. Brug zoom, minikort, rutevalg, færge, vinter, pause og erobring. | 18 bynavne i oversigten. Tidsaldertekster og navigation virkede. Spillet stoppede ved sejr. |
| Tablet 1024 × 768 med simuleret berøring | Vælg Leonora Christina blandt ti profiler. Forsøg at angribe København fra Rønne med to soldater og proviant. Skift til Hold Helsingør under sejladsen, bestil en øksekriger og vend tilbage. | To færger blev bygget. Det taktiske ur gik i gang. Hele Danmarkskortets simulerede tilstand var uændret ved retur. |
| Telefon 568 × 320, 667 × 375, 844 × 390 med simuleret berøring | Vælg mål med byliste og på kortet. Afbryd hvervningen ved at vende skærmen, fortsæt og marchér. | Hovedknappen var inden for billedet. I 390 × 844 stod uret stille. I 700 × 700 på pc var spillet også spærret, og manuel pause overlevede skiftet. |

Prøven brugte en lokal fil, afviste udgående HTTP-kald og registrerede ingen forsøg på eksterne opslag. Kildelinks blev læst som henvisninger uden besøg. Den oprindelige fejl i indlæsningen af det indlejrede slag er rettet i [byggeren](../riget/byg.py). En tom scriptadresse kunne ikke fortolkes i det indlejrede dokument. Retur til en igangværende overfart er nu med i den faste prøve.

## Regler, der er afprøvet særskilt

Alle syv [Rust-prøver](../riget/src/tests.rs) bestod sammen med rustfmt og Clippy. Motoren gennemførte et helt felttog fra hvert af de ti hjemsteder. Prøverne bruger ordrer til hæren og lader Bevy beregne hvert sekund. Kun grænseprøven midt i et skift mellem is og vand opstiller en kunstig rejsetilstand.

| Regel | Gennemført kontrol |
| --- | --- |
| Opsætning og geografi | Sammenholdt de 15 landveje, 11 søveje, længderne og de tre handelsstræk med faste navnepar. Alle 324 par af start og mål kunne nås med fri passage, inklusive de 18 ophold på samme sted. |
| Vand og is | Rønne havde to søveje og ingen landvej. Kun ved Lillebælt skiftede søvejen til fodvej i intervallet 500–579. Ved lige afstand valgte motoren afgangsbyen. Efter midten valgte den ankomstbyen. |
| Angreb og proviant | Fra Rønne blev march afvist. To soldater og fire mad krævede to skibe og 20 træ. Maden blev først afskrevet ved afgang. Et utilstrækkeligt angreb fra Jelling standsede i Aarhus før Aalborg og tabte. |
| Sejr | Hver af de ti gennemspilninger krævede erobring af sidste by. Efter sejr forblev tilstanden uændret i 60 ekstra trin. |

## Rækkevidde

Kontrollen dækker rutenet, betjening, rejser og sejr i Saml Danmark med en samlet hær. Handelsforbindelserne er et visuelt lag. [Hold Helsingør](helsingoer.md) er særskilt afprøvet. Der er endnu ingen afprøvning på fysiske telefoner eller tablets, med flere spillere eller af spilbalancen mellem startstederne. Kortet kan hverken gemmes mellem åbninger eller overføre resultater fra Hold Helsingør.

Kontrollen supplerer [PDD](../pdd/README.md). De låste 353 eksempler er uændrede. GDD viste PASS for model og beredskab samt UNKNOWN for krævede kontroller og samlet evidens. Ingen formel godkendelse af en milepæl er registreret.
