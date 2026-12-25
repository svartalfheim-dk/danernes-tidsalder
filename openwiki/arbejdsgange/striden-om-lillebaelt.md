---
type: workflow
title: Striden om Lillebælt
description: Forsvar Kolding og Fredericia, følg rivalernes egne landsbyer og lær at genkende et angreb over land eller vand.
tags: [gameplay, rts, rust, bevy, browser]
verified:
  - by: openwiki/0.9.0
    at: 2026-12-25T12:31:30.260Z
sources:
  - id: openwiki-source-1541f48d73dbac1e2c64e765
    resource: repo://kontrol/striden-om-lillebaelt.md
  - id: openwiki-source-7843909290fb5ff18e03577a
    resource: repo://riget/src/vad/felttog/mod.rs
  - id: openwiki-source-c5d8c8416178a36e53d3c6d2
    resource: repo://riget/src/vad/felttog/rivaler/forsvar.rs
  - id: openwiki-source-709244979122bc0bc1994641
    resource: repo://riget/src/vad/felttog/rivaler/mod.rs
  - id: openwiki-source-7692f020347a6ef5d06b0069
    resource: repo://riget/src/vad/felttog/rivaler/raad.rs
  - id: openwiki-source-1ce11410863687d308b7c855
    resource: repo://riget/src/vad/felttog/rivaler/tests.rs
  - id: openwiki-source-1e336dd93fa65f1587d6ecaf
    resource: repo://riget/src/vad/slag.rs
  - id: openwiki-source-cbcd89da76e0d0d98da5f2d9
    resource: repo://riget/striden-om-lillebaelt.md
  - id: openwiki-source-3b6996f10860654620ae20e7
    resource: repo://riget/vejen-til-kronen.md
  - id: openwiki-source-fe37b3b26e9e2f002b2a1b6a
    resource: repo://riget/web/fyn.js
  - id: openwiki-source-090e129016a8c56e388a6104
    resource: repo://riget/web/liv.js
  - id: openwiki-source-a39194e454da6bb75446c035
    resource: repo://riget/web/rivaler.js
  - id: openwiki-source-3299a711bc20b346ccc38eec
    resource: repo://riget/web/start.js
generated: { by: "codex", at: "2026-12-25T12:31:30.260Z" }
---

# Striden om Lillebælt

[Spil, byg og test](../../riget/striden-om-lillebaelt.md) · [Mål før kode](../../riget/maal-m8.md) · [GDD 2.5.0 og PDD](../../udvikling/m8/README.md) · [Spilkontrol](../../kontrol/striden-om-lillebaelt.md)

**M8.5 · [Et levende Danmark](et-levende-danmark.md)** tilføjer blandt andet dansk rådgiver, horn og animeret forsvar. Hele riget spiser hvert minut. Brug **Menu → Lyd og bevægelse** i kampagnen.

Vælg **Spil nu** på [startskærmen](vejen-til-kronen.md) i `Danernes-Tidsalder.html` i bredformat. **Lær at spille** åbner øvelser. Har du en gyldig lokal gemning af Lillebælt, er **Fortsæt** det første valg og åbner den på pause.

Du har Kolding og Fredericia. Tag også Jelling og Middelfart inden en spiltime. Du taber, hvis begge startbyer går tabt. Asger og Sigrid er opdigtede høvdinge. Byerne, den fælles slagmark og priserne er valgt til spillet. De historiske opslag på kortet skal læses særskilt.

## Hvor kommer hæren fra?

Tryk på rivalernes skjolde. I krigsrådet kan du se, om gårdene og vagtstuen er færdige. Asger i Jelling og Sigrid i Middelfart begynder uden soldater. Hvert femte spilsekund vurderer de arbejdet i deres egne landsbyer. De betaler for byggeri, uddannelse og afgang gennem de samme ordrekontroller som spilleren. En høvding vælger en af dine byer ud fra rejsetid og synlige faner. Din skjulte hær indgår ikke i valget.

I den [afprøvede åbning](../../kontrol/striden-om-lillebaelt.md) har Asger fire soldater klar efter 80 sekunder. Han sender dem mod Kolding. Lader du byen falde, kan Sigrid senere bruge 40 træ på fire færger og sende fem soldater over bæltet til Fredericia. Tager du Middelfart først, ophører Sigrids mobilisering. Derfor kan et tidligt angreb også være en måde at forsvare sig på.

## Hvilken by skal hjælpes?

Et varsel standser tiden, mens du læser. Vil du flytte hæren fra Fredericia til Kolding, så vælg **Vis Kolding**, **Flyt til Kolding** og **Marchér**. Rejsen tager 12 spilsekunder. Ved første varsel i prøven kan du nå det ved sekund 93. Ved 94 er det for sent. Mens en rival har et angreb på vej, kan du fortsat arbejde i din landsby, men et modangreb må vente.

Når slaget åbner, er det **dit torv ved langhuset til venstre**, der skal holdes. Hæren kan kun kæmpe dér, hvis den er nået frem. Vælg **Forsvar torvet**. Stands bæreren med det gyldne 4-tal, eller bryd angribernes overtal med øksekrigere. Uret viser fjendens fremskridt. Ved 45 forsynede sekunder med brudt værn og overtal falder byen.

Falder Kolding, bliver de overlevende angribere tilbage som vagt. Hverv to øksekrigere i Fredericia, og prøv at tage byen igen. Ved modangrebet er målet på højre bred som i [Felttoget om Fyn](felttoget-om-fyn.md). Du skal selv holde torvet i alle 45 sekunder.

## Kan kampen gentages?

**Menu → Gem felttog** bruger en særskilt plads. En kopi gemmer version, tid og accepterede ordrer. Rust afspiller dem fra begyndelsen og genskaber rivalernes arbejde. Et åbent resultat venter på en kvittering. [Rust-prøverne](../../riget/src/vad/felttog/rivaler/tests.rs) ser også på skjulte lagre og soldaternes identitet. [Browserprøven](../../riget/tests/rivaler.cjs) bruger de synlige knapper til at vinde, tabe og generobre. Berøring og skærmstørrelser er simuleret. Den fulde formelle evidens i GDD står åben.

[Til forsiden](../quickstart.md) · [Danmarkskortet](danmarkskortet.md) · [Slaget ved vadet](slaget-ved-vadet.md) · [Spilleregler](../spil/regler.md)
