# Spilkontrol for M8 · Striden om Lillebælt

25. december 2026 · [Mål før kode](../riget/maal-m8.md) · [GDD 2.5.0 og PDD](../udvikling/m8/README.md) · [Spillervejledning og gentagelse](../riget/striden-om-lillebaelt.md)

`Danernes-Tidsalder.html` fylder 27.596.189 byte. SHA-256 er `81016d75e26e9f83d74cb4ebb6442f899c8268be90a8c381bb8f15571900f7da`. Gemmeversionen er `DT-47df97887cfb89db-M8-1`.

## To udfald fra samme start

[Rust-prøverne](../riget/src/vad/felttog/rivaler/tests.rs) og [browserprøven](../riget/tests/rivaler.cjs) begynder i Fredericia. Tiderne er målte **spilsekunder** i de beskrevne gennemspilninger. De er ikke faste angrebstidspunkter.

| Sekund | Når spilleren lader Asger og Sigrid angribe |
| --- | --- |
| 20 | Begge rivaler har en ufærdig vagtstue, ingen soldater og 8 træ, 36 mad og 4 sten hver. |
| 80 | Begge har tre gårde, vagtstue og fire uddannede soldater. Asger har 18 træ, 22 mad og 4 sten. Spilleren har fortsat fire soldater. |
| 81–117 | Varslet udpeger Kolding. Asger sender fire soldater og betaler 4 mad. Soldaternes id'er i slaget svarer til dem i Jelling. Den uflyttede hær bliver i Fredericia. |
| 191–192 | Kolding er stadig spillerens ved 44 sekunder med fjendtligt overtal. Næste sekund får Asger byen, og de overlevende bliver dens vagter. |
| 221–291 | Efter kvittering truer Sigrid Fredericia. Hun bruger 40 træ på fire færger, betaler 4 mad ved afgang og landsætter fem soldater. |
| 366 | Fredericia falder. Nederlaget er endeligt. Nye ordrer og længere ventetid ændrer intet. |

**Generobring fra samme tab** blev prøvet ved at hente beretningen fra sekund 192, kvittere, uddanne to øksekrigere og marchere til Kolding. Slaget begynder ved 224. Efter 44 sekunders nyt overtal ved 289 holder Asger stadig byen. Ved 290 skifter fanen tilbage.

| Sekund | Når spilleren angriber først |
| --- | --- |
| 0–36 | To ekstra øksekrigere, én ny færge og en rejse til Middelfart. |
| 102 | Sigrids base falder. De færdige gårde følger med og en ufærdig gård udgår. Sigrid kan ikke mobilisere igen. |
| 120–162 | Hæren er nået til Kolding, før Asger angriber. Seks soldater modtager ordren om at forsvare torvet. |
| 187 | Angrebet er afværget. Kolding er stadig spillerens. |
| 219–288 | Efter endnu to øksekrigere går hæren mod Jelling. Ved 287 mangler ét sekund. Ved 288 er alle fire mål taget. Fire soldater overlever, og der er 18 træ, 16 mad og 8 sten tilbage. |

## Modprøver

- Ved sekund 24 træffer høvdingen ingen ny beslutning. Ved 25 får en bonde ordre til at hugge træ. Uden mad til march eller træ til de krævede færger sendes ingen hær. Ændringer i spillerens skjulte hær og lager ændrede ikke rivalernes offentlige plan.
- En ugyldig ordre til en rivals soldat og et modangreb under varslet ændrede ikke ordrebogen. En forstærkning fra Fredericia ved 93 nåede frem ved 105. Ét sekund senere blev samme ordre afvist uden betaling.
- Markeringen af proviantbæreren var kun til stede, når soldaten var synlig og bar mad. Uden bærer eller proviant faldt byen ikke. Tre mod tre efter kamp nulstillede uret. I denne isolerede prøve var næste træffer udsat, så styrkerne stadig var lige ved optællingen.
- En særskilt opstilling med Asgers besættelse af en allerede besejret rivals base bevarede Asgers vagter ved næste angreb og tilbagetog.
- En genafspilning genskabte de to rivalers landsbyer, kort, forsyninger og det synlige spil. I browseren blev kampen gemt ved 161, spillet til 166, genindlæst og spillet frem til præcis samme tilstand. Beretningen og Sigrids igangværende sejlads blev også genindlæst.

## Bredformat og betjening

| Browsermotor | 1440 × 900, mus | 1024 × 768, berøring | 844 × 390, berøring | 568 × 320, berøring |
| --- | --- | --- | --- | --- |
| Chromium 151.0.7922.34 | Bestået | Bestået | Bestået | Bestået |
| Firefox 153.0 | Bestået | Bestået | Bestået | Bestået |
| WebKit 26.0 | Bestået | Bestået | Bestået | Bestået |

Ved hver størrelse blev både sejr, nederlag, generobring og genoptagelse gennemført med Playwright og styret browserur. Højformat viste drejebesked og standsede tiden. Én fælles kørsel blev afbrudt før sidste WebKit-prøve. Den mindste visning bestod ved en separat gentagelse. Det er simulerede skærme og berøring på Linux. Fysisk telefon, tablet, batteriforbrug og ydelse på enhederne er uprøvet.

I en ekstra Chromium-prøve med rigtigt ur blev forsvaret genoptaget fra sekund 162 ved 844 × 390 og 8× tempo. Kampen endte ved sekund 187 efter ca. 3,3 sekunder. Alle tolv medfølgende spilfiler fra M3–M8 blev åbnet lokalt og sammenholdt med det gemte tidspunkt. Spillervejledningens defensive åbning med to nye soldater afværgede Asgers første angreb ved 142. Fortsættelse fra hovedmenuen bevarede tilstanden. En fil med en ukendt M8-version blev afvist uden at ændre det aktive spil.

## Øvrige kontroller og grænser

- 60 Rust-prøver i `riget` bestod, heraf otte for M8. Formatering og Clippy med advarsler som fejl bestod. De eksisterende browserprøver fra M1 til M7 blev gentaget i Chromium.
- 48 Python-prøver bestod. PDD kontrollerede regelbindingen med 353 eksempler. Grafikprøven gennemgik 210 motivfamilier og 117 handlinger. Krøniken fik 64 af 64 lokale referencesvar. Bevy-prøven afprøvede 32 af 353 eksempler i to oprettelsesordener og afslørede den indlagte fejltildeling af told.
- GDD 2.5.0 godkendte model, parathed, grafvisning, navigation og arbejdsplan. De 74 krav i planen er ikke alle afprøvet. Krævede kontroller og formel evidens er `UNKNOWN`. De lokale resultater er afgrænset til de beskrevne forløb.
- Denne udgave har to fiktive rivaler, fælles terræn, én produktiv hjemby pr. rival og ét taktisk slag ad gangen. Prøverne dokumenterer hverken alle mulige ruter, langvarig spilbalance, netspil eller en historisk rekonstruktion.
