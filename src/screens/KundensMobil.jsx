import { useEffect, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import Mobilramme from '../components/Mobilramme.jsx'
import { AVTALE_LANDET, AVSLATT, ENDRING_ONSKET, hentLagredeTilbudsstatuser } from '../data/statuser.js'
import { tilbud, ansatte } from '../data/testdata.js'

// Skjerm: «Kundens mobil» i Figma
// Ansvarlig: Adrian
// Simulerer kundens telefon. Det sendes ingen ekte SMS.
// svar: null = ikke svart ennå, 'godta', 'avsla' eller 'endring'
// steg 0 = tilbudet er mottatt, 1 = kunden har svart, 2 = bekreftelsen er mottatt

// Lagrer status i localStorage under 'tilbudStatus' (avtalt med huben).
function lagreStatus(id, status) {
  const alle = hentLagredeTilbudsstatuser()
  alle[id] = status
  localStorage.setItem('tilbudStatus', JSON.stringify(alle))
}
// Kundens kommentar lagres separat, så 'tilbudStatus' fortsatt er { id: status } for huben.
function lagreKommentar(id, tekst) {
  let alle = {}
  try {
    alle = JSON.parse(localStorage.getItem('tilbudKommentar')) ?? {}
  } catch {
    alle = {}
  }
  alle[id] = tekst
  localStorage.setItem('tilbudKommentar', JSON.stringify(alle))
}

function klokkeslettNa() {
  const d = new Date()
  return `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`
}

export default function KundensMobil() {
  const navigate = useNavigate()
  const { state } = useLocation()
  // Tilbudet følger med fra Kontroller tilbud. Faller tilbake på testdata via id.
  const valgt = state?.tilbud ?? tilbud.find((t) => t.id === state?.tilbudId)
  const tilbudId = valgt?.id

  const [svar, setSvar] = useState(null)
  const [steg, setSteg] = useState(0)
  const [visEndring, setVisEndring] = useState(false)
  const [kommentar, setKommentar] = useState('')
  const [klokkeslett] = useState(klokkeslettNa)

  // Etter svar: bekreftelse etter 1 sekund.
  // Bare Godta går videre til Avtale bekreftet (2 sekunder etter bekreftelsen).
  useEffect(() => {
    if (steg === 1) {
      const t = setTimeout(() => setSteg(2), 1000)
      return () => clearTimeout(t)
    }
    if (steg === 2 && svar === 'godta') {
      const t = setTimeout(() => navigate('/bekreftet', { state: { tilbudId } }), 2000)
      return () => clearTimeout(t)
    }
  }, [steg, svar, navigate, tilbudId])

  if (!valgt) {
    return (
      <Mobilramme tittel="OneDev" tilbake>
        <p>Fant ikke tilbudet. Gå tilbake og start fra Befaring.</p>
      </Mobilramme>
    )
  }

  function godta() {
    if (svar) return // hindrer dobbeltrykk
    lagreStatus(valgt.id, AVTALE_LANDET)
    setSvar('godta')
    setSteg(1)
  }

  function avsla() {
    if (svar) return
    lagreStatus(valgt.id, AVSLATT)
    setSvar('avsla')
    setSteg(1)
  }

  function sendEndring() {
    if (svar || kommentar.trim() === '') return
    lagreStatus(valgt.id, ENDRING_ONSKET)
    lagreKommentar(valgt.id, kommentar.trim())
    setSvar('endring')
    setSteg(1)
  }

  const fornavn = ansatte.find((a) => a.id === valgt.ansattId)?.fornavn ?? 'Håndverkeren'
  const tilbudsTekst = state?.smsTekst ?? valgt.smsTekst

  const kundeTekst =
    svar === 'godta'
      ? 'OK'
      : svar === 'avsla'
        ? 'Nei takk, jeg avslår tilbudet.'
        : `Jeg ønsker en endring: ${kommentar.trim()}`

  const bekreftelse =
    svar === 'godta'
      ? (valgt.bekreftelseMelding ?? 'Takk! Avtalen er bekreftet.')
      : svar === 'avsla'
        ? 'Takk for svaret. Tilbudet er avslått.'
        : `Takk! ${fornavn} har fått ønsket ditt og sender et oppdatert tilbud.`

  return (
    <Mobilramme tittel="OneDev" tilbake>
      <p style={styles.tid}>Kundens mobil · I dag {klokkeslett}</p>

      <div style={{ ...styles.boble, ...styles.fraOneDev }}>{tilbudsTekst}</div>

      {steg >= 1 && (
        <div style={styles.hoyre}>
          <div style={{ ...styles.boble, ...styles.fraKunde }}>{kundeTekst}</div>
          <div style={styles.levert}>Levert</div>
        </div>
      )}

      {steg >= 2 && <div style={{ ...styles.boble, ...styles.fraOneDev }}>{bekreftelse}</div>}

      <div style={styles.bunn}>
        {svar === null && !visEndring && (
          <>
            <button style={styles.godta} onClick={godta}>
              Godta
            </button>
            <button style={styles.avsla} onClick={avsla}>
              Avslå
            </button>
            <button style={styles.endre} onClick={() => setVisEndring(true)}>
              Be om endring
            </button>
          </>
        )}

        {svar === null && visEndring && (
          <>
            <textarea
              value={kommentar}
              onChange={(e) => setKommentar(e.target.value)}
              placeholder="Skriv hva du vil ha endret ..."
              rows={4}
              style={styles.tekstfelt}
            />
            <button
              style={{ ...styles.godta, opacity: kommentar.trim() === '' ? 0.5 : 1 }}
              onClick={sendEndring}
              disabled={kommentar.trim() === ''}
            >
              Send ønske om endring
            </button>
            <button style={styles.endre} onClick={() => setVisEndring(false)}>
              Avbryt
            </button>
          </>
        )}

        <input disabled placeholder="Skriv en melding ..." style={styles.felt} />
      </div>
    </Mobilramme>
  )
}

const knapp = {
  width: '100%',
  padding: 14,
  marginBottom: 12,
  borderRadius: 12,
  fontSize: 16,
  fontWeight: 600,
  cursor: 'pointer',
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
  godta: { ...knapp, border: 'none', background: '#2563eb', color: '#fff' },
  avsla: { ...knapp, border: '2px solid #dc2626', background: '#fff', color: '#dc2626' },
  endre: { ...knapp, border: '2px solid #2563eb', background: '#fff', color: '#2563eb' },
  tekstfelt: {
    width: '100%',
    boxSizing: 'border-box',
    padding: 14,
    marginBottom: 12,
    borderRadius: 12,
    border: '2px solid #2563eb',
    fontSize: 15,
    fontFamily: 'inherit',
    resize: 'none',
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