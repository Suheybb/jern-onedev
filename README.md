# Jern – OneDev «Dagen i felt»

Prototype for PRO203 Smidig prosjekt, gruppe Jern. React + Vite.

## Kom i gang

```
git clone https://github.com/Suheybb/jern-onedev.git
cd jern-onedev
npm install
npm run dev
```

Åpne http://localhost:5173.

## Skjermer og ansvarlige

| Rute | Skjerm | Fil | Ansvarlig |
|---|---|---|---|
| `/` | Dagens oversikt | `src/screens/DagensOversikt.jsx` | Suheyb |
| `/henvendelse` | Henvendelse | `src/screens/Henvendelse.jsx` | Abdikarim |
| `/befaring` | Befaring | `src/screens/Befaring.jsx` | Abdikarim |
| `/tilbud` | Kontroller tilbud | `src/screens/KontrollerTilbud.jsx` | Adrian |
| `/kunde` | Kundens mobil | `src/screens/KundensMobil.jsx` | Adrian |
| `/bekreftet` | Avtale bekreftet | `src/screens/AvtaleBekreftet.jsx` | George |
| `/hub` | Huben – kontoret | `src/hub/Hub.jsx` | Mohammed |
| `/personvern` | Personvern | `src/screens/Personvern.jsx` | Laiba |

- Testdata: `src/data/testdata.js` (Oskar)
- Kart: `src/components/Kart.jsx` (Oskar)
- Felles mobilramme: `src/components/Mobilramme.jsx`
- Dokumentasjon: `docs/`

## Tilbudsstatuser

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

## Regler

- Jobb bare i dine egne filer, så unngår vi konflikter.
- Kjør `git pull` før du begynner, og commit og push ofte.
- Ingen passord, nøkler eller ekte personopplysninger i repoet.
