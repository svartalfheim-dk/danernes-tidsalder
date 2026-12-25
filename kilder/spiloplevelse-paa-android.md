# Spiloplevelsen på Android

**Åben opsamling · 25. december 2026 · M8.6, Vejen til kronen**

Her samler vi erfaringer fra spilprøverne. Der kan komme flere observationer. Omfang, prioritering og navn for en mulig M8.7 er stadig åbne.

## Mikkels første spilprøve

Fra projektets samtale efter afprøvning på en Android-telefon, gengivet ordret.

> Okay, nu har jeg prøvet at spille det fra en Android-telefon. Og det er ikke særlig godt. Der er noget med brugergrænsefladen, som ikke er god og som forvirrer. Den første øvelse kunne jeg godt finde ud af at lave, den hvor man skulle hugge tre. Den næste, det kunne jeg simpelthen ikke finde ud af, hvad der var, man ville der. Så der er noget med at lave de der tutorials meget bedre. Så kan jeg heller ikke forstå, når man er inde i landsbyen, så er lydkulissen havet. Så den lydkulisse har du garanteret lagt ind alle steder, kan jeg forestille mig. Jeg tror, jeg har brug for, at du kigger på screenshots af de gamle Age of Empires, screenshots af Civilization, screenshots af Clash of Clans. Og så finde ud af, hvordan vi kan gøre det her meget, meget, meget bedre. Jeg tror lige nu, der skal vi virkelig arbejde på det, på brugeroplevelsen og på brugervenligheden på at gøre det intuitivt. Det er nok en kæmpe stor opgave. Så spørgsmålet er, hvordan vi griber det an

Mikkel gennemførte **Hent træ**. I **Hverv en kriger** var selve opgaven uklar. Vi ved endnu ikke, hvilket trin han nåede til. Han hørte havet i landsbyen.

## Flere observationer fra spilprøver

Tilføj nye punkter her med spillerens egne ord. Bevar gerne, hvad spilleren ville gøre, hvad der skete, og hvad spilleren forventede.

## Hvad gennemgangen viste

