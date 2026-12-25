# Spilkontrol for M7 · Felttoget om Fyn

Udført 25. december 2026. [Mål før kode](../riget/maal-m7.md) · [GDD 2.5.0 og PDD](../udvikling/m7/README.md) · [Spillervejledning og gentagelse](../riget/felttoget-om-fyn.md)

Spilfilen `Danernes-Tidsalder.html` fylder 27.539.274 byte. SHA-256 er `1f881fe1a95cbce58c2cadc34331865bd946342966ea17b99edc64359d9264b2`. Gemmeformatet er `DT-47df97887cfb89db-M7-1`. Én gemning rummer version, forløbet tid og accepterede ordrer med tidspunkt.

## Gennemspilning

[Rust-prøven](../riget/src/vad/felttog/tests.rs) og [browserprøven](../riget/tests/fyn.cjs) spillede samme rute med to ekstra øksekrigere før hver afgang. De fire oprindelige soldater og seks nye giver ti i alt. Efter tre slag var tre faldet, syv var i live og lageret var **14 træ, 2 mad og 8 sten**.

| Mål | Rejse bestilt | Slag åbnet og hæren sendt mod torvet | Stadig fremmed ved 44 s | By under egen fane |
| --- | --- | --- | --- | --- |
| Middelfart | 00:20 | 00:36 | 01:42 | 01:43 |
| Odense | 02:03 | 02:15 | 03:23 | 03:24 |
| Nyborg | 03:44 | 03:56 | 05:02 | 05:03 |

Hvervning koster 2 træ og 6 mad pr. øksekriger. I Fredericia tog det 10 sekunder og 10 træ at bygge én ekstra færge før de seks sekunders sejlads. Første angreb trak 4 mad. Ordren til torvet med bæreren trak intet yderligere. Vareforbruget omfatter også høst og forsørgelse på de tidspunkter, hvor landsbyen arbejder.

## Bredformat

Playwright brugte synlige knapper og pegede på slagmarken. Browserens ur styrede tiden, og prøven aflæste spilvisningen. Eksterne HTTP-kald var blokeret. Hver af de fire rækker blev gennemført i **Chromium 151.0.7922.34, Firefox 153.0 og WebKit 26.0**. Tallene er forløbet spilletid fra kampagnens start. Sejr og tab er to forskellige gennemspilninger.

| Visning | Inddata | Genoptagelse på sejrsruten | Sejr | Tilbagetog, derpå nederlag |
| --- | --- | --- | --- | --- |
| 1440 × 900 | Mus | 00:33, 00:50, 01:43 | 05:03 | 00:31, 02:33 |
| 1024 × 768 | Simuleret berøring | 00:33, 00:50, 01:43 | 05:03 | 00:31, 02:33 |
| 844 × 390 | Simuleret berøring | 00:33, 00:50, 01:43 | 05:03 | 00:31, 02:33 |
| 568 × 320 | Simuleret berøring | 00:33, 00:50, 01:43 | 05:03 | 00:31, 02:33 |

Ved 568 × 320 blev et tårn også påbegyndt i landsbyen, færdigbygget mens kortet var åbent og bemandet ved tilbagekomst. Hæren på kortet faldt fra fire til tre. En ekstra prøve i Chromium ved 844 × 390 åbnede filen `M7-Nyborg.json` fra startmenuen. Med almindeligt browserur, **Tag Nyborg** i pause og derefter 8× gav den samme sejr ved 05:03 og samme slutlager. Der er ikke udført målinger på fysiske telefoner eller tablets.

## Modprøver

- **Afvist afgang.** En rejse under uddannelse viste årsagen og bevarede hele korttilstanden. Rust afviste også en umulig landrute over åbent vand, et ukendt mål og ordrer fra det forkerte udsnit.
- **Ingen dobbelt afregning.** Genoptagelse under sejlads, på slagmarken og på beretningen bevarede henholdsvis rejsen, kampen og resultatet. Rust sammenlignede den genindlæste kamp sekund for sekund med det fortsatte spil i hvert slag. En ekstra kvittering gav ingen ændring.
- **Tilbagetog.** En ordre til Nyborg fra start stoppede ved Middelfart. Tilbagetog efter skade på værnet gav ingen by. De tre færger kom hjem. Skaden og lageret holdt. Et nyt angreb trak 4 mad. Efter at soldaterne blev sendt bort fra langhuset, faldt huset ved 02:33. Kortet viste ingen sejr.
- **Byens ejendele.** Rust gennemførte et slag med en tårnvagt hjemme. Ved retur fra den erobrede by var tårn, vagt og lokale reserver bevaret. Fem skift mellem landsby og kort gav ingen ekstra høst.
- **Tid.** Pause, åben beretning og højformat standsede uret. Rust prøvede også isvejen, 600 sekunders forsvar uden erobring og udløb af hele spiltimen både i fred og midt i et slag. Kun lokalt tidsudløb tillod en ny afgang.
- **Filer.** En ændret version i Chromium bevarede det åbne slag. Rust afviste også en ugyldig ordrelog og en overskredet tidsgrænse. Syv eksempelfiler fra M3–M6 samt `M7-Felttog.json` og `M7-Nyborg.json` blev genåbnet i Chromium ved de lagrede tider.

## Øvrige kontroller og grænser

Alle **52 Rust-prøver** i pakken danmarkskort bestod, heraf syv for M7. Rustfmt og Clippy med advarsler som fejl bestod. I Chromium bestod de seks eksisterende browsersuiter for Sydhavn, Helsingør, Danmarkskortet, Viden og magt, Kampen om kronen og Slaget ved vadet. De dækker blandt andet alle 18 byer i Saml Danmark og de tre sejrsveje i M5.

Alle 48 Python-prøver bestod. `pdd.kontrol` fandt den forventede regelversion og 353 eksempler. Grafikprøven kontrollerede 210 motivfamilier og 117 handlinger. Krønikens lokale reference matchede 64 af 64 svar. `python3 -m pdd.bevyproeve` gennemførte 32 af 353 eksempler. De øvrige 321 blev ikke kørt i den prøve. Modprøven med told til forkert ejer blev genkendt.

GDD 2.5.0 kontrollerede model, parathed for opgaven, grafvisning, navigation og arbejdsplan. De lokale prøver dækker én kampagne og udvalgte forløb. Der udestår prøver blandt de 72 kontrolforpligtelser. De lokale resultater er ikke bogført som formel evidens i GDD. Der er ingen påstand om færdig balance, alle ruter i M7 eller en historisk rekonstruktion.
