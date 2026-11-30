import Mobilramme from '../components/Mobilramme.jsx'

// Skjerm: «Henvendelse» i Figma
// Ansvarlig: Abdikarim
// TODO: bygg skjermen slik den ser ut i Figma. Data hentes fra src/data/testdata.js.
export default function Henvendelse() {
  return (
    <Mobilramme tittel="Henvendelse" tilbake knapp={{ tekst: 'Start befaring', til: '/befaring' }}>
      <p style={{ color: '#6b7280' }}>Plassholder for «Henvendelse». Ikke laget ennå.</p>
    </Mobilramme>
  )
}
