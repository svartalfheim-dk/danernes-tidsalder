# Valg af Rust og Bevy

## Mikkels beslutning

I projektsamtalen den 24. december 2026 skrev Mikkel følgende efter gennemgangen af Rust-motorerne.

> Lad os gå med Rust og Bevy som fundament. Kan du ikke indarbejde det i vores GDD med PDD og opdatere vores OpenWiki med det teknologivalg?

Beslutningen gælder Danernes Tidsalder. Rust er sproget for spillets kerne. Bevy er spilmotoren. Det afgør `question.platform` for `component.game` i GDD. Det [oprindelige oplæg](danmarks-herredoemme.md) bevares med TypeScript og WebGL, Godot 4 og 0 A.D. som tidligere muligheder.

## Hvad blev valgt?

Valget omfatter fundamentet for udviklingen. Det afgør ikke første udgivelsesplatform, valg af Rune, konkret grafikbackend, netværksbibliotek, krav til billedhastighed eller en bestemt permanent Bevy-version. En browserudgave er fortsat en mulighed. Der er ikke bestilt en færdig motorintegration eller godkendt ændringer i regler, balance og resterende åbne spørgsmål med denne beslutning.

## Teknisk grundlag

- [Bevy](https://bevy.org/) beskriver motorens komponentmodel, grafik og brugerflade. [Bevy ECS 0.20.1](https://docs.rs/bevy_ecs/0.20.1/bevy_ecs/) kan bruges selvstændigt til at køre simuleringssystemer. Det er den afprøvede udgave.
- [Rækkefølge af systemer](https://docs.rs/bevy_ecs/0.20.1/bevy_ecs/schedule/trait.IntoScheduleConfigs.html#method.chain) er relevant for [Helsingør](tre-spil.md#når-by-told-og-loyalitet-skifter-hænder). Hvis tolden går til den gamle ejer, har en lovlig betaling stadig et forkert udfald.
- [Bevys browsereksempler](https://bevy.org/examples/) viser en mulig leveringsform. De er ikke en afprøvning af Danernes Tidsalder i browseren.

## Version og konsekvens

Før beslutningen var spillets grundlag [den arkiverede model](../kontrol/foer-bevy/gdd.json) med revision `sha256:60383b2bf7326c1b28f510ea34143b426c2ae2f606e3e43cfbf3a12869c6ce85`. Der var ingen vedtaget motor. Efter beslutningen kræves Rust og Bevy. [De tekniske krav](../regler/rust-og-bevy.md) angiver, hvordan valget gennemføres og kontrolleres. De bygger på den tidligere afprøvning af Bevy ECS og er en teknisk udmøntning af valget.

Bevar [spilleregler 1](../regler/spilleregler.md), samtlige kontrakter for spilhandlinger og deres 353 facit. Registrér valget i `decision.platform-bevy`, tilføj `rule.bevy` og giv samtlige kontrolplaner nye id'er for den nye modelrevision. Ingen testresultater eller godkendelser af kode overføres fra den gamle revision.
