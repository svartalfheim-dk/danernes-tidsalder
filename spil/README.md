# Sydhavn i Rust og Bevy ECS

Den grafikfri motor læser ét JSON-dokument fra standardindgangen. Hver af de uafhængige prøver kører i sin egen Bevy-verden. Et svar er bundet til prøvens id og den angivne revision. Et ukendt id for en handling, et gentaget prøve-id eller et medsendt facit skal afvises.

| Kode | Udgang |
| --- | --- |
| 0 | Alle handlinger i den forespurgte gruppe er beregnet. Den eksterne kontrol sammenligner værdierne. |
| 1 | Inddata er ugyldige eller kørslen er fejlet. |
| 2 | Feltet `pending` angiver de prøver, hvor en regel endnu mangler. |

## Træoverførsel

`src/trae.rs` ejer `action.gather`. Ved aktivt arbejde flyttes det mindste af kapacitet og rest. Ellers flyttes nul. Resten falder med præcis det, lageret stiger med. Et udtømt træ giver ingen ny leverance. Brug hele enheder. Et gyldigt nulresultat er altid et svar. `None` betyder manglende implementering. Der er intet ur eller grafisk signal i denne beregning.

## Arbejdssted

`src/arbejde.rs` ejer `action.work`. Første udsnit er skovarbejde. Fordel højst tre skovpladser efter laveste stabile arbejder-id, med respekt for stedets faktiske antal pladser. Hver arbejder leverer to træ ved en fuldført periode på fem aktive sekunder. Brug den fælles overførsel til begrænsning ved udtømning. Fordel fra laveste id. Kilden må aldrig blive negativ. Der er ingen levering ved nul aktive sekunder. Afbrydelse eller nyt arbejdssted nulstiller fremdriften.

En bonde går i fire sekunder fra Sydhavn og begynder først arbejdet i næste interval. Ved kampsekund 8 har bonden fire aktive sekunder. Ved 9 har bonden fem. Modulet modtager de to tider adskilt. Denne prøve efterviser ingen rute, ordre, klient eller øvrige varer.

## Arbejdsgrænse

Bevar de offentlige typer og funktioner. Skriv små Rust-tests i samme modul som den tilhørende funktion. Testerens facit hører ikke hjemme i spillet. Brug den eksisterende Bevy-plan og de låste afhængigheder. Projektets regelgrundlag er kapitel 04 i spillereglerne. Arbejdsgangen findes i projektets `udvikling/README.md`.
