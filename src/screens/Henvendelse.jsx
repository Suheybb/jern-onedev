import { useState } from 'react'
import Mobilramme from '../components/Mobilramme.jsx'
import Kart from '../components/Kart.jsx'
import { useAnsatt } from '../context/AnsattContext.jsx'
import { henvendelser, kunder, oppdrag, tilbud } from '../data/testdata.js'

// Skjerm: «Henvendelse» i Figma
// Ansvarlig: Abdikarim
// TODO: bygg skjermen slik den ser ut i Figma. Data hentes fra src/data/testdata.js.
export default function Henvendelse() {
  const {
    innloggetAnsatt,
    bekreftedeHenvendelser,
    toggleBekreftHenvendelse
  } = useAnsatt()

  // Finn aktiv/ny henvendelse som tilhører den valgte ansatte
  const aktivHenvendelse =
    henvendelser.find(
      (h) => h.ansattId === innloggetAnsatt.id && h.status === 'Ny'
    ) || henvendelser.find((h) => h.ansattId === innloggetAnsatt.id)

  // Sjekk om akkurat denne henvendelsen er bekreftet i global state
  const erBefaringBekreftet = Boolean(
    aktivHenvendelse && bekreftedeHenvendelser[aktivHenvendelse.id]
  )

  const kunde = kunder.find((k) => k.id === aktivHenvendelse?.kundeId)

  // Finn tilhørende oppdrag slik at kartnålen får riktig ID og detaljer
  const tilhorendeOppdrag = oppdrag.find(
    (o) => o.henvendelseId === aktivHenvendelse?.id
  )

  const kartOppdrag = tilhorendeOppdrag
    ? [tilhorendeOppdrag]
    : aktivHenvendelse && kunde
      ? [
          {
            id: aktivHenvendelse.id,
            kundeId: kunde.id,
            type: 'Befaring',
            tittel: aktivHenvendelse.onsketJobb,
            adresse: kunde.adresse,
            tidspunkt: aktivHenvendelse.befaringTidspunkt
          }
        ]
      : []

  return (
    <Mobilramme
      tittel="Ny henvendelse"
      tilbake
      knapp={{ tekst: 'Start befaring', til: '/befaring' }}
    >
      {aktivHenvendelse && kunde ? (
        <div>
          {/* Kundekort */}
          <div
            style={{
              backgroundColor: '#F9FAFB',
              borderRadius: '14px',
              padding: '14px 16px',
              marginBottom: '14px',
              border: '1px solid #E5E7EB'
            }}
          >
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: '4px'
              }}
            >
              <span style={{ fontSize: '11px', fontWeight: 600, color: '#6B7280' }}>
                KUNDE
              </span>
              <span
                style={{
                  fontSize: '11px',
                  fontWeight: 600,
                  color: erBefaringBekreftet ? '#166534' : '#DC2626',
                  backgroundColor: erBefaringBekreftet ? '#DCFCE7' : '#FEE2E2',
                  padding: '2px 10px',
                  borderRadius: '999px'
                }}
              >
                {erBefaringBekreftet ? 'Bekreftet' : aktivHenvendelse.status}
              </span>
            </div>

            <h3 style={{ margin: '0 0 4px 0', fontSize: '18px', color: '#111827' }}>
              {kunde.navn}
            </h3>
            <p style={{ margin: '0 0 4px 0', fontSize: '14px', color: '#4B5563' }}>
              {kunde.adresse}
            </p>
            <a
              href={`tel:${kunde.telefon.replace(/\s+/g, '')}`}
              style={{ fontSize: '14px', color: '#2563EB', textDecoration: 'none' }}
            >
              {kunde.telefon}
            </a>
          </div>

          {/* Jobbønske og tidspunkt */}
          <div style={{ marginBottom: '14px' }}>
            <p style={{ margin: '0 0 4px 0', fontSize: '15px', fontWeight: 600, color: '#111827' }}>
              Ønsker: {aktivHenvendelse.onsketJobb}
            </p>
            <p style={{ margin: 0, fontSize: '13px', color: '#6B7280' }}>
              Befaring: {aktivHenvendelse.befaringTidspunkt}
            </p>
          </div>

          {/* Kart for valgt ansatt og kundens adresse */}
          <Kart
            oppdragListe={kartOppdrag}
            kunderListe={kunder}
            tilbudListe={tilbud}
            ansattPosisjon={innloggetAnsatt.posisjon}
            aktivtOppdragId={kartOppdrag[0]?.id || null}
            henvendelseOppdragId={kartOppdrag[0]?.id || null}
            befaringBekreftet={erBefaringBekreftet}
            hoyde="210px"
          />

          {/* Grønn statusmelding og Bekreft / Kan ikke komme-knapp */}
          <div style={{ marginTop: '14px' }}>
            {erBefaringBekreftet && (
              <p
                style={{
                  margin: '0 0 8px 0',
                  textAlign: 'center',
                  color: '#16A34A',
                  fontSize: '14px',
                  fontWeight: 600
                }}
              >
                ✓ Bekreftet
              </p>
            )}

            <button
              type="button"
              onClick={() => toggleBekreftHenvendelse(aktivHenvendelse.id)}
              style={{
                width: '100%',
                padding: '12px 16px',
                borderRadius: '12px',
                border: erBefaringBekreftet ? '1.5px solid #DC2626' : 'none',
                backgroundColor: erBefaringBekreftet ? '#FEE2E2' : '#2563EB',
                color: erBefaringBekreftet ? '#DC2626' : '#FFFFFF',
                fontSize: '15px',
                fontWeight: 600,
                cursor: 'pointer'
              }}
            >
              {erBefaringBekreftet ? 'Kan ikke komme' : 'Bekreft'}
            </button>
          </div>
        </div>
      ) : (
        <p style={{ color: '#6b7280' }}>
          Ingen nye henvendelser for {innloggetAnsatt.navn}.
        </p>
      )}
    </Mobilramme>
  )
}