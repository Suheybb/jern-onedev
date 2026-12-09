import { useState } from 'react'

// Oppgave 5: Book neste steg – Mohammed
// Når håndverkeren er på befaring, kan han booke neste avtale med kunden
// med en gang. Da blir ikke henvendelsen glemt (den blir ikke "kald").

// Faste verdier 

// De tre typene man kan velge mellom. De står i oppgavebeskrivelsen.
const typer = ['Oppstart arbeid', 'Ny befaring', 'Ring kunde']

// Navnet vi lagrer avtalene under i localStorage.
// Dagens oversikt og huben henter fra samme navn.
const LAGRINGSNOKKEL = 'nesteSteg'

// Hjelpefunksjoner 

// Gir dagens dato som tekst, for eksempel "2026-12-09".
// Det er samme format som <input type="date"> bruker,
// så da kan vi sammenligne datoene direkte.
function dagensDato() {
  const idag = new Date()
  let maaned = idag.getMonth() + 1 // getMonth() starter på 0, så januar er 0
  let dag = idag.getDate()

  // Legger til en 0 foran tall under 10, så 9 blir "09"
  if (maaned < 10) maaned = '0' + maaned
  if (dag < 10) dag = '0' + dag

  return idag.getFullYear() + '-' + maaned + '-' + dag
}

// Gjør "2026-12-11" om til "11.12.2026", som er slik vi skriver dato i Norge.
// split deler opp teksten, reverse snur rekkefølgen og join setter den sammen igjen.
export function visDato(dato) {
  return dato.split('-').reverse().join('.')
}

// Henter alle avtalene som er lagret.
// export betyr at andre filer også kan bruke funksjonen
// (dagens oversikt og huben skal vise avtalene).
export function hentAvtaler() {
  try {
    const lagret = localStorage.getItem(LAGRINGSNOKKEL)
    // localStorage kan bare lagre tekst, så vi gjør teksten om til en liste med JSON.parse.
    // Finnes det ingenting ennå, starter vi med en tom liste.
    if (lagret) {
      return JSON.parse(lagret)
    }
    return []
  } catch {
    // Hvis det som er lagret er ødelagt, viser vi heller ingen avtaler
    // enn at hele appen krasjer.
    return []
  }
}

// Legger en ny avtale til i lista og lagrer hele lista på nytt.
function lagreAvtale(nyAvtale) {
  const alleAvtaler = hentAvtaler()
  alleAvtaler.push(nyAvtale)
  // JSON.stringify gjør lista om til tekst, fordi localStorage bare tar tekst
  localStorage.setItem(LAGRINGSNOKKEL, JSON.stringify(alleAvtaler))
}

// Selve komponenten 

