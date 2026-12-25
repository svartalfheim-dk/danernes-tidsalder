# Spilprøven Fra skov til skib

## Opgave

Afprøv opstillingen i [kapitel 02](../regler/spilleregler.md#02--start-kort-og-prøveforløb) fra en ledig bonde til den første søsætning. [Opdraget](../kontrol/m1a/mandat.md) gælder denne lokale spilprøve. [Hovedmodellens spørgsmål om introduktionen](../gdd-graph.md#gdd-question-question.first-action) er åbent. Forsøget afprøver træordren fra kapitel 03 i denne ene opstilling og fastlægger ingen introduktion i det øvrige spil. Bevar modellens spærring for den permanente løsning og dens godkendelse.

## Krav før kode

Grundlaget er regelversion `sha256:47df97887cfb89dbf64c1a681ff6be88491c7da6effb48d28f02d18f5ba30a24`. Brug [spilhandlingerne](../regler/handlinger.md), [motorreglen](../regler/rust-og-bevy.md) og de [forud fastlagte målepunkter](../kontrol/grafik.md#målepunkter-i-sydhavn) som uafhængig målestok. Test både med og uden den grafiske klient.

| Udsnit af GDD | Krav i prøven | Fejl som prøven skal afsløre |
| --- | --- | --- |
| action.setup, action.mission, action.first-action | En bonde er markeret. Ved ordre vises straks Henter træ. Der er stadig 3 træ. | Ukendt arbejder, udtømt skov, fjerde plads eller passiv visning giver gevinst. |
| action.tick, action.order, action.commands, action.waypoint | Enkeltspiller. Fire skridt fra byen. Stop på stedet nulstiller den aktive periode. Gruppeafslag er samlet. | Genlevering ændrer betalingen. En pause, tegning eller ny ordre tæller som arbejdstid. |
| action.gather, action.work | Ved 4 ankommer bonden. Ved 8 er der 3 og ved 9 er der 5. Højst tre samtidige arbejdere. | En rest bliver negativ, levering kommer tidligt, eller to forskellige starttider giver fælles levering. |
| action.site, action.production | En ledig bonde i byen reserveres sammen med vandgrunden. Betal 12 ved 29, færdig ved 41. | Ved 28 er der kun 11. Intet fundament og ingen betaling. En dobbeltordre må heller ikke betale igen. |
| action.train, action.queue | Stop arbejdet ved 54. Betal 10. En køplads bruges i 10 sekunder. | Ved 53 er der kun 9. Før arbejde refunderes prisen ved afbestilling. Efter ét sekund gives intet tilbage. |
| action.mission, action.result, action.camera | Ved 64 ligger én færge ved kajen. Der er 1 på lager og 40 i skoven. Uret fryser. Zoom og panorering bevarer markeringen. | Sejr ved bestilling, dobbelt levering, ændret saldo ved zoom eller aktivitet efter slut. |

Tallene gælder kun referenceforløbet. Med flere arbejdere eller senere ordrer skal uret afvige. Test også udtømning og genstart. Prøven har kun én egen by, ét langhus, én skov og én vandgrund. Der er ingen fjende, forsørgelse, skat, kamp, sejlads efter søsætning eller netværk. Vælg et tilgængeligt mål på kortet eller i kommandofeltet. Bevægelsen foregår på kanten mellem by og skov. De forskellige pladser inde i byen har samme knude. Ved utilstrækkeligt træ efter en betalt afbestilling skal spilleren enten kunne fortsætte med resten eller starte prøven forfra.

## Bredformat

[Mikkels skærmkrav](../kilder/bredformat.md) gælder pc, tablet og smartphone. Spillet er kun aktivt, når visningsfeltet er bredere end højt. Et kvadratisk eller stående vindue skal kun vise vejledning om at vende skærmen. Drej under byggeri, vent fem sekunder, og giv en ordre via tastaturet. Tid, betaling, opgave og gældende manuel pause skal være uændrede. Vend tilbage til bredformat. Arbejdet skal fortsætte fra samme sted uden at indhente ventetiden, medmindre spilleren selv havde sat på pause. Kontrollér også adgang til skov, havnegrund og alle fire portrætter på de små skærme.
