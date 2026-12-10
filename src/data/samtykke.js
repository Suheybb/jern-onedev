// Om den ansatte deler posisjon med kontoret (personvern, oppgave 7).
// Valget lagres bare i nettleseren. Uten lagret valg brukes samtykkePosisjon fra testdata.

export const SAMTYKKE_HENDELSE = 'samtykke-endret'
const NOKKEL = 'delerPosisjon'

function lesAlle() {
  try {
    const lagret = JSON.parse(localStorage.getItem(NOKKEL))
    return lagret && typeof lagret === 'object' && !Array.isArray(lagret) ? lagret : {}
  } catch {
    return {}
  }
}

export function hentSamtykke(ansatt) {
  if (!ansatt) return false
  const lagret = lesAlle()[ansatt.id]
  return typeof lagret === 'boolean' ? lagret : ansatt.samtykkePosisjon === true
}

export function settSamtykke(ansattId, deler) {
  const alle = lesAlle()
  alle[ansattId] = deler
  try {
    localStorage.setItem(NOKKEL, JSON.stringify(alle))
  } catch {
    console.warn('Kunne ikke lagre valget på enheten.')
  }
  window.dispatchEvent(new Event(SAMTYKKE_HENDELSE))
}

// GPS er bare på i arbeidstiden (gpsAktivFra–gpsAktivTil, f.eks. 8:00–16:00).
function minutter(klokke) {
  const [t, m] = String(klokke).split(':').map(Number)
  return t * 60 + (m || 0)
}

export function erGpsAktiv(ansatt, naa = new Date()) {
  if (!ansatt?.gpsAktivFra || !ansatt?.gpsAktivTil) return false
  const n = naa.getHours() * 60 + naa.getMinutes()
  return n >= minutter(ansatt.gpsAktivFra) && n < minutter(ansatt.gpsAktivTil)
}
