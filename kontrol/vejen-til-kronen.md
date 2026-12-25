# Spilkontrol · Vejen til kronen

**25. december 2026.** [Spillevejledning](../riget/vejen-til-kronen.md) · [GDD og PDD](../udvikling/m86/README.md) · [Krav](../regler/vejen-til-kronen.md)

## Udfald

| Prøve | Hvad der blev observeret |
| --- | --- |
| [Spilstart](../riget/tests/spilstart.cjs) | 12 gennemspilninger i Chromium 151, Firefox 153 og WebKit 26.0. Hver motor brugte 1440 × 900, 1024 × 768, 844 × 390 og 568 × 320. Berøring blev simuleret i de tre mindste størrelser. Ingen eksterne HTTP-kald. |
| Titel | Start i højformat, drej, vend tilbage og tryk Escape. Én titel, nul sekunder. Primære valg og filvalg lå på skærmen. Gyldig lokal gemning fik førsteplads. |
| Film | Pause, rotation, CC, spring over, lyd fra og reduceret bevægelse. Efter scenen står øvelsen på nul. En hel afspilning i Chromium med normalt ur startede fire danske taleklip og endte i Fredericia. |
| Ressourcer | En afbrudt tur efter tre sekunder og en anden bondes levering udløste ingen belønning. Efter genstart var der 36 træ ved sekund 8 og 38 ved sekund 9. Højformat standsede arbejdet. |
| Vagtstue | 36 træ og 48 mad både før og efter en ryddet kladde. Ved udførelse 34 træ og 42 mad. Efter ti spilsekunder fire øksekrigere mod før tre. |
| Forsvar | Varsel ved 81. Lukning og fortrudt march holdt tiden stille. Ved 117 begyndte forsvaret med hæren i Kolding. Ved 141 var prøven åben. Først ved 142 gav slagrapporten sejr. |
| Retur | Samme ordrer og tid ved retur til den åbne kamp. Den lokale gemning var uændret. Forkert fil blev afvist. [M8](../riget/tests/M8-minut.json) åbnede på pause ved 59. [M8.5](../riget/tests/M85-Arbejde.json) åbnede midt i arbejdet ved 4, også efter et besøg i øvelse tre. |
| Ældre kampformer | Alle syv tidligere browserserier i riget bestod i Chromium. Den frie kamp i Lillebælt nåede Middelfart ved 102, forsvarede Kolding ved 187 og vandt ved 288. Tab, generobring og nederlag blev også prøvet. |

## Kontroller, der skal kunne fejle

[Fejlprøven](../riget/tests/startfejl.cjs) beskadigede grafikken og WebAssembly hver for sig i kopier. Begge viste fejl med Prøv igen og åbnede efter gendannelse. Tastaturvejen til første ordre virkede med blokeret lyd, manglende bro og tale, beskadiget tale, afvist lokallager og en ødelagt gemmeplads.

Derefter blev én fejl ad gangen indført i en kopi af HTML-filen. For hver prøve krævede kontrollen den tiltænkte afvigelse i den uændrede browserserie. En tilfældig timeout tæller som en fejl i prøven.

| Indført fejl | Afsløret ved |
| --- | --- |
| Tiden går på titlen | Uret skal være nul. |
| En vilkårlig levering tæller | Øvelsen må ikke slutte med den anden bonde. |
| Krigeren trækker træ to gange | Den viste beholdning skal være præcis 34 og 42. |
| Sejr ved tryk på Forsvar torvet | Der må ikke være en sejr før slagets resultat. |
| Indgang i træning sletter den gamle kamp | Gemningen skal være identisk bagefter. |

Undervejs viste prøverne tre problemer i klienten. En berøring kunne efterlade byggekortet åbent efter Fortryd. WebKit kunne vise titlen for sent ved rotation. En defekt talefil kunne give en ubehandlet dekoderfejl. Alle tre blev rettet og prøvet igen. I filmeksporten lå udtoningen oprindeligt før nogle taleklip. Efter ny klipning er alle fire replikker hørt i den færdige film.

## Teknik og afgrænsning

- **Rust** bestod 94 test fordelt over fire pakker. Formatering og Clippy med advarsler som fejl bestod.
- **Python** bestod 52 test. Versionskontrollen omfatter 353 faste eksempler. Krønikens lokale reference matchede 64 af 64. Desuden blev Bevy-prøven, Sydhavns arbejdspakke, Art Bible samt den særskilte historiske M8.5-lydprøve kørt. Den ældre lydprøve mangler fortsat tre historiske beslutningsgrundlag i sin isolerede model.
- **Aktiv GDD 2.5.0** bestod model, visning, navigation og afgrænset arbejdspakke. Seks valgte handlinger med afhængigheder gav 74 PDD-forpligtelser og nul mangler i planerne. De lokale resultater er ikke formel accept. GDD viser fortsat `UNKNOWN` for implementering og evidens.
- **Film** blev kontrolleret i HyperFrames, gengivet med Chromium og efterset med FFprobe. H.264 og AAC, 1.600 × 900, 540 billeder ved 30 billeder i sekundet, 18 sekunder. Billeder ved seks tidspunkter og fuld lyd blev gennemgået.
- **Tilbage** står observation af nye spillere på fysiske enheder, hjælpemidler, højttalere og ydelse på telefon. Browserprøverne er emulering. Ingen påstand om at mennesker har forstået øvelserne eller at enhver mobil filviser kan åbne spillet.

## Filer

| Fil | SHA-256 |
| --- | --- |
| Danernes-Tidsalder.html | `1158f90810f07b6049bca47c3c8cf34be703237991f0afe29c7408f0efed77db` |
| Vejen-til-kronen.mp4 | `dfce76550e197f80891073f63f3ca71001cd311b674c70948008f173c9d9961d` |
