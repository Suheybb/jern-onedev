# Testing sprint 2

Sjekkliste til når vi tester appen på torsdag. Skriv ok eller feil under resultat.

Testet av: Abshir

Dato: 10.12.2026, kl. 17.30. Testet det som lå i main, i Codespaces.

| Hva vi tester | Hva som skal skje | Resultat |
|---|---|---|
| Logge inn som håndverker | Kommer til dagens oversikt | ok |
| Logge inn som leder | Kommer til huben | ok |
| Håndverker prøver å gå til /hub | Blir sendt tilbake | ok |
| Logge ut | Kommer til innloggingen | ok |
| Åpne en henvendelse | Riktig kunde kommer opp | ok |
| Starte befaring | Befaringen åpner seg | ok, etter Bekreft oppmøte |
| Booke neste steg | Avtalen vises i dagens oversikt og i huben | ikke ferdig |
| Booke uten å velge dato | Får beskjed om at dato mangler | ikke ferdig |
| Sende tilbud | Kunden får det på mobilen | ok |
| Kunden godtar | Huben viser Avtale landet | ok |
| Kunden avslår | Huben viser Avslått | ikke ferdig |
| Kunden vil endre noe | Håndverkeren ser kommentaren og kan sende nytt tilbud | ikke ferdig |
| Tallene i huben | Stemmer med tabellen | ok |
| Kartet i huben | Viser hvem som er på hvilken jobb | feil, se under |
| Ansatt som ikke deler posisjon | Er ikke på kartet, bare i lista | ok |
| Varsel om oppfølging | Viser riktig antall, og går bort når noen følger opp | ikke ferdig |
| Skru av posisjon | Den ansatte forsvinner fra kartet | ikke ferdig |
| Se hva som lagres om meg | Stemmer med gdpr.md | ikke ferdig |
| Be om sletting | Får beskjed om at det er sendt | ikke ferdig |
| Hele appen på mobil | Alt går an å lese og trykke på | ikke testet på ekte mobil |

## Feil vi fant

| Hva var feil | Hvem fikser |
|---|---|
| Kartet viser 403 Access blocked fra OpenStreetMap, både i appen og i huben. Kan skyldes Codespaces, må sjekkes lokalt. | Oskar |
| Posisjonen vises fortsatt etter kl. 16, og det står GPS aktiv til 16:00 etter at klokka har passert 16. | Oskar |
| Lista i huben heter Sporing av ansatte og Sporet. Det høres ut som overvåking. Deler posisjon passer bedre. | Oskar |
| Tilbake-pila fra henvendelsen sender deg ut til innloggingen i stedet for dagens oversikt. | Suheyb |
| Samme jobb har forskjellig status. Appen sier Pågår, henvendelsen sier Ny, og huben sier Ikke sendt. Appen står fortsatt på Pågår etter at kunden har godtatt. | George |
| Det finnes ingen lenke til personvern på dagens oversikt, og /personvern virker ikke i main. | Laiba |
| SMS-en sier bare Svar OK for å bekrefte. Den bør nevne at kunden kan avslå eller be om endring. | Adrian |

## Oppsummering

Hovedflyten virker: innlogging, henvendelse, befaring, tilbud, OK fra kunden og Avtale landet i huben. Booking, flere svar fra kunden, varsel om oppfølging og personvernskjermen var ikke i main da vi testet. Kartet må fikses før fredag.
