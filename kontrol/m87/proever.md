# M8.7 · Lokale prøver den 25. december 2026

[Rapport, billeder og gentagelse](README.md) · [Opgaver](../../riget/tests/brug.cjs) · [Animation](../../riget/tests/bevaegelse.cjs) · [Mobil](../../riget/tests/mobil.cjs) · [Fejlkopier](../../riget/tests/startfejl.cjs)

Resultaterne er lokale kørsler mod HTML-filen med SHA-256 `5802de48a2c4c152b1850f7d5b06dafc98f077bd727239804d5c1add89e98559`. Tidlige ufuldstændige kørsler blev gentaget. Kun afsluttede forløb er med. De to ældre selvstændige baner har særskilte spilfiler. Der er ingen deltagere i disse tal.

## Opgaver på seks størrelser

```text
chromium 151.0.7922.34
568 320 berøring lyd og bevægelse 29 betjeninger, 31 mål, minimum 44 px, 38 træ, 2 × 34/42, Kolding, fri armé 4 → 6
640 300 berøring lydløs + ro 32 betjeninger, 34 mål, minimum 44 px, 38 træ, 2 × 34/42, Kolding, fri armé 4 → 6
800 360 berøring lyd og bevægelse 29 betjeninger, 31 mål, minimum 44 px, 38 træ, 2 × 34/42, Kolding, fri armé 4 → 6
844 390 berøring lyd og bevægelse 29 betjeninger, 31 mål, minimum 44 px, 38 træ, 2 × 34/42, Kolding, fri armé 4 → 6
1024 768 berøring lydløs + ro 32 betjeninger, 34 mål, minimum 44 px, 38 træ, 2 × 34/42, Kolding, fri armé 4 → 6
1440 900 tastatur lyd og bevægelse 30 betjeninger, 32 mål, minimum 44 px, 38 træ, 2 × 34/42, Kolding, fri armé 4 → 6
```

```text
firefox 153.0
568 320 berøring lyd og bevægelse 29 betjeninger, 31 mål, minimum 44 px, 38 træ, 2 × 34/42, Kolding, fri armé 4 → 6
640 300 berøring lydløs + ro 32 betjeninger, 34 mål, minimum 44 px, 38 træ, 2 × 34/42, Kolding, fri armé 4 → 6
800 360 berøring lyd og bevægelse 29 betjeninger, 31 mål, minimum 44 px, 38 træ, 2 × 34/42, Kolding, fri armé 4 → 6
844 390 berøring lyd og bevægelse 29 betjeninger, 31 mål, minimum 44 px, 38 træ, 2 × 34/42, Kolding, fri armé 4 → 6
1024 768 berøring lydløs + ro 32 betjeninger, 34 mål, minimum 44 px, 38 træ, 2 × 34/42, Kolding, fri armé 4 → 6
1440 900 tastatur lyd og bevægelse 30 betjeninger, 32 mål, minimum 44 px, 38 træ, 2 × 34/42, Kolding, fri armé 4 → 6
```

```text
webkit 26.5
568 320 berøring lyd og bevægelse 29 betjeninger, 31 mål, minimum 44 px, 38 træ, 2 × 34/42, Kolding, fri armé 4 → 6
640 300 berøring lydløs + ro 32 betjeninger, 34 mål, minimum 44 px, 38 træ, 2 × 34/42, Kolding, fri armé 4 → 6
800 360 berøring lyd og bevægelse 29 betjeninger, 31 mål, minimum 44 px, 38 træ, 2 × 34/42, Kolding, fri armé 4 → 6
844 390 berøring lyd og bevægelse 29 betjeninger, 31 mål, minimum 44 px, 38 træ, 2 × 34/42, Kolding, fri armé 4 → 6
1024 768 berøring lydløs + ro 32 betjeninger, 34 mål, minimum 44 px, 38 træ, 2 × 34/42, Kolding, fri armé 4 → 6
1440 900 tastatur lyd og bevægelse 30 betjeninger, 32 mål, minimum 44 px, 38 træ, 2 × 34/42, Kolding, fri armé 4 → 6
```

## Ekstra højder, rotation, opstart og fejlkopier

