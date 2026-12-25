---
type: workflow
title: Slaget ved vadet
description: Fra fire bønder til et forsynet østtorv på den lokale taktiske bane i M6.
tags: [gameplay, rts, rust, bevy, browser]
verified:
  - by: openwiki/0.9.0
    at: 2026-12-25T12:31:30.260Z
sources:
  - id: openwiki-source-581397a66be7052158328942
    resource: repo://kontrol/slaget-ved-vadet.md
  - id: openwiki-source-e93cede923bc824546ee5022
    resource: repo://riget/slaget-ved-vadet.md
  - id: openwiki-source-e8fc306a44ef3c58173685d3
    resource: repo://riget/src/vad/arbejde.rs
  - id: openwiki-source-c5d8c8416178a36e53d3c6d2
    resource: repo://riget/src/vad/felttog/rivaler/forsvar.rs
  - id: openwiki-source-70c00174bbf5d40340faa18a
    resource: repo://riget/src/vad/felttog/tests.rs
  - id: openwiki-source-7831cd312806cf1eeba6a8db
    resource: repo://riget/src/vad/mod.rs
  - id: openwiki-source-1e336dd93fa65f1587d6ecaf
    resource: repo://riget/src/vad/slag.rs
  - id: openwiki-source-7f4f51f7acf864c03c5b2827
    resource: repo://riget/src/vad/tests.rs
  - id: openwiki-source-3b6996f10860654620ae20e7
    resource: repo://riget/vejen-til-kronen.md
  - id: openwiki-source-30bb9c1231b9d51437b47f2e
    resource: repo://riget/web/magt.js
  - id: openwiki-source-710dc56a89b27ee4094c0729
    resource: repo://riget/web/vad.js
  - id: openwiki-source-b55b61f2a6da9eb1a1e11db4
    resource: repo://udvikling/m6/README.md
generated: { by: "codex", at: "2026-12-25T12:31:30.260Z" }
---

# Slaget ved vadet

[Spil, byg og test](../../riget/slaget-ved-vadet.md) · [Mål før kode](../../riget/maal-m6.md) · [GDD-plan](../../udvikling/m6/README.md) · [Spilkontrol](../../kontrol/slaget-ved-vadet.md)

Vælg **Andre spil → Slaget ved vadet** i `Danernes-Tidsalder.html` i bredformat. På ti minutter skal du forsvare dit langhus og tage østtorvet. Du styrer den enkelte bonde og soldat. Slaget er en fiktiv øvelse i tidlig middelalder i Jylland. Åen og de to overgange er tegnet til øvelsen. Tid og priser er spilvalg.

## Hvilken bonde kan du undvære?

Én af fire bønder dyrker allerede en mark. Sæt en anden i skoven, en tredje i stenbruddet og den sidste til at bygge en vagtstue. Vælg en lys prik og se bondens rute, før du bekræfter. Gangtid giver ingen varer. Med gårde får du både plads og mulighed for mere mad, hvis du også kan afse en bonde. Et tårn kræver en soldat, som så mangler i felthæren.

Prøv **Folk** for at finde en bestemt person eller bygning. Markér flere med en ramme. Ved en fjendtlig bølge fører varslet dig til overgangen. Et gråt spørgsmålstegn viser en tidligere observation. Den kan bruges som pejlemærke, mens en direkte angrebsordre kræver et aktuelt mål.

## Hvorfor står uret stille?

Vælg **Hær → Tag østtorvet**. En øksekriger fra vest kan tage fire mad med. Undervejs bør skytterne beskytte bæreren. Når hæren når frem, kan du følge værnet, provianten og uret hver for sig.

| Det du ser | Det du kan gøre |
| --- | --- |
| Værnet står | Før soldater tæt nok på til at bryde det. |
| Ingen proviant | Send en øksekriger med mad fra vest. Én levering giver 60 sekunder. Proviant bruges også under kamp. |
| Overtaget forsvandt | Få flere øksekrigere end fjenden på torvet eller lige ved siden af. Kun øksekrigere tæller. Ved lige styrke nulstilles uret. |

Hold overtal i 45 forsynede sekunder. Du kan prøve forsvaret med **M6-Ved-broen.json** eller slutangrebet med **M6-Ved-vadet.json**. Begge åbnes fra spilvalget. M6 har sin egen lokale gemning. Brug **Hent kopi** for at flytte en kamp.

## Hvad har vi afprøvet?

[Rust og Bevy ECS](../../riget/src/vad/mod.rs) kører seks trin i fast rækkefølge hvert sekund. Ordrerne gemmes med tid og version. [Rust-prøverne](../../riget/src/vad/tests.rs) sammenligner genoptagelsen sekund for sekund. [Browserprøven](../../riget/tests/vad.cjs) spiller med mus og simuleret berøring. I forløbet faldt et uforsvaret langhus ved 02:04. Med forsvar og forsyning var torvet taget ved 02:53. Fysisk telefon og tablet er fortsat uprøvet.

Arbejdsplanen med GDD 2.5.0 har 33 valgte handlinger. Den fælles model omfatter flere systemer. Formelt registreret evidens for hele modellen står stadig åben.

Vil du bruge samme styring i flere sammenhængende slag, vælg [Felttoget om Fyn](felttoget-om-fyn.md). Her rejser din hær fra Danmarkskortet med en betalt portion mad. Torvet afgør ejerskabet af målbyen. M6 er fortsat en selvstændig øvelse med egne gemninger.

I [Striden om Lillebælt](striden-om-lillebaelt.md) kan torvet ved dit eget langhus blive belejret. Her tæller uret fjendens overtal. Ram bæreren før levering, eller saml dine øksekrigere på torvet.

Som i [Et levende Danmark](et-levende-danmark.md) kan du nu lægge ordrer i pause. De prøves ved fortsættelse. Kun udførte ordrer gemmes.

[Til forsiden](../quickstart.md) · [Saml Danmark](danmarkskortet.md) · [Viden og magt](viden-og-magt.md) · [Kampen om kronen](kampen-om-kronen.md) · [GDD med PDD](gdd-og-pdd.md)
