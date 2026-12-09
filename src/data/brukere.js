// Testbrukere for innloggingen i prototypen (oppgave 3) – Suheyb
// Ingen ekte passord. I OneDevOS skjer innloggingen på plattformen.
//
// tilgang styrer hva brukeren får se (se docs/roller-og-tilgang.md):
//   'handverker' – mobilappen, bare egne oppdrag
//   'leder'      – huben for kontoret, og kan se dagen til alle ansatte
// Feltet heter tilgang fordi ansatte allerede har feltet rolle (yrke, f.eks. «Tømrer»).
import { ansatte } from './testdata.js'

export const HANDVERKER = 'handverker'
export const LEDER = 'leder'

export const tilgangsnavn = {
  [HANDVERKER]: 'Håndverker',
  [LEDER]: 'Kontor / leder',
}

export const brukere = [
  ...ansatte.map((a) => ({ ...a, tilgang: HANDVERKER })),
  {
    id: 'leder-1',
    navn: 'Eva Berg',
    fornavn: 'Eva',
    etternavn: 'Berg',
    rolle: 'Kontorleder',
    bedrift: 'OneDev',
    tilgang: LEDER,
  },
]
