import Mobilramme from '../components/Mobilramme.jsx'

// Skjerm: «Kontroller tilbud» i Figma
// Ansvarlig: Adrian
// TODO: bygg skjermen slik den ser ut i Figma. Data hentes fra src/data/testdata.js.
export default function KontrollerTilbud() {
  return (
    <Mobilramme tittel="Kontroller tilbud" tilbake knapp={{ tekst: 'Send tilbud på SMS', til: '/kunde' }}>
      <p style={{ color: '#6b7280' }}>Plassholder for «Kontroller tilbud». Ikke laget ennå.</p>
    </Mobilramme>
  )
}
