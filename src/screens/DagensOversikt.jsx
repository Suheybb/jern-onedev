import Mobilramme from '../components/Mobilramme.jsx'

// Skjerm: «Dagens oversikt» i Figma
// Ansvarlig: Suheyb
// TODO: bygg skjermen slik den ser ut i Figma. Data hentes fra src/data/testdata.js.
export default function DagensOversikt() {
  return (
    <Mobilramme tittel="Dagens oversikt" knapp={{ tekst: 'Åpne henvendelse', til: '/henvendelse' }}>
      <p style={{ color: '#6b7280' }}>Plassholder for «Dagens oversikt». Ikke laget ennå.</p>
    </Mobilramme>
  )
}
