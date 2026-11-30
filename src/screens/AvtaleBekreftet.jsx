import { Link } from 'react-router-dom'
import Mobilramme from '../components/Mobilramme.jsx'

// Skjerm: «Avtale bekreftet» i Figma
// Ansvarlig: Adrian
// TODO: bygg skjermen slik den ser ut i Figma. Data hentes fra src/data/testdata.js.
export default function AvtaleBekreftet() {
  return (
    <Mobilramme tittel="Avtale bekreftet" knapp={{ tekst: 'Tilbake til dagens oversikt', til: '/' }}>
      <p style={{ color: '#6b7280' }}>Plassholder for «Avtale bekreftet». Ikke laget ennå.</p>
      <Link to="/hub">Se hva kontoret ser →</Link>
    </Mobilramme>
  )
}
