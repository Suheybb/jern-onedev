import { useNavigate } from 'react-router-dom'
import { useAnsatt } from '../context/AnsattContext.jsx'

// Viser hvem som er logget inn, med knapp for å logge ut (oppgave 3) – Suheyb
export default function LoggUtKnapp() {
  const { bruker, loggUt } = useAnsatt()
  const navigate = useNavigate()

  if (!bruker) return null

  function handterLoggUt() {
    loggUt()
    navigate('/innlogging', { replace: true })
  }

  return (
    <button type="button" onClick={handterLoggUt} style={stil} title={`Logget inn som ${bruker.navn}`}>
      Logg ut {bruker.fornavn}
    </button>
  )
}

const stil = {
  padding: '6px 10px',
  borderRadius: 8,
  border: '1px solid #D1D5DB',
  background: '#fff',
  color: '#374151',
  fontSize: 13,
  fontWeight: 500,
  cursor: 'pointer',
  whiteSpace: 'nowrap',
}
