import { useSearchParams } from 'react-router-dom'
import { NY_HENVENDELSE } from '../data/statuser.js'
import Mobilramme from '../components/Mobilramme.jsx'
import Kart from '../components/Kart.jsx'
import { useAnsatt } from '../context/AnsattContext.jsx'
import { henvendelser, kunder, oppdrag, tilbud } from '../data/testdata.js'

// Ansvarlig: Abdikarim
export default function Henvendelse() {
  const {
    innloggetAnsatt,
    bekreftedeHenvendelser,
    settOppmoteSvar,
    erLeder
  } = useAnsatt()

  const [sokeparametre] = useSearchParams()
const valgtId = sokeparametre.get('henvendelseId')

// Lederen kan åpne alle. Håndverkeren ser bare sine egne.
const tilgjengelige = henvendelser.filter(
  (h) => erLeder || h.ansattId === innloggetAnsatt.id
)

const aktivHenvendelse = valgtId
  ? tilgjengelige.find((h) => h.id === valgtId)
  : (
      tilgjengelige.find(
        (h) =>
          h.ansattId === innloggetAnsatt.id &&
          (h.status === 'Ny' || h.status === NY_HENVENDELSE)
      ) ||
      tilgjengelige.find(
        (h) => h.ansattId === innloggetAnsatt.id
      )
    )

  const oppmoteSvar = aktivHenvendelse
    ? bekreftedeHenvendelser[aktivHenvendelse.id]
    : undefined

  const erBefaringBekreftet = oppmoteSvar === true
  const kanIkkeKomme = oppmoteSvar === false

  const kunde = kunder.find(
    (k) => k.id === aktivHenvendelse?.kundeId
  )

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

  const statusTekst = erBefaringBekreftet
    ? 'Bekreftet'
    : kanIkkeKomme
      ? 'Kan ikke komme'
      : aktivHenvendelse?.status || 'Ny'

  return (
    <Mobilramme
      tittel="Ny henvendelse"
      tilbake
      knapp={
        aktivHenvendelse && kunde && erBefaringBekreftet
          ? { tekst: 'Start befaring', til: '/befaring' }
          : undefined
      }
    >
      {aktivHenvendelse && kunde ? (
        <div>
          {/* Kundekort */}
          <div style={styles.kundekort}>
            <div style={styles.kundekortTopp}>
              <span style={styles.etikett}>KUNDE</span>

              <span
                style={{
                  ...styles.statusmerke,
                  color: erBefaringBekreftet ? '#166534' : '#B91C1C',
                  backgroundColor: erBefaringBekreftet
                    ? '#DCFCE7'
                    : '#FEE2E2'
                }}
              >
                {statusTekst}
              </span>
            </div>

            <h2 style={styles.kundenavn}>{kunde.navn}</h2>

            <p style={styles.adresse}>{kunde.adresse}</p>

            <a
              href={`tel:${kunde.telefon.replace(/\s+/g, '')}`}
              style={styles.telefon}
            >
              {kunde.telefon}
            </a>
          </div>

          {/* Ønsket arbeid */}
          <section
            aria-labelledby="onsket-arbeid-tittel"
            style={styles.arbeidskort}
          >
            <h2
              id="onsket-arbeid-tittel"
              style={styles.arbeidstittel}
            >
              Ønsket arbeid
            </h2>

            <p style={styles.arbeidsbeskrivelse}>
              {aktivHenvendelse.onsketJobb ||
                'Arbeidsbeskrivelse er ikke oppgitt.'}
            </p>

            <p style={styles.befaringstid}>
              Avtalt befaring:{' '}
              {aktivHenvendelse.befaringTidspunkt ||
                'Tidspunkt må avtales'}
            </p>
          </section>

          {/* Kontakt og veibeskrivelse */}
          <div style={styles.kontaktknapper}>
            <a
              href={`tel:${kunde.telefon.replace(/\s+/g, '')}`}
              style={styles.kontaktknapp}
            >
              Ring kunden
            </a>

            <a
              href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
                `${kunde.adresse}, ${kunde.postnummer} ${kunde.poststed}`
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              style={styles.kontaktknapp}
            >
              Vis vei
            </a>
          </div>

          {/* Kart */}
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

          {/* Svar på oppmøte */}
          <div style={styles.oppmote}>
            <p
              role="status"
              style={{
                ...styles.statusmelding,
                color: erBefaringBekreftet
                  ? '#166534'
                  : kanIkkeKomme
                    ? '#B91C1C'
                    : '#4B5563'
              }}
            >
              {erBefaringBekreftet
                ? '✓ Oppmøte bekreftet'
                : kanIkkeKomme
                  ? 'Du har meldt at du ikke kan komme.'
                  : 'Velg om du kan møte til befaringen.'}
            </p>

            <div style={styles.svarknapper}>
              <button
                type="button"
                onClick={() =>
                  settOppmoteSvar(aktivHenvendelse.id, true)
                }
                disabled={erBefaringBekreftet}
                style={{
                  ...styles.bekreftKnapp,
                  opacity: erBefaringBekreftet ? 0.6 : 1,
                  cursor: erBefaringBekreftet ? 'default' : 'pointer'
                }}
              >
                Bekreft oppmøte
              </button>

              <button
                type="button"
                onClick={() =>
                  settOppmoteSvar(aktivHenvendelse.id, false)
                }
                disabled={kanIkkeKomme}
                style={{
                  ...styles.avslaKnapp,
                  backgroundColor: kanIkkeKomme
                    ? '#FEE2E2'
                    : '#FFFFFF',
                  opacity: kanIkkeKomme ? 0.6 : 1,
                  cursor: kanIkkeKomme ? 'default' : 'pointer'
                }}
              >
                Kan ikke komme
              </button>
            </div>
          </div>
        </div>
      ) : (
        <p style={styles.tomMelding}>
          Ingen henvendelser funnet for {innloggetAnsatt.navn}.
        </p>
      )}
    </Mobilramme>
  )
}

