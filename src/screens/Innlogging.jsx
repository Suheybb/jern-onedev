import { Navigate, useLocation, useNavigate } from 'react-router-dom'
import Mobilramme from '../components/Mobilramme.jsx'
import { useAnsatt } from '../context/AnsattContext.jsx'
import { LEDER, tilgangsnavn } from '../data/brukere.js'

// Skjerm: «Logg inn» (oppgave 3) – Suheyb
// Prototype: man velger en testbruker. Ingen ekte passord.

function startside(tilgang) {
  return tilgang === LEDER ? '/hub' : '/'
}

// Hvor brukeren skal etter innlogging: dit de prøvde å gå, ellers startsiden for rollen.
// Forsiden (/) teller ikke, så lederen havner i huben. Håndverkeren sendes aldri til /hub.
function maal(b, fra) {
  const gyldig = fra && fra !== '/' && fra !== '/innlogging'
  if (gyldig && !(fra === '/hub' && b.tilgang !== LEDER)) return fra
  return startside(b.tilgang)
}

export default function Innlogging() {
  const { bruker, brukere, loggInn } = useAnsatt()
  const navigate = useNavigate()
  const location = useLocation()

  const fra = location.state?.fra

  // Allerede logget inn: gå rett videre.
  if (bruker) {
    return <Navigate to={maal(bruker, fra)} replace />
  }

  function velg(b) {
    loggInn(b.id)
    navigate(maal(b, fra), { replace: true })
  }

  return (
    <Mobilramme tittel="Logg inn">
      <p style={styles.ingress}>Velg hvem du er for å fortsette.</p>

      <div style={styles.liste}>
        {brukere.map((b) => (
          <button key={b.id} type="button" onClick={() => velg(b)} style={styles.kort}>
            <span style={styles.avatar}>{b.fornavn.charAt(0)}</span>
            <span style={styles.tekst}>
              <span style={styles.navn}>{b.navn}</span>
              <span style={styles.rolle}>{b.rolle}</span>
            </span>
            <span style={b.tilgang === LEDER ? styles.merkeLeder : styles.merke}>
              {tilgangsnavn[b.tilgang]}
            </span>
          </button>
        ))}
      </div>

      <div style={styles.info}>
        <strong>Prototype:</strong> innloggingen viser bare hvordan rollene skiller seg. Det finnes
        ingen passord her. I den ekte løsningen logger man inn på OneDevOS-plattformen.
      </div>
    </Mobilramme>
  )
}

const merkeFelles = {
  fontSize: 12,
  fontWeight: 600,
  padding: '4px 8px',
  borderRadius: 999,
  whiteSpace: 'nowrap',
}

const styles = {
  ingress: { margin: '0 0 16px 0', fontSize: 14, color: '#4b5563' },
  liste: { display: 'flex', flexDirection: 'column', gap: 10 },
  kort: {
    display: 'flex',
    alignItems: 'center',
    gap: 12,
    width: '100%',
    padding: 12,
    border: '1px solid #e5e7eb',
    borderRadius: 12,
    background: '#fff',
    textAlign: 'left',
    cursor: 'pointer',
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: '50%',
    background: '#1f4e79',
    color: '#fff',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontWeight: 700,
    flexShrink: 0,
  },
  tekst: { display: 'flex', flexDirection: 'column', flex: 1, minWidth: 0 },
  navn: { fontSize: 15, fontWeight: 600, color: '#111827' },
  rolle: { fontSize: 13, color: '#6b7280' },
  merke: { ...merkeFelles, background: '#eff6ff', color: '#1d4ed8' },
  merkeLeder: { ...merkeFelles, background: '#f5f3ff', color: '#6d28d9' },
  info: {
    marginTop: 20,
    padding: 12,
    borderRadius: 12,
    background: '#f9fafb',
    fontSize: 13,
    color: '#4b5563',
    lineHeight: 1.5,
  },
}
