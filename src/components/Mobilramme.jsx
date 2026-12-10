import { Link, useNavigate } from 'react-router-dom'

// Felles ramme for alle mobilskjermene (390 px bred, som i Figma).
// Bruk: <Mobilramme tittel="..." tilbake knapp={{ tekst: '...', til: '/rute' }}> innhold </Mobilramme>
export default function Mobilramme({ tittel, tilbake = false, knapp, children }) {
  const navigate = useNavigate()

  // Gå ett steg tilbake i appen. Er dette første side i appen (f.eks. åpnet fra en
  // lenke), går vi til Dagens oversikt i stedet for ut av appen.
  function tilbakeKlikk() {
    if (window.history.state?.idx > 0) navigate(-1)
    else navigate('/', { replace: true })
  }

  return (
    <div style={styles.side}>
      <div style={styles.telefon}>
        <header style={styles.topp}>
          {tilbake && (
            <button style={styles.tilbake} onClick={tilbakeKlikk} aria-label="Tilbake">
              ←
            </button>
          )}
          <h1 style={styles.tittel}>{tittel}</h1>
        </header>

        <main style={styles.innhold}>{children}</main>

        {knapp && (
          <footer style={styles.bunn}>
            <Link to={knapp.til} style={styles.hovedknapp}>
              {knapp.tekst}
            </Link>
          </footer>
        )}
      </div>
    </div>
  )
}

const styles = {
  side: { minHeight: '100vh', display: 'flex', justifyContent: 'center', padding: '24px 0' },
  telefon: {
    width: 390,
    minHeight: 844,
    background: '#fff',
    borderRadius: 24,
    boxShadow: '0 4px 24px rgba(0,0,0,0.08)',
    display: 'flex',
    flexDirection: 'column',
    overflow: 'hidden',
  },
  topp: { display: 'flex', alignItems: 'center', gap: 12, padding: '20px 20px 12px' },
  tilbake: { border: 'none', background: 'none', fontSize: 22, padding: 0 },
  tittel: { fontSize: 24, margin: 0 },
  innhold: { flex: 1, padding: '0 20px' },
  bunn: { padding: 20, borderTop: '1px solid #e5e7eb' },
  hovedknapp: {
    display: 'block',
    textAlign: 'center',
    padding: '14px 0',
    borderRadius: 12,
    background: '#1f4e79',
    color: '#fff',
    textDecoration: 'none',
    fontWeight: 600,
  },
}
