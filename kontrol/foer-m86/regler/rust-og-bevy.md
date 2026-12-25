# Rust og Bevy i Danernes Tidsalder

## Fundament

[Mikkels beslutning](../kilder/teknologivalg.md#mikkels-beslutning) fastlægger Rust og Bevy. Implementér spillets kerne i Rust med Bevy ECS. Den samme simulation skal kunne afvikles uden vindue og grafikenhed og kunne tilsluttes spilklienten. Alle spillere, computerstyrede modstandere og genafspilninger følger [spilleregler 1](spilleregler.md). Udgivelsesplatform og valg af særskilt brugerflade står frit. Bevy er udgangspunktet for klienten. Rune er en mulighed til særskilt vurdering.

| Område | Ansvar | Det kontrollerer vi |
| --- | --- | --- |
| Rust og Bevy ECS | Opbevar spiltilstanden og afvikl reglerne. Giv hver by, person, ordre og rejse et stabilt spil-id. | Spil-id og hændelsesrækkefølge overlever en genindlæsning, også hvis Bevy opretter objekter i en anden rækkefølge. |
| Spilklient | Oversæt handlinger til ordrer. Vis det tilladte udsnit af sidste afsluttede stilling. Udjævn bevægelsen mellem to tilstande. | Zoom, billedfrekvens og ekstra tegninger giver hverken høst, bevægelse eller kontroltid. Den lokale visning kan ikke tildele en by eller afsløre en skjult fjende. |
| Computer og netværk | Indsend ordrer efter de samme regler som en menneskelig spiller. Følg værtsopsætningen og de fastlagte grænser for genforbindelse. | Et ekstra eksemplar af en ordre giver højst den samme kvittering. Behandl rettidige ordrer i spillets orden. Afvis for sene ordrer. |
| PDD | Kør eksempler uden facit i motoren. Sammenlign hver udgang med den versionsbundne forventning uden for motoren. | Afvis ukendt revision, manglende svar og afvigende resultat. Et bestået udsnit kan aldrig godkende resten. |

## Et kampsekund

Brug en udtrykkeligt ordnet Bevy-plan for hvert helt kampsekund. [Rækkefølgen i kapitel 01](spilleregler.md#01--tid-gyldighed-og-rækkefølge) er bindende. Antallet af tegnede billeder og maskinens hastighed afgør ikke udfaldet. Ved pause stopper simulationen. Ordrebehandling, lagring og indlæsning skal bruge de dokumenterede spil-id'er. Et internt Bevy-id, en rå forespørgselsrækkefølge eller en hukommelsesadresse kan ikke afgøre uafgjorte valg.

1. Validér tidsstemplede ordrer og registrér betalinger i fast rækkefølge.
2. Afgør vejr, forbindelser, flytning, syn og mulige passager.
3. Beregn kamp ud fra samme stilling og fjern tab.
4. Afslut arbejde, høst, forsørgelse, losning og forskning for overlevende.
5. Afgør flertal, besættelsesure og ejerskab.
6. Afregn told, løfter, skat, uro og udløb med de nye ejere.
7. Afgør frister og sejre samlet. Gem den afsluttede stilling, før næste sekund må begynde.

Systemer må gerne arbejde parallelt, hvor de giver samme resultat. Gør afhængighederne mellem trinene eksplicitte. I enhedsprøver skal man kunne afvikle et bestemt antal sekunder uden at vente på et ur. Ved flere billedopdateringer mellem to kampsekunder leveres samme spiltilstand, indtil næste gyldige opdatering er færdig.

## Modprøver i Helsingør

Brug [Hold Helsingør](spilleregler.md#02--start-kort-og-prøveforløb) ved sekund 599. B ejer byen, værnet er brudt, og A har optjent 44 sekunder på torvet. Den neutrale købmand gennemfører en afgiftspligtig passage i det sidste sekund. Der er ingen andre hændelser, der kan påvirke udfaldet. Registrér byens ejer, uret, modtager, beløb, rest og kampens vinder efter trin 7.

| Fodfolk A mod B | A har forsyning til | Ejer ved 600 | Ur | Told | Rest | Vinder |
| --- | --- | --- | ---: | --- | ---: | --- |
| 2 mod 1 | 1 sekund | A | 0 efter skift | 2 til A | 4 | A |
| 2 mod 1 | 0 sekunder | B | 44 | 2 til B | 4 | B |
| 2 mod 2 | 60 sekunder | B | 0 efter tab af overtal | 2 til B | 4 | B |

Vend rækkefølgen af oprettede enheder og gentag alle tre forløb. Kræv identiske værdier. Flyt dernæst tolden foran ejerskiftet i en isoleret kopi af første række. En kontrol der kun ser på vinderen overser, at B får de to sølv. Afvis den forkerte modtager.

## Genafspilning og grænser

Kør samme accepterede ordrefølge med og uden grafik. Sammenlign pr. afsluttet sekund efter stabile id'er, også ved pause og med forskelligt antal billeder mellem to skridt. Gem en kopi ved 599, gendan i en ny verden og fortsæt til 600. Genlever passage-id'et i en særskilt afregningsprøve. En dobbelt udbetaling, en afvigende ejer eller et andet resultat skal få kontrollen til at fejle. Afvis en gemt tilstand med en anden regelversion. Se [kravene til lagring](spilleregler.md#15--kampagner-computer-og-flere-spillere).

En fuld kontrol kræver den integrerede Rust-kode, en låst afhængighedsliste med Bevy, [samtlige faste eksempler](../pdd/eksempler.json), gennemløb af sammenhængende kampe og en afprøvning af de nævnte fejl. [PDD-vejledningen](../pdd/README.md) adskiller den lille Bevy-prøve fra denne godkendelse. Tegnehastighed, faktisk netværksdrift, valget af platform og spilbalance undersøges særskilt.
