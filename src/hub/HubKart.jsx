import Kart from '../components/Kart.jsx';
import { ansatte, oppdrag } from '../data/testdata.js';
import { erGpsAktiv, hentSamtykke } from '../data/samtykke.js';

export default function HubKart({ hoyde = '280px' }) {
  // Vises på kartet: ansatte som deler posisjon og har GPS på (bare i arbeidstiden)
  const visesPaKartet = (a) => hentSamtykke(a) && erGpsAktiv(a);
  const sporedeAnsatte = ansatte.filter(visesPaKartet);
  const ikkeSporedeAnsatte = ansatte.filter((a) => !visesPaKartet(a));

  // Bygg markører for ansatte som deler posisjon
  const ansattMarkorer = sporedeAnsatte
    .filter((a) => a.posisjon)
    .map((ansatt) => {
      const aktivtOppdrag =
        oppdrag.find(
          (o) =>
            o.ansattId === ansatt.id &&
            o.dato === 'I dag' &&
            o.status === 'Pågår'
        ) ||
        oppdrag.find((o) => o.ansattId === ansatt.id && o.dato === 'I dag');

      const jobbTekst = aktivtOppdrag
        ? `${ansatt.rolle} • ${aktivtOppdrag.tittel}`
        : ansatt.rolle;

      const sistOppdatert =
        aktivtOppdrag?.sjekketInnKl || ansatt.sistOppdatert || ansatt.gpsAktivFra;

      return {
        id: ansatt.id,
        navn: ansatt.navn,
        jobb: jobbTekst,
        sistOppdatert,
        posisjon: ansatt.posisjon
      };
    });

  return (
    <div>
      {/* Gjenbruker Kart.jsx uten rutelinje mellom ansatte */}
      <Kart
        egendefinerteMarkorer={ansattMarkorer}
        visRute={false}
        hoyde={hoyde}
      />

      {/* Liste over ansatte, delt inn i "Deler posisjon" og "Vises ikke på kartet" */}
      <div
        style={{
          marginTop: '14px',
          backgroundColor: '#F9FAFB',
          borderRadius: '14px',
          padding: '12px 14px',
          border: '1px solid #E5E7EB'
        }}
      >
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: '10px'
          }}
        >
          <span
            style={{
              fontSize: '12px',
              fontWeight: 700,
              color: '#233450',
              textTransform: 'uppercase',
              letterSpacing: '0.03em'
            }}
          >
            Ansattes posisjon
          </span>
          <span
            style={{
              fontSize: '11px',
              fontWeight: 600,
              color: '#6B7280',
              backgroundColor: '#E5E7EB',
              padding: '2px 8px',
              borderRadius: '999px'
            }}
          >
            {ansatte.length}
          </span>
        </div>

        {/* Seksjon 1: Deler posisjon */}
        <div style={{ marginBottom: '12px' }}>
          <div
            style={{
              fontSize: '12px',
              fontWeight: 700,
              color: '#166534',
              marginBottom: '6px'
            }}
          >
            Deler posisjon ({sporedeAnsatte.length})
          </div>

          {sporedeAnsatte.length > 0 ? (
            <ul
              style={{
                listStyle: 'none',
                margin: 0,
                padding: 0,
                display: 'flex',
                flexDirection: 'column',
                gap: '8px'
              }}
            >
              {sporedeAnsatte.map((ansatt) => (
                <li
                  key={ansatt.id}
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    gap: '10px',
                    backgroundColor: '#FFFFFF',
                    padding: '8px 12px',
                    borderRadius: '10px',
                    border: '1px solid #E5E7EB',
                    fontSize: '13px'
                  }}
                >
                  <div>
                    <div style={{ fontWeight: 600, color: '#111827' }}>
                      {ansatt.navn}
                    </div>
                    <div style={{ fontSize: '12px', color: '#6B7280' }}>
                      {ansatt.rolle}
                    </div>
                  </div>

                  <span
                    style={{
                      fontSize: '11px',
                      fontWeight: 600,
                      color: '#166534',
                      backgroundColor: '#DCFCE7',
                      padding: '3px 9px',
                      borderRadius: '999px',
                      textAlign: 'right'
                    }}
                  >
                    Deler posisjon
                  </span>
                </li>
              ))}
            </ul>
          ) : (
            <p style={{ margin: 0, fontSize: '12px', color: '#6B7280' }}>
              Ingen ansatte vises på kartet nå.
            </p>
          )}
        </div>

        {/* Seksjon 2: Vises ikke på kartet */}
        <div>
          <div
            style={{
              fontSize: '12px',
              fontWeight: 700,
              color: '#92400E',
              marginBottom: '6px'
            }}
          >
            Vises ikke på kartet ({ikkeSporedeAnsatte.length})
          </div>

          {ikkeSporedeAnsatte.length > 0 ? (
            <ul
              style={{
                listStyle: 'none',
                margin: 0,
                padding: 0,
                display: 'flex',
                flexDirection: 'column',
                gap: '8px'
              }}
            >
              {ikkeSporedeAnsatte.map((ansatt) => (
                <li
                  key={ansatt.id}
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    gap: '10px',
                    backgroundColor: '#FFFFFF',
                    padding: '8px 12px',
                    borderRadius: '10px',
                    border: '1px solid #E5E7EB',
                    fontSize: '13px'
                  }}
                >
                  <div>
                    <div style={{ fontWeight: 600, color: '#111827' }}>
                      {ansatt.navn}
                    </div>
                    <div style={{ fontSize: '12px', color: '#6B7280' }}>
                      {ansatt.rolle}
                    </div>
                  </div>

                  <span
                    style={{
                      fontSize: '11px',
                      fontWeight: 600,
                      color: '#92400E',
                      backgroundColor: '#FEF3C7',
                      padding: '3px 9px',
                      borderRadius: '999px',
                      textAlign: 'right'
                    }}
                  >
                    {hentSamtykke(ansatt) ? 'GPS av utenfor arbeidstid' : 'Deler ikke posisjon'}
                  </span>
                </li>
              ))}
            </ul>
          ) : (
            <p style={{ margin: 0, fontSize: '12px', color: '#6B7280' }}>
              Alle ansatte vises på kartet.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}