import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import Mobilramme from '../components/Mobilramme.jsx'
import BookNesteSteg from '../components/BookNesteSteg.jsx' // Oppgave 5 (Mohammed): bookingvalget ligger i egen fil, her vises bare knappen
import { useAnsatt } from '../context/AnsattContext.jsx'
import { henvendelser, kunder, oppdrag } from '../data/testdata.js'

// Skjerm: «Befaring». Ansvarlig: Abdikarim.
// Kun prototype/testdata. Tale erstattes med tekstfelt i sprint 1.
export default function Befaring() {
  const { innloggetAnsatt } = useAnsatt()
  const henvendelse =
    henvendelser.find(h => h.ansattId === innloggetAnsatt.id && h.status === 'Ny') ||
    henvendelser.find(h => h.ansattId === innloggetAnsatt.id)
  const kunde = kunder.find(k => k.id === henvendelse?.kundeId)
  const jobb = oppdrag.find(o => o.henvendelseId === henvendelse?.id)

  return (
    <Mobilramme tittel="Befaring" tilbake>
      {henvendelse && kunde ? (
        <BefaringInnhold key={`${innloggetAnsatt.id}:${henvendelse.id}`}
          henvendelse={henvendelse} kunde={kunde} jobb={jobb} />
      ) : (
        <p>Ingen henvendelse funnet. Gå tilbake og velg en ansatt med en henvendelse.</p>
      )}
    </Mobilramme>
  )
}

function lesUtkast(nokkel, startNotat) {
  const tomt = { notat: startNotat || '', innsjekket: null, bilde: null, lagretKl: null }
  // Behold også utkast fra den tidligere versjonens sessionStorage.
  for (const hentLagring of [() => window.localStorage, () => window.sessionStorage]) {
    try {
      const verdi = JSON.parse(hentLagring().getItem(nokkel))
      if (!verdi || typeof verdi !== 'object' || Array.isArray(verdi)) continue
      return {
        notat: typeof verdi.notat === 'string' ? verdi.notat.slice(0, 5000) : tomt.notat,
        innsjekket: typeof verdi.innsjekket === 'string' && Number.isFinite(Date.parse(verdi.innsjekket)) ? verdi.innsjekket : null,
        bilde: verdi.bilde && typeof verdi.bilde.dataUrl === 'string' &&
          /^data:image\/(jpeg|png|webp);base64,/.test(verdi.bilde.dataUrl)
          ? { navn: typeof verdi.bilde.navn === 'string' ? verdi.bilde.navn : 'Bilde', dataUrl: verdi.bilde.dataUrl }
          : null,
        lagretKl: typeof verdi.lagretKl === 'string' && Number.isFinite(Date.parse(verdi.lagretKl)) ? verdi.lagretKl : null
      }
    } catch {
      // Ugyldig eller blokkert lagring skal ikke stoppe skjermen.
    }
  }
  return tomt
}

function skrivUtkast(nokkel, utkast) {
  const lagret = { ...utkast, lagretKl: new Date().toISOString() }
  // Kaster ved full/blokkert lagring. Vis aldri lagret-bekreftelse ved feil.
  window.localStorage.setItem(nokkel, JSON.stringify(lagret))
  try { window.sessionStorage.removeItem(nokkel) } catch { /* Valgfri opprydding. */ }
  return lagret
}

