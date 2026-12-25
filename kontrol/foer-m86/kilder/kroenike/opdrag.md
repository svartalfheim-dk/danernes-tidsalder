# Valget af Danernes Krønike

## Mikkels beslutning

Den 24. december 2026 skrev Mikkel i projektsamtalen om Danernes Tidsalder følgende.

> Ja lad os gå med Danernes Krønike 😊 Kan du ikke lave grundig research på alle seks områder og lægge det ind i vores OpenWiki og indarbejde det i vores GDD med PDD?

Det accepterede oplæg beskrev en historiebog i spillet, som spilleren gradvis opdager gennem handlinger. Fordybelsen er frivillig. Kilder, usikre fortolkninger, sagn og alternativ historie skal kunne kendes fra hinanden. Det bygger på [ønsket om læring og korrekthed](../historie/laering.md#opdrag-og-afgrænsning).

## Seks undersøgelsesområder

- [Hverdagsliv, mad, tøj og håndværk](hverdag.md)
- [Våben, rustninger og militær organisation](militaer.md)
- [Byerne gennem fire spilaldre](byer.md)
- [Vikingeskibe, handel og søfart](soefart.md)
- [Religion, lovgivning og kongemagt](magt.md)
- [Arkitektur og byggemetoder](byggeri.md)

Undersøgelsen følger tiden fra vikingetiden til renæssancen med enkelte tidligere og senere sammenligninger. De 24 opslag og oversigten over de 18 kortsteder bruger 81 forskellige eksterne henvisninger inklusive tidligere anvendte kilder. Flere forfattere kan bygge på det samme fund. Et opslag i et leksikon er en fortolkning, også når det viser et foto af en samtidig genstand. Bevar uenighed og angiv, hvor teksten er fundet.

## Ændringen i modellen

Før denne beslutning var revisionen `sha256:0744e8aeb198ff96ec46180c7ff7964784d1c5b0df7ee4a490684ef7300a18ef`. [Arkivet](../../kontrol/foer-kroenike/gdd.json) og [dets planer](../../kontrol/foer-kroenike/records.json) har ingen funktioner for Krøniken. De tolv eksisterende spørgsmål var [forslag med modprøver](../../kontrol/historie.md).

Nu beskriver [reglerne](../../regler/kroenike.md) og [grafen](../../gdd/kroenike.json) en selvstændig del af klienten med seks handlinger, der viser historiske oplysninger uden at skrive til simulationen. [Kontrolværdierne](../../pdd/kroenike.json) er adskilt fra kampens 353 svar. De oprindelige tolv spørgsmål står i et særskilt læseafsnit.

Mikkel har valgt navn, idé og emner. Den præcise fordeling på spilaldre, filtrene, teksterne, grænserne for visning og prøveværdierne er denne arbejdsversion. Hverken grafisk udformning, læsealder, uafhængig historikerbedømmelse eller en færdig spilklient er godkendt hermed.
