import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { henvendelser, kunder } from '../data/testdata.js'
import { NY_HENVENDELSE } from '../data/statuser.js'
import { useAnsatt } from '../context/AnsattContext.jsx'

const ETT_DOGN_MS = 24 * 60 * 60 * 1000

// En henvendelse er fulgt opp når noen har bekreftet oppmøte på befaringen.
function trengerOppfolging(henvendelse, naa, bekreftede = {}) {
  if (bekreftede[henvendelse.id] === true) return false

  const status =
    henvendelse.status === 'Ny'
      ? NY_HENVENDELSE
      : henvendelse.status

  const opprettet =
    typeof henvendelse.opprettet === 'string'
      ? Date.parse(henvendelse.opprettet)
      : NaN

  return (
    status === NY_HENVENDELSE &&
    Number.isFinite(opprettet) &&
    naa - opprettet > ETT_DOGN_MS
  )
}

export default function OppfolgingVarsel({
  henvendelserListe = henvendelser
}) {
  const { erLeder, byttAnsatt, bekreftedeHenvendelser } = useAnsatt()
  const [naa, settNaa] = useState(() => Date.now())

  useEffect(() => {
    const oppdater = () => settNaa(Date.now())

    // Kontroller alderen mens huben står åpen.
    const intervall = window.setInterval(oppdater, 30000)
    window.addEventListener('focus', oppdater)

    return () => {
      window.clearInterval(intervall)
      window.removeEventListener('focus', oppdater)
    }
  }, [])

  if (!erLeder) return null

  const ventende = henvendelserListe
    .filter((h) => trengerOppfolging(h, naa, bekreftedeHenvendelser))
    .sort((a, b) => Date.parse(a.opprettet) - Date.parse(b.opprettet))

  return (
    <section
      aria-labelledby="oppfolging-tittel"
      style={stil.kort}
    >
      <h2 id="oppfolging-tittel" style={stil.tittel}>
        Trenger oppfølging
        <span style={stil.antall} aria-live="polite">
          {ventende.length}
        </span>
      </h2>

      {ventende.length === 0 ? (
        <p style={stil.tekst}>
          Ingen nye henvendelser har ventet i over 24 timer.
        </p>
      ) : (
        <ul style={stil.liste}>
          {ventende.map((h) => {
            const kunde = kunder.find((k) => k.id === h.kundeId)
            const timer = Math.floor(
              (naa - Date.parse(h.opprettet)) / 3600000
            )

            return (
              <li key={h.id} style={stil.rad}>
                <Link
                  to={`/henvendelse?henvendelseId=${encodeURIComponent(h.id)}`}
                  onClick={() => {
                    if (h.ansattId) byttAnsatt(h.ansattId)
                  }}
                  style={stil.lenke}
                >
                  <span>
                    <strong>{kunde?.navn || 'Ukjent kunde'}</strong>
                    <span style={stil.beskrivelse}>
                      {h.onsketJobb}
                    </span>
                    <span style={stil.beskrivelse}>
                      Ventet i {timer} timer
                    </span>
                  </span>

                  <span style={stil.merke}>
                    Trenger oppfølging
                  </span>
                </Link>
              </li>
            )
          })}
        </ul>
      )}
    </section>
  )
}

const stil = {
  kort: {
    background: '#fff',
    border: '1px solid #fecaca',
    borderRadius: 12,
    padding: 20,
    marginBottom: 24
  },
  tittel: {
    display: 'flex',
    alignItems: 'center',
    gap: 12,
    margin: 0,
    fontSize: 20,
    color: '#111827'
  },
  antall: {
    background: '#fee2e2',
    color: '#991b1b',
    borderRadius: 999,
    padding: '4px 12px',
    fontSize: 18
  },
  tekst: {
    color: '#4b5563',
    marginBottom: 0
  },
  liste: {
    listStyle: 'none',
    padding: 0,
    margin: '16px 0 0'
  },
  rad: {
    borderTop: '1px solid #fee2e2'
  },
  lenke: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 12,
    padding: '14px 0',
    color: '#111827',
    textDecoration: 'none'
  },
  beskrivelse: {
    display: 'block',
    marginTop: 4,
    color: '#4b5563',
    fontSize: 14
  },
  merke: {
    background: '#fee2e2',
    color: '#991b1b',
    borderRadius: 999,
    padding: '6px 10px',
    fontSize: 12,
    fontWeight: 700
  }
}