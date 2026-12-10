import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { AnsattProvider } from './context/AnsattContext.jsx'
import KreverTilgang from './components/KreverTilgang.jsx'
import { LEDER } from './data/brukere.js'
import Innlogging from './screens/Innlogging.jsx'
import DagensOversikt from './screens/DagensOversikt.jsx'
import Henvendelse from './screens/Henvendelse.jsx'
import Befaring from './screens/Befaring.jsx'
import KontrollerTilbud from './screens/KontrollerTilbud.jsx'
import KundensMobil from './screens/KundensMobil.jsx'
import AvtaleBekreftet from './screens/AvtaleBekreftet.jsx'
import Hub from './hub/Hub.jsx'
import Personvern from './screens/Personvern.jsx'

// Appen (håndverker) krever innlogging. Lederen kan også se appen.
// Huben krever leder. Kundens mobil har ingen innlogging (kunden logger ikke inn).
export default function App() {
  return (
    <AnsattProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/innlogging" element={<Innlogging />} />
          <Route path="/" element={<KreverTilgang><DagensOversikt /></KreverTilgang>} />
          <Route path="/henvendelse" element={<KreverTilgang><Henvendelse /></KreverTilgang>} />
          <Route path="/befaring" element={<KreverTilgang><Befaring /></KreverTilgang>} />
          <Route path="/tilbud" element={<KreverTilgang><KontrollerTilbud /></KreverTilgang>} />
          <Route path="/kunde" element={<KundensMobil />} />
          <Route path="/bekreftet" element={<KreverTilgang><AvtaleBekreftet /></KreverTilgang>} />
          <Route path="/hub" element={<KreverTilgang tillatt={[LEDER]}><Hub /></KreverTilgang>} />
          <Route path="/personvern" element={<KreverTilgang><Personvern /></KreverTilgang>} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </AnsattProvider>
  )
}
