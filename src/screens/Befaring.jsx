import Mobilramme from '../components/Mobilramme.jsx'

// Skjerm: «Befaring» i Figma
// Ansvarlig: Abdikarim
// TODO: bygg skjermen slik den ser ut i Figma. Data hentes fra src/data/testdata.js.
export default function Befaring() {
  return (
    <Mobilramme tittel="Befaring" tilbake knapp={{ tekst: 'Lag tilbud →', til: '/tilbud' }}>
      <p style={{ color: '#6b7280' }}>Plassholder for «Befaring». Ikke laget ennå.</p>
    </Mobilramme>
  )
}
