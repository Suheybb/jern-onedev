import React, { useEffect, useState } from 'react';
import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  Polyline,
  useMap
} from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

// Fargekoding for de ulike statusene
const STATUS_STIL = {
  Fullført: { bg: '#DCFCE7', tekst: '#166534' },
  Bekreftet: { bg: '#DCFCE7', tekst: '#166534' },
  Pågår: { bg: '#DBEAFE', tekst: '#1E40AF' },
  Sendt: { bg: '#FEF3C7', tekst: '#92400E' },
  Planlagt: { bg: '#F3F4F6', tekst: '#374151' }
};

function hentStatusStil(status) {
  return STATUS_STIL[status] || { bg: '#F3F4F6', tekst: '#374151' };
}

// Hjelpekomponent som tilpasser kartutsnittet automatisk slik at alle punkter vises
function TilpassKartUtsnitt({ punkter }) {
  const map = useMap();

  useEffect(() => {
    if (!punkter || punkter.length === 0) return;

    if (punkter.length === 1) {
      map.setView(punkter[0], 15);
      return;
    }

    const bounds = L.latLngBounds(punkter);
    map.fitBounds(bounds, { padding: [45, 45], maxZoom: 15 });
  }, [map, punkter]);

  return null;
}

// Lager blå dråpeformet nål med tall inni, samt rød/grønn outline ved aktiv henvendelse
function lagNummerertNal(
  nummer,
  erAktiv = false,
  erHenvendelse = false,
  erBefaringBekreftet = false
) {
  const farge = erAktiv ? '#2563EB' : '#3B82F6';
  const skalering = erAktiv || erHenvendelse ? 'scale(1.12)' : 'scale(1)';

  let outlineFarge = 'none';
  let outlineBredde = '0';
  let skygge = 'drop-shadow(0 3px 5px rgba(37, 99, 235, 0.35))';

  if (erHenvendelse) {
    if (erBefaringBekreftet) {
      outlineFarge = '#16A34A'; // Grønn outline når bekreftet
      outlineBredde = '2.5';
      skygge = 'drop-shadow(0 0 6px rgba(22, 163, 74, 0.65))';
    } else {
      outlineFarge = '#DC2626'; // Rød outline før bekreftelse
      outlineBredde = '2.5';
      skygge = 'drop-shadow(0 0 6px rgba(220, 38, 38, 0.65))';
    }
  }

  return L.divIcon({
    className: 'custom-numbered-pin',
    html: `
      <div style="
        width: 34px;
        height: 42px;
        transform: ${skalering};
        filter: ${skygge};
      ">
        <svg viewBox="-2 -2 36 44" width="34" height="42" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M16 0C7.163 0 0 7.163 0 16c0 11.2 16 24 16 24s16-12.8 16-24C32 7.163 24.837 0 16 0z"
            fill="${farge}"
            stroke="${outlineFarge}"
            stroke-width="${outlineBredde}"
          />
          <text
            x="16"
            y="20"
            text-anchor="middle"
            fill="#ffffff"
            font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif"
            font-weight="700"
            font-size="14"
          >${nummer}</text>
        </svg>
      </div>
    `,
    iconSize: [34, 42],
    iconAnchor: [17, 42],
    popupAnchor: [0, -40]
  });
}

// Lager blå GPS-prikk for håndverkerens nåværende posisjon
const ansattGpsIkon = L.divIcon({
  className: 'custom-gps-dot',
  html: `
    <div style="
      width: 26px;
      height: 26px;
      border-radius: 50%;
      background: rgba(59, 130, 246, 0.22);
      display: flex;
      align-items: center;
      justify-content: center;
    ">
      <div style="
        width: 12px;
        height: 12px;
        border-radius: 50%;
        background: #2563EB;
        border: 2.5px solid #ffffff;
        box-shadow: 0 1px 4px rgba(0, 0, 0, 0.25);
      "></div>
    </div>
  `,
  iconSize: [26, 26],
  iconAnchor: [13, 13],
  popupAnchor: [0, -13]
});

