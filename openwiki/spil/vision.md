---
type: concept
title: Visionsoplæg
description: Det fulde oplæg Danmarks Herredømme med kortet, ti herskere, fire tider, seks ressourcer, syv danske mekanikker og idéer til den første spilbare version.
tags: [vision, brief, denmark, rts, game-design]
verified:
  - by: openwiki/0.9.0
    at: 2026-12-24T16:47:56.156Z
sources:
  - id: openwiki-source-7c94a74015d086c2e8f510db
    resource: repo://kilder/danmarks-herredoemme.md
  - id: openwiki-source-af12a583f8ac93fd46a67e01
    resource: repo://kilder/projektstart.md
  - id: openwiki-source-307e5a9dcfa84391ffccc83b
    resource: repo://kilder/teknologivalg.md
  - id: openwiki-source-23775c3de52f3ab95a13cb8b
    resource: repo://README.md
generated: { by: "codex", at: "2026-12-24T16:47:56.156Z" }
---

# Visionsoplæg

[Rust og Bevy](../projekt/rust-og-bevy.md) blev valgt efter dette oplæg. Teknologierne i afsnittet om at bygge spillet er de oprindelige forslag.

Projektet hedder **Danernes Tidsalder**. *Danmarks Herredømme* er oplæggets egen overskrift. Her følger hele [originalteksten](../../kilder/danmarks-herredoemme.md) med bevaret ordlyd og med overskrifter og tabeller sat op til læsning i wikien.

[Se forslaget til første spilbare version](prototype.md) · [Kampen om Danmark](riget.md) · [Udvikling og magt](../research/udvikling.md) · [Beslutninger og åbne spørgsmål](../projekt/beslutninger.md)

Det kunne faktisk blive et virkelig fedt spil! En slags Age of Empires møder Danmarkshistorien, hvor man kæmper om at samle Danmark under sit eget herredømme.

Jeg ville bevare den klassiske RTS-spiloplevelse med isometrisk grafik, landsbyboere, ressourceindsamling, teknologisk udvikling, diplomati og store hære.

## 🇩🇰 Danmarks Herredømme

Ét land. Mange herskere. Én krone.

## 🗺️ Et rigtigt Danmarkskort

Kortet skulle være baseret på Danmarks faktiske geografi, men med tilpassede afstande, så det fungerer spillemæssigt.

- Geografisk korrekte kystlinjer og øer.
- Historiske byer og fæstninger.
- Skove, åer, søer og landbrugsjord.
- Strategiske farvande som Storebælt, Lillebælt og Øresund.
- Mulighed for at erobre og kontrollere handelsruter.
- Søslag og invasioner fra havet.

Bornholm kunne eksempelvis være utrolig svært at indtage, mens Jylland ville have store naturlige ressourcer.

## 👑 Spilbare historiske personer

Jeg synes, vi skal tillade os at blande historiske tidsperioder, så det bliver sjovere.

| Hersker | Startområde | Særlige egenskaber |
| --- | --- | --- |
| Harald Blåtand | Jelling | Billigere fæstninger og forsvar |
| Svend Tveskæg | Roskilde | Stærkere vikingeskibe og plyndring |
| Absalon | København | Befæstninger og handel |
| Valdemar Sejr | Vordingborg | Stærkere kavaleri |
| Margrete 1. | Sjælland | Diplomati og alliancer |
| Christian 4. | Frederiksborg | Kanoner, flåde og økonomi |
| Skipper Clement | Aalborg | Billige bondehære og oprør |
| Niels Ebbesen | Randers | Bagholdsangreb og modstandskamp |
| Leonora Christina | Bornholm | Spionage og politiske intriger |
| Knud den Hellige | Odense | Religion og elitekrigere |


Startområderne og egenskaberne er tænkt som kreative spildesignvalg med historisk inspiration.

## ⏳ Fire tidsaldre

