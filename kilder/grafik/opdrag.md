# Valget af en Art Bible

## Mikkels beslutning

I projektsamtalen om Danernes Tidsalder den 24. december 2026 skrev Mikkel følgende.

> Ja lad os lave en Art Bible 😊 Kan du ikke beskrive alle de assets vi skal bruge og hele arbejdsgangen grundigt og lægge det ind i vores OpenWiki og indarbejde det i vores GDD med PDD?

Der skal være en fælles håndbog for grafikken, et katalog over motiver og afledte leverancer samt en arbejdsgang med prøver. Beslutningen er afgrænset til disse leverancer og deres sammenhæng med spillet. Den godkender hverken en færdig billedstil, en bestemt platform, en model som historisk kilde eller en implementeret spilklient.

## Grundlag

- [Det første grafikoplæg](foerste-oplaeg.md) og de tre billeder er bevaret fra arbejdet med Storytold, SolidCraft og Blender. [Bro og ikoner](../../grafik/proever/README.md) er arbejdseksempler. En fil fra en prøve er ikke i sig selv klar til brug i spillet.
- [Spilleregler 1](../../regler/spilleregler.md) angiver de ting og virkninger, der findes. [Motorreglen](../../regler/rust-og-bevy.md) angiver grænsen til præsentationen. [Krøniken](../../regler/kroenike.md) angiver grænsen til historieformidlingen. [Broens prøvekamp](../../kontrol/spilleregler-1.md#et-forløb-fra-første-klik-til-færdig-færge) har otte tidspunkter.
- Kilderne til byggefaser, dragter, våben og skibe ligger i [de seks kapitler](../kroenike/opdrag.md#seks-undersøgelsesområder). Oprindelige illustrationer til spillet skal dokumentere forskellen på belæg, rekonstruktion, symbol og alternativ historie.
- Modeller skabes, ændres, inspiceres og eksporteres i SolidCraft gennem CLI eller MCP. Blender bruges til belysning, gengivelse og bevægelse af allerede modellerede dele. Spillets fundament er fortsat [Rust og Bevy](../teknologivalg.md).

## Ændringens grænser

Den [tidligere model](../../kontrol/foer-art/gdd.json) har revision `sha256:f271645d7a5b4cd172063227a7f6d607934358700d5699bf8efd08d81614abcc`. De nye grafikregler knytter visuelle krav til eksisterende handlinger. De ændrer ingen priser, evner, sejre, mål, alderskrav, kamptider eller historiske udfald.

Farvevalg, arbejdsstørrelser, produktionsrækkefølge og alternative eksportveje i [Art Biblen](../../regler/art-bible.md) er den første arbejdsudgave. Endelig billedstil, målhardware, præstationsbudgetter og faglig godkendelse af hvert enkelt billede er åbne. Omfanget er spillets visuelle leverancer til og med Krøniken. Musik, stemmer, lyde og markedsføringskampagner har ingen bestilling her.