// Lager markør med grønn navneetikett og blå nål under for HubKart.jsx
function lagAnsattHubIkon(navn) {
  const fornavn = navn ? navn.trim().split(/\s+/)[0] : '';

  return L.divIcon({
    className: 'custom-hub-employee-pin',
    html: `
      <div style="
        display: inline-flex;
        flex-direction: column;
        align-items: center;
        transform: translate(-50%, -100%);
        filter: drop-shadow(0 3px 5px rgba(0, 0, 0, 0.25));
      ">
        <!-- Grønn etikett med den ansattes fornavn -->
        <div style="
          background: #008100;
          color: #FFFFFF;
          border: 2px solid #FFFFFF;
          border-radius: 999px;
          padding: 3px 10px;
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
          font-weight: 700;
          font-size: 12px;
          line-height: 1.2;
          white-space: nowrap;
          margin-bottom: 2px;
        ">${fornavn}</div>

        <!-- Blå dråpeformet nål under navnet som peker på posisjonen -->
        <svg viewBox="0 0 24 30" width="24" height="30" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M12 0C5.373 0 0 5.373 0 12c0 8.4 12 18 12 18s12-9.6 12-18C24 5.373 18.627 0 12 0z"
            fill="#2563EB"
            stroke="#FFFFFF"
            stroke-width="1.5"
          />
          <circle cx="12" cy="11" r="4" fill="#FFFFFF" />
        </svg>
      </div>
    `,
    iconSize: [0, 0],
    iconAnchor: [0, 0],
    popupAnchor: [0, -56]
  });
}

