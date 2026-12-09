// Felles tilbudsstatuser for appen og huben.
export const NY_HENVENDELSE = 'Ny henvendelse'
export const BEFARING_BOOKET = 'Befaring booket'
export const TILBUD_SENDT = 'Tilbud sendt'
export const AVTALE_LANDET = 'Avtale landet'
export const AVSLATT = 'Avslått'
export const ENDRING_ONSKET = 'Endring ønsket'

const ukjent = { tekst: 'Ukjent status', farge: '#4b5563', bakgrunn: '#f3f4f6' }
const ikkeSendt = { ...ukjent, tekst: 'Ikke sendt' }
const merker = new Map([
  [NY_HENVENDELSE, { farge: '#dc2626', bakgrunn: '#fef2f2' }],
  [BEFARING_BOOKET, { farge: '#0f766e', bakgrunn: '#f0fdfa' }],
  [TILBUD_SENDT, { farge: '#2563eb', bakgrunn: '#eff6ff' }],
  [AVTALE_LANDET, { farge: '#15803d', bakgrunn: '#f0fdf4' }],
  [AVSLATT, { farge: '#991b1b', bakgrunn: '#fef2f2' }],
  [ENDRING_ONSKET, { farge: '#7c3aed', bakgrunn: '#f5f3ff' }],
])

// Behold kompatibilitet med sprint 1-data og lagrede tilbud.
const gamleTilbudsstatuser = new Map([
  ['Sendt', TILBUD_SENDT],
  ['Bekreftet', AVTALE_LANDET],
  ['Spørsmål', ENDRING_ONSKET],
  ['Ikke aktuell', AVSLATT],
])

export function normaliserTilbudsstatus(status) {
  return gamleTilbudsstatuser.get(status) ?? status
}

export function tilbudsstatusMerke(status) {
  const normalisert = normaliserTilbudsstatus(status)
  if (normalisert === 'Ny' || normalisert === 'Ikke sendt') return ikkeSendt
  const farger = merker.get(normalisert)
  return farger ? { tekst: normalisert, ...farger } : ukjent
}

export function hentLagredeTilbudsstatuser() {
  try {
    const lagret = JSON.parse(localStorage.getItem('tilbudStatus'))
    return lagret && typeof lagret === 'object' && !Array.isArray(lagret) ? lagret : {}
  } catch {
    return {}
  }
}
