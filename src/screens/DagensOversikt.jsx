import { Link } from 'react-router-dom'
import Mobilramme from '../components/Mobilramme.jsx'
import Kart from '../components/Kart.jsx'
import LoggUtKnapp from '../components/LoggUtKnapp.jsx'
import { BookedeAvtaler } from '../components/BookNesteSteg.jsx' // Oppgave 5 (Mohammed): viser bookede avtaler
import { useAnsatt } from '../context/AnsattContext.jsx'
import { kunder, oppdrag, tilbud } from '../data/testdata.js'
import { hentLagredeTilbudsstatuser, tilbudsstatusMerke } from '../data/statuser.js'
import { erGpsAktiv, hentSamtykke } from '../data/samtykke.js'

// Skjerm: «Dagens oversikt» i Figma
// Ansvarlig: Suheyb

const statusFarger = {
  'Pågår': { bg: '#DBEAFE', tekst: '#1D4ED8' },
  'Planlagt': { bg: '#F3F4F6', tekst: '#374151' },
  'Fullført': { bg: '#DCFCE7', tekst: '#15803D' }
}

// Følger klokkeslett i stedet for å alltid si «God morgen»
function hilsen() {
  const time = new Date().getHours()
  if (time < 10) return 'God morgen'
  if (time < 18) return 'God dag'
  return 'God kveld'
}

export default function DagensOversikt() {
  const { innloggetAnsatt, byttAnsatt, ansatte, bekreftedeHenvendelser, erLeder } = useAnsatt()

  const dagensOppdrag = oppdrag.filter(
    (o) => o.ansattId === innloggetAnsatt.id && o.dato === 'I dag'
  )
  const erDagensHenvendelseBekreftet = dagensOppdrag.some(
    (o) => o.henvendelseId && bekreftedeHenvendelser[o.henvendelseId]
  )

  // Posisjonen vises bare når den ansatte deler den og GPS er på (arbeidstid).
  const delerPosisjon = hentSamtykke(innloggetAnsatt)
  const gpsPa = delerPosisjon && erGpsAktiv(innloggetAnsatt)
  const gpsTekst = !delerPosisjon
    ? 'Posisjon ikke delt'
    : gpsPa
      ? `GPS aktiv til ${innloggetAnsatt.gpsAktivTil}`
      : `GPS av (aktiv ${innloggetAnsatt.gpsAktivFra}–${innloggetAnsatt.gpsAktivTil})`

  return (
    <Mobilramme tittel="Dagens oversikt" knapp={{ tekst: 'Åpne henvendelse', til: '/henvendelse' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '12px' }}>
        <div>
          <h2 style={{ margin: '0 0 4px 0', fontSize: '22px' }}>
            {erLeder ? `Dagen til ${innloggetAnsatt.fornavn}` : `${hilsen()}, ${innloggetAnsatt.fornavn}`}
          </h2>
          <p style={{ margin: 0, fontSize: '13px', color: '#6b7280' }}>
            {gpsTekst}
          </p>
          <Link to="/personvern" style={{ fontSize: '13px', color: '#1f4e79' }}>
            Personvern
          </Link>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '6px' }}>
          <LoggUtKnapp />
          {/* Bare lederen kan se dagen til andre ansatte (oppgave 3) */}
          {erLeder && (
            <select
              aria-label="Velg ansatt"
              value={innloggetAnsatt.id}
              onChange={(e) => byttAnsatt(e.target.value)}
              style={{
                padding: '6px 10px',
                borderRadius: '8px',
                border: '1px solid #D1D5DB',
                backgroundColor: '#F9FAFB',
                fontSize: '13px',
                fontWeight: 500,
                color: '#111827',
                cursor: 'pointer'
              }}
            >
              {ansatte.map((ansatt) => (
                <option key={ansatt.id} value={ansatt.id}>
                  {ansatt.navn} ({ansatt.rolle.split(' ')[0]})
                </option>
              ))}
            </select>
          )}
        </div>
      </div>

      <Kart
        oppdragListe={dagensOppdrag}
        kunderListe={kunder}
        tilbudListe={tilbud}
        ansattPosisjon={gpsPa ? innloggetAnsatt.posisjon : null}
        aktivtOppdragId={dagensOppdrag[0]?.id || null}
        befaringBekreftet={erDagensHenvendelseBekreftet}
        hoyde="240px"
      />

      <h3 style={{ margin: '16px 0 8px 0', fontSize: '16px' }}>
        Dagens jobber ({dagensOppdrag.length})
      </h3>

      {dagensOppdrag.length === 0 && (
        <p style={{ fontSize: '13px', color: '#6b7280' }}>Ingen oppdrag i dag.</p>
      )}

      {dagensOppdrag.map((o, i) => {
        const kunde = kunder.find((k) => k.id === o.kundeId)
        // Har kunden fått eller svart på et tilbud, vises samme status som i huben.
        const t = tilbud.find((x) => x.oppdragId === o.id)
        const lagretStatus = t && hentLagredeTilbudsstatuser()[t.id]
        const merke = lagretStatus ? tilbudsstatusMerke(lagretStatus) : null
        const farge = merke
          ? { bg: merke.bakgrunn, tekst: merke.farge }
          : statusFarger[o.status] || statusFarger['Planlagt']
        const bekreftet = o.henvendelseId && bekreftedeHenvendelser[o.henvendelseId]

        return (
          <div
            key={o.id}
            style={{
              display: 'flex',
              gap: '12px',
              padding: '12px',
              border: '1px solid #E5E7EB',
              borderRadius: '12px',
              marginBottom: '8px',
              backgroundColor: '#FFFFFF'
            }}
          >
            <div
              style={{
                width: '28px',
                height: '28px',
                borderRadius: '50%',
                backgroundColor: '#111827',
                color: '#FFFFFF',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '13px',
                fontWeight: 600,
                flexShrink: 0
              }}
            >
              {i + 1}
            </div>

            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px' }}>
                <strong style={{ fontSize: '14px' }}>
                  {o.tidspunkt} · {o.tittel}
                </strong>
                <span
                  style={{
                    fontSize: '11px',
                    fontWeight: 600,
                    padding: '2px 8px',
                    borderRadius: '999px',
                    backgroundColor: farge.bg,
                    color: farge.tekst,
                    whiteSpace: 'nowrap'
                  }}
                >
                  {merke ? merke.tekst : o.status}
                </span>
              </div>

              <p style={{ margin: '4px 0 0 0', fontSize: '13px', color: '#6b7280' }}>
                {o.type} · {kunde?.navn} · {o.adresse}
              </p>

              {o.sjekketInnKl && (
                <p style={{ margin: '4px 0 0 0', fontSize: '12px', color: '#6b7280' }}>
                  Sjekket inn kl. {o.sjekketInnKl}
                </p>
              )}

              {bekreftet && (
                <p style={{ margin: '4px 0 0 0', fontSize: '12px', fontWeight: 600, color: '#15803D' }}>
                  Befaring bekreftet
                </p>
              )}
            </div>
          </div>
        )
      })}
            <BookedeAvtaler ansattId={innloggetAnsatt.id} />
    </Mobilramme>
  )
}
