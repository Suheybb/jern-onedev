import OppfolgingVarsel from './OppfolgingVarsel.jsx';
import { Link } from "react-router-dom";
import LoggUtKnapp from "../components/LoggUtKnapp.jsx";
import {
  ansatte,
  kunder,
  henvendelser,
  oppdrag,
  tilbud,
} from "../data/testdata.js";

import {
  AVTALE_LANDET,
  NY_HENVENDELSE,
  TILBUD_SENDT,
  hentLagredeTilbudsstatuser,
  normaliserTilbudsstatus,
  tilbudsstatusMerke,
} from "../data/statuser.js";

import HubKart from './HubKart.jsx';
import { nesteStegForRad } from '../components/BookNesteSteg.jsx' // Oppgave 5 (Mohammed): neste steg i tabellen


// Huben for kontoret (oppgave 4) – Mohammed
const BLA = "#2563eb";
const ROD = "#dc2626";
const GRONN = "#16a34a";

// Regner ut hvor mange timer en henvendelse har ventet, f.eks. "Venter 3 t"
function ventetid(opprettet) {
  const tidspunkt =
    typeof opprettet === 'string' ? Date.parse(opprettet) : NaN;

  if (!Number.isFinite(tidspunkt)) return "Venter";

  const timer = Math.max(
    0,
    Math.floor((Date.now() - tidspunkt) / 3600000)
  );

  return timer < 1 ? "Venter < 1 t" : `Venter ${timer} t`;
}

function kundenavn(id) {
  const kunde = kunder.find((k) => k.id === id);
  return kunde ? kunde.navn : "Ukjent kunde";
}

function ansattnavn(id) {
  const ansatt = ansatte.find((a) => a.id === id);
  return ansatt ? ansatt.fornavn : "Ikke tildelt";
}