// Befaringen sender inn hvem avtalen gjelder (kunde, oppdrag, henvendelse og ansatt).
// Det trengs for at avtalen skal vises på riktig sted senere.
export default function BookNesteSteg({ kundeId, oppdragId, henvendelseId, ansattId }) {
  // useState husker verdier mens skjermen er åpen
  const [visSkjema, setVisSkjema] = useState(false) // false = bare knappen vises
  const [type, setType] = useState('')
  const [dato, setDato] = useState('')
  const [tid, setTid] = useState('')
  const [feilmelding, setFeilmelding] = useState('')
  const [bekreftelse, setBekreftelse] = useState('')

  // Kjøres når man trykker på "Book"
  function book(e) {
    e.preventDefault() // hindrer at nettleseren laster siden på nytt
    setBekreftelse('') // fjerner en gammel bekreftelse

    // 1) Sjekker at alt er fylt ut.
    // Oppgaven sier at tomt eller ugyldig valg skal gi en forklaring, ikke en feil.
    if (type === '') {
      setFeilmelding('Velg hva neste steg er.')
      return
    }
    if (dato === '') {
      setFeilmelding('Velg en dato.')
      return
    }
    if (tid === '') {
      setFeilmelding('Velg et klokkeslett.')
      return
    }
    // Man kan ikke booke noe tilbake i tid
    if (dato < dagensDato()) {
      setFeilmelding('Datoen har allerede vært. Velg i dag eller senere.')
      return
    }
    // Uten kunde vet vi ikke hvem avtalen gjelder
    if (!kundeId) {
      setFeilmelding('Fant ikke kunden for denne befaringen, så avtalen kan ikke lagres.')
      return
    }

    // 2) Lager avtalen. Den knyttes til kunden og oppdraget,
    // så dagens oversikt og huben kan finne den igjen.
    const nyAvtale = {
      id: Date.now(), // tidspunktet i millisekunder, brukes som en enkel unik id
      type: type,
      dato: dato,
      tid: tid,
      kundeId: kundeId,
      oppdragId: oppdragId,
      henvendelseId: henvendelseId,
      ansattId: ansattId,
    }

    // 3) Lagrer avtalen. try/catch fanger feil hvis lagringen er full
    // eller blokkert i nettleseren, så brukeren får en forklaring.
    try {
      lagreAvtale(nyAvtale)
    } catch {
      setFeilmelding('Avtalen kunne ikke lagres på denne enheten. Prøv igjen.')
      return
    }

    // 4) Viser at det gikk bra og tømmer skjemaet, så man kan booke en ny avtale
    setFeilmelding('')
    setBekreftelse('Booket: ' + type + ' ' + visDato(dato) + ' kl. ' + tid)
    setType('')
    setDato('')
    setTid('')
  }

  // Før man trykker vises bare knappen
  if (!visSkjema) {
    return (
      <button type="button" style={stil.knapp} onClick={() => setVisSkjema(true)}>
        Book neste steg
      </button>
    )
  }

  // Skjemaet. noValidate gjør at vi viser våre egne forklaringer
  // i stedet for nettleserens standardmeldinger.
  return (
    <form onSubmit={book} style={stil.kort} noValidate>
      <h2 style={{ marginTop: 0, fontSize: 17 }}>Book neste steg</h2>

      <label style={stil.etikett}>Hva skal skje?</label>
      <select value={type} onChange={(e) => setType(e.target.value)} style={stil.felt}>
        <option value="">Velg type</option>
        {/* Lager ett valg for hver type i lista øverst */}
        {typer.map((t) => (
          <option key={t} value={t}>{t}</option>
        ))}
      </select>

      {/* Vanlige date- og time-felt fungerer fint på mobil (tips fra oppgaven).
          min gjør at man ikke kan velge en dato før i dag i kalenderen. */}
      <label style={stil.etikett}>Dato</label>
      <input type="date" min={dagensDato()} value={dato}
        onChange={(e) => setDato(e.target.value)} style={stil.felt} />

      <label style={stil.etikett}>Klokkeslett</label>
      <input type="time" value={tid}
        onChange={(e) => setTid(e.target.value)} style={stil.felt} />

      {/* Viser forklaring eller bekreftelse bare når det finnes en */}
      {feilmelding && <p style={stil.feil}>{feilmelding}</p>}
      {bekreftelse && <p style={stil.ok}>{bekreftelse}</p>}

      <button type="submit" style={stil.hovedknapp}>Book</button>
      <button type="button" style={stil.knapp} onClick={() => setVisSkjema(false)}>Lukk</button>
    </form>
  )
}

// Utseendet. Fargene er de samme som resten av befaringsskjermen.
const stil = {
  kort: { padding: 16, marginBottom: 14, border: '1px solid #E5E7EB', borderRadius: 14, background: '#F9FAFB' },
  etikett: { display: 'block', margin: '10px 0 4px', fontSize: 14, fontWeight: 600 },
  felt: { width: '100%', padding: 10, fontSize: 16, border: '1px solid #9CA3AF', borderRadius: 10, boxSizing: 'border-box' },
  knapp: { padding: '10px 14px', margin: '0 8px 14px 0', border: '1px solid #BFDBFE', borderRadius: 10, color: '#1D4ED8', background: '#EFF6FF' },
  hovedknapp: { padding: '10px 20px', margin: '12px 8px 0 0', border: 0, borderRadius: 10, background: '#1F4E79', color: '#fff', fontWeight: 600 },
  feil: { padding: 10, background: '#FFF7ED', color: '#9A3412', borderRadius: 8, fontSize: 14 },
  ok: { padding: 10, background: '#F0FDF4', color: '#166534', borderRadius: 8, fontSize: 14 },
}