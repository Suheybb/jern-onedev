import { Link, useLocation } from 'react-router-dom'
import Mobilramme from '../components/Mobilramme.jsx'
import { AVTALE_LANDET, hentLagredeTilbudsstatuser, normaliserTilbudsstatus } from '../data/statuser.js'
import { tilbud } from '../data/testdata.js'

const nok = new Intl.NumberFormat('nb-NO', {
  style: 'currency',
  currency: 'NOK',
  maximumFractionDigits: 2,
  minimumFractionDigits: 0,
})

function erBekreftet(tilbudId) {
  return normaliserTilbudsstatus(hentLagredeTilbudsstatuser()[tilbudId]) === AVTALE_LANDET
}

export default function AvtaleBekreftet() {
  const { state } = useLocation()
  const avtale = tilbud.find((element) => element.id === state?.tilbudId)
  const oversikt = { tekst: 'Tilbake til dagens oversikt', til: '/' }

  if (!avtale || !erBekreftet(avtale.id)) {
    return (
      <Mobilramme tittel="Avtale bekreftet" knapp={oversikt}>
        <p role="status" style={styles.mangler}>
          Ingen bekreftet avtale å vise. Gå tilbake til dagens oversikt og åpne tilbudet på nytt.
        </p>
      </Mobilramme>
    )
  }

  return (
    <Mobilramme tittel="Avtale bekreftet" knapp={oversikt}>
      <section style={styles.bekreftelse} aria-labelledby="avtale-status">
        <span aria-hidden="true" style={styles.hake}>✓</span>
        <h2 id="avtale-status" style={styles.overskrift}>{AVTALE_LANDET}!</h2>
        <p style={styles.oppstart}>Oppstart: {avtale.oppstart}</p>
      </section>

      <section style={styles.kort} aria-labelledby="avtalekort-tittel">
        <h3 id="avtalekort-tittel" style={styles.korttittel}>Avtalen</h3>
        <dl style={styles.detaljer}>
          <div>
            <dt style={styles.etikett}>Jobb</dt>
            <dd style={styles.verdi}>{avtale.arbeid}</dd>
          </div>
          <div>
            <dt style={styles.etikett}>Pris</dt>
            <dd style={styles.verdi}>{avtale.prisTekst ?? nok.format(avtale.pris)}</dd>
          </div>
        </dl>
        <p style={styles.varsling}>Lagt i kalenderen · Kontoret er varslet</p>
      </section>
      <Link to="/hub" style={styles.hub}>Se hva kontoret ser <span aria-hidden="true">→</span></Link>
    </Mobilramme>
  )
}

const styles = {
  bekreftelse: { textAlign: 'center', padding: '40px 0 26px' },
  hake: {
    display: 'inline-grid', placeItems: 'center', width: 64, height: 64,
    background: '#dcfce7', color: '#166534', borderRadius: '50%', fontSize: 34,
  },
  overskrift: { margin: '12px 0 4px', fontSize: 28, color: '#14532d' },
  oppstart: { margin: 0, color: '#4b5563' },
  kort: { border: '1px solid #e5e7eb', borderRadius: 16, padding: 18, background: '#f8fafc' },
  korttittel: { margin: '0 0 12px', fontSize: 18 },
  detaljer: { display: 'grid', gap: 12, margin: 0 },
  etikett: { fontSize: 13, color: '#4b5563' },
  verdi: { margin: '2px 0 0', fontWeight: 600 },
  varsling: { margin: '14px 0 0', paddingTop: 12, borderTop: '1px solid #e5e7eb', fontSize: 13, color: '#166534' },
  hub: {
    display: 'block', marginTop: 16, border: '1px solid #1f4e79',
    borderRadius: 12, padding: 12, textAlign: 'center', color: '#1f4e79',
    fontWeight: 600, textDecoration: 'none',
  },
  mangler: { marginTop: 24, color: '#4b5563' },
}
