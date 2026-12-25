# M8.5 – Et levende Danmark

Mikkel bestilte den 25. december 2026 næste spilbare udgave, rettelserne fra M8-gennemgangen og en Audio Bible med animationer og lyddesign. Udgangspunktet er Git `8990970`. [Ordren](../udvikling/m85/ordre.json) samler 46 handlinger under GDD 2.5.0. [Regelbogens](../regler/spilleregler.md) kapitel 01–06, 08, 10 og 14–16, [handlingerne](../regler/handlinger.md), [motorreglen](../regler/rust-og-bevy.md), [Art Bible](../regler/art-bible.md) og [PDD](../pdd/README.md) gælder. Bevar grundmodellens version og alle gamle logforløb. Bind lydkravene som et tillæg i en særskilt afledt graf.

## Prøver fastlagt før kodeændring

| Regel eller handling | Forventet forløb | Modprøve |
| --- | --- | --- |
| upkeep, harvest, load, voyage, train, transfer | Én mad pr. påbegyndt gruppe på fire levende personer i hvert rige efter arbejde hvert hele minut. 4 + 4 bønder og 4 soldater uden høst giver 48 → 45 ved sekund 60. Samme princip for rivaler og tidligere felttog. | M8 gav 46 hjemme og 48 ved afgang sekund 59. Prøv også netop ankommet, skib, værft, lokal vagt, udsendte styrker, madmangel. Tæl aldrig en kopi på kortet, skibet selv eller en betalt kø. |
| session, commands, order, queue | Planer beholder rækkefølge og mål. Først når tiden sættes i gang igen, afgør motoren om de kan udføres. Første øksekriger tager 36/48/8 til 34/42/8 og starter på 10 s. | Pause, gentegning og sletning må hverken koste noget, starte køen eller skrive en udført ordre. En senere afvisning trækker intet. |
| replay, damage, sight, visibility | En ny synlig træffer kan udløse én bevægelse og ét anslag. Gendan Kolding sekund 179 med samme liv og samme log. | Ingen ny pil eller lyd ved indlæsning, valg, panorering eller fortsættelse i samme sekund. En skjult kilde eller destination giver ingen virkning. |
| art-motion, art-sight, camera, gather, guard, alerts | Vis bonde, øksekriger og bueskytte med arbejdsstilling, gang, hvile, slag, reaktion og ophør. Vis offentligt varsel, vand og sejlads. Brug [Audio Bible](../regler/audio-bible.md). | Afbryd arbejde, spring et billede over, skift udsnit, sæt på pause, sluk lyd og bevægelse. Spil samme log ved flere billedhastigheder. Samme varer, tab, resultat og mulighed for modtræk. |
| campaign, mission, result, ai-plan, ai-order | Vind og tab i Lillebælt, fortsæt gemte spil. Efterprøv betjening i bredformat med mus og simuleret berøring på tre enhedsstørrelser. | Afvis ukendt version og ugyldige ordrer. Portræt må ikke starte tiden. Gentag M1–M8. |

Målet er Lillebælt på det nuværende kort. M9, netspil, nye rivaler, egentlig musik, endelig grafik for alle 210 motivfamilier og fuld godkendelse af alle spilformer ligger udenfor. Uafklarede produktvalg og den menneskelige forståelsesprøve forbliver åbne.
