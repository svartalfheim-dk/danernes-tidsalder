# M6 · Slaget ved vadet

Opdraget er en ny spilbar milepæl med GDD 2.5.0. [M5](maal-m5.md) gav kampen om hele landet. M6 afprøver i stedet de enkelte personer, byggepladser og træffere i ét valgbart slag. Arbejdsgrundlaget er [kapitel 01–06 og 10](../regler/spilleregler.md), [handlingskataloget](../regler/handlinger.md), [Art Bible](../regler/art-bible.md) og [motorreglen](../regler/rust-og-bevy.md). Regelrevisionen er `sha256:47df97887cfb89dbf64c1a681ff6be88491c7da6effb48d28f02d18f5ba30a24`.

## Prøveopstilling før kode

Tidlig middelalder. Fiktiv kamp om et vad i Jylland. To overgange forbinder vestbreddens landsby med en befæstet østbred. Bredden bestemmer, hvor der kan bygges. Kampen har sit eget lokale rutenet, egne beholdninger og fast start. Du har fire bønder, et langhus, en gård og en lille vagt. Fjenden sender hold fra øst. Bevar langhuset. Tag østtorvet inden ti minutter. Vis bølger, mad og erobringstid. Dette er et spilvalg, ingen rekonstruktion af et navngivet slag.

| Handlinger i GDD | Skal kunne ske | Modprøve |
| --- | --- | --- |
| setup, tick, order, commands, waypoint, guard | Vælg en person eller flere, marchér, stop og giv en ordre til et nyt mål. Et helt sekund har samme udfald ved forskellige visningshastigheder. | Et ugyldigt medlem afviser gruppen. Ingen genvej gennem vand og ingen ekstra bevægelse ved pause. |
| sight, visibility, camera, alerts | Vis egne folk, observerede fjender, rute, pris og varsel. Bredformat med mus og berøring. | Ingen direkte ordre mod skjult person. Højformat standser kampen. |
| work, gather, harvest, upkeep, population | Gå til træ, brud og mark. Aktiv tid giver varer. Forsørg og reserver plads ved køb. | Ingen varer i gangtid, ved afbrydelse eller fra tom kilde. En bonde på vejen høster intet. |
| site, production, queue, train, repair | Vælg grund til gård, vagtstue og tårn. Bind pris og bonde. Gennemfør kø, aflys og reparer. | Dobbelt grund eller utilstrækkelige midler koster intet. Fire betalte pladser, ingen tilbagebetaling for brugt tid. |
| target, damage, volley, cooldown, ai-order, ai-plan | Fodfolk og skytter tager mål inden for rækkevidde. Bemandet tårn skyder. Fjendtlige hold truer langhuset. | Tomt tårn skyder ikke. Ingen ekstra træffer under nedkøling. Samtidige dræbende slag tæller begge. |
| supply, capture, majority, siege, pause-siege | Betal 4 mad for én bærer. Bryd værnet og hold overtal ved østtorvet i 45 forsynede sekunder. | Skytter alene tæller ikke. Uden mad stopper uret. Tab af overtal nulstiller. |
| replay, result | Indlæs en godkendt ordreliste midt i kampen, fortsæt til samme stilling. Afprøv sejr, nederlag og genstart. | Forkert version, ulovlig ordre og for sen ordre afvises. Ingen ændring efter afgørelsen. |

## Grænse

Den lokale prøve tilføjer hverken et nyt rige til Danmarkskortet, en historisk kampagne, nye tidsaldre eller netspil. Forbindelsen til M5 er startmenuen. Kontroller de tidligere baner og spilfiler. Hold den historiske M1a-journal med GDD 2.4.0 urørt. Kør en ny plan for M6, og registrer kun observerede resultater. En godkendt plans struktur er ikke samlet godkendelse af spillet.