```text
chromium 151.0.7922.34
568 245 berøring lyd og bevægelse 29 betjeninger, 31 mål, minimum 44 px, 38 træ, 2 × 34/42, Kolding, fri armé 4 → 6
740 320 berøring lyd og bevægelse 29 betjeninger, 31 mål, minimum 44 px, 38 træ, 2 × 34/42, Kolding, fri armé 4 → 6
915 412 berøring lyd og bevægelse 29 betjeninger, 31 mål, minimum 44 px, 38 træ, 2 × 34/42, Kolding, fri armé 4 → 6
drej OK
knap OK
uden API OK
afvist OK
hjemmeskærm OK
tryk OK
Genoprettet eller spilbar med start ved nul
Genoprettet eller spilbar med grafik
Genoprettet eller spilbar med motor
Genoprettet eller spilbar med ingen lyd
Genoprettet eller spilbar med uden bro og tale
Genoprettet eller spilbar med beskadiget tale
Genoprettet eller spilbar med uden lager
Genoprettet eller spilbar med ødelagt slot
Afsløret i kopi · Titel starter tiden · Uret på titlen
Afsløret i kopi · Forkert bonde · En andens levering må ikke tælle
Afsløret i kopi · Dobbelt betaling under pause · Præcis én betaling
Afsløret i kopi · Dobbelt betaling ved direkte ordre · Direkte betaling
Afsløret i kopi · Kyst i landsbyen · Forkert miljø
Afsløret i kopi · Sejr på klik · Sejr kræver et kampresultat
Afsløret i kopi · Gemning slettes · Ingen skrivning under træning
```

## Figurernes positurer

Optælling af forskellige tidspunkter sendt til tegneren for hver bevægelse. Et fast billede tæller som ét. Den gemte log efter forsvaret blev sammenlignet med og uden reduceret bevægelse i hver browser.

```text
chromium bevægelse {
  'arbejde-bonde': 74,
  'hvile-bonde': 89,
  'hvile-okse': 86,
  'hvile-bue': 68,
  'gang-bonde': 4,
  'gang-okse': 32,
  'gang-bue': 5,
  'angreb-bue': 16,
  'ramt-okse': 4,
  'angreb-okse': 20,
  'ramt-bonde': 1,
  'fald-bonde': 1
}
chromium ro { 'hvile-bonde': 1, 'hvile-okse': 1, 'hvile-bue': 1 }
```

```text
firefox bevægelse {
  'arbejde-bonde': 74,
  'hvile-bonde': 89,
  'hvile-okse': 86,
  'hvile-bue': 68,
  'gang-bonde': 4,
  'gang-okse': 32,
  'gang-bue': 5,
  'angreb-bue': 16,
  'ramt-okse': 4,
  'angreb-okse': 20,
  'ramt-bonde': 1,
  'fald-bonde': 1
}
firefox ro { 'hvile-bonde': 1, 'hvile-okse': 1, 'hvile-bue': 1 }
```

```text
webkit bevægelse {
  'arbejde-bonde': 74,
  'hvile-bonde': 89,
  'hvile-okse': 86,
  'hvile-bue': 68,
  'gang-bonde': 4,
  'gang-okse': 32,
  'gang-bue': 5,
  'angreb-bue': 16,
  'ramt-okse': 4,
  'angreb-okse': 20,
  'ramt-bonde': 1,
  'fald-bonde': 1
}
webkit ro { 'hvile-bonde': 1, 'hvile-okse': 1, 'hvile-bue': 1 }
```

## Gentagelse af de tidligere spil

Hvert felt svarer til en fuldført kørsel af den navngivne prøve. Spilstart blev kørt igen med en ekstra drejning før retur til eget felttog.

| Prøve | Chromium | Firefox | WebKit |
|---|---|---|---|
| [spilstart](../../riget/tests/spilstart.cjs) | Bestået | Bestået | Bestået |
| [levende](../../riget/tests/levende.cjs) | Bestået | Bestået | Bestået |
| [rivaler](../../riget/tests/rivaler.cjs) | Bestået | Bestået | Bestået |
| [browser](../../riget/tests/browser.cjs) | Bestået | Bestået | Bestået |
| [fyn](../../riget/tests/fyn.cjs) | Bestået | Bestået | Bestået |
| [krone](../../riget/tests/krone.cjs) | Bestået | Bestået | Bestået |
| [vad](../../riget/tests/vad.cjs) | Bestået | Bestået | Bestået |
| [magt](../../riget/tests/magt.cjs) | Bestået | Bestået | Bestået |
| [helsingoer](../../helsingoer/tests/browser.cjs) | Bestået | Bestået | Bestået |
| [sydhavn](../../sydhavn/tests/browser.cjs) | Bestået | Bestået | Bestået |