| Tidsalder | Nye muligheder |
| --- | --- |
| Vikingetiden | Langhuse, langskibe, øksekrigere og runesten |
| Tidlig middelalder | Kirker, købstæder, bueskytter og træborge |
| Højmiddelalderen | Ridderborge, riddere, armbrøster og belejringsmaskiner |
| Renæssancen | Kanoner, musketerer, orlogsskibe og kongeslotte |


## 🌾 Ressourcer

De fire klassiske ressourcer kunne suppleres med nogle særligt danske.

| Ressource | Anvendelse |
| --- | --- |
| 🪵 Træ | Bygninger, skibe og våben |
| 🌾 Fødevarer | Befolkning og soldater |
| 🪨 Sten | Borge, kirker og forsvar |
| 🪙 Sølv | Handel, forskning og lejesoldater |
| 🐟 Sild | Eksport og handelsindtægter |
| 🍺 Øl | Moral og befolkningstilfredshed |


## ⚔️ Særlige danske spilmekanikker

Her kunne spillet virkelig få sin egen identitet.

- Øresundstolden – Kontrollér Helsingør og opkræv told fra forbipasserende handelsskibe.
- Ledingen – Indkald bønder til militærtjeneste på bekostning af fødevareproduktionen.
- Vinter – Fjorde og bælter kan fryse til og åbne nye invasionsruter.
- Vikingetogter – Send ekspeditioner uden for kortet efter rigdomme.
- Bondeoprør – For høje skatter kan føre til væbnede oprør.
- Valgkongedømme – Opnå adelens støtte og bliv valgt til konge.
- Dannebrog – En sjælden historisk begivenhed kan give dine tropper ekstra kampmoral.

## 🏰 Historiske vidundere

Hver hersker kunne opføre sit eget unikke monumentalbyggeri.

- Jellingmonumenterne
- Trelleborg
- Hammershus
- Kronborg
- Roskilde Domkirke
- Rundetårn
- Frederiksborg Slot
- Dannevirke

## 🎮 Spiltilstande

- Saml Danmark – Erobr hele landet.
- Kampen om kronen – Vind gennem militær, økonomi eller diplomati.
- Historiske kampagner – Spil eksempelvis Grevens Fejde eller Harald Blåtands samling af riget.
- Alternativ Danmarkshistorie – Lad historiske personer fra forskellige århundreder mødes.
- Multiplayer – Spil med venner om kontrollen over Danmark.

## Hvordan kunne vi rent faktisk bygge det?

Jeg ser tre muligheder.

| Teknologi | Fordel |
| --- | --- |
| 0 A.D. | Eksisterende RTS-motor med mange færdige funktioner |
| Godot 4 | Stor kreativ frihed og en open source-spilmotor |
| TypeScript + WebGL | Kan spilles direkte i browseren og er velegnet til hurtige prototyper |


Jeg ville personligt starte med en browserbaseret prototype med klassisk isometrisk 2.5D-grafik, inspireret af strategispillene fra slutningen af 90'erne, med vores egen grafik, brugerflade og kode.

## Første spilbare version kunne indeholde:

- Et genkendeligt Danmarkskort.
- Fire historiske herskere.
- Landsbyboere med automatiseret ressourceindsamling.
- Bygninger og produktion af soldater.
- Krigsskibe og transportskibe.
- Computerstyrede modstandere.
- Fog of war.
- Zoom og panorering.
- Erobring af danske byer.

Det behøver vi faktisk ikke en eksisterende AoE2-spilmotor for at realisere.

Og jeg synes, vi skal give det en god portion dansk humor. Forestil dig, at man angriber Fyn, mens ens rådgiver meddeler:

> »Deres Majestæt, fynboerne har forskanset sig ved Middelfart. De kræver fri handel med brunsviger og nægter at anerkende Deres overherredømme.«



Det kunne blive både et seriøst strategispil og en ganske underholdende måde at opleve Danmarkshistorien på.
