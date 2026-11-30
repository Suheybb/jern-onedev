import Mobilramme from '../components/Mobilramme.jsx'

// Skjerm: «Kundens mobil» i Figma
// Ansvarlig: Adrian
// TODO: bygg skjermen slik den ser ut i Figma. Data hentes fra src/data/testdata.js.
export default function KundensMobil() {
  return (
    <Mobilramme tittel="Kundens mobil" tilbake knapp={{ tekst: 'Svar OK', til: '/bekreftet' }}>
      <p style={{ color: '#6b7280' }}>Plassholder for «Kundens mobil». Ikke laget ennå.</p>
    </Mobilramme>
  )
}
