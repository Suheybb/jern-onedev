import { useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import Mobilramme from '../components/Mobilramme.jsx'
import { tilbud, kunder } from '../data/testdata.js'

// Skjerm: «Kontroller tilbud» i Figma
// Ansvarlig: Adrian
// Hvilket tilbud som vises kommer fra navigasjonen (state.tilbudId).
// Mangler det, brukes tilbud-1 (Andreas, malingen i Figma).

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

export default function KontrollerTilbud() {
  const navigate = useNavigate()
  const { state } = useLocation()
  const tilbudId = state?.tilbudId ?? 'tilbud-1'
  const valgt = tilbud.find((t) => t.id === tilbudId)
  const kunde = kunder.find((k) => k.id === valgt?.kundeId)

  const [smsTekst, setSmsTekst] = useState(valgt?.smsTekst ?? '')
  const [redigerer, setRedigerer] = useState(false)

  if (!valgt) {
    return (
      <Mobilramme tittel="Kontroller tilbud" tilbake>
        <p>Fant ikke tilbudet ({tilbudId}).</p>
      </Mobilramme>
    )
  }

  // Det sendes ingen ekte SMS. Vi lagrer bare status og viser kundens mobil.
  function sendTilbud() {
    lagreStatus(valgt.id, 'Sendt')
    navigate('/kunde', { state: { tilbudId: valgt.id, smsTekst } })
  }

  const rader = [
    ['Kunde', kunde?.navn ?? 'Ukjent kunde'],
    ['Arbeid', valgt.arbeid],
    ['Pris', valgt.prisTekst],
    ['Oppstart', valgt.oppstart],
  ]

  return (
    <Mobilramme tittel="Kontroller tilbudet" tilbake>
      <p style={styles.etikett}>DETALJER FRA BEFARINGEN</p>
      <div style={styles.kort}>
        {rader.map(([navn, verdi], i) => (
          <div
            key={navn}
            style={{
              ...styles.rad,
              borderBottom: i < rader.length - 1 ? '1px solid #e5e7eb' : 'none',
            }}
          >
            <div style={styles.radNavn}>{navn}</div>
            <div style={styles.radVerdi}>{verdi}</div>
          </div>
        ))}
      </div>

      <p style={styles.etikett}>SLIK SER KUNDEN SMS-EN</p>
      {redigerer ? (
        <textarea
          value={smsTekst}
          onChange={(e) => setSmsTekst(e.target.value)}
          rows={6}
          style={styles.smsFelt}
        />
      ) : (
        <div style={styles.smsBoks}>{smsTekst}</div>
      )}

      <button style={styles.rediger} onClick={() => setRedigerer(!redigerer)}>
        {redigerer ? 'Ferdig' : 'Rediger'}
      </button>
      <button style={styles.send} onClick={sendTilbud}>
        Send tilbud på SMS
      </button>
    </Mobilramme>
  )
}

const styles = {
  etikett: { margin: '16px 0 8px', fontSize: 11, color: '#6b7280', letterSpacing: 0.5 },
  kort: {
    background: '#f6f7fb',
    border: '1px solid #e5e7eb',
    borderRadius: 14,
    padding: '4px 16px',
  },
  rad: { padding: '12px 0' },
  radNavn: { fontSize: 12, color: '#6b7280' },
  radVerdi: { fontSize: 16, fontWeight: 700, color: '#111827', marginTop: 2 },
  smsBoks: {
    background: '#eff4ff',
    border: '1px solid #dbe5fb',
    borderRadius: 14,
    padding: 16,
    fontSize: 15,
    lineHeight: 1.4,
    minHeight: 100,
  },
  smsFelt: {
    width: '100%',
    boxSizing: 'border-box',
    background: '#fff',
    border: '2px solid #2563eb',
    borderRadius: 14,
    padding: 16,
    fontSize: 15,
    lineHeight: 1.4,
    fontFamily: 'inherit',
    resize: 'none',
  },
  rediger: {
    width: '100%',
    marginTop: 16,
    padding: 14,
    borderRadius: 12,
    border: '2px solid #2563eb',
    background: '#fff',
    color: '#2563eb',
    fontSize: 16,
    fontWeight: 600,
    cursor: 'pointer',
  },
  send: {
    width: '100%',
    marginTop: 12,
    padding: 14,
    borderRadius: 12,
    border: 'none',
    background: '#16a34a',
    color: '#fff',
    fontSize: 16,
    fontWeight: 600,
    cursor: 'pointer',
  },
}