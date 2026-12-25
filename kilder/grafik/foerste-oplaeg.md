# Danernes Tidsalder · Fra skov til skib

**Forslag til grafik og arbejdsform · 24. december 2026**

Byg et lille udsnit af Sydhavn, hvor man kan følge en bonde, genkende en færdig havn og se, hvornår en færge kan bruges. Gem alle de dele, der kan genbruges på resten af Danmarkskortet. Lad den første prøve afgøre, hvor detaljerede de skal være.

![Træ, mad, sten, sølv, sild og øl](DT-Ressourcer.png)

## En stil man kan spille med

Mit forslag er et fast skråt kamera, varme jordfarver og dæmpet blågrønt vand. Giv landsbyboeren en stor, genkendelig værktøjsform, og lad gårdenes tage og skibenes skrog skille sig ud mod terrænet. Reservér de kraftigste farver til vigtige beskeder og ejerskab. Brug også et tegn for hver ejer. Når man zoomer ud, skal man stadig kunne kende en venlig færge fra et fjendtligt vagtskib.

Brug detaljer tæt på. En spiller, der åbner **Danernes Krønike**, kan få glæde af at se skibets nagler og byggemåde. På kortet er det vigtigere at kunne kende formålet med skibet. Markér, hvilke dele af en gengivelse der bygger på fund, og hvilke der er valgt af tegneren. I projektet findes eksemplerne i `kilder/kroenike/byggeri.md` og `kilder/kroenike/soefart.md`.

Broen og symbolerne her er originale stilforslag. Mønten forestiller spillets sølv, og kornet står for hele madlageret. Broens dimensioner, beslag og tovværk er frie valg til en grafikprøve. De er ikke historiske kilder.

## Den første anløbsbro

| Direkte fra SolidCraft | Samme geometri i Blender |
| --- | --- |
| ![SolidCrafts visning af modellen](DT-SolidCraft.png) | ![Gennemsigtig gengivelse til et spil](DT-Anloebsbro.png) |

