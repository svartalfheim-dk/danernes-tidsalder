# M8 · Striden om Lillebælt

Den 25. december 2026 bad Mikkel om rivaler, som selv udvikler landsbyer, mobiliserer og angriber vores besiddelser på Danmarkskortet. Dette er arbejdsgrundlaget før implementering. Det bygger på M7 og den bundne GDD-model `sha256:47df97887cfb89dbf64c1a681ff6be88491c7da6effb48d28f02d18f5ba30a24`.

## Valg for den spilbare prøve

Spilleren begynder med Kolding og Fredericia og en felthær i Fredericia. To fiktive rivaler har base i Jelling og Middelfart. Vind ved at eje alle fire byer. Tab ved at miste både Kolding og Fredericia eller ved udløbet af en spiltime uden sejr. Det giver både landangreb, skibstransport, forsvar og en anledning til at generobre en tabt by. Hele rutenettet ligger åbent. Terrænet er den fælles taktiske bane. Steder, roller og mål er kampagnevalg.

Et slag ad gangen kan kræve spillerens opmærksomhed. Den første mobilisering varsles og reserverer angrebet. Flyt hæren til det truede sted ad en lovlig rute i tide eller forsvar byen med dens lokale folk. Rivalerne har hver en produktiv base. Besatte byer er forposter. En erobret base stopper den pågældende rivals nye ordrer. Offentlige faner, byernes udvikling og anmeldte angreb giver indblik i forløbet. Fjendens skjulte enheder og lager er ikke et grundlag for maskinens valg.

## Prøver før ændring

[Spilleregler 1](../regler/spilleregler.md) kapitel 01–06, 08, 10 og 14–16, [handlingskatalog](../regler/handlinger.md), [motorregel](../regler/rust-og-bevy.md) og [PDD](../pdd/README.md) gælder. Den fulde liste findes i [arbejdsordren](../udvikling/m8/ordre.json). Brug den eksisterende models scenarier til at skelne mellem det dækkede udsnit og hele reglen.

| Handlinger | Skal lykkes | Fejl som modprøven skal opdage |
| --- | --- | --- |
| ai-plan, ai-order, sight, visibility, priority, tick | Hver almindelig rival vurderer egne lovlige ordrer hvert femte sekund. Ved et valg bruges offentlig kontrol og korteste rejsetid på åbne ruter. | Ingen ny maskinbeslutning ved sekund 24. En skjult styrke eller et ændret fjendtligt lager må ikke ændre planen. |
| work, gather, harvest, site, population, queue, train, upkeep | Bønder, gårde og vagtstue arbejder i egne landsbyer gennem samme Rust-regler som hos spilleren. Nye soldater tager tid og koster varer. | Manglende mad, træ eller uddannelse må ikke skabe en hær. En afvist ordre må ikke trække varer. |
| map, fleet, ice, voyage, load, alerts | Vis mobilisering og rute. Fjern udsendte soldater fra basen. Betal overfart og mad, og send de samme krigere til det angrebne sted. | Ingen gratis færge, dobbelt portion, passage gennem fremmed by eller automatisk hjælp fra spillerens anden by. |
| target, guard, damage, supply, siege, pause-siege, majority, capture, transfer | Forsvar på egen bred eller angrib på den anden. Først efter brudt værn og 45 forsynede sekunder med overtal kan en by falde. Fjern gamle ordrer ved ejerskifte. | Ingen gratis bølger fra M6. Intet ejerskifte ved 44, lige styrke, tom forsyning eller en død bærer. Et modangreb skal selv vinde byen. |
| campaign, mission, result, replay, commands, camera | Spil til sejr og nederlag. Genskab rivaler, varsler, rejse, forsvar og resultat ud fra samme start og accepterede ordrer. Bevar M1–M7 og bredformat. | Afvis forkert version og ulovlig overgang. Ingen ekstra produktion ved indlæsning eller efter afslutning. Kontroller med mus og berøring. |

Netspil, nye tidsaldre, diplomati, særskilt terræn pr. by og samtidige slag i flere udsnit ligger udenfor. De fulde prioriteter for andre spilformer og en formel godkendelse af alle kontrolkrav er fortsat åbne.
