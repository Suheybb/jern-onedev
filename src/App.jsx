import { BrowserRouter, Routes, Route } from 'react-router-dom'
import DagensOversikt from './screens/DagensOversikt.jsx'
import Henvendelse from './screens/Henvendelse.jsx'
import Befaring from './screens/Befaring.jsx'
import KontrollerTilbud from './screens/KontrollerTilbud.jsx'
import KundensMobil from './screens/KundensMobil.jsx'
import AvtaleBekreftet from './screens/AvtaleBekreftet.jsx'
import Hub from './hub/Hub.jsx'

// Én rute per skjerm i Figma-prototypen.
// Flyten: / -> /henvendelse -> /befaring -> /tilbud -> /kunde -> /bekreftet -> /hub
export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<DagensOversikt />} />
        <Route path="/henvendelse" element={<Henvendelse />} />
        <Route path="/befaring" element={<Befaring />} />
        <Route path="/tilbud" element={<KontrollerTilbud />} />
        <Route path="/kunde" element={<KundensMobil />} />
        <Route path="/bekreftet" element={<AvtaleBekreftet />} />
        <Route path="/hub" element={<Hub />} />
      </Routes>
    </BrowserRouter>
  )
}