1. **SolidCraft 0.68.0** er brugt til al 3D-modellering, måling og eksport. Den redigerbare fil er `Anloebsbro.sc`. GLB-eksporten har navngivne dele og grundfarver. [SolidCrafts beskrivelse af GLB](https://docs.solidcraft.io/guide/files.html) forklarer også skiftet fra millimeter til meter og fra Z op til Y op.
2. **Blender 4.0.2** indlæste GLB-filen. Den separate gengivelse bruger lys, ortografisk kamera og en træoverflade med mørkere pælefødder. Kameraet er drejet 45° om lodret og hævet 30° over horisonten, så et vandret kvadrat fremstår som en rombe i forholdet 2 til 1. Det er en vinkel til afprøvning. [Blenders glTF-vejledning](https://docs.blender.org/manual/en/latest/addons/scene_gltf2.html) og [vejledning om billedsekvenser](https://docs.blender.org/manual/en/latest/render/output/animation.html) beskriver udvekslingen.
3. **Rust og Bevy** skal afprøves med præcis det samme motiv som billede og som model. [Bevys eksempel på kamerazoom](https://bevy.org/examples/camera/projection-zoom/) viser et ortografisk kamera og en GLB-scene. [Eksemplet med et billedark](https://bevy.org/examples/2d-rendering/sprite-sheet/) viser en anden mulighed for at afspille animationer.

**Kontrol af geometrien** · 2.368 × 3.000 × 1.280 mm. Fire pæle, fire bærende bjælker, ti planker, 20 træpropper og otte stiliserede tovvindinger giver 46 dele. Dækket ligger i 830 mm højde med 22 mm mellem plankerne. SolidCraft målte alle 46 lukkede dele og fandt ingen rumlige overlap eller uafklarede par. Modellen blev genberegnet med største pælehøjde 1.240, 1.280 og 1.320 mm. Der er ingen fysisk prøve eller beregning af bæreevne. I spillet repræsenterer broen et stykke af havnen og giver ingen selvstændig kapacitet.

**Hvad måler filerne?** · Broens GLB fylder 4.365.116 byte. PNG-udgaven i 256 × 192 fylder 60.885 byte og viser kun én vinkel. De to filer har forskelligt indhold. Filstørrelser kan ikke afgøre hastighed, hukommelsesforbrug eller kvalitet ved zoom. Prøv begge i samme Bevy-scene, før vi standardiserer. Bevar GLB til nye kameravinkler og .sc til ændringer af geometrien.

## Hvilke af Storytolds værktøjer skal vi bruge?

Jeg gennemgik [Storytolds offentlige projektliste](https://github.com/orgs/storytold/repositories) og udvalgte værktøjerne efter det arbejde, de skal udføre. De to første nedenfor er afprøvet lokalt. De øvrige er vurderet ud fra projekternes dokumentation og udvalgte kildefiler.

| Værktøj | Konkret brug hos os | Min prioritering |
| --- | --- | --- |
| [VectorCraft](https://github.com/storytold/vectorcraft) | Tegn ressourceikoner, ordrer, skjolde og kortsignaturer. Gem vektorerne og eksportér PNG i aftalte størrelser. | Brug nu. |
| [FigCraft](https://github.com/storytold/figcraft) | Afprøv lagerlinjen, minikort, ordrepanelet og Krøniken med dansk tekst. Selve betjeningen bygges i Bevy. | Brug nu til skitser. |
| [MaterialCraft](https://github.com/storytold/materialcraft) | Lav varianter af egetræ, strå, granit og tegl, som kan gentages på flere bygninger. Kan sende materialer videre i formatet .mcmat. | Prøv én familie af materialer ad gangen. |
| [TextureCraft](https://github.com/storytold/texturecraft) | Læg materialet på en GLB-model, og mal slid og fugt. Kan danne UV-koordinater, hvis de mangler. Se efter, at årene følger plankerne, og gem en prøve med de færdige teksturer. | Afprøv sammen med MaterialCraft på broen. |
| [ArtCraft](https://github.com/storytold/artcraft) og [PhotoCraft](https://github.com/storytold/photocraft) | Skitsér farver og komposition til kampagnebilleder. Bearbejd portrætter, kortillustrationer og baggrunde. | Tag dem ind, når vi har et billedbehov. |
| [AniCraft](https://github.com/storytold/anicraft) og [EffectCraft](https://github.com/storytold/effectcraft) | Afprøv røg, bølgeskvulp og små signaler. AniCraft kan eksportere billedark og beskriver selv sin status som tidlig alfa. | Små forsøg først. |
| [craft-libs](https://github.com/storytold/craft-libs) | Undersøg Rust-bibliotekerne til et eventuelt byggeværktøj, hvis der opstår et konkret behov for eksempelvis kontrol af modeller. | Hold redigeringsværktøjer uden for spillets kerne. |

[Storytolds bevy-mocap](https://github.com/storytold/bevy-mocap) retter sig mod ansigtsbevægelser. [Projektfilen](https://github.com/storytold/bevy-mocap/blob/main/Cargo.toml) angiver Bevy 0.12. Vores afgrænsede motorprøve bruger Bevy ECS 0.20.1. En bonde, der går, står og hugger, vil give os en mere relevant første animationsprøve.

## Prøven på 64 sekunder

Forløbet følger projektets `kontrol/spilleregler-1.md` og `regler/spilleregler.md`. Det er et konkret testforløb, hvor timing og ressourcer allerede er beskrevet. Grafikken må ikke ændre dem.

| Sekund | Hvad skal være synligt? | Hvilken fejl skal vi kunne opdage? |
| ---: | --- | --- |
| 0 | Ét langhus, fire bønder, skov, kyst og ledig havnegrund. Vælg en bonde. Giv ordren »Henter træ«. Lageret viser 3 træ og 12 mad. | Der må ikke stå en brugbar havn fra start. |
| 4–9 | Bonden når træet ved 4 og arbejder i fem sekunder. Først ved 9 går træ fra 3 til 5. | Et øksehug i animationen må ikke give ekstra træ. |
| 28–29 | Et for tidligt byggeforsøg afvises. Ved 29 kan den anden bonde begynde. Vis træpæle og et ufærdigt dæk. Lageret falder fra 13 til 1. | Et afslag må hverken koste træ eller efterlade en byggeplads. |
| 41 | Vis den færdige havn, og gør skibsordrerne tilgængelige. | Havnen må ikke virke før byggeriet er færdigt. |
| 53–54 | Ved 53 er der 9 træ. Ved 54 er der 11. En færge til 10 træ kan nu bestilles. | En afvist ordre må ikke efterlade en færge i køen. |
| 64 | Den færdige færge ligger klar ved broen. Skoven har 40 træ tilbage. | Først nu kan spilleren bruge færgen. |

**Første grafikpakke** · Én bonde med hvile, gang, hug og byggeri. Ét langhus. En gruppe løvtræer. Kyst, vand, sti, havnegrund, bro under opførelse, færdig havn og færge. Hertil markering, ordrevisning og de seks ikoner. Figurer kan først afprøves i otte retninger. Giv hver bevægelse et fast punkt ved fødderne og brug vandlinjen til skibe. Den medfølgende prøve dækker broen og ikonerne.

**Sådan vælger vi mellem billeder og 3D** · Gentag samme forløb med zoom 0,5, 1 og 3 på samme maskine. Sammenlign billedtid, videohukommelse og indlæsning. Afprøv også en fyldt havn. Lad en bonde gå foran og bag bygningen. Kontrollér klik, overlap, skygger og om man kan se, at byggeriet er færdigt. Gentag simulationen uden grafik og sammenhold de samme afsluttede sekunder. Tegn ingen bølge, skygge eller røg, der afslører en skjult fjende.

**Genbrug på tværs af aldre** · Bevar et stabilt sted til valg og ordrer. Skift grafikken efter tid, sted og funktion. Et nyt tag, en anden kaj eller et senere tårn skal kunne udskiftes uden at tegne hele byen om. Registrér ophav, tilladelse til brug, kilde, historisk forbehold, målestok, ankerpunkt og version for hvert motiv.

## Hvad prøven viser

SVG-filerne er tegnet til denne prøve. VectorCraft 0.22.0 og FigCraft 0.15.1 kunne begge læse dem og genåbne arbejdsfilerne. Ikoner og billedark er kontrolleret i 32, 64 og 128 pixels. Der er mindst to gennemsigtige pixels til kanten ved 32 pixels. I den afprøvede FigCraft-version gav almindelig konvertering en hvid baggrund. Eksport af selve rammen bevarede gennemsigtigheden.

Broen blev renderet to gange i Blender. De afkodede billedpunkter var ens i alle tre størrelser. Der er endnu ikke målt på en Bevy-klient, afprøvet en fuld materialearbejdsgang eller gennemført en brugertest. Oplægget ændrer ingen aftalte spilleregler.
