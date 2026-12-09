import { Navigate, useLocation } from 'react-router-dom'
import { useAnsatt } from '../context/AnsattContext.jsx'

// Beskytter en rute (oppgave 3) – Suheyb
// Ikke logget inn: sendes til /innlogging.
// Logget inn uten riktig tilgang: sendes til forsiden for sin rolle.
// Bruk: <KreverTilgang tillatt={[LEDER]}><Hub /></KreverTilgang>
export default function KreverTilgang({ tillatt, children }) {
  const { bruker, tilgang } = useAnsatt()
  const location = useLocation()

  if (!bruker) {
    return <Navigate to="/innlogging" replace state={{ fra: location.pathname }} />
  }

  if (tillatt && !tillatt.includes(tilgang)) {
    return <Navigate to="/" replace />
  }

  return children
}
