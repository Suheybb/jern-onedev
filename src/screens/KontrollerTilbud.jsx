import { useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import Mobilramme from '../components/Mobilramme.jsx'
import { TILBUD_SENDT, hentLagredeTilbudsstatuser } from '../data/statuser.js'
import { tilbud, kunder, oppdrag, henvendelser, ansatte } from '../data/testdata.js'

// Skjerm: «Kontroller tilbud» i Figma
// Ansvarlig: Adrian
// Befaring sender state.befaring (oppdragId, kundeId, henvendelseId, notat).
// 1) Finnes det et tilbud for oppdraget i testdata, brukes det.
// 2) Ellers lages et nytt tilbud, der håndverkeren fyller inn pris og oppstart.

// Lagrer status i localStorage under 'tilbudStatus' (avtalt med huben).
function lagreStatus(id, status) {
  const alle = hentLagredeTilbudsstatuser()
  alle[id] = status
  localStorage.setItem('tilbudStatus', JSON.stringify(alle))
}

function formaterPris(verdi) {
  return Number(verdi).toLocaleString('nb-NO').replace(/\s/g, ' ')
}

function storForbokstav(tekst) {
  return tekst ? tekst.charAt(0).toUpperCase() + tekst.slice(1) : ''
}

export default function KontrollerTilbud() {
  const navigate = useNavigate()
  const { state } = useLocation()
  const befaring = state?.befaring

  // Finn tilbudet: først via id (hvis noen sender den), så via oppdragId fra befaringen
  const lagret =
    tilbud.find((t) => t.id === state?.tilbudId) ??
    tilbud.find((t) => befaring?.oppdragId && t.oppdragId === befaring.oppdragId)
  const erNytt = !lagret

  const jobb = oppdrag.find((o) => o.id === befaring?.oppdragId)
  const henvendelse = henvendelser.find((h) => h.id === befaring?.henvendelseId)
  const kunde = kunder.find((k) => k.id === (lagret?.kundeId ?? befaring?.kundeId))
  const ansattId = lagret?.ansattId ?? jobb?.ansattId ?? henvendelse?.ansattId
  const ansatt = ansatte.find((a) => a.id === ansattId)
  const arbeid = lagret?.arbeid ?? storForbokstav(jobb?.tittel ?? henvendelse?.onsketJobb ?? '')

  const [pris, setPris] = useState('')
  const [oppstart, setOppstart] = useState('')
  const [feil, setFeil] = useState('')
  const [smsOverstyrt, setSmsOverstyrt] = useState(null) // null = bruk automatisk tekst
  const [redigerer, setRedigerer] = useState(false)

  const prisOk = Number(pris) > 0
  const prisTekst = lagret ? lagret.prisTekst : prisOk ? `${formaterPris(pris)} kr` : ''
  const oppstartTekst = lagret ? lagret.oppstart : oppstart.trim()

  const automatiskSms = lagret
    ? lagret.smsTekst
    : `Hei ${kunde?.fornavn ?? ''}! Tilbud fra ${ansatt?.fornavn ?? 'håndverkeren'} (OneDev): ${arbeid}, ${prisTekst || '[pris]'}, oppstart ${oppstartTekst || '[oppstart]'}. Svar OK for å bekrefte.`
  const smsTekst = smsOverstyrt ?? automatiskSms

  if (!lagret && !befaring) {
    return (
      <Mobilramme tittel="Kontroller tilbud" tilbake>
        <p>Fant ikke tilbudet. Gå tilbake og start fra Befaring.</p>
      </Mobilramme>
    )
  }

  function byttRediger() {
    if (!redigerer && smsOverstyrt === null) setSmsOverstyrt(automatiskSms)
    setRedigerer(!redigerer)
  }

  // Det sendes ingen ekte SMS. Vi lagrer bare status og viser kundens mobil.
  function sendTilbud() {
    if (erNytt && !prisOk) {
      setFeil('Skriv inn en pris større enn 0 før du sender tilbudet.')
      return
    }
    if (erNytt && oppstart.trim() === '') {
      setFeil('Skriv inn oppstart før du sender tilbudet.')
      return
    }
    const grunnlag = lagret ?? {
      id: `tilbud-${befaring.oppdragId ?? befaring.henvendelseId}`,
      oppdragId: befaring.oppdragId,
      kundeId: kunde?.id,
      ansattId,
      arbeid,
      pris: Number(pris),
      prisTekst,
      oppstart: oppstartTekst,
      bekreftelseMelding: `Takk! Avtalen er bekreftet. ${ansatt?.fornavn ?? 'Håndverkeren'} starter ${oppstartTekst}.`,
    }
    const sendt = { ...grunnlag, smsTekst }
    lagreStatus(sendt.id, TILBUD_SENDT)
    navigate('/kunde', { state: { tilbudId: sendt.id, tilbud: sendt } })
  }

  const rader = [
    ['Kunde', kunde?.navn ?? 'Ukjent kunde'],
    ['Arbeid', arbeid],
  ]
  if (lagret) rader.push(['Pris', lagret.prisTekst], ['Oppstart', lagret.oppstart])

  return (
    <Mobilramme tittel="Kontroller tilbudet" tilbake>
      <p style={styles.etikett}>DETALJER FRA BEFARINGEN</p>
      <div style={styles.kort}>
        {rader.map(([navn, verdi], i) => (
          <div
            key={navn}
            style={{
              ...styles.rad,
              borderBottom: i < rader.length - 1 || erNytt ? '1px solid #e5e7eb' : 'none',
            }}
          >
            <div style={styles.radNavn}>{navn}</div>
            <div style={styles.radVerdi}>{verdi}</div>
          </div>
        ))}

        {erNytt && (
          <>
            <div style={{ ...styles.rad, borderBottom: '1px solid #e5e7eb' }}>
              <div style={styles.radNavn}>Pris (kr)</div>
              <input
                type="number"
                inputMode="numeric"
                min="0"
                value={pris}
                onChange={(e) => {
                  setPris(e.target.value)
                  setFeil('')
                }}
                placeholder="F.eks. 18500"
                style={styles.felt}
              />
            </div>
            <div style={styles.rad}>
              <div style={styles.radNavn}>Oppstart</div>
              <input
                type="text"
                value={oppstart}
                onChange={(e) => {
                  setOppstart(e.target.value)
                  setFeil('')
                }}
                placeholder="F.eks. Uke 50"
                style={styles.felt}
              />
            </div>
          </>
        )}
      </div>

      {erNytt && befaring?.notatFraBefaring?.trim() && (
        <>
          <p style={styles.etikett}>NOTAT FRA BEFARINGEN</p>
          <div style={styles.notat}>{befaring.notatFraBefaring}</div>
        </>
      )}

      <p style={styles.etikett}>SLIK SER KUNDEN SMS-EN</p>
      {redigerer ? (
        <textarea
          value={smsTekst}
          onChange={(e) => setSmsOverstyrt(e.target.value)}
          rows={6}
          style={styles.smsFelt}
        />
      ) : (
        <div style={styles.smsBoks}>{smsTekst}</div>
      )}

      {feil && <p style={styles.feil}>{feil}</p>}

      <button style={styles.rediger} onClick={byttRediger}>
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
  felt: {
    width: '100%',
    boxSizing: 'border-box',
    marginTop: 4,
    padding: '10px 12px',
    borderRadius: 10,
    border: '1px solid #9ca3af',
    fontSize: 16,
    fontFamily: 'inherit',
    background: '#fff',
  },
  notat: {
    background: '#f6f7fb',
    border: '1px solid #e5e7eb',
    borderRadius: 14,
    padding: 14,
    fontSize: 14,
    lineHeight: 1.4,
    color: '#374151',
  },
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
  feil: { margin: '12px 0 0', color: '#b91c1c', fontSize: 14 },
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