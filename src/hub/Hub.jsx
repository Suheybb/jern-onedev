import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { ansatte, kunder, henvendelser, oppdrag, tilbud } from '../data/testdata.js'

// Skjerm: «Huben – kontoret» i Figma (desktop, 1440 px)
// Ansvarlig: Mohammed (oppgave 4)
//
// Avtale med Adrian (oppgave 3): status på tilbud lagres i localStorage under
// nøkkelen 'tilbudStatus', f.eks. { "tilbud-1": "Bekreftet" }.
// Finnes det ingen lagret status, brukes statusen fra testdata.js.

const STATUS_NOKKEL = 'tilbudStatus'

// Hvordan hver status vises i huben (tekst og farge på merkelappen)
const STATUSVISNING = {
  Ny: { tekst: 'Ny henvendelse', farge: '#1d4ed8', bakgrunn: '#dbeafe' },
  Sendt: { tekst: 'Tilbud sendt', farge: '#b45309', bakgrunn: '#fef3c7' },
  Bekreftet: { tekst: 'Avtale landet', farge: '#047857', bakgrunn: '#d1fae5' },
  'Spørsmål': { tekst: 'Spørsmål fra kunde', farge: '#7c3aed', bakgrunn: '#ede9fe' },
  'Ikke aktuell': { tekst: 'Ikke aktuell', farge: '#6b7280', bakgrunn: '#f3f4f6' },
}

// Leser statusene Adrian lagrer når tilbud sendes og bekreftes i appen
function lesLagretStatus() {
  try {
    return JSON.parse(localStorage.getItem(STATUS_NOKKEL)) || {}
  } catch {
    return {}
  }
}

// Lager én felles liste med rader. Både tallkortene og tabellen regnes ut
// fra denne lista, slik at tallene alltid stemmer med tabellen.
function lagRader(lagretStatus) {
  const finnKunde = (id) => kunder.find((k) => k.id === id)
  const finnAnsatt = (id) => ansatte.find((a) => a.id === id)

  // 1) Alle tilbud, med status fra appen hvis den finnes
  const tilbudRader = tilbud.map((t) => ({
    id: t.id,
    kunde: finnKunde(t.kundeId)?.navn ?? 'Ukjent kunde',
    jobb: t.arbeid,
    ansatt: finnAnsatt(t.ansattId)?.navn ?? '–',
    pris: t.pris,
    status: lagretStatus[t.id] ?? t.status,
  }))

  // 2) Nye henvendelser som ikke har fått tilbud ennå
  const oppdragMedTilbud = new Set(tilbud.map((t) => t.oppdragId))
  const henvendelseRader = henvendelser
    .filter((h) => h.status === 'Ny')
    .filter((h) => {
      const o = oppdrag.find((o) => o.henvendelseId === h.id)
      return !o || !oppdragMedTilbud.has(o.id)
    })
    .map((h) => ({
      id: h.id,
      kunde: finnKunde(h.kundeId)?.navn ?? 'Ukjent kunde',
      jobb: h.onsketJobb.charAt(0).toUpperCase() + h.onsketJobb.slice(1),
      ansatt: finnAnsatt(h.ansattId)?.navn ?? '–',
      pris: null,
      status: 'Ny',
    }))

  return [...henvendelseRader, ...tilbudRader]
}

