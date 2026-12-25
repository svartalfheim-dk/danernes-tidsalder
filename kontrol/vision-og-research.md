# Kontrol af vision og research

Den 24. december 2026 blev [OpenWiki](../openwiki/quickstart.md), [grafen](../gdd-graph.md) og [kontrolplanerne](../records.json) gennemgået i samme projektmappe. Otte automatiske dokumentationsprøver bestod. Spilreglerne er forslag, og deres virkning i et kørende spil mangler stadig at blive prøvet.

## Hvad er efterprøvet?

| Område | Kontrol og resultat |
| --- | --- |
| [Hele oplægget](../openwiki/spil/vision.md) | Samme ord, tal, tegn, emoji og rækkefølge som i [kildeteksten](../kilder/danmarks-herredoemme.md). Sammenligningen ser bort fra mellemrum, tabelopsætning og overskrifternes Markdown-markering. De fem versionsbundne kilder i GDD stemmer med de registrerede SHA-256-værdier. |
| OpenWiki | Opdatering på dansk gennemført. Der er 12 emnesider med 97 kildebelagte udsagn. Søgning og efterfølgende læsning af de relevante afsnit lykkedes for *brunsviger*, *Knowledge*, *Forskningskø*, *Øresundstolden* og *Jomsviking*. |
| [Spilmekanikker](../openwiki/research/mekanikker.md) | Nr. 1–137 står i samme rækkefølge og med samme indhold som i [kildenoten](../kilder/research/aoe2.md). Hver række har fire udfyldte kolonner. De sidste ni er strategier. |
| [Teknologier](../openwiki/research/teknologier.md) | 87 fælles og regionale poster samt 112 særvalg giver 199 forskellige teknologier. 120 målenheder har 109 forskellige udløsere. To af dem findes også blandt de 199. |
| [Danerne og vikingerne](../openwiki/research/danerne.md) | De 207 danske opslag er kontrolleret mod registrene, herunder alle 120 par af målenhed og teknologi. Under gennemgangen blev hver af de 56 profilers tilgængelige teknologier og opgraderede enheder sammenholdt med hoveddatasættet. [Metode og forbehold](../kilder/research/norden.md#sådan-kan-optællingen-efterprøves). |
| GDD | Modellen består syv kontroller. [Grafvisningen](../graph.gddview) består otte. GDD kan følge alle 105 henvisninger fra grafen og 53 fra wikien. De 158 forbindelser er løbende opslagslinks med status `unpinned`. |
| Modprøve | Opslaget på projektnavnet lykkes. En manglende overskrift i en isoleret kopi giver som forventet `broken` og afslutningskode 1. |
| PDD | Alle 23 spilhandlinger har en kilde, en regel, et normalt scenarie, en modprøve og en versionsbundet kontrolplan. Dertil kommer én regel med to scenarier om opslag i wikien. Ingen af de 24 handlinger mangler en plan. |

## Hvad mangler der belæg for?

Validering med profilen `records` giver syv beståede strukturkontroller og 24 gange `UNKNOWN` for implementeringen. Kontrolplanerne har ingen registreret kørsel, der kan dokumentere, at et spil efterlever dem. De lokale prøver af dokumenterne ændrer ikke den status.

Af de 23 spilhandlinger får 22 `PASS` for specifikationens parathed ved enkeltvis opslag i PDD. [Første ordre](../openwiki/spil/prototype.md#første-ordre) får `FAIL`, fordi [spørgsmålet om den første spillerhandling](../openwiki/projekt/beslutninger.md#første-spillerhandling) stadig er åbent. De øvrige ti [åbne valg](../openwiki/projekt/beslutninger.md#andre-åbne-valg) gælder godkendelse af forslag. Eksempeltal og scenarier kan ændres.

[Kodeundersøgelsen](../openwiki/research/kildekode.md) bygger på læsning af konkrete filversioner. Ingen af de tre spilmotorer er afviklet. [Afgrænsningen](../openwiki/research/mekanikker.md#hvad-dækker-undersøgelsen) beskriver udgaver, fravalget af en komplet gennemgang af særscenarier og begrænset adgang til Fandom. De lokale tests henter ingen eksterne filer og validerer hverken kildernes udlægning eller fremtidige opdateringer af spillet.

## Tillæg om Civilization

Senere den 24. december blev [Civilization og rigets udvikling](../openwiki/research/civilization.md) tilføjet sammen med [kildenoten](../kilder/research/civilization.md). Efter tillægget har wikien 13 emnesider og 108 kildebelagte udsagn. Søgning på *Unciv* og læsning af det fundne afsnit gav den undersøgte version 5.0.9 og forklaringen på flådens vægt i beregningen. Fire kildefiler blev læst i en bestemt revision. Hverken Unciv eller Civilization blev afviklet.

De otte lokale tests og valideringen af model, grafvisning og henvisninger bestod igen. Tillægget beskriver en supplerende reference og et muligt forsøg ved Storebælt. Det knytter sig til [det åbne spørgsmål om viden og magt](../gdd-graph.md#gdd-question-question.progression). Modelversionen og de planlagte spilregler er uændrede.

## Gentag kontrollen

Kør i projektmappen.

```sh
python3 -m unittest discover -s tests -v
gdd validate gdd.json --profile model
gdd validate gdd.json --profile visualization --view graph.gddview
gdd wiki gdd.json --check --format text
gdd pdd gdd.json --scope action.levy --format text
gdd pdd gdd.json --scope action.first-action --format text
```

[Projektstarten](2026-12-24.md) har sin egen [arkiverede model](projektstart/gdd.json). Den aktuelle modelversion er `sha256:1843c09bf0209e041ce777a1e19580f18bce5b3d9c4aa401d599841711085b13`. Originaltekstens SHA-256 er `60713603931b78057719eb94a918211c3474f57e1c00616e2d64d74b1fdf8651`.