### Drejning og gemninger

```text
chromium 151.0.7922.34
1440 900 titel, film, stop, anden bonde, 36→38, plan, 34/42, Kolding 81/117/142, drejning før retur og M8/M8.5
1024 768 titel, film, stop, anden bonde, 36→38, plan, 34/42, Kolding 81/117/142, drejning før retur og M8/M8.5
844 390 titel, film, stop, anden bonde, 36→38, plan, 34/42, Kolding 81/117/142, drejning før retur og M8/M8.5
568 320 titel, film, stop, anden bonde, 36→38, plan, 34/42, Kolding 81/117/142, drejning før retur og M8/M8.5
```

```text
firefox 153.0
1440 900 titel, film, stop, anden bonde, 36→38, plan, 34/42, Kolding 81/117/142, drejning før retur og M8/M8.5
1024 768 titel, film, stop, anden bonde, 36→38, plan, 34/42, Kolding 81/117/142, drejning før retur og M8/M8.5
844 390 titel, film, stop, anden bonde, 36→38, plan, 34/42, Kolding 81/117/142, drejning før retur og M8/M8.5
568 320 titel, film, stop, anden bonde, 36→38, plan, 34/42, Kolding 81/117/142, drejning før retur og M8/M8.5
```

```text
webkit 26.5
1440 900 titel, film, stop, anden bonde, 36→38, plan, 34/42, Kolding 81/117/142, drejning før retur og M8/M8.5
1024 768 titel, film, stop, anden bonde, 36→38, plan, 34/42, Kolding 81/117/142, drejning før retur og M8/M8.5
844 390 titel, film, stop, anden bonde, 36→38, plan, 34/42, Kolding 81/117/142, drejning før retur og M8/M8.5
568 320 titel, film, stop, anden bonde, 36→38, plan, 34/42, Kolding 81/117/142, drejning før retur og M8/M8.5
```

### Udsnit af spilforløbene i Chromium

**levende**

```text
chromium 151.0.7922.34
1440 900 13 lydklip, pause og rækkefølge, mad, varsel, gammel og ny pil, afbrudt hug, indstillinger, 3 ens logforløb til 187
1024 768 13 lydklip, pause og rækkefølge, mad, varsel, gammel og ny pil, afbrudt hug, indstillinger, 3 ens logforløb til 187
844 390 13 lydklip, pause og rækkefølge, mad, varsel, gammel og ny pil, afbrudt hug, indstillinger, 3 ens logforløb til 187
568 320 13 lydklip, pause og rækkefølge, mad, varsel, gammel og ny pil, afbrudt hug, indstillinger, 3 ens logforløb til 187
```

**rivaler**

```text
chromium 151.0.7922.34
844 390 varsel i landsbyen, flytning 93–105, kaldt til forsvar 117
1440 900 varsel, ulovlig ordre, gem og genoptag, Kolding tabt 192, generobret 290, søangreb og nederlag 366
1440 900 Middelfart 102, forsvar af Kolding 187, Jelling og sejr 288, fire overlevende
1024 768 varsel, ulovlig ordre, gem og genoptag, Kolding tabt 192, generobret 290, søangreb og nederlag 366
1024 768 Middelfart 102, forsvar af Kolding 187, Jelling og sejr 288, fire overlevende
844 390 varsel, ulovlig ordre, gem og genoptag, Kolding tabt 192, generobret 290, søangreb og nederlag 366
844 390 Middelfart 102, forsvar af Kolding 187, Jelling og sejr 288, fire overlevende
568 320 varsel, ulovlig ordre, gem og genoptag, Kolding tabt 192, generobret 290, søangreb og nederlag 366
568 320 Middelfart 102, forsvar af Kolding 187, Jelling og sejr 288, fire overlevende
```

**browser**

```text
chromium 151.0.7922.34
18 byer i filen ved 1870 sekunder. Færge, vinter og sluttilstand bestod.
Tablet · 10 hjemsteder, overfart fra Rønne, besøg i Helsingør og retur bestod.
Telefon · bredformat, byliste, kortvalg, rotation og march bestod.
```

**fyn**

