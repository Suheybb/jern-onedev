import React, { useEffect } from 'react';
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

// Lager blå dråpeformet nål med tall inni (som i Prototype, side 1)
function lagNummerertNal(nummer, erAktiv = false) {
  const farge = erAktiv ? '#2563EB' : '#3B82F6';
  const skalering = erAktiv ? 'scale(1.1)' : 'scale(1)';

  return L.divIcon({
    className: 'custom-numbered-pin',
    html: `
      <div style="
        width: 32px;
        height: 40px;
        transform: ${skalering};
        filter: drop-shadow(0 3px 5px rgba(37, 99, 235, 0.35));
      ">
        <svg viewBox="0 0 32 40" width="32" height="40" xmlns="http://www.w3.org/2000/svg">
          <path d="M16 0C7.163 0 0 7.163 0 16c0 11.2 16 24 16 24s16-12.8 16-24C32 7.163 24.837 0 16 0z" fill="${farge}"/>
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
    iconSize: [32, 40],
    iconAnchor: [16, 40],
    popupAnchor: [0, -38]
  });
}

// Lager blå GPS-prikk for håndverkerens nåværende posisjon (som i Prototype, side 1 og 2)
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

export default function Kart({
  oppdragListe = [],
  kunderListe = [],
  ansattPosisjon = null,
  aktivtOppdragId = null,
  onVelgOppdrag = null,
  visRute = true,
  hoyde = '240px'
}) {
  // Koble hvert oppdrag med kundens GPS-posisjon og gi det et sekvensielt nummer (1, 2, 3...)
  const oppdragMedPosisjon = oppdragListe
    .map((oppdrag, index) => {
      const kunde = kunderListe.find((k) => k.id === oppdrag.kundeId);
      const posisjon = oppdrag.posisjon || kunde?.posisjon;

      if (!posisjon) return null;

      return {
        ...oppdrag,
        nummer: index + 1,
        kundeNavn: kunde?.navn || 'Ukjent kunde',
        telefon: kunde?.telefon || '',
        posisjon
      };
    })
    .filter(Boolean);

  // Samle alle koordinater for rute og automatisk zoom
  const oppdragKoordinater = oppdragMedPosisjon.map((o) => [
    o.posisjon.lat,
    o.posisjon.lng
  ]);

  const allePunkter = ansattPosisjon
    ? [[ansattPosisjon.lat, ansattPosisjon.lng], ...oppdragKoordinater]
    : oppdragKoordinater;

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
        boxShadow: '0 0 14px rgba(59, 130, 246, 0.45), 0 0 4px rgba(37, 99, 235, 0.3)',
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
        <TileLayer
          attribution='© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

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

          return (
            <Marker
              key={item.id}
              position={[item.posisjon.lat, item.posisjon.lng]}
              icon={lagNummerertNal(item.nummer, erAktiv)}
              eventHandlers={{
                click: () => {
                  if (onVelgOppdrag) {
                    onVelgOppdrag(item);
                  }
                }
              }}
            >
              <Popup>
                <div style={{ minWidth: '150px', fontSize: '13px' }}>
                  <div style={{ fontWeight: 700, color: '#111827' }}>
                    #{item.nummer} {item.type}: {item.tittel}
                  </div>
                  <div style={{ color: '#4B5563', marginTop: '2px' }}>
                    {item.kundeNavn}
                  </div>
                  <div style={{ color: '#6B7280' }}>
                    {item.adresse} • kl. {item.tidspunkt}
                  </div>
                </div>
              </Popup>
            </Marker>
          );
        })}
      </MapContainer>
    </div>
  );
}