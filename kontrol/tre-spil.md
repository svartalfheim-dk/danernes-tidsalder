# Kontrol af de tre kortlægninger

24. december 2026. [Det samlede oplæg](../openwiki/spil/tre-spil.md) er et designforslag. Dette er en opfølgning på [den tidligere gennemgang](vision-og-research.md). OpenWiki har efter opdateringen 18 emnesider. De fem nye sider kan nås fra [forsiden](../openwiki/quickstart.md).

## Hvad blev kontrolleret?

| Område | Resultat |
| --- | --- |
| [Age of Empires II](../openwiki/research/mekanikker.md), [Civilization](../openwiki/research/civilization-mekanikker.md) og [Rise of Nations](../openwiki/research/rise-of-nations.md) | 137, 224 og 170 nummererede opslag. Alle 531 rækker svarer til kildenoterne. De omfatter også strategier og betjening. Samme princip kan optræde i flere spil. |
| [Gennembrud i VI](../openwiki/research/civilization-fremskridt.md) | 138 forskellige opslag i Civilopedia fordelt på 77 teknologier og 61 samfundsemner. 73 og 53 har en angivet genvej. Optællingerne stemmer pr. epoke og analysegruppe. |
| [Udvikling i Rise of Nations](../openwiki/research/rise-of-nations-fremskridt.md) | Otte tidsaldre, 28 navngivne almindelige trin, fire slutteknologier, seks styreformer og 24 nationsprofiler. De seks styreformer gælder udvidelsen. |
| [Sammenligning](../openwiki/spil/tre-spil.md#hvad-skal-vi-tage-med-fra-hvert-spil) | Hver af de 14 rækker har henvisninger til alle tre spil. Hvert nummer findes faktisk under den overskrift, som linket fører til. Samme kontrol er kørt på kildenote og wiki. |
| [Forslag til spillet](../openwiki/spil/tre-spil.md#fire-tidsaldre-og-seksten-projekter) | Fire projekter i hver af fire perioder. De 23 spilhandlinger svarer til den nuværende hovedmodel og dens tre dele. De syv nye forsøg uden for modellen er mærket særskilt. |
| OpenWiki | Opdatering afsluttet. Søgning og efterfølgende læsning af relevante afsnit lykkedes bl.a. for G009, C223, R109, styreformerne og forsyning ved Helsingør. |
| GDD og PDD | Syv modelkontroller og otte kontroller af grafvisningen bestod. 105 grafhenvisninger og 53 wikilinks kunne følges med status `unpinned`. Den eksisterende modelversion og de tilhørende planer er bevaret. |

## Sådan gentages de lokale kontroller

Kør i projektmappen. De [fire supplerende tests](../tests/test_tre_spil.py) indgår i de 12 beståede dokumentationstests.

```sh
python3 -m unittest discover -s tests -v
gdd validate gdd.json --profile model
gdd validate gdd.json --profile visualization --view graph.gddview
gdd wiki gdd.json --check --format text
gdd pdd gdd.json --scope action.first-action --format text
```

Den sidste kommando viser fortsat `readiness: FAIL`. Den [første spillerhandling](../openwiki/projekt/beslutninger.md#første-spillerhandling) er et åbent valg. Ingen af de nye idéer er gjort bindende. Der er ikke gennemført en spiltest af Helsingør eller en kontrol af balance i referencespillene. De lokale tests kontrollerer dokumenter og sammenhænge uden at genhente kilder fra nettet.
