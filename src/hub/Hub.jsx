import { Link } from 'react-router-dom'

// Skjerm: «Huben – kontoret» i Figma (desktop, 1440 px)
// Ansvarlig: Mohammed
// TODO: sidemeny, tre tallkort, tabell med status og personverntekst, som i Figma.
// Tall og tabell regnes ut fra src/data/testdata.js.
export default function Hub() {
  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: '#fff' }}>
      <aside style={{ width: 240, borderRight: '1px solid #e5e7eb', padding: 32 }}>
        <strong>OneDev</strong>
      </aside>
      <main style={{ flex: 1, padding: '40px 48px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h1 style={{ margin: 0 }}>Oversikt i dag</h1>
          <Link to="/">Tilbake til appen</Link>
        </div>
        <p style={{ color: '#6b7280' }}>Plassholder for huben. Ikke laget ennå.</p>
      </main>
    </div>
  )
}
