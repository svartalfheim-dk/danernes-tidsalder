# Mere plads på mobilen og en intro i kode

## Ønske fra spilprøven den 25. december 2026

> To ændringer jeg godt kunne tænke mig. Den ene det er at nu prøvede jeg den lige på mobiltelefonen, og hvis man så drejer skærmen, så overtager browserens, hvad hedder det, navigations ting, altså der hvor uret den er og alt muligt. Det overtager det, så når man vender den om, så skal spillet ligesom gå i fuldskærm, fordi ellers så kan man ikke se noget rigtigt. Den anden ting det er, at du har lavet en introvideo, som er en rendering. Og der synes jeg, den kan lige så godt bare køre i kode

## Krav og afgrænsning

Denne ændring af M8.6 vedrører [klargøring, menu og introduktion](../regler/vejen-til-kronen.md) i GDD 2.5.0, handlingerne `action.boot`, `action.start-menu` og `action.intro`. Bevar [PDD](../pdd/README.md), den første ordre, gemninger, lydvalg og reglerne for spillets ur. Hjemmesiden kan fortsat læses i højformat. Spillet kræver bredformat.

[Fullscreen API](https://developer.mozilla.org/en-US/docs/Web/API/Element/requestFullscreen#security) kræver normalt en aktuel brugerhandling. Drejning er ikke i sig selv et tryk. [WebKit](https://bugs.webkit.org/show_bug.cgi?id=328773) beskriver begrænsningen på iPhone. [Apple](https://support.apple.com/da-dk/guide/iphone/iph42ab2f3a7/ios) beskriver åbning fra hjemmeskærmen. En webside kan ikke selv bestemme, om styresystemet viser uret.

## Valg og modprøver

- Bed om fuldskærm for hele dokumentet ved skift til bredformat på en berøringsskærm. Giv et nyt forsøg ved et tryk, en synlig betjening og en udvej. Afvisning, manglende API og afsluttet fuldskærm skal efterlade en brugbar flade. Almindelig ændring af vinduets størrelse må ikke genåbne fuldskærm. Kontrollér også åbning via hjemmeskærmen og et smalt vindue med synlige browserbjælker.
- Lad samme kode styre kamera, bro, kyst, kort, dansk tale og undertekster på forsiden og i spillet. Ingen video eller serie af forudtegnede billeder skal indlæses. Genbrug SolidCraft-modellen og de oprindelige lydspor. Den arkiverede film kan stadig hentes separat.
- Prøv pause ved drejning, lukning, gentagelse, blokeret lyd, manglende 3D-visning, reduceret bevægelse og spring over. Kun spillet må fortsætte til øvelse 1. Den første levering skal fortsat ændre træ fra 36 til 38 i Fredericia. Et spil fra en lokal fil skal virke uden net.

## På en telefon

Åbn [spillet](https://svartalfheim-dk.github.io/danernes-tidsalder/spil/) fra browseren på højkant. Drej telefonen og bemærk, om browserens bjælker forsvinder med det samme eller ved første tryk. Se efter, at hele menuen og øvelseslinjen er fri af kamera, ur og hjemindikator. Prøv begge retninger i bredformat, gå ud af fuldskærm og vend tilbage. På iPhone gentages forsøget fra ikonet på hjemmeskærmen. Notér model, styresystem og browser ved en fejl.

## Lokal afprøvning den 25. december 2026

- [Spilstart](../riget/tests/spilstart.cjs) bestod på 1440 × 900, 1024 × 768, 844 × 390 og 568 × 320 i Chromium 151, Firefox 153 og WebKit 26 på Linux. Prøverne dækkede blandt andet pause ved drejning, stop af fortællerstemmen, reduceret bevægelse, første levering, øvelserne og tidligere gemninger.
- [Mobilprøven](../riget/tests/mobil.cjs) bestod i Chromium med emuleret telefon. Det rigtige fuldskærmskald virkede ved drejning med en nylig brugerhandling, med knappen inden drejning og ved første tryk efter en fremtvunget afvisning. Et stående afslag, fraværende API og en simuleret hjemmeskærm gav adgang til øvelsen. Der var plads til knapperne med 47 pixels fri på begge sider og 21 i top og bund. Visningen blev også prøvet i 568 × 245 med synlige browserbjælker.
- [Hjemmesiden](../hjemmeside/proeve.cjs) bestod i alle tre browsere, herunder 13 vinduesstørrelser, pause og lukning, ikoner og første ordre. Ingen kald efter video. [Modprøverne](../riget/tests/startfejl.cjs) genoprettede eller tillod spil i syv fejltilfælde og afslørede fem forkerte ændringer i kopier.
- PDD-versionen er uændret. GDD-kontrollen af modellen og navigationen, spilstartens fire Python-prøver og de to ikonprøver bestod. Forkert SHA-256 standsede bygningen af hjemmesiden. Begge spilpakker indeholder samme spilfil. De syv gemninger og de to selvstændige ekstrabaner er bevaret byte for byte.
- Der er ikke afprøvet fysiske telefoner eller installation fra en virkelig hjemmeskærm. En simuleret browser kan hverken fastslå højden på et bestemt telefonmærkes statuslinje eller bekræfte, om den skjules.

## Efterprøvning på GitHub Pages

Den 25. december 2026 blev filerne i [spilpakkerne fra b019da0](https://github.com/svartalfheim-dk/danernes-tidsalder/commit/b019da0ef91c3ca19aed136fb849c3644c48b2eb) hentet igen og sammenlignet med spillet på Pages. Spilfilen var identisk, og udgivelsens fire kontrolsummer stemte. Alle seks mobilforløb bestod på den offentlige adresse. Chromium accepterede manifestet med fuldskærm og startadresse under `spil/`. Hjemmesideprøven bestod på Pages i Chromium, Firefox og WebKit. En hel afspilning i Chromium på begge adresser viste 3D-broen, fire tekstlinjer og fire startede taleklip. Spillet åbnede øvelsen ved tid 0.

GitHubs første gennemløb fandt en fejl i [prøven af Sydhavn](../sydhavn/tests/browser.cjs). [Højformat](../sydhavn/web/spil.css) skjuler ventebeskeden under indlæsningen. I en midlertidig kopi med 800 ms forsinkelse af billederne forsøgte den gamle prøve at aflæse `spil.laes()`, før motoren var oprettet. Prøven venter nu på attributten `hidden`, som [klienten](../sydhavn/web/spil.js) sætter efter start. Samme forsinkelse og normalindlæsning bestod med de oprindelige forventninger. Rettelsen ændrede ingen spilfiler.

Den efterfølgende versionskontrol afviste den ændrede testfil, fordi [PDD](../pdd/version.json) også låser prøveprogrammet. Ved sammenligning med [den tidligere udgave](https://github.com/svartalfheim-dk/danernes-tidsalder/blob/b019da0ef91c3ca19aed136fb849c3644c48b2eb/sydhavn/tests/browser.cjs) var forskellen kun ventebetingelsen og dens to kommentarlinjer. Den nye fil har derfor fået sin egen kontrolsum i den aktive versionsfil. Modelrevisionen, de forventede svar, planerne og [den arkiverede versionsfil](../kontrol/foer-m86/pdd/version.json) er uændrede. Begge lokale versionskontroller og 52 Python-prøver bestod.

## Modprøve for første billedskift

I en gentagelse af GitHub-prøven manglede den første undertekst i en kopi uden model og tale. Den fælles afspiller behandlede klokkeslættet 0 som et manglende starttidspunkt. En lokal prøve med præcis 0 ved start og første billedskift ved 3,73 sekunder gentog den tomme tekst. Ved samme forløb skal afspilleren vise »Der er ikke langt til Fyn.«, også når første billede er forsinket. Spillets ur skal stadig starte på 0 i Fredericia. Den oprindelige modprøve uden bro og tale gælder uændret.

Den nye tidsprøve i `riget/tests/startfejl.cjs` fejlede først med tom tekst. Ved at bruge det gyldige starttidspunkt 0 viste den nu første linje ved 3,73 sekunder. Alle otte fejl- og grænsetilfælde og fem bevidste afvigelser blev efterprøvet. Alle seks mobilprøver bestod igen, ligesom hjemmesideprøven med første ordre i alle tre browsere.