Den [undersøgte udgave](https://github.com/svartalfheim-dk/danernes-tidsalder/tree/099fcd87e0562ad0a8cf796d64fd904c74527765) blev afprøvet i Chromium med simuleret berøring ved 568 × 320, 640 × 300, 800 × 360 og 844 × 390. Alle tre øvelser kunne gennemføres med kendte trin. Fundene nedenfor er mulige forklaringer på forvirringen.

| Sted | Observation |
|---|---|
| Valg af øvelse | [Planlæg under pause](../riget/web/start.js#L39-L41) forsvandt i [telefonvisningen](../riget/web/start.css#L323-L349). Teksten var synlig ved 1024 × 768 og 1440 × 900. |
| Landsbyen | Ved 800 × 360 kunne man ramme 22 knapper. Pauseknappen målte 33 × 33 CSS-pixel. Landsbyen fyldte 55 % af skærmen før knapperne ovenpå. |
| Vagtstuen | En bonde er valgt. Hans knap **Vagtstue** åbner valg af byggeplads. [Guiden](../riget/web/oevelser.js#L194-L205) vil have spilleren til at finde det eksisterende hus under **Folk**. Et direkte tryk på huset virker også. |
| Hvervning | I frit spil kan man hverve straks. [Øvelse 2 kræver manuel pause](../riget/web/oevelser.js#L96-L104), selv om tiden allerede står stille, mens spilleren læser. En ubetalt plan og en tom produktionskø vises samtidig. |
| Forsvar Kolding | Hver øvelse starter forfra med sin egen hær. [Guiden siger Marchér](../riget/web/oevelser.js#L223), mens knappen hedder **Flyt til Kolding**. **Marchér** kommer først i bekræftelsen. |
| Første frie felttog | [Rådet om at hverve](../riget/web/fyn.js#L348-L364) er [skjult på telefonen](../riget/web/rivaler.css#L230-L248). **Angrib Middelfart** er fremhævet. |
| Lyd ved Lillebælt | [Kort og landsby deler 15 sekunders kystlyd](../regler/audio-bible.md#L23-L31). Ved skift til landsbyen fortsatte det [aktive klip](../riget/web/liv.js#L105-L126) med kortets styrke. Efter pause og fortsættelse fik det [den tiltænkte styrke på 79 %](../riget/web/liv.js#L185-L205). Andre spiltilstande er ikke alle undersøgt. |

## Forslag til en mulig M8.7 · Fra første ordre til frit spil

Begynd med én opgave, som spilleren skal kunne gentage uden hjælp i sit eget felttog. **Få én soldat mere i Fredericia.**

1. Lad spilleren trykke på vagtstuen eller dens navneskilt, se pris og træningstid og vælge **Hverv nu**. Kald bondens byggeordre **Byg vagtstue**.
2. Prøv derefter samme opgave under pause. Vis **Fortryd** og **Fortsæt og betal** ved den ubetalte plan. Lad spilleren gentage uden markeringer. Den lydløse skitse fra gennemgangen viser dette forslag.
3. Giv mål, valgte personer og ordrer faste pladser. Afprøv større trykflader i bredformat. Bevar overblik og genveje på tablet og pc. Brug samme ord i guiden og på den synlige knap.
4. Prøv landsbyen uden havlyd. Lad øksehug lyde, når bonden hugger, og knyt bølger og årer til kyst og sejlads. Bevar varsler i tekst og spillerens lydvalg.
5. Afprøv på fysiske telefoner før en større omlægning af kort, øvrige øvelser og kamp. Et muligt mål er, at fire af fem nye spillere selv kan hverve i frit spil og forklare, hvornår de betalte. Den prøve er endnu ikke udført.

### Skærmbilleder som inspiration

- [Age of Empires II](https://cdn.pistik.net/games/static/screen_v/age-of-empires-ii-the-age-of-the-kings-pc-240220262303523517.jpg) samler den valgte person og ordrerne i bunden.
- [Civilization VI, side 94](https://steamcdn-a.akamaihd.net/steam/apps/289070/manuals/CIV_VI_25TH_ONLINE_MANUAL_ENG.pdf?t=1590082071#page=94) giver byens produktion en fast plads, mens kortet forbliver synligt.
- [Clash of Clans](https://clashcodes.com/base/coc-town-hall-1/th1-base-design.jpg) viser den relevante bygning direkte i landsbyen.

## Åbne spørgsmål og gældende regler

Skal direkte hvervning være et selvstændigt første trin? Hvor meget hjælp skal følge spilleren ind i det frie felttog? Hvilke andre situationer er svære at forstå på telefonen?

[Øvelse 2 kræver fortsat planlægning under pause](../regler/vejen-til-kronen.md#første-ordre-og-øvelser). Ved en senere ændring skal [Lær at spille](../regler/handlinger.md#lær-at-spille) og [Afslut øvelsen](../regler/handlinger.md#afslut-øvelsen) stadig kunne efterprøves. En slettet plan må hverken koste varer eller give en kriger. En godkendt ordre skal kun betales én gang. Øvelser må ikke påvirke et gemt felttog.

Se også [den første mobilprøve om fuldskærm og intro](mobil-og-intro.md).

## Afgrænsning af M8.7 den 25. december 2026

Mikkels svar i projektets samtale på spørgsmålet om den menneskelige prøve skulle være et krav for at afslutte M8.7 lokalt, gengivet ordret.

> kom så langt du kan selv. menneskelig test laver vi når du ikke længere kan komme videre

**Beslutning om arbejdet.** Gennemfør [den lokale prøve](../udvikling/m87/README.md) først. I M8.7 prøver spilleren direkte hvervning før planlægning. Det tidligere afsnit om åbne spørgsmål beskriver situationen i M8.6. Om spilleren kan gentage opgaven på egen hånd og forklare betalingen er stadig åbent. Se [lokale resultater](../kontrol/m87/README.md) og [protokol til nye spillere](../udvikling/m87/android.md).
