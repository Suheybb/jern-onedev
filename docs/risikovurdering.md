# Risikovurdering

Sprint 1 og 2 · Gruppe Jern

Her har vi skrevet ned det som kan gå galt i prosjektet, hvor sannsynlig det er, hvor ille det blir og hva vi gjør for å unngå det. Vi bruker Lav, Middels og Høy.

## Prosjektet

| # | Hva kan gå galt | Sannsynlighet | Konsekvens | Hva vi gjør |
|---|---|---|---|---|
| 1 | Noen blir ikke ferdig med sin del | Middels | Høy | Vi skriver standup i Discord hver dag. Står noen fast, sier de ifra med en gang så vi kan hjelpe. |
| 2 | Folk glemmer å føre timer i Scrumwise | Høy | Middels | Vi minner hverandre på det i Discord. George sjekker Scrumwise før torsdag kveld. |
| 3 | Vi står fast med koden | Middels | Middels | Vi lager skjermene med fast tekst først og kobler på data etterpå. Vi spør hverandre og bruker AI til hjelp. |
| 4 | Vi har tatt på oss for mye i sprinten | Middels | Høy | Hovedflyten kommer først. Det vi ikke rekker, flytter vi til sprint 2. |
| 5 | Repoet eller testdataen blir forsinket, så de andre må vente | Lav | Høy | Fristen er tirsdag kl. 12. Mens vi venter, kan vi lage skjermene med plassholdere. |
| 6 | Vi skriver over hverandres kode i Git | Middels | Middels | Alle jobber bare i sin egen fil og tar `git pull` før de starter. |
| 7 | Noen har jobb og kan ikke være med på møter | Høy | Lav | Vi tar møtene skriftlig i Discord, så alle kan svare når de har tid. |
| 8 | Vi får ikke nok folk til brukertesten | Middels | Middels | Vi spør familie og venner som jobber i felt, og bruker intervjuene vi allerede har. |

## Sikkerhet

| # | Hva kan gå galt | Sannsynlighet | Konsekvens | Hva vi gjør |
|---|---|---|---|---|
| 9 | Et passord eller en API-nøkkel havner i repoet | Lav | Høy | Vi legger aldri passord eller nøkler i koden. Repoet er privat. |
| 10 | Ekte personopplysninger havner i testdataen | Lav | Høy | Vi bruker bare oppdiktede navn og telefonnumre. |
| 11 | Noen utenfor gruppa får tilgang til repoet | Lav | Middels | Bare vi i gruppa er lagt til, og alle bruker sin egen GitHub-bruker. |

## Nytt i sprint 2

| # | Hva kan gå galt | Sannsynlighet | Konsekvens | Hva vi gjør |
|---|---|---|---|---|
| 12 | Kontoret bruker kartet til å følge med på de ansatte hele dagen | Middels | Høy | Kartet viser bare jobben man er sjekket inn på, ikke ruta. GPS er av etter kl. 16, og den ansatte kan skru av deling selv. |
| 13 | Noen tror innloggingen uten passord er god nok i en ekte app | Lav | Høy | Vi skriver i README at det bare gjelder prototypen. OneDev har ekte innlogging. |
| 14 | Ansatte føler at de må si ja til å dele posisjon | Middels | Middels | Bryteren er bare et ekstra valg, og appen virker like godt uten. Se gdpr.md. |
| 15 | Noen committer rett til main eller får konflikter i Git | Middels | Middels | Alle jobber på egen gren og lager pull request. Suheyb ser over før han merger. |
| 16 | Ting er ikke ferdig til testen torsdag | Middels | Middels | Vi ber om at det meste er klart før kl. 14. Det som mangler, skriver vi som ikke ferdig og tester på fredag. |

## Videre

Vi går gjennom listen på retroen. Hvis noe nytt dukker opp, legger vi det til, og tiltak som ikke funker, endrer vi.
