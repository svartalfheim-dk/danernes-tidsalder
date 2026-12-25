# Spilkontrol for M5 · Kampen om kronen

Den 25. december 2026 blev den lokale Rust/Bevy-kamp bygget som `Danernes-Tidsalder.html` på 20.032.939 byte. Filens SHA-256 er `2ca24e8afc1072e892c78cc5d633d971b0429831a486b442217540e87c01e2fe`. Se [mål og modprøver](../riget/maal-m5.md), [spillevejledning](../riget/kampen-om-kronen.md) og [byggekommandoer](../riget/kampen-om-kronen.md#byg-fra-projektroden).

## Kampene i browseren

[Playwright-prøven](../riget/tests/krone.cjs) styrede spillet med knapper i en lokal fil i Chromium 151.0.7922.34, Firefox 153.0 og WebKit 26.0 på Linux. Netkald fra spillet ville få prøven til at fejle. Browserens ur blev styret for at efterprøve bestemte spilsekunder. Ingen af spillerne fik ændret lager, ejerskab eller frist af prøven. Ved hver sejr var der ingen vinder sekundet før, og slutstillingen forblev uændret efter lukning af resultatet.

| Forløb | Handling og observation |
| --- | --- |
| Absalon på pc, 1440 × 900 | Solgte fra Aarhus og København ved 00:12, fra Nyborg ved 00:48. Pant ved 00:48, vagtskib ved 00:50, tre nye afsejlinger ved 00:58, 01:18 og 01:38. Sidste salg ved 01:50. Handelssejr ved 02:18 uden at eje Helsingør. |
| Margrete på tablet, 1024 × 768 | Tre fredsforslag og hjælp til Aalborg og Roskilde ved start. Sendte hjælp til Helsingør ved 00:24. Indkaldte ved 00:36. Vandt valget ved 02:06 uden at eje Helsingør. |
| Margrete på telefon, 844 × 390 | To hære, skovarbejde og forskning. Fire nøglebyer i 90 hele sekunder. Sejr ved 07:02. |
| Afbrudt handel på pc, 1280 × 720 | Udelod sidste afgang. To nye salg, pantet tabt og ét afbrudt forsøg ved 02:18. Margrete vandt valget ved 02:55. Spilleren fik nederlag. |
| Høj skat på telefon | Alle seks faner i 568 × 320, 667 × 375 og 844 × 390 med berøring. Vending til 390 × 844 standsede tiden. Ved 02:00 varslede Jelling oprør om 30 sekunder. Normal skat fjernede varslet. |
| Produktion på pc, 1280 × 720 | Et sildesalg og Søkort gav hurtigere forskning. Ledingsliste ved 00:45 og råd ved 02:00. Tidlig middelalder og bryggeri ved 02:45, bryg ved 02:55, fest ved 03:15. Den ene øl blev brugt, uro faldt til 2 og lokal moral steg til 6. |

**Modspil ved Korsør.** Som Harald startede vi skovarbejde. Uden indgriben vandt Absalon på handel ved 02:30. I gentagelsen åbnede vi hans varsel og bestilte vagtskibe til Nyborg–Korsør ved sekund 70, 89, 108 og 127. Ét sekund før fristen viste rådet Korsør som det manglende salg. Ved sekund 150 bortfaldt handelskravet. Margretes valg fortsatte med 25 sekunder tilbage. Prøven kan gentages med `BANER=modsvar`.

## Gemning og tidligere baner

På alle tre sejrsveje gemte vi ved sekund 63, 70 eller 330, spillede fire sekunder frem, genindlæste og gentog. Rådets oplysninger var ens før og efter genafspilningen. I Chromium blev de tre hentede JSON-filer åbnet fra en tom startskærm, og hver kamp blev spillet til samme sejr. De oprindelige filer fra M3 ved 01:20 og M4 ved 02:40 kunne ligeledes åbnes og vindes ved henholdsvis 02:45 og 07:01.

M3 og M4 bruger fortsat `DT-47df97887cfb89db-M34-1`. M5 bruger `DT-47df97887cfb89db-M5-1`. [Rust-kernen](../riget/src/magt/mod.rs) kontrollerer opstilling, ordreliste og version ved indlæsning. M3–M5 bruger én lokal plads. Gem en separat fil, før pladsen overskrives.

[De to kyster og M4](../riget/tests/magt.cjs) samt [Saml Danmark](../riget/tests/browser.cjs) blev gennemspillet i alle tre browsere. Saml Danmark sluttede med 18 byer efter 1.870 spilsekunder. [Fra skov til skib](../sydhavn/tests/browser.cjs) og [Hold Helsingør](../helsingoer/tests/browser.cjs) bestod deres egne Chromium-prøver, herunder berøring og vending. Helsingør brugte også sammenligningen med Rust.

## Hvilke regler er efterprøvet?

Alle 31 Rust-prøver i `riget` bestod, heraf 12 [nye M5-prøver](../riget/src/magt/krone/tests.rs). Rustfmt og Clippy med advarsler som fejl bestod.

| Område | Prøve og modprøve |
| --- | --- |
| [Handel](../riget/src/magt/krone/handel.rs) | Afviser 39 sølv og gentagen pantsætning. Salg præcis ved fristen tæller. Ved to ruter er pantet tabt. Ejerskifte inden losning giver 2 sølv til den nye ejer og 5 til Absalon. Hjemkaldelse giver lasten tilbage. En spærret last venter, og lige styrke åbner. |
| [Aftaler og mandater](../riget/src/magt/krone/aftaler.rs) | Tilbud kan ikke accepteres af afsender eller ved udløb. Fred afviser angrebsordre. Brud kan fjerne støtte og spærrer i 30 sekunder. Samtidige bud giver kun én stemme. Et tilsagn udløbet i valgsekundet tæller ikke. |
| [Byliv](../riget/src/magt/krone/byliv.rs) | Ingen sild før første fangst eller øl før færdigt bryg. En fest har 30 sekunders virkning på moral og 60 sekunders ventetid. Oprør stopper skatten, indtil hæren vinder. Et togt betales først ved hjemkomst til egen havn. |
| [Afgørelse](../riget/src/magt/krone/mod.rs) | Alle tre sejrsveje og nederlag ved alle fire herskervalg. Tre samtidige krav fra to vindere giver to vinder-id'er. Gemning til søs og under valg giver samme synlige tilstand i de næste 96 trin. En forkert version afvises. |

## Målinger med browserens eget ur

[Måleprogrammet](../riget/tests/maaling.cjs) åbnede en frisk side pr. størrelse i Chromium uden vindue. Absalon bestilte fiskeri, sendte to skibe ud og spillede ved 8× hastighed. Hver prøve varede ca. 3,2 sekunder i virkeligheden og omfattede 26 spilsekunder, to salg og genskabelse af samme stilling i hukommelsen.

| Størrelse | Tid til kampvalg | Billedkald pr. sekund | 95-percentil mellem kald | Genskabelse |
| --- | ---: | ---: | ---: | ---: |
| 1440 × 900 | 767 ms | 60,0 | 16,8 ms | 1,7 ms |
| 1024 × 768 | 840 ms | 60,0 | 16,8 ms | 2,0 ms |
| 844 × 390 | 724 ms | 60,0 | 16,7 ms | 2,0 ms |

Én kort måling pr. størrelse beskriver browserens billedkald på denne maskine. Der er hverken målt fysisk skærmvisning eller batteri og varmepåvirkning på rigtige telefoner og tablets. Der er heller ingen brugertest eller vurdering af balancen mellem erfarne spillere.

## GDD og PDD

GDD 2.5.0 gav PASS for model og beredskab ved revision `sha256:47df97887cfb89dbf64c1a681ff6be88491c7da6effb48d28f02d18f5ba30a24`. Afhængighederne for 38 berørte handlinger blev gennemgået. De omfatter også afgrænsninger mod senere funktioner. PDD viste UNKNOWN for påkrævede kontroller og samlet evidens. Versionskontrollen fandt 353 låste eksempler. Det er en kontrol af deres grundlag. 48 Python-prøver bestod, og Krønikens lokale reference matchede 64 af 64 svar. De konkrete M5-prøver ovenfor er supplerende, og samlet formel accept står åben.

**Tidligere journal.** Den lokale [M1a-plan](../udvikling/README.md) bruger GDD 2.4.0. Den installerede 2.5.0 genskabte et andet antal videnshenvisninger i den første pakke og afviste den historiske plan. Med 2.4.0 i kommandosøgestien bestod både `gdd workflow verify` for den oprindelige grundmodel og `python3 -m udvikling klar`. Journal og plan er bevaret. Dette versionskrav gælder den historiske kontrol.

**Omfang.** M5 bruger de tre udpegede kontrakter fra [kapitel 14](../regler/spilleregler.md), faste naboture for udsendinge, en styrkesammenligning ved blokade og første aldersskift. Andre aftaletyper, fri eksport, senere tidsaldre, netspil og kampagner ligger uden for denne kontrol.
