# Spilkontrol for M3 og M4

**25. december 2026.** [Spillevejledningen](../riget/viden-og-magt.md) hører til `Danernes-Tidsalder.html` på 19.903.006 byte. SHA-256 er `522669a2171383da5d15a52ddf11c947256202e7ec4028cef70a981c00add1a0`. Spillet bruger Bevy ECS i Rust og den samme simulation i WebAssembly. Billeder og ordrer vises i browseren.

## Gennemspilninger i browser

[Browserprøven](../riget/tests/magt.cjs) åbnede den lokale fil, brugte spillets knapper og aflæste spiltilstanden. Den styrer browseruret og tillader ingen HTTP-kald. Chromium 151.0.7922.34, Firefox 153.0 og WebKit 26.0 bestod følgende forløb.

| Prøve | Handling | Faktisk resultat |
| --- | --- | --- |
| M3 på pc, 1440 × 900 | Søkort, to laster, Ledingsliste, råd ved 02:00 | Første levering ved 00:12 gav 27 af 60 arbejdssekunder. Alder I ved 02:44 og sejr i alder II ved 02:45. |
| M3 på tablet, 1024 × 768 | Samme rækkefølge med eskorte under blokaden, ingen leding ved landgangen | Mistet høst på 8 mad. Stadig 24 sølv ved 02:00. Sejr ved 02:45. |
| M4 på pc, 1440 × 900 | Svend i Roskilde, to hære, forskning og erobringer. Gem ved 00:40, spil til 00:55, indlæs og gentag. | Begge hære og eget hof ens ved 00:55. Ventende krav efter 420 sekunder. Sejr ved 421 sekunder og ingen videre bevægelse. |
| Telefon med berøring, 568 × 320, 667 × 375 og 844 × 390 | Begge baners sidepaneler, rotation til 390 × 844, Bavner, tabt kapløb og spejder fra Jelling | Uret stod stille i højformat. Varsel ved 01:20. Helsingør vandt, da rådet udeblev. Aarhus viste en ældre observation efter spejderens besøg og skjulte den aktuelle vagt. |

**Ekstra kontrol i Chromium.** I 844 × 390 blev to bønder indkaldt ved 01:20 og hjemsendt ved 01:30. Fire bønder kom tilbage til gårdene, og Sydhavn vandt ved 02:45. I et nyt spil lod vi Harald blive i Jelling efter første forskningsordre. Svend vandt med fire nøglebyer ved 08:11. I 1280 × 720 blev en kamp med færgen til søs gemt ved 00:09. Genåbning efter genindlæsning af HTML, hentet JSON, forsøg med forkert fil og indlæsning af den gode kopi gav de forventede tilstande. Forkert fil ændrede intet. Den første last blev kun solgt én gang.

[Saml Danmark](../riget/tests/browser.cjs) blev vundet med alle 18 byer ved 1.870 sekunder i alle tre browsere. Prøven omfattede alle ti hjemsteder, overfart fra Bornholm, vinter, et besøg i Hold Helsingør og tilbagevenden til den oprindelige bane. De særskilte spilfiler til Fra skov til skib og Hold Helsingør bestod også deres egne Chromium-prøver, inklusive berøring og rotation. I Hold Helsingør brugte prøven et forløb fra Rust som sammenligning.

## Regler og modprøver

De 19 Rust-prøver i `riget` bestod. Heraf er 12 nye. Både `cargo fmt --check` og Clippy med advarsler som fejl bestod. [Målet før kode](../riget/maal.md) knytter prøverne til handlingerne i GDD. [Rust-prøverne](../riget/src/magt/tests.rs) supplerer de fælles eksempler.

