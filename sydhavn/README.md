# Fra skov til skib

**Danernes Tidsalder · første spilbare prøve i Sydhavn**  
Åbn `Fra-skov-til-skib.html` i en browser. Filen indeholder hele prøven. Der er ingen installation eller konto. På pc, tablet og smartphone spiller du i [bredformat](../kilder/bredformat.md). I højformat venter spillet på, at du vender skærmen. Var spillet på pause, bliver det på pause.

## Sådan får du færgen i vandet

1. **Hent træ.** Asger er valgt fra starten. Tryk på øksen eller skiltet **Skov**. Vælg eventuelt flere bønder, én ad gangen, ved at trykke på deres portrætter. Hver bonde går i fire sekunder og leverer derpå to træ for hver fem arbejdssekunder. Der er tre skovpladser.
2. **Byg havn.** Ved 12 træ kan du trykke på hammeren eller **Havnegrund**. En ledig bonde i byen bygger i 12 sekunder. Hvis alle er ude, vælger du en bonde og bruger **Hjem**. Skovarbejdet kan fortsætte imens.
3. **Byg færge.** Når havnen er klar, koster det 10 træ at bestille en færge. Den er klar efter 10 sekunder. Du kan se den ved kajen eller spille igen.

Prøv først med Asger alene og derefter med tre skovarbejdere. Hvor meget tid sparer du ved at sende flere til skoven? Uret begynder ved den første gyldige ordre. Du kan spille med normal, dobbelt eller firedobbelt hastighed.

| Handling | Pc | Tablet og smartphone |
| --- | --- | --- |
| Vælg en bonde | Klik på figur eller portræt, eller tryk 1–4 | Tryk på figur eller portræt |
| Vælg flere | Træk en ramme eller brug Skift. Ctrl og et ciffer gemmer en gruppe | Send bønderne af sted én ad gangen |
| Udfør en ordre | Brug knapper, højreklik på målet eller tryk T, B eller F | Tryk på en handling eller et skilt på kortet |
| Stands eller gå tilbage | S eller H | Stop eller Hjem |
| Flyt og zoom | Piletaster, midterknap, minikort, hjul, plus og minus | Træk med én finger, knib med to eller brug zoomknapperne |
| Vis byen, hold pause, skift fart | Enter, mellemrum, X | Sigtekorn, pauseknap, hastighed |
| Hjælp og genstart | Spørgsmålstegn og genstart i toppen | Tryk på spørgsmålstegnet for at se begge muligheder |

Stop bevarer bondens sted, men sletter uafsluttet arbejde. En færge kan afbestilles. Hvis arbejdet allerede er begyndt, får du ingen træ tilbage. Spillet gemmer ikke en kamp, når du genindlæser filen. **Sydhavn** er et fiktivt træningssted. Prøven slutter ved første søsætning. Sejlads, modstandere og erobring ligger uden for denne milepæl.

## Byg fra kildekoden

Kør i projektets rod med Rust, Cargo og Python 3. Rust-målet og værktøjet installeres én gang. Hvis du har den færdige spilfil, kan du springe hele dette afsnit over.

```sh
rustup target add wasm32-unknown-unknown
cargo install wasm-bindgen-cli --version 0.2.130 --locked --root sydhavn/target/vaerktoej
python3 sydhavn/byg.py
```

Byggeren finder først det lokale værktøj og derefter et på PATH. Du kan vælge en bestemt fil med `--bindgen`. Med afhængighederne i Cargo-cache kan du bruge `--offline`. Resultatet hedder `sydhavn/dist/Fra-skov-til-skib.html`. Buildet bruger [de låste versioner](Cargo.lock), Rust, Bevy ECS og WebAssembly.

Hvis telefonens filviser kun viser en forhåndsvisning, kan en browser åbne filen fra en lokal webserver. På et privat netværk kan du køre `python3 -m http.server 8040 --directory sydhavn/dist` fra projektroden og åbne `http://<computerens lokale IP>:8040/Fra-skov-til-skib.html` fra enheden. Kun indholdet af mappen med spilfilen deles. Stop serveren med Ctrl+C.

## Efterprøv spillet

[Prøveplanen](proeve.md) forbinder handlinger med GDD og de forud fastlagte målepunkter. [Spilkontrollen](../kontrol/sydhavn.md) beskriver de udførte prøver. [Motorgennemgangen](../kontrol/m1a/status.md) dækker særskilt den første arbejdsrunde.

```sh
python3 -m udvikling klar
cargo test --locked --manifest-path sydhavn/Cargo.toml
node sydhavn/tests/browser.cjs
```

Den sidste prøve bruger Node og Playwright Core med en installeret Chromium. Angiv eventuelt `BROWSER_BIN` som sti til browseren. Andre motorer vælges med `BROWSER=firefox` eller `BROWSER=webkit`. Til en lokal prøve med Node kan du installere afhængighederne i den ignorerede byggemappe.

```sh
npm install --prefix sydhavn/target/klienttest playwright-core@1.62.1
sydhavn/target/klienttest/node_modules/.bin/playwright-core install chromium
NODE_PATH=sydhavn/target/klienttest/node_modules node sydhavn/tests/browser.cjs
```

Sæt `BILLEDER` til en mappe for skærmbilleder og `ZOOM=1` for yderligere udsnit. Testprogrammet styrer browserens ur og giver ordrer gennem betjeningen. Rust læser ingen facitfil. [Byen og uret](src/lib.rs) bor i Bevy ECS. [Kortet](web/kort.js) bruger den sidst afgjorte stilling og tegner bevægelse mellem sekunderne. [Betjeningen](web/spil.js) sender spillerordrer til den samme simulation som [prøverne uden vindue](tests/spil.rs). Se [billedkilder](assets/README.md).
