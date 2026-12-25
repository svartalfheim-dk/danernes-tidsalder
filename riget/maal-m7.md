# M7 · Felttoget om Fyn

Brugerens mål den 25. december 2026 er at forbinde Danmarkskortet med det taktiske landsbyspil og levere næste spilbare milepæl med GDD 2.5.0. Dette er arbejdsgrundlaget fra før implementering. Modellen er `sha256:47df97887cfb89dbf64c1a681ff6be88491c7da6effb48d28f02d18f5ba30a24`.

## Valg for denne prøve

En selvstændig kampagne i bredformat begynder i Fredericia med en landsby, en felthær og færger. Danmarkskortet har alle 18 byer. Tag Middelfart, Odense og Nyborg inden en spiltime. En lokal kamp varer højst ti spilminutter. Tab af det aktive langhus afgør felttoget. Et frivilligt tilbagetog eller lokalt tidsudløb giver mulighed for et nyt forsøg. Fyn er valgt, fordi én færdig prøve kræver overfart, landvej og flere slag med samme hær.

Byernes navne og ruter kommer fra [Danmarkskortet](src/kort.rs). Startbyen, det delte terræn, vagtholdene og tidsfristerne er fiktive spilvalg. Det taktiske udsnit viser afgangsbyens bagland til venstre og målets torv til højre. Ved sejr flytter felthæren. Bygninger, bønder og tårnvagt bliver i deres by. Kun den aktuelle landsby arbejder. Under en rejse går kortets ur og færgebyggeri videre. Alle viser samme disponible lager. Kortet afgør ingen slag automatisk i M7.

## GDD og PDD før kode

Arbejd efter [spilleregler 1](../regler/spilleregler.md) kapitel 01–06, 08, 10 og 14–16, [handlingskataloget](../regler/handlinger.md), [motorreglen](../regler/rust-og-bevy.md) og [versionsbindingen](../pdd/README.md). De fulde id'er står i [arbejdsordren](../udvikling/m7/ordre.json). Brug den låste models forpligtelser som grænse for hvad der kan hævdes kontrolleret.

| Handlinger | Skal lykkes | Fejl prøven skal fange |
| --- | --- | --- |
| setup, campaign, map, season, ice, fleet, load, voyage | Vælg et mål, følg det rigtige rutenet, betal færger og 4 mad til første fremmede by. Egen by giver flytning. | Ingen passage af åbent vand til fods. Ingen fremmed mellemby springes over. En afvist afgang bruger intet. |
| tick, order, work, gather, harvest, upkeep, population, site, production, queue, train, repair | En bonde bygger eller arbejder, og felthæren vokser via den faktiske kø. Kort og landsby deler tid og lager. | Skift af udsnit giver ingen ekstra høst, kopier, gratis bygninger eller nyt startlager. Vent på igangværende bestillinger før afgang. |
| commands, waypoint, guard, sight, visibility, camera, alerts, target, damage, volley, cooldown, ai-order, ai-plan | Før den virkelige hær med liv og typer gennem et lokalt slag. Tårnvagten bliver hjemme. Brug ordrer, zoom og berøring. | Ingen ordrer fra kortet under slaget, ingen direkte mål i tågen, ingen hjælp fra M6's startstyrke. Pause og højformat skal standse tiden. |
| supply, capture, majority, siege, pause-siege, transfer | Afgangens portion følger én bærer. Værn, overtal og forsyning gælder i 45 sekunder. Bevar tab, huse, vagter, rester og ejerskab efter udfaldet. | Ingen ekstra betaling på første torvordre. Intet ejerskifte ved 44, tilbagetog eller tab. Gentagen kvittering må ikke give et ekstra udfald. |
| result, replay | Gem rejsen, det igangværende slag og resultatet. Genskab samme forløb frem til tredje fynske by eller nederlag. | Afvis forkert version, usandsynlig tid, nye ordrer efter slut og ulovlige skift. Forkert fil skal bevare det åbne spil. |

Den nye bane skal kunne åbnes ved siden af M1–M6. Fuld skala på hvert byterræn, søslag under transport, samtidige økonomier i alle byer, tidsalderskift, netspil og historiske kampagner forbliver udenfor. Bevar de tidligere formater og åbne modelspørgsmål.
