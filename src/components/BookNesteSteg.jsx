import { useState } from "react";

// Oppgave 5: Book neste steg – Mohammed
// Håndverkeren kan booke neste avtale mens han er hos kunden,
// sånn at henvendelsen ikke blir glemt.

// De tre typene man kan velge mellom (fra oppgaven)
const typer = ["Oppstart arbeid", "Ny befaring", "Ring kunde"];

// Lager dagens dato på formen 2026-12-09, samme som date-feltet bruker
function dagensDato() {
  const idag = new Date();
  let maaned = idag.getMonth() + 1; // getMonth starter på 0
  let dag = idag.getDate();
  if (maaned < 10) maaned = "0" + maaned;
  if (dag < 10) dag = "0" + dag;
  return idag.getFullYear() + "-" + maaned + "-" + dag;
}

export default function BookNesteSteg() {
  // visSkjema styrer om man ser knappen eller skjemaet
  const [visSkjema, setVisSkjema] = useState(false);
  const [type, setType] = useState("");
  const [dato, setDato] = useState("");
  const [tid, setTid] = useState("");
  const [feilmelding, setFeilmelding] = useState("");
  const [bekreftelse, setBekreftelse] = useState("");

  function book(e) {
    e.preventDefault(); // hindrer at siden lastes på nytt

    // Sjekker at alt er fylt ut riktig.
    // Oppgaven sier at tomt valg skal gi en forklaring, ikke en feil.
    if (type === "") {
      setFeilmelding("Velg hva neste steg er.");
      return;
    }
    if (dato === "") {
      setFeilmelding("Velg en dato.");
      return;
    }
    if (tid === "") {
      setFeilmelding("Velg et klokkeslett.");
      return;
    }
    if (dato < dagensDato()) {
      setFeilmelding("Datoen har allerede vært. Velg i dag eller senere.");
      return;
    }

    setFeilmelding("");
    // Lagringen legger jeg til i neste commit
    setBekreftelse("Klar: " + type + " " + dato + " kl. " + tid);
  }

  // Før man trykker vises bare knappen
  if (!visSkjema) {
    return (
      <button
        type="button"
        style={stil.knapp}
        onClick={() => setVisSkjema(true)}
      >
        Book neste steg
      </button>
    );
  }

  return (
    <form onSubmit={book} style={stil.kort} noValidate>
      <h2 style={{ marginTop: 0, fontSize: 17 }}>Book neste steg</h2>

      <label style={stil.etikett}>Hva skal skje?</label>
      <select
        value={type}
        onChange={(e) => setType(e.target.value)}
        style={stil.felt}
      >
        <option value="">Velg type</option>
        {typer.map((t) => (
          <option key={t} value={t}>
            {t}
          </option>
        ))}
      </select>

      {/* Vanlige date- og time-felt fungerer fint på mobil */}
      <label style={stil.etikett}>Dato</label>
      <input
        type="date"
        min={dagensDato()}
        value={dato}
        onChange={(e) => setDato(e.target.value)}
        style={stil.felt}
      />

      <label style={stil.etikett}>Klokkeslett</label>
      <input
        type="time"
        value={tid}
        onChange={(e) => setTid(e.target.value)}
        style={stil.felt}
      />

      {feilmelding && <p style={stil.feil}>{feilmelding}</p>}
      {bekreftelse && <p style={stil.ok}>{bekreftelse}</p>}

      <button type="submit" style={stil.hovedknapp}>
        Book
      </button>
      <button
        type="button"
        style={stil.knapp}
        onClick={() => setVisSkjema(false)}
      >
        Avbryt
      </button>
    </form>
  );
}

// Samme stil som resten av befaringsskjermen
const stil = {
  kort: {
    padding: 16,
    marginBottom: 14,
    border: "1px solid #E5E7EB",
    borderRadius: 14,
    background: "#F9FAFB",
  },
  etikett: {
    display: "block",
    margin: "10px 0 4px",
    fontSize: 14,
    fontWeight: 600,
  },
  felt: {
    width: "100%",
    padding: 10,
    fontSize: 16,
    border: "1px solid #9CA3AF",
    borderRadius: 10,
    boxSizing: "border-box",
  },
  knapp: {
    padding: "10px 14px",
    margin: "0 8px 14px 0",
    border: "1px solid #BFDBFE",
    borderRadius: 10,
    color: "#1D4ED8",
    background: "#EFF6FF",
  },
  hovedknapp: {
    padding: "10px 20px",
    margin: "12px 8px 0 0",
    border: 0,
    borderRadius: 10,
    background: "#1F4E79",
    color: "#fff",
    fontWeight: 600,
  },
  feil: {
    padding: 10,
    background: "#FFF7ED",
    color: "#9A3412",
    borderRadius: 8,
    fontSize: 14,
  },
  ok: {
    padding: 10,
    background: "#F0FDF4",
    color: "#166534",
    borderRadius: 8,
    fontSize: 14,
  },
};
