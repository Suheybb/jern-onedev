import { NY_HENVENDELSE } from '../data/statuser.js'

const ETT_DOGN_MS = 24 * 60 * 60 * 1000

export function trengerOppfolging(henvendelse, naa = Date.now()) {
  // Eksisterende henvendelser bruker fortsatt statusen «Ny».
  const status =
    henvendelse.status === 'Ny'
      ? NY_HENVENDELSE
      : henvendelse.status

  const opprettet =
    typeof henvendelse.opprettet === 'string'
      ? Date.parse(henvendelse.opprettet)
      : NaN

  if (!Number.isFinite(opprettet)) {
    return false
  }

  return (
    status === NY_HENVENDELSE &&
    naa - opprettet > ETT_DOGN_MS
  )
}