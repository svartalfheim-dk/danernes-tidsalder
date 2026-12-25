---
type: architecture
title: Rust og Bevy
description: Rust og Bevy er valgt til Danernes Tidsalder. Følg et kampsekund fra ordre til sejr, og kør kontrol af ejerskifte og told uden grafik.
tags: [architecture, rust, bevy, ecs, gdd, pdd, simulation]
verified:
  - by: openwiki/0.9.0
    at: 2026-12-25T12:38:32.945Z
sources:
  - id: openwiki-source-cd3209a93a43cf59d2b537ed
    resource: repo://gdd.json
  - id: openwiki-source-9c24d4afac041f3fbe8300fe
    resource: repo://gdd/bevy.json
  - id: openwiki-source-307e5a9dcfa84391ffccc83b
    resource: repo://kilder/teknologivalg.md
  - id: openwiki-source-129e6280c8a175e6eea47118
    resource: repo://kontrol/grafik.md
  - id: openwiki-source-98b487cde145639f9f2601a9
    resource: repo://kontrol/rust-og-bevy.md
  - id: openwiki-source-e555b3b3eed155b4c61875df
    resource: repo://pdd/bevy/Cargo.toml
  - id: openwiki-source-2f2675c515092e951b989f2d
    resource: repo://pdd/bevy/src/main.rs
  - id: openwiki-source-6ab86eb73ab5923b7dc91e1b
    resource: repo://pdd/bevyproeve.py
  - id: openwiki-source-e66c9459c0702cf939be4688
    resource: repo://pdd/README.md
  - id: openwiki-source-7230d49ce42caabd51db90b7
    resource: repo://pdd/sydhavn.py
  - id: openwiki-source-83680312d54ab5f31aeecf12
    resource: repo://records.json
  - id: openwiki-source-f8ed1c3162a8e4bdfac47b32
    resource: repo://regler/grafik/produktion.md
  - id: openwiki-source-bbc162b08c046cab260252fb
    resource: repo://regler/kroenike.md
  - id: openwiki-source-6aaab358c2332eaa9038007e
    resource: repo://regler/rust-og-bevy.md
  - id: openwiki-source-1bc3253f5f89690904ad6468
    resource: repo://regler/spilleregler.md
  - id: openwiki-source-d389602f7d884b0b6596b1c5
    resource: repo://spil/README.md
  - id: openwiki-source-43e971c2b26efeeb5048ba79
    resource: repo://spil/src/lib.rs
  - id: openwiki-source-7e87321742e5f6dc69415cde
    resource: repo://spil/src/main.rs
generated: { by: "codex", at: "2026-12-25T12:31:30.260Z" }
---

# Rust og Bevy

**Rust er sproget. Bevy er spilmotoren.** I Danernes Tidsalder skal den samme kamp kunne afgøres på en spillers skærm og i en automatisk prøve uden et vindue. Den første prøve undersøger, hvem der får to sølv, når et skib passerer Helsingør netop som byen falder.