export default function Hub() {
  const [lagretStatus, setLagretStatus] = useState(lesLagretStatus)

  // Oppdaterer huben hvis status endres i en annen fane, eller når man
  // kommer tilbake til vinduet
  useEffect(() => {
    const oppdater = () => setLagretStatus(lesLagretStatus())
    window.addEventListener('storage', oppdater)
    window.addEventListener('focus', oppdater)
    return () => {
      window.removeEventListener('storage', oppdater)
      window.removeEventListener('focus', oppdater)
    }
  }, [])

  const rader = lagRader(lagretStatus)
  const antall = (status) => rader.filter((r) => r.status === status).length

  const tallkort = [
    { tittel: 'Nye henvendelser', verdi: antall('Ny') },
    { tittel: 'Tilbud sendt', verdi: antall('Sendt') },
    { tittel: 'Avtaler landet', verdi: antall('Bekreftet') },
  ]

  const dato = new Date().toLocaleDateString('nb-NO', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })

  return (
    <div style={styles.side}>
      <aside style={styles.sidemeny}>
        <div style={styles.logo}>OneDev</div>
        <nav style={styles.meny}>
          {/* Bare «Oversikt» virker i denne sprinten */}
          <span style={{ ...styles.menypunkt, ...styles.aktiv }}>Oversikt</span>
          <span style={styles.menypunkt} aria-disabled="true">Henvendelser</span>
          <span style={styles.menypunkt} aria-disabled="true">Ansatte</span>
          <span style={styles.menypunkt} aria-disabled="true">Innstillinger</span>
        </nav>
      </aside>

      <main style={styles.innhold}>
        <header style={styles.topp}>
          <div>
            <h1 style={styles.overskrift}>Oversikt i dag</h1>
            <p style={styles.dato}>{dato.charAt(0).toUpperCase() + dato.slice(1)}</p>
          </div>
          <Link to="/" style={styles.tilbakeknapp}>
            ← Tilbake til appen
          </Link>
        </header>

        <section style={styles.kortrad}>
          {tallkort.map((k) => (
            <div key={k.tittel} style={styles.kort}>
              <p style={styles.korttittel}>{k.tittel}</p>
              <p style={styles.kortverdi}>{k.verdi}</p>
            </div>
          ))}
        </section>

        <section style={styles.tabellboks}>
          <table style={styles.tabell}>
            <thead>
              <tr>
                <th style={styles.th}>Kunde</th>
                <th style={styles.th}>Jobb</th>
                <th style={styles.th}>Ansatt</th>
                <th style={{ ...styles.th, textAlign: 'right' }}>Pris</th>
                <th style={styles.th}>Status</th>
              </tr>
            </thead>
            <tbody>
              {rader.map((r) => {
                const visning = STATUSVISNING[r.status] ?? {
                  tekst: r.status,
                  farge: '#374151',
                  bakgrunn: '#f3f4f6',
                }
                return (
                  <tr key={r.id}>
                    <td style={styles.td}>{r.kunde}</td>
                    <td style={styles.td}>{r.jobb}</td>
                    <td style={styles.td}>{r.ansatt}</td>
                    <td style={{ ...styles.td, textAlign: 'right' }}>
                      {r.pris != null ? `${r.pris.toLocaleString('nb-NO')} kr` : '–'}
                    </td>
                    <td style={styles.td}>
                      <span
                        style={{
                          ...styles.merkelapp,
                          color: visning.farge,
                          background: visning.bakgrunn,
                        }}
                      >
                        {visning.tekst}
                      </span>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </section>

        <p style={styles.personvern}>
          🔒 Personvern: de ansattes posisjon vises bare som status, ikke som rute, og GPS er
          slått av etter kl. 16.
        </p>
      </main>
    </div>
  )
}

const styles = {
  side: { display: 'flex', minHeight: '100vh', background: '#f2f4f7' },
  sidemeny: {
    width: 240,
    flexShrink: 0,
    background: '#fff',
    borderRight: '1px solid #e5e7eb',
    padding: '32px 20px',
  },
  logo: { fontSize: 22, fontWeight: 700, color: '#1f4e79', marginBottom: 32, paddingLeft: 12 },
  meny: { display: 'flex', flexDirection: 'column', gap: 4 },
  menypunkt: { padding: '10px 12px', borderRadius: 8, color: '#6b7280', cursor: 'default' },
  aktiv: { background: '#e8eef5', color: '#1f4e79', fontWeight: 600 },
  innhold: { flex: 1, padding: '40px 48px', maxWidth: 1200 },
  topp: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 32,
  },
  overskrift: { margin: 0, fontSize: 28 },
  dato: { margin: '4px 0 0', color: '#6b7280' },
  tilbakeknapp: {
    padding: '10px 18px',
    borderRadius: 10,
    background: '#1f4e79',
    color: '#fff',
    textDecoration: 'none',
    fontWeight: 600,
  },
  kortrad: { display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 20, marginBottom: 32 },
  kort: {
    background: '#fff',
    borderRadius: 14,
    padding: '20px 24px',
    boxShadow: '0 1px 4px rgba(0,0,0,0.06)',
  },
  korttittel: { margin: 0, color: '#6b7280', fontSize: 14 },
  kortverdi: { margin: '8px 0 0', fontSize: 36, fontWeight: 700 },
  tabellboks: {
    background: '#fff',
    borderRadius: 14,
    boxShadow: '0 1px 4px rgba(0,0,0,0.06)',
    overflow: 'hidden',
  },
  tabell: { width: '100%', borderCollapse: 'collapse' },
  th: {
    textAlign: 'left',
    padding: '14px 20px',
    fontSize: 13,
    color: '#6b7280',
    fontWeight: 600,
    borderBottom: '1px solid #e5e7eb',
    background: '#fafafa',
  },
  td: { padding: '14px 20px', borderBottom: '1px solid #f0f0f0', fontSize: 15 },
  merkelapp: {
    display: 'inline-block',
    padding: '4px 10px',
    borderRadius: 999,
    fontSize: 13,
    fontWeight: 600,
  },
  personvern: { marginTop: 20, color: '#6b7280', fontSize: 14 },
}
