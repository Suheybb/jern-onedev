import { useEffect, useState } from 'react'
import Mobilramme from '../components/Mobilramme.jsx'
import { useAnsatt } from '../context/AnsattContext.jsx'
import { oppdrag } from '../data/testdata.js'
import { hentSamtykke, settSamtykke, SAMTYKKE_HENDELSE } from '../data/samtykke.js'

// Skjerm: «Personvern» (oppgave 7) – Laiba
// Teksten følger docs/gdpr.md. Prototypen sletter ingen ekte data.

export default function Personvern() {
  const { bruker, erLeder, innloggetAnsatt } = useAnsatt()
  // Samtykket gjelder den innloggede ansatten. Lederen er ikke i ansattlista og deler ingen posisjon.
  const ansatt = erLeder ? null : innloggetAnsatt

  const [deler, setDeler] = useState(() => hentSamtykke(ansatt))
  const [visBekreftelse, setVisBekreftelse] = useState(false)
  const [sletteStatus, setSletteStatus] = useState(null)

  useEffect(() => {
    const oppdater = () => setDeler(hentSamtykke(ansatt))
    oppdater()
    window.addEventListener(SAMTYKKE_HENDELSE, oppdater)
    return () => window.removeEventListener(SAMTYKKE_HENDELSE, oppdater)
  }, [ansatt])

  const mineOppdrag = ansatt ? oppdrag.filter((o) => o.ansattId === ansatt.id) : []

  function veksle() {
    if (!ansatt) return
    const ny = !deler
    settSamtykke(ansatt.id, ny)
    setDeler(ny)
  }

  function bekreftSletting() {
    setVisBekreftelse(false)
    setSletteStatus('Sletteforespørsel sendt')
  }

  const lagret = [
    {
      hva: 'Navn og rolle',
      verdi: bruker ? `${bruker.navn}, ${bruker.rolle}` : '',
      hvorfor: 'Kontoret må se hvem som har hvilken jobb.',
      hvorLenge: 'Til du slutter. Da fjernes du fra appen.',
    },
    {
      hva: 'Oppdrag',
      verdi: `${mineOppdrag.length} oppdrag knyttet til deg`,
      hvorfor: 'For å vise hvem som har hvilken jobb og status på den.',
      hvorLenge: 'Så lenge jobben er aktiv.',
    },
    {
      hva: 'Posisjon',
      verdi: deler ? 'Delt med kontoret, bare som status' : 'Ikke delt',
      hvorfor: 'For å vise at du er på jobb hos kunden. Aldri som rute.',
      hvorLenge: 'Slettes samme dag.',
    },
  ]

  if (!ansatt) {
    return (
      <Mobilramme tittel="Personvern" tilbake>
        <p style={styles.tekst}>
          Du er logget inn som leder. Valget om å dele posisjon gjelder de ansatte, så det finnes
          ingen bryter for deg. Logg inn som en håndverker for å se skjermen slik den ansatte ser den.
        </p>
      </Mobilramme>
    )
  }

  return (
    <Mobilramme tittel="Personvern" tilbake>
      <p style={styles.tekst}>
        Her bestemmer du selv om posisjonen din deles med kontoret, og du ser hva som lagres om deg.
      </p>

      <section style={styles.boks}>
        <div style={styles.rad}>
          <div>
            <strong style={{ fontSize: 15 }}>Del posisjon med kontoret</strong>
            <p style={styles.liten}>
              {deler
                ? 'Kontoret ser bare statusen din, for eksempel «På jobb hos kunde».'
                : 'Kontoret ser «Posisjon ikke delt», og du vises ikke på kartet.'}
            </p>
          </div>
          <button
            type="button"
            role="switch"
            aria-checked={deler}
            aria-label="Del posisjon med kontoret"
            onClick={veksle}
            style={{ ...styles.bryter, background: deler ? '#15803d' : '#9ca3af' }}
          >
            <span style={{ ...styles.knott, left: deler ? 24 : 2 }} />
          </button>
        </div>
        <p style={styles.liten}>
          Posisjonen vises aldri som rute, og GPS er av etter kl. {ansatt.gpsAktivTil}. Du kan
          skru delingen av når som helst.
        </p>
      </section>

      <h2 style={styles.overskrift}>Dette lagres om deg</h2>
      {lagret.map((l) => (
        <div key={l.hva} style={styles.kort}>
          <strong style={{ fontSize: 14 }}>{l.hva}</strong>
          <p style={styles.verdi}>{l.verdi}</p>
          <p style={styles.liten}>
            <b>Hvorfor:</b> {l.hvorfor}
          </p>
          <p style={styles.liten}>
            <b>Hvor lenge:</b> {l.hvorLenge}
          </p>
        </div>
      ))}

      <h2 style={styles.overskrift}>Sletting</h2>
      {sletteStatus ? (
        <p style={styles.status}>{sletteStatus}</p>
      ) : visBekreftelse ? (
        <div style={styles.boks}>
          <p style={{ ...styles.tekst, marginTop: 0 }}>
            Vil du be om at opplysningene dine slettes? Du fjernes fra appen når bedriften har
            behandlet forespørselen.
          </p>
          <div style={{ display: 'flex', gap: 8 }}>
            <button type="button" onClick={bekreftSletting} style={styles.farlig}>
              Ja, send forespørsel
            </button>
            <button type="button" onClick={() => setVisBekreftelse(false)} style={styles.sekundar}>
              Avbryt
            </button>
          </div>
        </div>
      ) : (
        <button type="button" onClick={() => setVisBekreftelse(true)} style={styles.sekundar}>
          Be om sletting
        </button>
      )}

      <div style={styles.prototype}>
        <strong>Prototype:</strong> denne skjermen sletter ingen ekte data. Alt er oppdiktet
        testdata, og valgene lagres bare i nettleseren din.
      </div>
    </Mobilramme>
  )
}

