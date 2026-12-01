import Mobilramme from '../components/Mobilramme.jsx'
import Kart from '../components/Kart.jsx'
import { useAnsatt } from '../context/AnsattContext.jsx'
import { kunder, oppdrag, tilbud } from '../data/testdata.js'

// Skjerm: «Dagens oversikt» i Figma
// Ansvarlig: Suheyb
// TODO: bygg skjermen slik den ser ut i Figma. Data hentes fra src/data/testdata.js.

export default function DagensOversikt() {
  const { innloggetAnsatt, byttAnsatt, ansatte, bekreftedeHenvendelser } = useAnsatt()

  const dagensOppdrag = oppdrag.filter(
    (o) => o.ansattId === innloggetAnsatt.id && o.dato === 'I dag'
  )
  const erDagensHenvendelseBekreftet = dagensOppdrag.some(
  (o) => o.henvendelseId && bekreftedeHenvendelser[o.henvendelseId]
)

  return (
    <Mobilramme tittel="Dagens oversikt" knapp={{ tekst: 'Åpne henvendelse', til: '/henvendelse' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '12px' }}>
        <div>
          <h2 style={{ margin: '0 0 4px 0', fontSize: '22px' }}>
            God morgen, {innloggetAnsatt.fornavn}
          </h2>
          <p style={{ margin: 0, fontSize: '13px', color: '#6b7280' }}>
            GPS aktiv til {innloggetAnsatt.gpsAktivTil}
          </p>
        </div>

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
      </div>

      <Kart
        oppdragListe={dagensOppdrag}
        kunderListe={kunder}
        tilbudListe={tilbud}
        ansattPosisjon={innloggetAnsatt.posisjon}
        aktivtOppdragId={dagensOppdrag[0]?.id || null}
        befaringBekreftet={erDagensHenvendelseBekreftet}
        hoyde="240px"
      />
    </Mobilramme>
  )
}