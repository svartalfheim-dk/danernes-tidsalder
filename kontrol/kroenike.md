# Kontrol af Danernes Krønike

## Hvad blev ændret?

Den 24. december 2026 valgte Mikkel [Danernes Krønike](../kilder/kroenike/opdrag.md). Den [tidligere model](foer-kroenike/gdd.json) har revision `sha256:0744e8aeb198ff96ec46180c7ff7964784d1c5b0df7ee4a490684ef7300a18ef`. Den nye har `sha256:f271645d7a5b4cd172063227a7f6d607934358700d5699bf8efd08d81614abcc`.

[Krønikens GDD](../gdd/kroenike.json) tilføjer 35 noder og 92 forbindelser. De 35 er én komponent, ét emnefællesskab, én lokal samling af fund, seks handlinger, seks bindende regler og 20 scenarier. GDD 2.4.0 fandt ingen ændrede eller fjernede noder eller forbindelser i sammenligningen. De nye handlinger læser de relevante resultater fra kampen. Ingen kampregel afhænger af bogen.

De 111 kamprelaterede handlinger har stadig 353 faste svar. De seks nye klienthandlinger har 64 særskilte svar. Henvisningskontrollen er fortsat separat. Den nye model har 119 kontrolplaner og to beslutningsposter. Ældre planer har fået nye id'er med endelsen `-kroenike`, inklusive `check.levy-v1-bevy-kroenike` og `check.bevy-core-v1-kroenike`. Motorvalget er videreført under `decision.platform-bevy-kroenike`. Navnet og funktionen er knyttet til `question.chronicle` gennem `decision.chronicle-v1`. [Arkivet](foer-kroenike/records.json) beholder de oprindelige poster. Ingen tidligere prøvekørsler er ført frem som nye beviser.

## Hvad bliver afprøvet?

| Handling | Svar | Eksempel på en fejl der skal opdages |
| --- | ---: | --- |
| [Før kampstart](../gdd-graph.md#gdd-node-action.chronicle-frame) | 5 | Når forslag er slået fra, forsvinder advarslen om Christian 4. i 1534. |
| [Opdag et opslag](../gdd-graph.md#gdd-node-action.chronicle-discover) | 34 | En skjult betaling røber, at modstanderen har passeret Helsingør. |
| [Find et emne](../gdd-graph.md#gdd-node-action.chronicle-index) | 9 | Et bygningsopslag dukker op blandt skibsreparationer. |
| [Læs og prøv selv](../gdd-graph.md#gdd-node-action.chronicle-read) | 4 | En genåbning viser automatisk facit. |
| [Se kilden](../gdd-graph.md#gdd-node-action.chronicle-source) | 5 | En artikel åbnes uden at spilleren har valgt den. |
| [Sammenlign efter kampen](../gdd-graph.md#gdd-node-action.chronicle-report) | 7 | Historien om Aalborg ændres, når Clement vinder. |

## Lokal efterprøvning

```sh
gdd diff kontrol/foer-kroenike/gdd.json gdd.json --format json
gdd validate gdd.json --profile model
gdd validate gdd.json --profile readiness --scope component.chronicle
gdd pdd gdd.json --scope component.chronicle --format text
python3 -m pdd.kontrol
python3 -m pdd.kontrol --kroenike
python3 -m pdd.kroenike
python3 -m unittest discover -s tests -v
python3 -m pdd.bevyproeve
```

- **Model og planer.** Modellen og den afgrænsede kontrol af Krøniken bestod. Uden afgrænsning er den tidligere beslutning om første spillerhandling stadig åben som `question.first-action`. GDD viser implementering og betroet evidens som `UNKNOWN` for Krøniken.
- **Regler.** Den [lokale reference](../pdd/kroenike.py) gav 64 af 64 forventede svar. De 35 projekttests bestod. [Krønikens fem tests](../tests/test_kroenike.py) omfatter 24 hændelser med hver 32 kombinationer af syn, egen virkning, succes, aktiv kamp og tilbud samt gentagelse. Sammenligneren afviste seks særskilt ødelagte svar. Reglen om genåbning og identisk verden kræver også en klientprøve.
- **Simulation.** Den afgrænsede Rust- og Bevy-prøve i Helsingør bestod med 32 af 353 kampeksempler og tre slutstillinger i hver sin dobbelte rækkefølge. De øvrige 321 blev ikke afviklet. Denne prøve omfatter ikke bogen.
- **Indhold.** Der er 24 nye opslag, 12 tidligere opgaver og 18 stednavne. De seks nye kapitler bruger 81 forskellige eksterne webadresser, hvoraf 18 også optræder i de tidligere historienoter. Der er 115 forskellige adresser på tværs af de to samlinger. Ved optælling ses bort fra sideankre i samme dokument. Adresser er ikke det samme som uafhængige kilder.

## Manglende afprøvning

En færdig klient skal stadig bevise, at den faktisk filtrerer oplysninger før opslag, lukker og genåbner svar korrekt, ikke sender netkald af sig selv og giver samme spiltilstand med og uden læsning. Et korrekt svar på et allerede filtreret input beviser ikke, at integrationen leverer det rigtige input.

Brug [den historiske gennemgang](historie.md#sådan-efterprøves-det) før offentlig formidling. Afprøv derefter et nyt eksempel uden facit. Kan spilleren skelne en kogges mulige lasteevne fra dens sidste last og genkende samme forskel mellem lovens krav og den faktiske opkrævning? Notér begrundelsen. Faglig gennemgang og læringsudbytte hos spillere er ikke dokumenteret endnu.