const styles = {
  tekst: { fontSize: 14, color: '#374151', lineHeight: 1.5, margin: '4px 0 16px' },
  liten: { fontSize: 12, color: '#6b7280', margin: '4px 0 0', lineHeight: 1.4 },
  boks: { border: '1px solid #e5e7eb', borderRadius: 12, padding: 14, marginBottom: 16 },
  rad: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12 },
  bryter: {
    position: 'relative',
    width: 48,
    height: 28,
    border: 'none',
    borderRadius: 999,
    flexShrink: 0,
    cursor: 'pointer',
  },
  knott: {
    position: 'absolute',
    top: 2,
    width: 24,
    height: 24,
    borderRadius: '50%',
    background: '#fff',
    transition: 'left 0.15s',
  },
  overskrift: { fontSize: 16, margin: '20px 0 8px' },
  kort: { border: '1px solid #e5e7eb', borderRadius: 12, padding: 12, marginBottom: 8 },
  verdi: { margin: '4px 0 0', fontSize: 13, color: '#111827' },
  sekundar: {
    padding: '10px 14px',
    borderRadius: 10,
    border: '1px solid #d1d5db',
    background: '#fff',
    fontSize: 14,
    fontWeight: 500,
    cursor: 'pointer',
  },
  farlig: {
    padding: '10px 14px',
    borderRadius: 10,
    border: 'none',
    background: '#991b1b',
    color: '#fff',
    fontSize: 14,
    fontWeight: 600,
    cursor: 'pointer',
  },
  status: {
    padding: 12,
    borderRadius: 10,
    background: '#f0fdf4',
    color: '#15803d',
    fontSize: 14,
    fontWeight: 600,
    margin: 0,
  },
  prototype: {
    margin: '20px 0',
    padding: 12,
    borderRadius: 10,
    background: '#f9fafb',
    fontSize: 12,
    color: '#4b5563',
    lineHeight: 1.4,
  },
}