```text
chromium 151.0.7922.34
568 320 byggeri på tværs af kort og landsby, tårnvagt udgår af felthæren
1440 900 første fremmede by, tilbagetog, bevaret skade, nyt angreb, tab ved 153
1440 900 afvist afgang, gemt under sejlads, i kamp og efter sejr, byer 103, 204, 303, 7 overlevende
1024 768 første fremmede by, tilbagetog, bevaret skade, nyt angreb, tab ved 153
1024 768 afvist afgang, gemt under sejlads, i kamp og efter sejr, byer 103, 204, 303, 7 overlevende
844 390 første fremmede by, tilbagetog, bevaret skade, nyt angreb, tab ved 153
844 390 afvist afgang, gemt under sejlads, i kamp og efter sejr, byer 103, 204, 303, 7 overlevende
568 320 første fremmede by, tilbagetog, bevaret skade, nyt angreb, tab ved 153
568 320 afvist afgang, gemt under sejlads, i kamp og efter sejr, byer 103, 204, 303, 7 overlevende
```

**krone**

```text
chromium 151.0.7922.34
Sejr Absalon Handel · tre nye eksportleverancer 138
Sejr Margrete 1. Kongevalg · flertal på tinge 126
Sejr Margrete 1. Fire nøglebyer i 90 sekunder 422
To ruter, mistet pant, nederlag ved 175
Telefon · bredformat, berøring, rotation, alle seks faner, afværget oprør.
Søkort, Ledingsliste, første aldersskift, bryggeri og byfest ved 195
Absalon vandt ved 150. Med blokade ved Korsør udløb hans krav, og valget fortsatte.
```

**vad**

```text
chromium 151.0.7922.34
1440 900 afvisning, byggeri, forsvar, gemt 114, torv 173, langhus 124
1024 768 afvisning, byggeri, forsvar, gemt 114, torv 173, langhus 124
844 390 afvisning, byggeri, forsvar, gemt 114, torv 173, langhus 124
568 320 gård, mark, tårn, vagt, langhus
Ramme, gruppe, hold, to etaper, fremrykning, pause og kamera
```

**magt**

```text
chromium 151.0.7922.34
Kyst 0 to grene, to leverancer, sejr ved 165
Kyst 1 to grene, to leverancer, sejr ved 165
Roskilde · to hære, gem og indlæs, 4 nøglebyer, sejr ved 421
Telefon · berøring, rotation, bavner, nederlag, spejder og gammel observation bestod.
Genåbning, filoverførsel, ugyldig fil og enkelt levering bestod.
Telefon · indkaldelse, forsvar, hjemsendelse, sejr ved 165 og tab af kronen ved 491
```

## Regelgrundlag og motorprøver

```text
Proof-Driven Development · sha256:16eded04014ecb860cef7c41d7aa55f4a400ea2071dadc6e6c67a45856294c44
Model PASS  Readiness PASS  Required checks UNKNOWN  Evidence gate UNKNOWN
Regelversion sha256:16eded04014ecb860cef7c41d7aa55f4a400ea2071dadc6e6c67a45856294c44 stemmer med de registrerede filer. 353 eksempler. Ingen spilsvar afprøvet.
Regelversion sha256:16eded04014ecb860cef7c41d7aa55f4a400ea2071dadc6e6c67a45856294c44 stemmer med de registrerede filer. 64 eksempler. Ingen spilsvar afprøvet.
12 lydfiler og 7 scenarier med fast revision. Kør også Rust og browserprøverne.
210 motivfamilier, 122 handlinger, 6 SVG, 3 billedark og 24 prøvebeskrivelser kontrolleret.
64 af 64 svar stemmer i den lokale reference. Ingen integreret klient afprøvet.
Bevy ECS · sha256:16eded04014ecb860cef7c41d7aa55f4a400ea2071dadc6e6c67a45856294c44
32 af 353 eksempler bestod. 321 blev ikke kørt.
Tre slutstillinger i to oprettelsesordener stemmer. Modprøven gav told til den forkerte ejer.
Afgrænset kontrol uden grafik. Den samlede spilmotor mangler fortsat at blive verificeret.
Ran 2 tests in 0.197s
Ran 54 tests in 0.931s
```

```text
test result: ok. 7 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 2 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
OK spil
test result: ok. 4 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
OK sydhavn
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.02s
OK helsingoer
test result: ok. 65 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.54s
OK riget
gather · 4 faste svar og 1 supplerende svar stemmer.
work · 3 faste svar og 2 supplerende svar stemmer.
OK helsingoer chromium
OK helsingoer firefox
OK helsingoer webkit
OK sydhavn chromium
OK sydhavn firefox
OK sydhavn webkit
```