[Motorreglen](../../regler/rust-og-bevy.md) · [Spilleregler 1](../spil/regler.md) · [Kør prøven](#kør-prøven) · [Kontrolrapport](../../kontrol/rust-og-bevy.md)

## Motorvalg og afgrænsning

[Mikkel valgte Rust og Bevy den 24. december 2026](../../kilder/teknologivalg.md#mikkels-beslutning). I GDD har [spørgsmålet om motorvalg][valg] status `resolved` og henviser til `decision.platform-bevy-kroenike-art-m86`. [Prototypens tidligere muligheder](../spil/prototype.md#teknologi-og-tone) er bevaret i [det oprindelige oplæg](../spil/vision.md).

Valget afgør, hvad vi bygger kernen i. Første udgivelsesplatform, et eventuelt særskilt værktøj som Rune til brugerfladen og den endelige motorversion kan afgøres senere. [PDD-prøven](../../pdd/bevy/Cargo.toml) bruger Bevy ECS 0.20.1. Kampens 111 handlinger, 254 spilscenarier og 353 faste facit er uændrede.

## Kernen til Sydhavn

[Start i Sydhavn](../arbejdsgange/sydhavn.md). Projektets nye [spilmappe](../../spil/README.md) har sin egen Cargo-lås og en [Bevy-plan](../../spil/src/lib.rs). Hver prøve får en ny verden, så restlager og svar fra en anden prøve ikke kan påvirke den. Motoren får opgave og kontekst. Kontrollen beholder facit uden for processen.

Kør `cargo test --locked --manifest-path spil/Cargo.toml` for at kontrollere indgangen. Den skal blandt andet afvise et gentaget prøve-id, en ukendt handling og medsendt facit. Arbejdet med de første to beregninger følger sin egen journal. Den tidligere [Helsingør-prøve](#prøven-i-helsingør) kan stadig køres særskilt.

## Hvem afgør hvad?

[Bevy ECS](https://docs.rs/bevy_ecs/0.20.1/bevy_ecs/) gør det muligt at beskrive personer og bygninger som objekter med egenskaber og lade systemer behandle objekter med bestemte egenskaber. I [den lille prøve](../../pdd/bevy/src/main.rs) tæller et system personer på torvet. Et andet bruger det optalte flertal til at afgøre, om byen skifter ejer.

| Del | Ansvar | Eksempel på en fejl |
| --- | --- | --- |
| [Spillets kerne][kerne] | Afvikl ét kampsekund i en fast rækkefølge og brug stabile spil-id'er. | Vinderen afhænger af, hvilken enhed Bevy oprettede først. |
| Klient og grafik | Vis spillerens tilladte udsyn. Oversæt spillerens valg til ordrer. | En billedopdatering giver et ekstra sekunds besættelse. |
| Computer og netværk | Indsend ordrer efter de fælles regler for tid, adgang og gentagelser. | En genleveret ordre trækker varerne igen. |
| [Genafspilning][replay] | Gendan en afsluttet stilling med samme regelversion og betal allerede afregnede ture højst én gang i alt. | Den samme passage giver ny told efter genindlæsning. |

## Et kampsekund

[Kapitel 01](../../regler/spilleregler.md#01--tid-gyldighed-og-rækkefølge) angiver syv trin. Bevy skal kende rækkefølgen af de systemer, der er afhængige af hinanden. Ordren behandles før flytning, kampen før losning, og byen skifter ejer før tolden. Sejren afgøres til sidst.

I det sidste sekund af *Hold Helsingør* kan tre afgørelser derfor hænge sammen.

1. [Besættelsesuret][siege] når 45, hvis A har overtal og mad til det sidste sekund. A overtager byen.
2. [Toldafregningen][settle] bruger den nye ejer. A får 2 af de 6 sølv. Resten er 4.
3. [Prøvens mål][mission] afgøres efter passagen. A vinder ved sekund 600 inden fristen kan give B sejren.

## Hvordan får Krøniken besked?

[Danernes Krønike](../historie/kroenike.md) hører til i klienten. Hvis to herskere strides om Helsingør i samme sekund som en toldbetaling, venter bogen på ejerskiftet, afregningen og filtreringen af, hvad spilleren må se. Først derefter kan et positivt toldbeløb til spilleren i fjerde spilalder udløse B04.

[Bogens egne seks handlinger](../../regler/kroenike.md) må aldrig føre en betaling tilbage i simulationen. Opdagelser gemmes lokalt uden for kampens ordrelog og kontrolsum. Kør [de 64 særskilte prøver](../../pdd/README.md#danernes-krønike) for at undersøge de mulige svar. Prøven nedenfor efterser selve ejerskiftet og pengene.

## Fra kamp til billede

[Art Biblen](../grafik/art-bible.md) begynder med en havn. Det er den afsluttede kamp, der siger, om færgen er betalt, i kø eller i vandet. Klienten vælger motiv og fase fra spillerens tilladte oplysninger. Hvis billedet mangler, kan den synlige færge få et midlertidigt typeikon. En hemmelig færge må ikke engang udløse et opslag efter det ikon.

Brug [fremgangsmåden i Bevy](../grafik/produktion.md#fra-fil-til-bevy) til at sammenligne GLB og billedark. Kig på den samme kaj ved samme zoom. [Afspil samme ordrelog](../grafik/kontrol.md#leverance-og-uafhængig-simulation) med og uden grafik og sammenlign hvert afsluttet kampsekund. Det er en plan for klienten.

## Prøven i Helsingør

B ejer byen, værnet er brudt, og A har optjent 44 sekunder. Den neutrale købmand passerer i sidste sekund. [Tabellen i motorreglen](../../regler/rust-og-bevy.md#modprøver-i-helsingør) fastlægger de tre slutstillinger.

| Fodfolk A mod B | Forsyning til A | Resultat |
| --- | --- | --- |
| 2 mod 1 | Ét sekund | A vinder og får tolden. |
| 2 mod 1 | Ingen mad | Uret står på 44. B vinder og får tolden. |
| 2 mod 2 | 60 sekunder | Uret nulstilles. B vinder og får tolden. |

Gentag hver stilling med omvendt oprettelsesorden. Byt derefter om på ejerskifte og told i en isoleret kopi af den første. **A vinder stadig, men B får pengene.** En test af vinderen alene ville godkende den fejl. [Kontrollen](../../pdd/bevyproeve.py) sammenligner derfor både ejer, ur, modtager, beløb, rest og vindere.

## Kør prøven

Kør i projektmappen med Python, Rust og Cargo. Første kommando efterser filerne. Den anden kompilerer og kører den afgrænsede motorprøve. Den tredje viser, hvad den fulde kontrol af [motorreglen i GDD][regel] kræver.

```sh
python3 -m pdd.kontrol
python3 -m pdd.bevyproeve
gdd pdd gdd.json --scope action.tick --format text
```

[Den lokale prøve](../../kontrol/rust-og-bevy.md#kontroller-og-resultater) bestod 32 eksempler for ni handlinger. Alle tre stillinger gav samme resultat i begge oprettelsesordener. De 480 personer og 20 skibe var oprettede poster. Prøven målte ingen billedhastighed.

## Hvad mangler i den fulde kontrol?

[Arkitekturkravet](../../gdd/bevy.json) har fire scenarier. De dækker den integrerede kerne uden grafik, rækkefølgen i Helsingør, den forkerte toldmodtager og genafspilning med skiftende billedfrekvens. Der mangler stadig 321 svar i Rust samt afprøvning af den fulde motor med grafik, genindlæsning og genafspilning. Den afgrænsede kontrol kan gentages uden at godkende det færdige spil.

[Projektets beslutninger](beslutninger.md) · [GDD og PDD](../arbejdsgange/gdd-og-pdd.md#afprøv-en-fejl-i-bevy) · [Kontrolvejledning](../../pdd/README.md#rust-og-bevy) · [Forside](../quickstart.md)

[valg]: ../../gdd-graph.md#gdd-question-question.platform
[kerne]: ../../gdd-graph.md#gdd-node-component.game
[regel]: ../../gdd-graph.md#gdd-node-rule.bevy
[replay]: ../../gdd-graph.md#gdd-node-action.replay
[siege]: ../../gdd-graph.md#gdd-node-action.siege
[settle]: ../../gdd-graph.md#gdd-node-action.settle
[mission]: ../../gdd-graph.md#gdd-node-action.mission
