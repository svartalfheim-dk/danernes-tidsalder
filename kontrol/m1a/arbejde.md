# Gennemgang af action.work

24. december 2026. Afleveringen ændrede kun `spil/src/arbejde.rs`. Første gennemgang afslørede en forkert varekode i opgavebeskrivelsen til den lokale worker. Begge kørsler af den uafhængige kontrol meldte UNKNOWN for arbejde, selv om de interne prøver var grønne. Den udgave blev afvist. I andet forsøg blev kun de tre forekomster af `wood` i Rust-koden og dens egne prøver erstattet med `træ`. De eksterne eksempler er uændrede.

Gennemgang af den nye kode viser sortering og fjernelse af dubletter før fordeling, højst tre skovpladser og afregning på positive multipla af fem aktive sekunder. Hver afregning bruger den integrerede træfunktion og tager højst resten. Koden forudsætter fælles arbejdstid for de opgivne arbejdere. Individuelle starttider kræver særskilte kald. Andre varer er udeladt.

Syv Rust-prøver af reglerne og to af indlæsningen bestod. Formatering og Clippy med advarsler som fejl bestod. `python3 -m pdd.sydhavn --pakke arbejde` og værtskørslen med ren bygning bestod med syv faste og tre supplerende svar. Kontrollens fejlkopier blev afvist. Ordre, gang og tid i et sammenhængende spil prøves separat.

- Regelversion `sha256:47df97887cfb89dbf64c1a681ff6be88491c7da6effb48d28f02d18f5ba30a24`.
- Kode efter integration `sha256:33ea981cd3a37dd203f4e8e056b5e07e345267688317ac94271d77861d62a96b`.
