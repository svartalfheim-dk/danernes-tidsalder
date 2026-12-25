# PDD før implementering af Hold Helsingør

Kilde er [Spilleregler 1](../regler/spilleregler.md) kapitel 01–06, 08–10 og 15, [handlingskataloget](../regler/handlinger.md), [grafikplanens M2](../regler/grafik/produktion.md) og [GDD](../gdd.json). Kørslen af `gdd pdd` på de berørte handlinger har model og beredskab PASS. Krævede kontroller og evidens er UNKNOWN. Denne spilprøve erstatter ingen af de bundne svar.

| Handlinger i modellen | Krav i denne prøve | Modprøve |
| --- | --- | --- |
| action.setup, action.mission, action.tick, action.order, action.commands | Start begge riger i renæssancen. Et helt sekund ad gangen. Samme nummer får sin oprindelige kvittering. | Afvis ændret genlevering og ubetalelig ordre uden delvis betaling. Slut fryser spillet. |
| action.gather, action.work, action.harvest, action.upkeep, action.population, action.train, action.queue | Flyt bønder mellem gård og skov. Betal køer ved bestilling, høst før forsørgelse. | Ingen høst på vej. Ingen tilbagebetaling for brugt tid eller femte plads i samme kø. |
| action.waypoint, action.visibility, action.sight, action.ai-order, action.ai-plan | Landvej 8 + 8 og søvej 20. Almindelig modstander vurderer egne lovlige træk hvert femte sekund fra eget syn. | En uset båd har ingen position i kort, minikort eller modstanderens input. Et gammelt spor giver ingen livstal. |
| action.target, action.damage, action.volley, action.cooldown | Syn, rækkevidde og dækning bestemmer gyldige samtidige træffere. | En død deltager kan godt have ramt i samme salve. Et skib rammes ikke af en økse. |
| action.load, action.blockade, action.voyage, action.export, action.delivery | Højst to personer, fire mad eller to sild. Lige flåder åbner kajen. Los efter kamp. | Afvis blandet og for stor last. Sænkning taber passagerer og last én gang. Retur giver intet salg. |
| action.supply, action.majority, action.siege, action.pause-siege, action.transfer, action.capture | Ved brudt værn, forsyning og fodfolk i overtal skifter byen efter 45 sekunder. | Uden mad pauser uret. Ved lige mange nulstilles det. Skytter, spejdere og folk om bord tæller aldrig med. |
| action.toll, action.result | Ved 599 og 44 optjente sekunder, to mod én og ét sekund mad falder byen og A vinder på ny neutral passage ved 600. | Gentag uden mad og med to mod to. B vinder begge. Egne handler, fritaget partner og blokerede ture kan ikke vinde. |
| action.camera | Bredformat på pc, tablet og telefon. Afprøv spilbar fil med mus og berøring, zoom, pause, omstart og begge udfald. | Et kvadratisk eller stående vindue stopper tid og ordrer. Manuel pause bevares efter rotation. |

## Afgrænsning

En lokal solokamp på det illustrerede Øresundskort. To måder at nå byen, én modstander og en afgrænset ordremenu for bønder, spejder, øksekrigere, musketerer, færge og vagtskib. Brug scenariets neutrale købmand, separat sildesalg og fast aftale. Ledingssystem, almindelig byudbygning, projekter, diplomatiforhandling, Danmarkskort, netværk og vedvarende gemte spil ligger uden for prøven. Bevar Fra skov til skib særskilt. Efterprøv motorens grænser og spil den leverede fil. Uafhængig spillerafprøvning og formel accept kræver særskilt evidens.
