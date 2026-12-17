# Jern – OneDev «Dagen i felt»

Prototype laget av gruppe Jern i PRO203 Smidig prosjekt ved Høyskolen Kristiania, høsten 2026. Caset er «Dagen i felt» fra OneDev Solutions.

Konseptet heter **«Avtalen der og da»**. Håndverkeren ser dagen sin i appen, drar på befaring, lager tilbudet på stedet og sender det til kunden, som kan godta det på mobilen med en gang. Kontoret følger alt i huben. Roller, tilgang og personvern er bygget inn, så hver ansatt bare ser det de skal.

## Prøv prototypen

**Live:** https://jern-onedev.vercel.app

Prototypen har innlogging uten passord. Du velger en testbruker:

| Testbruker | Tilgang | Hva du ser |
|---|---|---|
| Ola Nordmann (maler og prosjektleder) | Håndverker | Mobilappen med egne oppdrag |
| Kari Solberg (tømrer) | Håndverker | Mobilappen med egne oppdrag |
| Henrik Nilsen (elektriker) | Håndverker | Mobilappen med egne oppdrag |
| Eva Berg (kontorleder) | Kontor / leder | Huben for kontoret, og dagen til hver ansatt |

Kunden logger ikke inn. Kundens visning ligger på `/kunde`.

## Gå gjennom flyten (ca. 5 minutter)

1. Logg inn som **Ola**. Du kommer til Dagens oversikt med dagens jobber og kart.
2. Åpne en henvendelse, bekreft oppmøte og start befaringen.
3. Fyll ut befaringen og trykk **Lag tilbud**.
4. Kontroller tilbudet og send det. Du kommer til kundens mobil.
5. Godta tilbudet som kunden. Etter to sekunder vises Avtale bekreftet.
6. Logg ut og logg inn som **Eva**. Huben viser avtalen med status «Avtale landet», kartet over de ansatte og varsel om oppfølging.
7. Test tilgangen: logg inn som Ola og skriv `/hub` i adressefeltet. Du blir sendt tilbake, fordi en håndverker ikke har tilgang til huben.

Prototypen lagrer det du gjør i nettleseren (localStorage). Vil du starte på nytt, sletter du nettstedsdataene for siden.

## Hva som er bygget, og hva som ikke er det

**Bygget:**

- Mobilappen: Dagens oversikt, Henvendelse, Befaring, Kontroller tilbud, Avtale bekreftet og Personvern
- Kundens mobil med svar på tilbudet
- Huben for kontoret med status på alle tilbud, kart og oppfølgingsvarsel
- Booking av neste steg, som vises både i Dagens oversikt og i huben
- Innlogging med roller og tilgangsstyring
- Personvern: samtykke, innsyn og sletteforespørsel, og GPS bare i arbeidstiden

**Ikke bygget (avgrenset i prototypen):**

- Ingen server eller database. All data er testdata (`src/data/`).
- Ingen ekte SMS. Kundens mobil er en simulering.
- Ingen passord. Den ekte løsningen bruker innloggingen på OneDevOS.
- Menypunktene Henvendelser, Ansatte og Innstillinger i huben, og en egen admin-rolle

## Kjente begrensninger

Disse er kjent og ikke rettet, rettelsene krever ny funksjonalitet.

**Tilbud fra andre ansatte enn Ola vises ikke i huben**
- Når for eksempel Kari sender et tilbud og kunden godtar, blir svaret lagret riktig. Men huben viser henvendelsen som "Ny henvendelse."
- Logg inn som Kari og trykk deg gjennom til lag tilbud, send tilbudet og godta som kunde, logg da inn som Eva og åpne huben.

**Insjekk på befaring vises ikke på dagens oversikt.**
- Insjekken lagrer bare i befaringsutkastet.
- Logg inn som Ola, registrer innsjekk på Befaring siden og gå tilbake til dagens oversikt.

**"Se hva kontoret ser", sender tilbake til første side**
- Logget inn som Ola, og  går gjennom hele flyten. Når man trykker på "Se hva kontoret ser", blir man sendt til startsiden.