| Handlinger i modellen | Positiv observation og grænse |
| --- | --- |
| research, scholar, project-k1, project-t1, project-s1, project-l1, breakthrough | Genoptagelse bevarer de 25 arbejdede sekunder. To samtidige projekter, nyt køb af afsluttet arbejde og fast rute uden Færgeleje afvises. Blokade hindrer salg. Retur bevarer varerne. Indenrigsfart giver viden og intet ekstra sølv. |
| council, advance, age, progress, result | En gren eller 59 mad er utilstrækkeligt. Fremgang stopper uden rådsby. 44 sekunder er for lidt. Begge kan nå anden alder i samme sekund og dele sejren. Bueskytten kræver køb efter skiftet. |
| ai-order, ai-plan, visibility, sight, target | Ved sekund fire har ingen rival startet forskning. Senere har alle tre gennemført et projekt og erobret mindst én by. Ændringer af usynligt værn og fjendens lager ændrer ikke spillerens udsyn. En passiv spiller tabte ved alle fire herskervalg. |
| majority, capture, siege, military-win | Lige styrke giver ingen erobring. Tom proviant ved 44 sekunder stopper fremdriften. Generobring er mulig. Tab af en nøgleby ved fristen annullerer kravet. Ny frist starter først ved fire byer igen. |
| replay, commands, tick | Ugyldig version, ukendt ordre og ufuldstændig fil afvises. Efter genindlæsning sammenlignes den synlige stilling hvert sekund i 110 trin. Efter afgørelse ændrer tid og ordrer intet. |

## Målinger med browserens eget ur

[Måleprogrammet](../riget/tests/maaling.cjs) kørte lokalt i Chromium uden vindue på samme Linux-maskine. Det åbnede en frisk side pr. størrelse, hvervede to mænd, satte hastigheden til 8× og gav marchordre mod København. Der blev målt én sekvens på ca. 3,2 sekunder pr. størrelse. Første kolonne efter størrelsen viser tiden fra siden blev åbnet til kampvalget var tilgængeligt.

| Vindue | Klar | Spilsekunder | Billedkald | Kald pr. sekund | 95-percentil for interval | Genskab spillet |
| --- | ---: | --- | ---: | ---: | ---: | ---: |
| 1440 × 900 | 884 ms | 21–46 | 191 | 59,7 | 16,8 ms | 6,7 ms |
| 1024 × 768 | 869 ms | 20–46 | 193 | 60,0 | 16,7 ms | 2,3 ms |
| 844 × 390 | 860 ms | 20–46 | 193 | 60,0 | 16,7 ms | 2,3 ms |

Billedkald er browserens `requestAnimationFrame`. De måler rytmen i browseren. Rigtig skærmvisning, varme, batteri og spilydelse på fysiske mobilenheder er uafprøvet. Genskabelse måler Rust-kaldet på en kort kamp i hukommelsen. Stillingen efter genskabelse svarede til den oprindelige i alle tre tilfælde. Længere spil har flere sekunder og ordrer at genafspille.

## Sporbarhed og afgrænsning

Regelrevisionen er `sha256:47df97887cfb89dbf64c1a681ff6be88491c7da6effb48d28f02d18f5ba30a24`. GDD viste PASS for model og beredskab for de valgte handlinger. PDD viste UNKNOWN for krævede kontroller og samlet evidens. De 353 låste eksempler har samme revision. Der er ikke indført en formel godkendelse af hele modellen. De konkrete prøver her gælder det afgrænsede spil.

[Ordre og tid](../riget/src/magt/mod.rs) samler beslutninger, bevægelse, slag, arbejde, ejerskab, afregning og resultat i syv ordnede Bevy-systemer. Gemmeformatet indeholder version, opstilling, herskervalg, tid og gennemførte spillerordrer. Det genafspiller computerens beslutninger. Grænser ved indlæsning er 86.400 spilsekunder, 50.000 ordrer og 4.000.000 byte for den valgte fil. Funktionen gælder M3 og M4.

Første aldersskift, samlet styring af to hære, en spejder og militær sejr er dækket. Alle fire herskere har egne lagre. Fordele og byggeøkonomi er kun delvist med. Prøverne dækker ingen senere tidsaldre, diplomatiske sejre, netspil eller afbalancering mellem lige dygtige spillere. [Spilleregler 1](../regler/spilleregler.md) beskriver resten af det planlagte spil.
