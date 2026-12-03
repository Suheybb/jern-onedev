import { Link } from "react-router-dom";
import {
  ansatte,
  kunder,
  henvendelser,
  oppdrag,
  tilbud,
} from "../data/testdata.js";

// Huben for kontoret (oppgave 4) – Mohammed
// Avtalt med Adrian: status på tilbud lagres i localStorage under 'tilbudStatus',
// f.eks. { "tilbud-1": "Bekreftet" }. Hvis ingenting er lagret, brukes testdata.js.

// Farger fra Figma
const BLA = "#2563eb";
const ROD = "#dc2626";
const GRONN = "#16a34a";

// Tekst og farge for hver status
const STATUSER = {
  Ny: { tekst: "Ny henvendelse", farge: ROD, bakgrunn: "#fef2f2" },
  "Ikke sendt": { tekst: "Ikke sendt", farge: "#6b7280", bakgrunn: "#f3f4f6" },
  Sendt: { tekst: "Tilbud sendt", farge: BLA, bakgrunn: "#eff6ff" },
  Bekreftet: { tekst: "Avtale landet", farge: "#15803d", bakgrunn: "#f0fdf4" },
  Spørsmål: {
    tekst: "Spørsmål fra kunde",
    farge: "#7c3aed",
    bakgrunn: "#f5f3ff",
  },
  "Ikke aktuell": {
    tekst: "Ikke aktuell",
    farge: "#6b7280",
    bakgrunn: "#f3f4f6",
  },
};

// Henter statusene som appen har lagret
function hentLagretStatus() {
  const lagret = localStorage.getItem("tilbudStatus");
  return lagret ? JSON.parse(lagret) : {};
}

// Regner ut hvor mange timer en henvendelse har ventet, f.eks. "Venter 3 t"
function ventetid(klokkeslett) {
  if (!klokkeslett || !klokkeslett.includes(":")) return "Venter";
  const [timer, minutter] = klokkeslett.split(":");
  const opprettet = new Date();
  opprettet.setHours(timer, minutter, 0);
  let antallTimer = Math.floor((new Date() - opprettet) / 3600000);
  if (antallTimer < 0) antallTimer += 24;
  return antallTimer < 1 ? "Venter < 1 t" : `Venter ${antallTimer} t`;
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
  const lagretStatus = hentLagretStatus();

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
      status: "Ny",
      ventetid: ventetid(h.opprettet),
    }));

  // Alle tilbud. Status fra appen brukes hvis den finnes, ellers fra testdata.
  const tilbudRader = tilbud.map((t) => ({
    id: t.id,
    kunde: kundenavn(t.kundeId),
    jobb: t.arbeid,
    ansatt: ansattnavn(t.ansattId),
    pris: t.pris,
    status:
      (lagretStatus[t.id] || t.status) === "Ny"
        ? "Ikke sendt"
        : lagretStatus[t.id] || t.status,
  }));

  // Tallkortene telles fra samme liste som tabellen, så de alltid stemmer
  const rader = [...nyeRader, ...tilbudRader];
  const tell = (status) => rader.filter((r) => r.status === status).length;

  const tallkort = [
    { tittel: "Nye henvendelser", antall: tell("Ny"), farge: ROD },
    { tittel: "Tilbud sendt", antall: tell("Sendt"), farge: BLA },
    { tittel: "Avtaler landet", antall: tell("Bekreftet"), farge: GRONN },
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
          <Link to="/" style={styles.knapp}>
            Tilbake til appen
          </Link>
        </div>

        <div style={styles.kortrad}>
          {tallkort.map((k) => (
            <div key={k.tittel} style={styles.kort}>
              <p style={styles.korttittel}>{k.tittel}</p>
              <p style={{ ...styles.tall, color: k.farge }}>{k.antall}</p>
            </div>
          ))}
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
              </tr>
            </thead>
            <tbody>
              {rader.map((r) => {
                const s = STATUSER[r.status] || STATUSER["Ikke aktuell"];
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
                        {r.ventetid || s.tekst}
                      </span>
                    </td>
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
  merke: {
    padding: "4px 10px",
    borderRadius: 999,
    fontSize: 12,
    fontWeight: 600,
  },
  personvern: { marginTop: 16, color: "#6b7280", fontSize: 13 },
};
