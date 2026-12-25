# Vejen til kronen · M8.6

Spiller du den lokale M8.7, så brug [Fra første ordre til frit spil](fra-foerste-ordre.md). Denne side beskriver den udgivne M8.6.

Åbn **Danernes-Tidsalder.html** i en browser. Brug bredformat på pc, tablet og telefon. Vælg **Se intro og begynd** for at tage turen fra anløbsbroen over Lillebælt til din første ordre i Fredericia. Du kan spille uden internet. Hvis din filapp kun viser en forhåndsvisning, så åbn filen i en browser med JavaScript og WebAssembly.

## Spil i fuldskærm på telefonen

Drej telefonen på langs. Hvis browserens bjælker bliver stående, så tryk på **Fuldskærm** på titelskærmen eller i **Menu**. Du kan også trykke på **Fuldskærm** inden du drejer. Du kommer tilbage med **Forlad fuldskærm**. Viser spillet **Mere plads**, kan browseren ikke skifte til fuldskærm direkte.

På iPhone kan du åbne [selve spillet](https://svartalfheim-dk.github.io/danernes-tidsalder/spil/) i Safari og vælge **Del → Føj til hjemmeskærm → Åbn som webapp**. Start derefter fra langskibet på hjemmeskærmen. [Apple viser trinnene](https://support.apple.com/da-dk/guide/iphone/iph42ab2f3a7/ios). På Android kan du vælge **Installer app** eller **Føj til startskærm**, hvis browseren tilbyder det. Brug **Menu → Hent kopi** inden skift, da appen kan have sin egen gemmeplads.

**Se intro og begynd** tegner turen over Lillebælt direkte i browseren med spillets egne billeder og lyde. Har enheden slået 3D fra, begynder rejsen ved kysten. Du kommer til samme øvelse i Fredericia.

## Dit første besøg

| Dit valg | Det sker |
| --- | --- |
| Se intro og begynd | Efter 18 sekunder er du klar til at øve dig. **Spring over** går direkte til samme øvelse. |
| Lær at spille | Vælg én af de tre øvelser. Du kan gentage dem i vilkårlig rækkefølge. |
| Spil nu | Start straks et frit felttog ved Lillebælt. Uret går fra første øjeblik. |
| Fortsæt | Genåbn den seneste gyldige, lokalt gemte kamp ved Lillebælt på pause. Tiden på knappen er den gemte spilletid. |
| Åbn spilfil | Vælg en gemt JSON-fil, for eksempel en kamp fra M8 eller M8.5. |
| Andre spil | Vælg et tidligere felttog, slag, handel eller kongevalg. Sydhavn ligger også som en selvstændig fil i spilpakken. |

Brug **Lyd og bevægelse** til at justere tale, omgivelser, effekter, varsler og bevægelse. **CC** styrer filmens danske undertekster. Du kan sætte filmen på pause. Vender du skærmen på højkant, venter filmen, til du igen er i bredformat og vælger Fortsæt.

## Tre øvelser

Følg beskeden i det brune felt og den lyse ramme om næste valg. Brug mus, berøring eller **Tab** og **Enter**. Tryk på den runde pil for at begynde øvelsen forfra. **Afslut øvelse** tager dig tilbage. Uret venter, mens du overvejer de vigtigste valg.

1. **Hent træ.** Åbn Fredericia i sidepanelet. En ledig bonde er valgt. Tryk **Hug træ** og følg ham til skoven. Lageret bliver på 36, mens han går og arbejder. Når han har leveret, har du 38. Hvis du afbryder ordren, finder du den samme bonde under **Folk**.
2. **Hverv en kriger.** Åbn Fredericia. Vælg **Folk**, find **Vagtstue** og tryk på urets pauseknap. Bestil en **Øksekriger**. Planen kan slettes i **Menu → Ryd plan**. Tryk **Fortsæt** for at betale to træ og seks mad. Se krigeren ankomme ti spilsekunder senere.
3. **Forsvar Kolding.** Læs varslet og tryk **Vis Kolding → Flyt til Kolding → Marchér**. Hæren flytter fra Fredericia. Vælg **Før forsvaret → Forsvar torvet**. Hold fjenden fra torvet ved langhuset. Først når slaget er afgjort, får du resultatet.

**Midt i et felttog** kan du vælge **Menu → Lær at spille** ved Lillebælt. Ryd eller udfør eventuelle planer først. Kampen venter i hukommelsen, og du kommer tilbage på pause. Gem selv før du lukker fanen. En øvelse er midlertidig. Den har ingen gemmeknap.

## Det frie felttog

Strategien er din. Hold Kolding og Fredericia, og tag Jelling og Middelfart, inden spiltimen er gået. Tab af begge startbyer afgør kampen. Det er et opdigtet møde på et Danmarkskort. Åbn en by og læs dens historie i Danernes Krønike for at undersøge, hvad vi ved om stedet.

Vælg **Menu → Gem felttog** for at gemme i denne browser. **Hent kopi** giver en fil, som kan åbnes på en anden enhed. Brug den også ved skift mellem udgaver af HTML-filen. Browserens lokale lager kan afhænge af filens placering.

[Felttogets regler](striden-om-lillebaelt.md) · [Lyd, pause og gamle gemninger](et-levende-danmark.md) · [Kort over spilhandlingerne](../gdd-graph.md)

## Første spilprøve med en ny spiller

Lad først spilleren selv opdage skærmen. Giv derefter opgaven »Få to træ i hus i Fredericia, og find ud af, hvordan du kommer tilbage til din kamp«. Vent med at forklare knapperne. Spørg til sidst, hvornår bonden leverede, og om det var tydeligt, at øvelsen var adskilt fra felttoget.

Notér enhed, browser, første valg, tid til første ordre, synlig eller manglende kvittering, eventuel hjælp og den handling, hvor spilleren gik i stå. Prøv også én gang uden lyd. Ved fejl hjælper et billede og den seneste gemte JSON-fil.

## Byg og efterprøv

Brug værktøjerne i [byggevejledningen](striden-om-lillebaelt.md). Fra projektroden med Playwright Core og tilhørende browsere kan du køre

```sh
python3 riget/byg.py
node riget/tests/spilstart.cjs
node riget/tests/startfejl.cjs
node riget/tests/mobil.cjs
BROWSER=firefox node riget/tests/spilstart.cjs
BROWSER=webkit node riget/tests/spilstart.cjs
```

[Filmens klip og kilder](intro/README.md) · [Mål og PDD](../udvikling/m86/README.md) · [Udførte prøver](../kontrol/vejen-til-kronen.md)