**Annet**
- Ingen nullstill knapp, må slette dataen for å starte på nytt.

## Dokumentasjon i repoet

| Fil | Innhold |
|---|---|
| `docs/roller-og-tilgang.md` | Roller, tilgangstabell og hvordan bedriftenes data holdes adskilt |
| `docs/gdpr.md` | Personvern og hvilke opplysninger som lagres |
| `docs/risikovurdering.md` | Risikovurdering |
| `docs/brukertest.md` | Brukertesten |
| `docs/testing/sprint2.md` | Testlisten fra sprint 2 |

Prosjektrapporten, prosjektresultatet og refleksjonsnotatene er levert i Wiseflow.

## Slik jobbet vi i Git

- Én gren per oppgave i backlogen, med navn som `feature/3-innlogging`. Nummeret er oppgavenummeret i Scrumwise.
- Hver oppgave ble merget til `main` med en pull request. Se fanen Pull requests → Closed.
- I sprint 1 pushet de fleste rett til `main`. Det ga konflikter, så etter retrospektivet gikk vi over til grener og pull requests.
- Prototypen publiseres automatisk på Vercel fra `main`.

## Kjør lokalt

Krever Node.js 20.19 eller nyere (eller 22.12 og nyere).

```
git clone https://github.com/Suheybb/jern-onedev.git
cd jern-onedev
npm install
npm run dev
```

Åpne http://localhost:5173.

## Gruppa

| Navn | Rolle |
|---|---|
| Abshir Arale | Produkteier |
| Suheyb Isse | Scrum Master |
| Abdikarim Aweys Abukar | Utvikler |
| Adrian Klausen Berset | Utvikler |
| George Danso | Utvikler |
| Laiba Zia | Utvikler |
| Mohammed Ali | Utvikler |
| Oskar Wojciech Weichert | Utvikler |

## For utviklere

### Skjermer og ansvarlige

| Rute | Skjerm | Fil | Ansvarlig |
|---|---|---|---|
| `/innlogging` | Innlogging | `src/screens/Innlogging.jsx` | Suheyb |
| `/` | Dagens oversikt | `src/screens/DagensOversikt.jsx` | Suheyb |
| `/henvendelse` | Henvendelse | `src/screens/Henvendelse.jsx` | Abdikarim |
| `/befaring` | Befaring | `src/screens/Befaring.jsx` | Abdikarim |
| `/tilbud` | Kontroller tilbud | `src/screens/KontrollerTilbud.jsx` | Adrian |
| `/kunde` | Kundens mobil | `src/screens/KundensMobil.jsx` | Adrian |
| `/bekreftet` | Avtale bekreftet | `src/screens/AvtaleBekreftet.jsx` | George |
| `/hub` | Huben – kontoret | `src/hub/Hub.jsx` | Mohammed |
| `/personvern` | Personvern | `src/screens/Personvern.jsx` | Laiba |

- Testbrukere og tilgang: `src/data/brukere.js`, `src/components/KreverTilgang.jsx`
- Testdata: `src/data/testdata.js` (Oskar)
- Kart: `src/components/Kart.jsx` og `src/hub/HubKart.jsx`
- Felles mobilramme: `src/components/Mobilramme.jsx`

### Tilbudsstatuser

Appen og huben bruker navn fra `src/data/statuser.js`.

| Status | Betyr |
|---|---|
| Ny henvendelse | Kunden har sendt inn en henvendelse. |
| Befaring booket | Tidspunktet for befaring er avtalt. |
| Tilbud sendt | Tilbudet er sendt til kunden, som kan svare. |
| Avtale landet | Kunden har godtatt tilbudet. |
| Avslått | Kunden har avslått tilbudet. |
| Endring ønsket | Kunden ber om en endring i tilbudet. |

Hvert tilbud har sin egen lagrede status. Eldre verdier fra sprint 1 vises med tilsvarende nytt navn. Tilbud som ennå ikke er sendt, beholder merket «Ikke sendt». Ugyldige eller ukjente verdier vises som et grått merke med «Ukjent status».