export default function Kart({
  oppdragListe = [],
  kunderListe = [],
  tilbudListe = [],
  egendefinerteMarkorer = [],
  ansattPosisjon = null,
  aktivtOppdragId = null,
  henvendelseOppdragId = null,
  befaringBekreftet = false,
  onVelgOppdrag = null,
  visRute = true,
  hoyde = '240px'
}) {
  // Reservekart: blokkerer OpenStreetMap kartbitene (f.eks. 403 i Codespaces), byttes det til CARTO.
  const [brukReservekart, setBrukReservekart] = useState(false);

  // Koble hvert oppdrag med kunde, posisjon og status (fra oppdrag eller tilhørende tilbud)
  const oppdragMedPosisjon = oppdragListe
    .map((oppdrag, index) => {
      const kunde = kunderListe.find((k) => k.id === oppdrag.kundeId);
      const tilhorendeTilbud = tilbudListe.find((t) => t.oppdragId === oppdrag.id);
      const posisjon = oppdrag.posisjon || kunde?.posisjon;

      if (!posisjon) return null;

      let visningsStatus = oppdrag.status || 'Planlagt';
      if (
        tilhorendeTilbud &&
        oppdrag.status !== 'Fullført' &&
        oppdrag.status !== 'Pågår'
      ) {
        visningsStatus = tilhorendeTilbud.status;
      }

      return {
        ...oppdrag,
        nummer: index + 1,
        kundeNavn: kunde?.navn || 'Ukjent kunde',
        telefon: kunde?.telefon || '',
        visningsStatus,
        posisjon
      };
    })
    .filter(Boolean);

  const oppdragKoordinater = oppdragMedPosisjon.map((o) => [
    o.posisjon.lat,
    o.posisjon.lng
  ]);

  const egendefinerteKoordinater = egendefinerteMarkorer
    .filter((m) => m.posisjon)
    .map((m) => [m.posisjon.lat, m.posisjon.lng]);

  const allePunkter = [
    ...(ansattPosisjon ? [[ansattPosisjon.lat, ansattPosisjon.lng]] : []),
    ...oppdragKoordinater,
    ...egendefinerteKoordinater
  ];

  // Standard senter (Oslo sentrum) dersom ingen punkter er sendt inn
  const standardSenter =
    allePunkter.length > 0 ? allePunkter[0] : [59.9142, 10.7522];

  return (
    <div
      style={{
        width: '100%',
        height: hoyde,
        borderRadius: '16px',
        overflow: 'hidden',
        border: '1.5px solid #3B82F6',
        boxShadow:
          '0 0 14px rgba(59, 130, 246, 0.45), 0 0 4px rgba(37, 99, 235, 0.3)',
        position: 'relative',
        zIndex: 0
      }}
    >
      <MapContainer
        center={standardSenter}
        zoom={14}
        scrollWheelZoom={false}
        style={{ width: '100%', height: '100%' }}
      >
        {brukReservekart ? (
          <TileLayer
            key="carto"
            attribution='© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> © <a href="https://carto.com/attributions">CARTO</a>'
            url="https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png"
          />
        ) : (
          <TileLayer
            key="osm"
            attribution='© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
            url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
            eventHandlers={{ tileerror: () => setBrukReservekart(true) }}
          />
        )}

        <TilpassKartUtsnitt punkter={allePunkter} />

        {/* Rute mellom håndverker og dagens oppdrag */}
        {visRute && allePunkter.length > 1 && (
          <Polyline
            positions={allePunkter}
            pathOptions={{
              color: '#93C5FD',
              weight: 4,
              opacity: 0.85
            }}
          />
        )}

        {/* Håndverkerens nåværende GPS-posisjon */}
        {ansattPosisjon && (
          <Marker
            position={[ansattPosisjon.lat, ansattPosisjon.lng]}
            icon={ansattGpsIkon}
          >
            <Popup>
              <strong>Din posisjon</strong>
              <br />
              GPS aktiv
            </Popup>
          </Marker>
        )}

        {/* Nummererte nåler for hvert oppdrag */}
        {oppdragMedPosisjon.map((item) => {
          const erAktiv = item.id === aktivtOppdragId;
          const erHenvendelse =
            item.id === henvendelseOppdragId || Boolean(item.henvendelseId);
          const statusStil = hentStatusStil(item.visningsStatus);

          return (
            <Marker
              key={item.id}
              position={[item.posisjon.lat, item.posisjon.lng]}
              icon={lagNummerertNal(
                item.nummer,
                erAktiv,
                erHenvendelse,
                befaringBekreftet
              )}
              eventHandlers={{
                click: () => {
                  if (onVelgOppdrag) {
                    onVelgOppdrag(item);
                  }
                }
              }}
            >
              <Popup>
                <div style={{ minWidth: '170px', fontSize: '13px' }}>
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      gap: '8px',
                      marginBottom: '4px'
                    }}
                  >
                    <span style={{ fontWeight: 700, color: '#111827' }}>
                      #{item.nummer} {item.type}
                    </span>
                    <span
                      style={{
                        backgroundColor: statusStil.bg,
                        color: statusStil.tekst,
                        fontSize: '11px',
                        fontWeight: 600,
                        padding: '2px 8px',
                        borderRadius: '999px',
                        whiteSpace: 'nowrap'
                      }}
                    >
                      {item.visningsStatus}
                    </span>
                  </div>

                  <div style={{ fontWeight: 600, color: '#1F2937' }}>
                    {item.tittel}
                  </div>
                  <div style={{ color: '#4B5563', marginTop: '2px' }}>
                    {item.kundeNavn}
                  </div>
                  <div style={{ color: '#6B7280', marginTop: '2px' }}>
                    {item.adresse} • kl. {item.tidspunkt}
                  </div>
                </div>
              </Popup>
            </Marker>
          );
        })}

        {/* Egendefinerte markører (brukes av HubKart.jsx for ansatte med samtykke) */}
        {egendefinerteMarkorer.map((markor) => (
          <Marker
            key={markor.id}
            position={[markor.posisjon.lat, markor.posisjon.lng]}
            icon={lagAnsattHubIkon(markor.navn)}
          >
            <Popup>
              <div style={{ minWidth: '165px', fontSize: '13px' }}>
                <div style={{ fontWeight: 700, color: '#111827' }}>
                  {markor.navn}
                </div>
                <div style={{ color: '#374151', marginTop: '2px' }}>
                  {markor.jobb}
                </div>
                <div
                  style={{
                    color: '#6B7280',
                    fontSize: '12px',
                    marginTop: '4px'
                  }}
                >
                  Sist oppdatert: kl. {markor.sistOppdatert}
                </div>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
}