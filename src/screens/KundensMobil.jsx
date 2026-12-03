import { useEffect, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import Mobilramme from '../components/Mobilramme.jsx'
import { tilbud } from '../data/testdata.js'

// Skjerm: «Kundens mobil» i Figma
// Ansvarlig: Adrian
// Simulerer kundens telefon. Det sendes ingen ekte SMS.
// steg 0 = tilbudet er mottatt, 1 = kunden har svart OK, 2 = bekreftelsen er mottatt

// Lagrer status i localStorage under 'tilbudStatus' (avtalt med huben).
// Verdiene må skrives nøyaktig: "Sendt", "Bekreftet", "Spørsmål", "Ikke aktuell".
function lagreStatus(id, status) {
  let alle = {}
  try {
    alle = JSON.parse(localStorage.getItem('tilbudStatus')) ?? {}
  } catch {
    alle = {}
  }
  alle[id] = status
  localStorage.setItem('tilbudStatus', JSON.stringify(alle))
}

function klokkeslettNa() {
  const d = new Date()
  return `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`
}

export default function KundensMobil() {
  const navigate = useNavigate()
  const { state } = useLocation()
  const tilbudId = state?.tilbudId ?? 'tilbud-1'
  const valgt = tilbud.find((t) => t.id === tilbudId)

  const [steg, setSteg] = useState(0)
  const [klokkeslett] = useState(klokkeslettNa)

  // Etter OK: bekreftelse etter 1 sekund, deretter videre til Avtale bekreftet etter 2 sekunder til
  useEffect(() => {
    if (steg === 1) {
      const t = setTimeout(() => setSteg(2), 1000)
      return () => clearTimeout(t)
    }
    if (steg === 2) {
      const t = setTimeout(() => navigate('/bekreftet', { state: { tilbudId } }), 2000)
      return () => clearTimeout(t)
    }
  }, [steg, navigate, tilbudId])

  if (!valgt) {
    return (
      <Mobilramme tittel="OneDev" tilbake>
        <p>Fant ikke tilbudet ({tilbudId}).</p>
      </Mobilramme>
    )
  }

  function svarOK() {
    if (steg !== 0) return // hindrer dobbeltrykk
    lagreStatus(valgt.id, 'Bekreftet')
    setSteg(1)
  }

  const tilbudsTekst = state?.smsTekst ?? valgt.smsTekst
  const bekreftelse = valgt.bekreftelseMelding ?? 'Takk! Avtalen er bekreftet.'

  return (
    <Mobilramme tittel="OneDev" tilbake>
      <p style={styles.tid}>Kundens mobil · I dag {klokkeslett}</p>

      <div style={{ ...styles.boble, ...styles.fraOneDev }}>{tilbudsTekst}</div>

      {steg >= 1 && (
        <div style={styles.hoyre}>
          <div style={{ ...styles.boble, ...styles.fraKunde }}>OK</div>
          <div style={styles.levert}>Levert</div>
        </div>
      )}

      {steg >= 2 && <div style={{ ...styles.boble, ...styles.fraOneDev }}>{bekreftelse}</div>}

      <div style={styles.bunn}>
        {steg === 0 && (
          <button style={styles.svarOk} onClick={svarOK}>
            Svar OK
          </button>
        )}
        <input disabled placeholder="Skriv en melding ..." style={styles.felt} />
      </div>
    </Mobilramme>
  )
}

const styles = {
  tid: { textAlign: 'center', fontSize: 12, color: '#6b7280', margin: '4px 0 12px' },
  boble: {
    maxWidth: '80%',
    padding: '12px 16px',
    borderRadius: 18,
    fontSize: 15,
    lineHeight: 1.4,
    marginBottom: 12,
  },
  fraOneDev: { background: '#e8ebf0', color: '#111827', alignSelf: 'flex-start' },
  fraKunde: { background: '#2563eb', color: '#fff', fontWeight: 600, marginBottom: 4 },
  hoyre: { display: 'flex', flexDirection: 'column', alignItems: 'flex-end', marginBottom: 12 },
  levert: { fontSize: 11, color: '#6b7280' },
  bunn: { marginTop: 32 },
  svarOk: {
    width: '100%',
    padding: 14,
    marginBottom: 12,
    borderRadius: 12,
    border: 'none',
    background: '#2563eb',
    color: '#fff',
    fontSize: 16,
    fontWeight: 600,
    cursor: 'pointer',
  },
  felt: {
    width: '100%',
    boxSizing: 'border-box',
    padding: '14px 16px',
    borderRadius: 999,
    border: '1px solid #e5e7eb',
    background: '#f6f7fb',
    fontSize: 15,
  },
}