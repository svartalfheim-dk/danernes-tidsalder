# Den første integration i Sydhavn

24. december 2026. [Opdraget](mandat.md) omfatter den spilbare milepæl. Journalen for M1a dækker to arbejdspakker i [motoren](../../spil/README.md). De er nu begge integreret og afventer formel vurdering. [Spilprøven](../../sydhavn/README.md) ligger i sin egen mappe og genbruger de to integrationer.

| Hændelser i den lokale journal | Udfald |
| --- | --- |
| 1–2 | Focus-forsøg `focus.1` blev afbrudt. Der blev ikke afleveret nogen kode. Grundlaget var uændret. |
| 3–6 | En lokal worker afleverede [træoverførsel](trae.md). Værten gennemgik kode og prøvesvar før integration. |
| 7–9 | Første aflevering af skovarbejde gav UNKNOWN i den eksterne prøve. Værten afviste den og rettede sin anvisning om varens navn. |
| 10–12 | Den rettede aflevering af [skovarbejde](arbejde.md) bestod. Værten kontrollerede den samlede filændring, gentog begge sæt prøver og integrerede koden. |

Den oprindelige Focus-rapport står på `reconcile`. Ud af en ramme på 320.000 tokens reserverede forsøget 80.000. Det faktiske forbrug og restbeløbet er ukendte. Ingen yderligere Focus-kørsel blev sat i gang. Journalens Focus-regnskab er bevaret lokalt uden nulstilling og kan ikke afstemmes automatisk med de efterfølgende lokale GDD-hændelser. Den almindelige lokale worker leverer ikke en separat tokenmåling til Focus.

[Startversionen](../../udvikling/m1/grundlag.json) og [den integrerede version](../../udvikling/m1/integreret.json) har samme filgrænse. Kun de to tilladte Rust-filer er ændret. Hændelse 12 har journalrevision `sha256:c0eb41c8f482da2e33c0d7c37e0ade5fddcf9deb1b4b0a66f36eed6d912f4fc4`. En distribueret kildekopi indeholder versionskontrol og gennemgange. Arbejdsmapper, værtsopsætning og privat journal bliver på udviklingsmaskinen.

Der er ingen samlet GDD-accept eller attestering af de 59 udledte kontrolkrav. De ti konkrete eksempler og prøven af det kørende spil har hver deres afgrænsning.
