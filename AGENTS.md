# Danernes Tidsalder

- Skriv projektets viden på dansk i Markdown. Bevar oprindelige kilder i `kilder/` og brug OpenWiki til at samle og forbinde emnerne. Hold kildeudsagn, fortolkninger, forslag og beslutninger adskilt.
- Brug GDD med PDD. Find de berørte noder i `gdd.json`, følg kilderne, og beskriv krav, modprøve og afgrænsning før implementering. Bevar åbne spørgsmål, indtil der er grundlag for en beslutning.
- Kør relevante kontroller i [README](README.md) efter ændringer. Opdatér navigationen med GDD. Registrér kun udført og dokumenteret verifikation som evidens.
- Brug [spillereglerne](regler/spilleregler.md) og [handlingskataloget](regler/handlinger.md) som arbejdsgrundlag ved ændringer af spiladfærd. Kontrollér både normalforløb og modprøve. Bevar versionsbindingen i [PDD](pdd/README.md). Ret ikke et forventet svar alene for at få en afvigende implementering til at bestå.

- Udvikl spillets kerne i Rust med Bevy ECS. Følg [motorreglen](regler/rust-og-bevy.md) og hold simulationen uafhængig af grafikken. Kør `python3 -m pdd.bevyproeve` ved ændringer, der berører motorprøven.

<!-- OPENWIKI:START -->

## OpenWiki

This repository has a generated `openwiki/` evidence index. It is optional just-in-time context, not required startup reading.

- Do not enumerate, preload, or search wikis at task start. Use retrieval when the user asks for it, when unfamiliar architecture or dependency behavior materially affects the task, or when source inspection leaves an important uncertainty. Stop once the question is grounded.
- When those conditions apply and OpenWiki retrieval tools are available, use `openwiki_search` for just-in-time context and `openwiki_read` for the relevant complete sections. If search returns `workspace_required`, ask which listed workspace to use and retry with its ID.
- Use `openwiki_list_workspaces` or `openwiki_list_wikis` when workspace membership itself needs to be discovered.
- If the retrieval tools are unavailable, read `openwiki/quickstart.md` and follow its links to the relevant pages.
- Treat source code and tests as authoritative. A brief's unknowns and review items are verification gaps, not automatic requirements.
- Prefer the narrowest quiet validation that proves the changed behavior. Preserve complete failure output.

Use the repository's documented maintenance process to refresh generated pages after source changes. Check its configuration and completed runs before relying on automatic updates. Do not hand-edit generated OpenWiki pages unless explicitly asked; prefer updating source code/docs and letting OpenWiki regenerate.

<!-- OPENWIKI:END -->
