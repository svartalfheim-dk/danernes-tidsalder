---
type: guide
title: Lær historie i spillet
description: Prøv tolv små kildeopgaver. Følg en spilhandling til historisk belæg, en fortolkning og en mulig misforståelse.
tags: [history, learning, sources, pdd]
verified:
  - by: openwiki/0.9.0
    at: 2026-12-24T18:10:52.124Z
sources:
  - id: openwiki-source-bec5890fffbedb7284bfa8fa
    resource: repo://kilder/historie/laering.md
  - id: openwiki-source-e8e157b08901bcb62896aeb0
    resource: repo://kilder/historie/riget.md
  - id: openwiki-source-3905e12a3a05781d60bedd35
    resource: repo://kontrol/historie.md
  - id: openwiki-source-bbc162b08c046cab260252fb
    resource: repo://regler/kroenike.md
  - id: openwiki-source-7a79e3850ea7e0064cd64515
    resource: repo://tests/test_historie.py
generated: { by: "codex", at: "2026-12-24T18:10:52.124Z" }
---

# Lær historie i spillet

De tolv øvelser er en del af [Danernes Krønike](kroenike.md). De er åbne fra begyndelsen. Prøv dem sammen med de 24 spørgsmål, der kan dukke op under spillet.

## Begynd ved Helsingør

Du har netop fået to sølv i told. [En historiker placerer den tidlige opkrævning omkring 1429](https://lex.dk/Sundtolden). [I Rigsarkivets fortegnelse](https://arkivalieronline.rigsarkivet.dk/da/other/other-collection/145) begynder toldregnskaberne i 1497. Er der en fejl i et af årstallene?

[Prøv spørgsmålet og fold svaret ud](../../kilder/historie/laering.md#h08-hvornår-begyndte-tolden). Brug derefter samme tanke i [København](../../kilder/historie/laering.md#h03-hvem-kom-først-til-havn). Hvor gammel er byen, hvis vi både har en fortælling om en borg og spor efter mennesker, der boede der før?

## Tolv spørgsmål til kampen

**Tekstprøver i Markdown.** Åbn en opgave og prøv at svare, før du læser forklaringen. Hver opgave har en vej tilbage til [personerne](personer.md) eller [riget og hverdagen](riget.md) og de eksterne kilder.

| Opgave | Prøv at forklare |
| --- | --- |
| [H01 Hvem taler gennem stenen?](../../kilder/historie/laering.md#h01-hvem-taler-gennem-stenen) | Kongens ord og familiers tro |
| [H02 Hvem høster nu?](../../kilder/historie/laering.md#h02-hvem-høster-nu) | Høsttab og en kongelig bøde |
| [H03 Hvem kom først til Havn?](../../kilder/historie/laering.md#h03-hvem-kom-først-til-havn) | Byens alder og borgens alder |
| [H04 Hvilken konge blev kronet?](../../kilder/historie/laering.md#h04-hvilken-konge-blev-kronet) | En kroning og en plan for fremtiden |
| [H05 Hvor gammelt er sagnet?](../../kilder/historie/laering.md#h05-hvor-gammelt-er-sagnet) | En senere fortælling om et slag |
| [H06 Hvad kom der hjem med skibet?](../../kilder/historie/laering.md#h06-hvad-kom-der-hjem-med-skibet) | Trældom og det ene menneskes historie |
| [H07 Hvor blev saltet af?](../../kilder/historie/laering.md#h07-hvor-blev-saltet-af) | Arbejdet fra fangst til eksport |
| [H08 Hvornår begyndte tolden?](../../kilder/historie/laering.md#h08-hvornår-begyndte-tolden) | En told og de bevarede regnskaber |
| [H09 Tre konger ved Aalborg?](../../kilder/historie/laering.md#h09-tre-konger-ved-aalborg) | Christian 2., 3. og 4. i hver sin rolle |
| [H10 Hvilken vej tog hæren over isen?](../../kilder/historie/laering.md#h10-hvilken-vej-tog-hæren-over-isen) | En rigtig rute og et forenklet kort |
| [H11 Hvad betød kongens underskrift?](../../kilder/historie/laering.md#h11-hvad-betød-kongens-underskrift) | Et løfte, der mistede sin gyldighed |
| [H12 På hvilken side af porten?](../../kilder/historie/laering.md#h12-på-hvilken-side-af-porten) | Fangenskab og spillets rollebytte |

## Hvordan lærer man midt i en kamp?

[Projektets mål](../../kilder/historie/laering.md#opdrag-og-afgrænsning) er historisk korrekthed og læring. [Krønikens regler](../../regler/kroenike.md) fører metoden ind i spillets design. Giv spilleren den vigtigste oplysning med det samme. Hvis Christian 4. optræder i 1534, skal man kunne se **Alternativ historie** før start. Et opslag efter kampen kan så forklare, hvem der faktisk stod ved Aalborg.

- **Inden kampen** viser [kampagneteksterne](../../kontrol/historie.md#før-spilleren-vælger-kamp) tid, sted og den historiske frihed, spilleren får.
- **Under kampen** kan en synlig begivenhed åbne for et frivilligt spørgsmål. Tiden går videre under læsning. Et opslag må hverken give lærdomspoint eller afsløre fjenden.
- **Efter kampen** stilles ens eget udfald ved siden af det historiske. Et fund, et brev eller et kort giver mulighed for selv at undersøge forskellen. Et forkert gæt skal give en forklaring, som kan bruges i en ny situation.

## Hvad kan kontrolleres?

[De tolv modprøver](../../kontrol/historie.md#tolv-prøver-til-gdd-og-pdd) peger på én konkret misforståelse eller fejl ved hvert opslag. [Dokumenttesten](../../tests/test_historie.py) tjekker henvisninger og handlinger. [Kildegennemgang og afprøvning med spillere](../../kontrol/historie.md#sådan-efterprøves-det) undersøger to andre ting. Kan vi forsvare teksten med det, vi ved? Kan spilleren bruge sin viden ved et nyt eksempel?

**Prøv på tværs af emner.** Læs om [koggens last](soefart.md) og om [tiende](magt.md). Hvad kan en grænse for lasten fortælle om varerne om bord? Hvad kan en afgiftssats fortælle om det beløb, der kom i kassen? Find i hvert tilfælde ét spor, som kunne bringe dig nærmere et svar.

Prøv metoden i [Fra kilde til spilidé](../arbejdsgange/kilder.md).