const styles = {
  kundekort: {
    backgroundColor: '#F9FAFB',
    borderRadius: '14px',
    padding: '14px 16px',
    marginBottom: '14px',
    border: '1px solid #E5E7EB'
  },

  kundekortTopp: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: '8px',
    marginBottom: '4px'
  },

  etikett: {
    fontSize: '11px',
    fontWeight: 600,
    color: '#6B7280'
  },

  statusmerke: {
    fontSize: '11px',
    fontWeight: 600,
    padding: '2px 10px',
    borderRadius: '999px'
  },

  kundenavn: {
    margin: '0 0 4px',
    fontSize: '18px',
    color: '#111827'
  },

  adresse: {
    margin: '0 0 4px',
    fontSize: '14px',
    color: '#4B5563'
  },

  telefon: {
    fontSize: '14px',
    color: '#2563EB',
    textDecoration: 'none'
  },

  arbeidskort: {
    marginBottom: '14px',
    padding: '16px',
    borderRadius: '14px',
    border: '1px solid #BFDBFE',
    borderLeft: '4px solid #2563EB',
    backgroundColor: '#EFF6FF'
  },

  arbeidstittel: {
    margin: '0 0 8px',
    fontSize: '18px',
    color: '#111827'
  },

  arbeidsbeskrivelse: {
    margin: '0 0 12px',
    fontSize: '16px',
    lineHeight: 1.6,
    whiteSpace: 'pre-wrap',
    overflowWrap: 'anywhere'
  },

  befaringstid: {
    margin: 0,
    fontSize: '13px',
    color: '#4B5563'
  },

  kontaktknapper: {
    display: 'flex',
    gap: '10px',
    marginBottom: '14px'
  },

  kontaktknapp: {
    flex: 1,
    textAlign: 'center',
    padding: '12px 8px',
    borderRadius: '10px',
    border: '1px solid #BFDBFE',
    color: '#1D4ED8',
    textDecoration: 'none',
    fontWeight: 600
  },

  oppmote: {
    marginTop: '14px',
    marginBottom: '20px'
  },

  statusmelding: {
    margin: '0 0 12px',
    textAlign: 'center',
    fontSize: '14px',
    fontWeight: 600
  },

  svarknapper: {
    display: 'grid',
    gap: '10px'
  },

  bekreftKnapp: {
    width: '100%',
    minHeight: '46px',
    padding: '12px 16px',
    borderRadius: '12px',
    border: 'none',
    backgroundColor: '#2563EB',
    color: '#FFFFFF',
    fontSize: '15px',
    fontWeight: 600
  },

  avslaKnapp: {
    width: '100%',
    minHeight: '46px',
    padding: '12px 16px',
    borderRadius: '12px',
    border: '1px solid #DC2626',
    color: '#B91C1C',
    fontSize: '15px',
    fontWeight: 600
  },

  tomMelding: {
    color: '#6B7280'
  }
}