export default function Hub() {
  const lagretStatus = hentLagredeTilbudsstatuser();

  // Nye henvendelser som ikke har fått tilbud ennå. De haster, så de kommer først.
  const oppdragMedTilbud = tilbud.map((t) => t.oppdragId);
  const nyeRader = henvendelser
    .filter((h) => h.status === "Ny")
    .filter((h) => {
      const o = oppdrag.find((o) => o.henvendelseId === h.id);
      return !o || !oppdragMedTilbud.includes(o.id);
    })
    .map((h) => ({
      id: h.id,
      kunde: kundenavn(h.kundeId),
      jobb: h.onsketJobb.charAt(0).toUpperCase() + h.onsketJobb.slice(1),
      ansatt: ansattnavn(h.ansattId),
      pris: null,
      status: NY_HENVENDELSE,
      ventetid: ventetid(h.opprettet),
    }));

  // Alle tilbud. Status fra appen brukes hvis den finnes, ellers fra testdata.
  const tilbudRader = tilbud.map((t) => ({
    id: t.id,
    kunde: kundenavn(t.kundeId),
    jobb: t.arbeid,
    ansatt: ansattnavn(t.ansattId),
    pris: t.pris,
    status: normaliserTilbudsstatus(lagretStatus[t.id] ?? t.status),
  }));

  // Tallkortene telles fra samme liste som tabellen, så de alltid stemmer
  const rader = [...nyeRader, ...tilbudRader];
  const tell = (status) => rader.filter((r) => r.status === status).length;

  const tallkort = [
    { tittel: "Nye henvendelser", antall: tell(NY_HENVENDELSE), farge: ROD },
    { tittel: TILBUD_SENDT, antall: tell(TILBUD_SENDT), farge: BLA },
    { tittel: "Avtaler landet", antall: tell(AVTALE_LANDET), farge: GRONN },
  ];

  const idag = new Date().toLocaleDateString("nb-NO", {
    weekday: "long",
    day: "numeric",
    month: "long",
  });

  return (
    <div style={styles.side}>
      <aside style={styles.sidemeny}>
        <div style={styles.logo}>OneDev</div>
        {/* Bare Oversikt virker i sprint 1 */}
        <div style={{ ...styles.menypunkt, ...styles.aktiv }}>Oversikt</div>
        <div style={styles.menypunkt}>Henvendelser</div>
        <div style={styles.menypunkt}>Ansatte</div>
        <div style={styles.menypunkt}>Innstillinger</div>
      </aside>

      <main style={styles.innhold}>
        <div style={styles.topp}>
          <div>
            <h1 style={styles.overskrift}>Oversikt i dag</h1>
            <p style={styles.dato}>
              {idag.charAt(0).toUpperCase() + idag.slice(1)}
            </p>
          </div>
          <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
            <LoggUtKnapp />
            <Link to="/" style={styles.knapp}>
              Tilbake til appen
            </Link>
          </div>
        </div>

        <div style={styles.kortrad}>
          {tallkort.map((k) => (
            <div key={k.tittel} style={styles.kort}>
              <p style={styles.korttittel}>{k.tittel}</p>
              <p style={{ ...styles.tall, color: k.farge }}>{k.antall}</p>
            </div>
          ))}
        </div>
<OppfolgingVarsel />

<div style={styles.tabellboks}>

</div>
        <div style={styles.tabellboks}>
          <table style={styles.tabell}>
            <thead>
              <tr>
                <th style={styles.th}>Kunde</th>
                <th style={styles.th}>Jobb</th>
                <th style={styles.th}>Ansatt</th>
                <th style={styles.th}>Pris</th>
                <th style={styles.th}>Status</th>
                                <th style={styles.th}>Neste steg</th>
              </tr>
            </thead>
            <tbody>
              {rader.map((r) => {
                const s = tilbudsstatusMerke(r.status);
                return (
                  <tr key={r.id}>
                    <td style={{ ...styles.td, fontWeight: 600 }}>{r.kunde}</td>
                    <td style={styles.td}>{r.jobb}</td>
                    <td style={styles.td}>{r.ansatt}</td>
                    <td style={styles.td}>
                      {r.pris ? r.pris.toLocaleString("nb-NO") + " kr" : "–"}
                    </td>
                    <td style={styles.td}>
                      <span
                        style={{
                          ...styles.merke,
                          color: s.farge,
                          background: s.bakgrunn,
                        }}
                      >
                        {s.tekst}
                      </span>
                      {r.ventetid && <small style={styles.ventetid}>{r.ventetid}</small>}
                    </td>
                                        <td style={styles.td}>{nesteStegForRad(r.id)}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        <p style={styles.personvern}>
          Ansattes posisjon vises bare som status (på jobb / hos kunde), ikke
          som rute. GPS er av etter kl. 16:00.
        </p>
        <div style={{ marginTop: '14px', marginBottom: '18px' }}>
          <HubKart hoyde="380px" />
        </div>
      </main>
    </div>

      
    
  );
}



const styles = {
  side: {
    display: "flex",
    minHeight: "100vh",
    background: "#f5f7fb",
    color: "#111827",
  },
  sidemeny: {
    width: 240,
    background: "#fff",
    borderRight: "1px solid #e5e7eb",
    padding: "32px 16px",
  },
  logo: {
    fontSize: 20,
    fontWeight: 700,
    color: BLA,
    marginBottom: 28,
    paddingLeft: 14,
  },
  menypunkt: {
    padding: "10px 14px",
    borderRadius: 8,
    color: "#4b5563",
    marginBottom: 4,
  },
  aktiv: { background: "#eff6ff", color: BLA, fontWeight: 600 },
  innhold: { flex: 1, padding: "40px 44px", maxWidth: 1130 },
  topp: { display: "flex", justifyContent: "space-between", marginBottom: 28 },
  overskrift: { margin: 0, fontSize: 26 },
  dato: { margin: "6px 0 0", color: "#6b7280", fontSize: 14 },
  knapp: {
    padding: "10px 20px",
    height: "fit-content",
    borderRadius: 10,
    background: BLA,
    color: "#fff",
    textDecoration: "none",
    fontWeight: 600,
  },
  kortrad: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr 1fr",
    gap: 24,
    marginBottom: 32,
  },
  kort: {
    background: "#fff",
    border: "1px solid #e5e7eb",
    borderRadius: 12,
    padding: "22px 22px 28px",
  },
  korttittel: { margin: 0, color: "#4b5563", fontSize: 13 },
  tall: { margin: "6px 0 0", fontSize: 30, fontWeight: 700 },
  tabellboks: {
    background: "#fff",
    border: "1px solid #e5e7eb",
    borderRadius: 12,
    overflow: "hidden",
  },
  tabell: { width: "100%", borderCollapse: "collapse" },
  th: {
    textAlign: "left",
    padding: "16px 22px",
    fontSize: 11,
    textTransform: "uppercase",
    color: "#6b7280",
    borderBottom: "1px solid #e5e7eb",
  },
  td: { padding: "16px 22px", borderBottom: "1px solid #f0f1f3", fontSize: 14 },
  ventetid: { display: "block", marginTop: 6, color: "#4b5563" },
  merke: {
    padding: "4px 10px",
    borderRadius: 999,
    fontSize: 12,
    fontWeight: 600,
  },
  personvern: { marginTop: 16, color: "#6b7280", fontSize: 13 },
};