function BefaringInnhold({ henvendelse, kunde, jobb }) {
  const nokkel = `jern:befaring:v1:${henvendelse.ansattId}:${henvendelse.id}`
  const [utkast, settUtkast] = useState(() => lesUtkast(nokkel, jobb?.notatFraBefaring))
  const [feil, settFeil] = useState('')
  const [bildeFeil, settBildeFeil] = useState('')
  const [leserBilde, settLeserBilde] = useState(false)
  const sisteUtkast = useRef(utkast)
  const filInput = useRef(null)
  const notatInput = useRef(null)
  const filLeser = useRef(null)

  useEffect(() => () => {
    if (filLeser.current?.readyState === 1) filLeser.current.abort()
  }, [])

  function lagre(oppdatert) {
    sisteUtkast.current = oppdatert
    settUtkast(oppdatert)
    try {
      const lagret = skrivUtkast(nokkel, oppdatert)
      sisteUtkast.current = lagret
      settUtkast(lagret)
      settFeil('')
      return true
    } catch {
      settFeil('Utkastet kunne ikke lagres på denne enheten. Behold fanen åpen og kopier notatet før du går videre. Lagringen kan være full eller blokkert.')
      return false
    }
  }

  function sjekkInn() {
    if (utkast.innsjekket) return
    lagre({ ...utkast, innsjekket: new Date().toISOString() })
  }

  function velgBilde(event) {
    const fil = event.target.files?.[0]
    event.target.value = ''
    if (!fil) return
    if (!['image/jpeg', 'image/png', 'image/webp'].includes(fil.type)) {
      settBildeFeil('Velg et JPEG-, PNG- eller WebP-bilde.'); return
    }
    if (fil.size > 2 * 1024 * 1024) {
      settBildeFeil('Velg et bilde under 2 MB i denne prototypen.'); return
    }
    settBildeFeil(''); settLeserBilde(true)
    const leser = new FileReader()
    filLeser.current = leser
    leser.onload = () => {
      // Notatet kan ha blitt endret mens bildet ble lest: hent siste utkast fra ref.
      lagre({ ...sisteUtkast.current, bilde: { navn: fil.name, dataUrl: leser.result } })
      settLeserBilde(false)
    }
    leser.onerror = () => { settBildeFeil('Bildet kunne ikke leses. Prøv igjen.'); settLeserBilde(false) }
    leser.readAsDataURL(fil)
  }

  const tidspunkt = utkast.innsjekket
    ? new Intl.DateTimeFormat('nb-NO', { timeZone: 'Europe/Oslo', hour: '2-digit', minute: '2-digit' }).format(new Date(utkast.innsjekket))
    : null
  const tilbudData = {
    henvendelseId: henvendelse.id, oppdragId: jobb?.id || null, kundeId: kunde.id,
    notatFraBefaring: utkast.notat, sjekketInnKl: tidspunkt,
    bilder: utkast.bilde ? [utkast.bilde] : []
  }

  return (
    <div style={{ paddingBottom: 20 }}>
      <section style={stil.kort}>
        <p style={stil.etikett}>BEFARING HOS</p>
        <h2 style={{ margin: '0 0 6px', fontSize: 20 }}>{kunde.navn}</h2>
        <p style={stil.tekst}>{kunde.adresse}, {kunde.postnummer} {kunde.poststed}</p>
        <p style={{ ...stil.tekst, fontWeight: 600 }}>{henvendelse.onsketJobb}</p>
        <button type="button" style={stil.knapp} onClick={sjekkInn} disabled={Boolean(tidspunkt)}>
          {tidspunkt ? 'Innsjekk registrert' : 'Registrer innsjekk'}
        </button>
        <p role="status" style={{ color: '#166534', fontSize: 14 }}>
          {tidspunkt ? `Sjekket inn kl. ${tidspunkt}` : 'Registrer ankomst når du er fremme hos kunden.'}
        </p>
      </section>

      <section style={stil.kort}>
        <label htmlFor="befaring-notat" style={{ fontWeight: 700, fontSize: 17 }}>Notat fra befaringen</label>
        <p id="notat-hjelp" style={stil.tekst}>Skriv arbeid, pris og ønsket oppstart. Du kan bruke tastaturets diktering hvis den er tilgjengelig.</p>
        <button type="button" style={{ ...stil.knapp, marginBottom: 10 }} onClick={() => notatInput.current?.focus()}>
          Skriv talenotat
        </button>
        <textarea ref={notatInput} id="befaring-notat" aria-describedby="notat-hjelp"
          rows={6} maxLength={5000} value={utkast.notat}
          onChange={event => lagre({ ...utkast, notat: event.target.value })}
          placeholder="Beskriv det du har sett og avtalt med kunden."
          style={{ width: '100%', font: 'inherit', fontSize: 16, padding: 12, border: '1px solid #9CA3AF', borderRadius: 10, resize: 'vertical' }} />
        <p style={{ ...stil.tekst, fontSize: 12 }}>Talenotat bruker tekstfelt i sprint 1. {utkast.notat.length}/5000 tegn.</p>
      </section>

      <section style={stil.kort}>
        <h2 style={{ marginTop: 0, fontSize: 17 }}>Bilde av arbeidet</h2>
        <p style={stil.tekst}>Bruk et testbilde uten personopplysninger. Maks 2 MB.</p>
        <input ref={filInput} type="file" accept="image/*" capture="environment"
          aria-label="Velg bilde av arbeidet" onChange={velgBilde} hidden />
        <button type="button" style={stil.knapp} disabled={leserBilde} onClick={() => filInput.current?.click()}>
          {leserBilde ? 'Leser bilde …' : utkast.bilde ? 'Bytt bilde' : 'Ta bilde'}
        </button>
        {bildeFeil && <p role="alert" style={stil.feil}>{bildeFeil}</p>}
        {utkast.bilde && <figure style={{ margin: '12px 0 0' }}>
          <img src={utkast.bilde.dataUrl} alt="Valgt bilde fra befaringen" style={{ width: '100%', maxHeight: 220, objectFit: 'contain', borderRadius: 8 }} />
          <figcaption style={{ ...stil.tekst, overflowWrap: 'anywhere' }}>{utkast.bilde.navn}</figcaption>
          <button type="button" style={stil.knapp} onClick={() => lagre({ ...utkast, bilde: null })}>Fjern bilde</button>
        </figure>}
      </section>

      <section style={stil.kort}>
        <button type="button" style={stil.knapp} disabled={leserBilde}
          onClick={() => lagre(sisteUtkast.current)}>
          {leserBilde ? 'Vent til bildet er klart …' : 'Lagre utkast'}
        </button>
        <p role="status" aria-live="polite" style={stil.tekst}>
          {leserBilde
            ? 'Bildet leses inn. Vent før du forlater siden.'
            : !feil && utkast.lagretKl
              ? `Utkast lagret ${new Intl.DateTimeFormat('nb-NO', {
                timeZone: 'Europe/Oslo', day: '2-digit', month: '2-digit', year: 'numeric',
                hour: '2-digit', minute: '2-digit', second: '2-digit'
              }).format(new Date(utkast.lagretKl))}.`
              : 'Trykk Lagre utkast for å lagre befaringen.'}
        </p>
        <p style={{ ...stil.tekst, fontSize: 12 }}>
          Endringer lagres også automatisk. Utkastet hentes opp igjen for samme ansatt og
          henvendelse i denne nettleseren. Det deles ikke med andre enheter.
        </p>
      </section>
      {/* Oppgave 5: håndverkeren booker neste steg mens han er hos kunden, så henvendelsen ikke blir kald */}
      <BookNesteSteg kundeId={kunde.id} oppdragId={jobb?.id} henvendelseId={henvendelse.id} ansattId={henvendelse.ansattId} />
      {feil && <p role="alert" style={stil.feil}>{feil}</p>}
      {leserBilde ? <button type="button" disabled style={stil.hovedknapp}>Leser bilde …</button> : (
        <Link to="/tilbud" state={{ befaring: tilbudData }} style={stil.hovedknapp}>Lag tilbud →</Link>
      )}
    </div>
  )
}

const stil = {
  kort: { padding: 16, marginBottom: 14, border: '1px solid #E5E7EB', borderRadius: 14, background: '#F9FAFB' },
  etikett: { margin: '0 0 6px', fontSize: 11, fontWeight: 700, color: '#6B7280' },
  tekst: { fontSize: 14, lineHeight: 1.5, color: '#4B5563', overflowWrap: 'anywhere' },
  knapp: { minHeight: 44, padding: '10px 14px', border: '1px solid #BFDBFE', borderRadius: 10, color: '#1D4ED8', background: '#EFF6FF' },
  hovedknapp: { display: 'block', width: '100%', textAlign: 'center', padding: '14px 0', border: 0, borderRadius: 12, background: '#1F4E79', color: '#fff', textDecoration: 'none', fontWeight: 600 },
  feil: { padding: 10, background: '#FFF7ED', color: '#9A3412', borderRadius: 8, fontSize: 14 }
}
