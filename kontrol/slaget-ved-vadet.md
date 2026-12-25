# Spilkontrol for M6 · Slaget ved vadet

Udført 25. december 2026. [Mål før kode](../riget/maal-m6.md) · [Plan og bindinger i GDD 2.5.0](../udvikling/m6/README.md) · [Spillervejledning og byggekommandoer](../riget/slaget-ved-vadet.md)

Den selvstændige HTML-fil fylder 27.421.064 byte. SHA-256 er `c5b25b70e2c7912907b16bb3973db18b554577b7c754c224da5074751f0b6333`. Formatet for den nye ordrelog er `DT-47df97887cfb89db-M6-1`. M6 har sin egen lokale gemmeplads.

## Resultater

**Rust.** Alle 45 prøver i pakken danmarkskort bestod, heraf 14 i [den nye bane](../riget/src/vad/tests.rs). Rustfmt og Clippy med advarsler som fejl bestod. Simulationen bruger ét helt sekund pr. trin. Bevy ECS kører indfald, march, kamp, arbejde, torv og afgørelse i den rækkefølge. Samtidige træffere afgøres før nogen fjernes.

**Browser.** [Prøven](../riget/tests/vad.cjs) brugte synlige knapper og inddata. Playwright styrede tiden og aflæste spilvisningen. Eksterne HTTP-kald var blokeret. I hver række herunder blev kampen gennemspillet i Chromium 151.0.7922.34, Firefox 153.0 og WebKit 26.0. Starttid er 00:00. Tallene er forløbet spilletid.

| Visning | Inddata | Gemt og genoptaget | Sejr | Nederlag |
| --- | --- | --- | --- | --- |
| 1440 × 900 | Mus | 01:54 | 02:53 | 02:04 |
| 1024 × 768 | Simuleret touch | 01:54 | 02:53 | 02:04 |
| 844 × 390 | Simuleret touch | 01:54 | 02:53 | 02:04 |

Ved 568 × 320 blev en ny gård, mark, et tårn, en vagt, frigivelse, zoom og en ekstra bonde prøvet i alle tre browsere. Ved 1280 × 720 blev en ramme om to soldater, Ctrl+1, gruppevalg, hold, to etaper over vadet, stop, enkeltmandsordre, pause, menu og kamera prøvet. En tidlig prøve viste 38 mad mod forventet 40. Byggeren ved gården stod ledig, mens en fjern bonde blev kaldt til. Efter ændring til nærmeste ledige bonde valgte gården byggeren, og de to marker gav 40 i alt ved første høst.

## Gentag hovedforløbet

| Spilsekund | Handling og observation |
| --- | --- |
| 0 | Vælg et vandfelt og derefter et tårn uden nok sten. Begge afvises med uændret visning og lager. Bonde 5 går til skoven, 7 til bruddet og 6 bygger vagtstuen på felt (11, 8). Lageret er nu 10 træ, 36 mad og 2 sten. Højformat standser tiden. |
| 19 | Vagtstuen er færdig. Bestil fire øksekrigere. En femte bestilling afvises. Aflys og genbestil sidste plads inden første sekund. Hele den synlige stilling er ens. |
| 60–103 | Varslet peger på broen. Klik, flyt med minikortet og nulstil udsnittet. Fjenden får to angribere efter 75 sekunder. Begge er faldet ved 103. Vælg Hær og Tag østtorvet. |
| 114–118 | En øksekriger bærer proviant. Gem ved 114. Genåbning giver samme visning ved 114 og efter fire nye sekunder. I Chromium blev den hentede fil også indlæst, og en forkert fil afvist med den aktuelle stilling bevaret. |
| 136–173 | Værnet er brudt, og erobring og proviant er begge positive ved 136. Efter 172 sekunder viser uret 44 af 45. Efter 173 sekunder er torvet taget. En ekstra tidsramme ændrer intet. |
| Nyt slag | Start uret uden at give ordrer. Langhuset står efter 123 sekunder og falder efter 124. Gå tilbage til spilvalget. Den gemte kamp åbner stadig ved 114. |

Rust sammenligner genoptagelsen sekund for sekund fra 114 til sejr. Andre modprøver dækker blandt andet tom skov, afbrudt arbejde, en besat grund, madmangel, befolkningsloft, reparation, ulovlig rute, skjult mål, tårn uden vagt, nedkøling, samtidige dødsfald, tab af overtal, manglende forsyning, forkert version og tidsudløb. Tilstande som 599 sekunders uforstyrret ventetid blev isoleret i Rust.

## Måling med browserens eget ur

En særskilt lokal måling i Chromium indlæste M6-Ved-broen.json ved 60 sekunder, valgte 8× og fulgte billedrammerne i godt fire sekunder frem til 92. Hær og Tag østtorvet efter første angreb førte til sejr ved 173 i alle tre forsøg. Starttiden måler frem til den synlige knap i spilvalget.

| Visning | Start | Billedrammer pr. sekund | 95-percentil for interval |
| --- | --- | --- | --- |
| 1440 × 900 | 1.094 ms | 58,8 | 16,8 ms |
| 1024 × 768 | 990 ms | 60,0 | 16,7 ms |
| 844 × 390 | 933 ms | 60,0 | 16,8 ms |

Det er en enkelt lokal måling pr. størrelse. Browserne kørte på samme værtsmaskine. Fysiske telefoner og tablets, større hære, længere felttog og historisk kvalitet er ikke valideret med disse prøver.

## Tidligere spil og model

De fem tidligere Chromium-forløb bestod igen. Det gælder [Sydhavn](../sydhavn/tests/browser.cjs), [Helsingør med Rust-spor](../helsingoer/tests/browser.cjs), [Danmarkskortet](../riget/tests/browser.cjs), [kysterne og kongerigerne](../riget/tests/magt.cjs) og [kronens tre veje](../riget/tests/krone.cjs). Fra M6-menuen blev de fem tidligere eksempelfiler åbnet ved henholdsvis 80, 160, 330, 63 og 70 sekunder. Begge nye filer åbnede ved 60 og 114 sekunder.

[Den fælles kontrol](../pdd/README.md) fandt 353 versionsbundne eksempler. Det separate Bevy-forsøg kørte 32 og lod 321 stå åbne. Krønikens lokale reference matchede 64 af 64 svar. Grafikkontrollen fandt 210 motivfamilier og 117 handlinger. Alle 48 Python-prøver bestod. Disse tal måler forskellige ting. GDD 2.5.0 kunne genskabe arbejdsplanen. Den formelle evidens for hele regelmodellen er stadig åben.
