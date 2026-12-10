import { useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import Mobilramme from '../components/Mobilramme.jsx'
import {
  AVTALE_LANDET,
  AVSLATT,
  ENDRING_ONSKET,
  TILBUD_SENDT,
  hentLagredeTilbudsstatuser,
  normaliserTilbudsstatus,
  tilbudsstatusMerke,
} from '../data/statuser.js'
import { tilbud, kunder, oppdrag, henvendelser, ansatte } from '../data/testdata.js'

// Skjerm: «Kontroller tilbud» i Figma
// Ansvarlig: Adrian
// Befaring sender state.befaring (oppdragId, kundeId, henvendelseId, notat).
// 1) Er tilbudet sendt før, brukes det lagrede (localStorage 'sendteTilbud').
// 2) Ellers brukes et ferdig tilbud fra testdata (via oppdragId).
// 3) Ellers lages et nytt tilbud, der håndverkeren fyller inn pris og oppstart.
// Svar fra kunden leses fra 'tilbudStatus' og 'tilbudKommentar'.
// Ved «Endring ønsket» kan håndverkeren endre pris og oppstart og sende på nytt.

// Lagrer status i localStorage under 'tilbudStatus' (avtalt med huben).
function lagreStatus(id, status) {
  const alle = hentLagredeTilbudsstatuser()
  alle[id] = status
  localStorage.setItem('tilbudStatus', JSON.stringify(alle))
}

function lesObjekt(nokkel) {
  try {
    const verdi = JSON.parse(localStorage.getItem(nokkel))
    return verdi && typeof verdi === 'object' && !Array.isArray(verdi) ? verdi : {}
  } catch {
    return {}
  }
}

// verdi === null sletter oppføringen
function skrivObjekt(nokkel, id, verdi) {
  const alle = lesObjekt(nokkel)
  if (verdi === null) delete alle[id]
  else alle[id] = verdi
  localStorage.setItem(nokkel, JSON.stringify(alle))
}

function formaterPris(verdi) {
  return Number(verdi).toLocaleString('nb-NO').replace(/\s/g, ' ')
}

function storForbokstav(tekst) {
  return tekst ? tekst.charAt(0).toUpperCase() + tekst.slice(1) : ''
}

const SVAR_TITTEL = {
  [TILBUD_SENDT]: 'Venter på svar fra kunden',
  [AVTALE_LANDET]: 'Kunden har godtatt tilbudet',
  [AVSLATT]: 'Kunden har avslått tilbudet',
  [ENDRING_ONSKET]: 'Kunden ber om endring',
}

export default function KontrollerTilbud() {
  const navigate = useNavigate()
  const { state } = useLocation()
  const befaring = state?.befaring

  // Finn tilbudet: via id (hvis noen sender den), ellers via oppdragId fra befaringen
  const testdataTilbud =
    tilbud.find((t) => t.id === state?.tilbudId) ??
    tilbud.find((t) => befaring?.oppdragId && t.oppdragId === befaring.oppdragId)
  const tilbudId =
    testdataTilbud?.id ??
    (befaring ? `tilbud-${befaring.oppdragId ?? befaring.henvendelseId}` : null)

  // Sist sendte versjon (kan ha ny pris) går foran testdata
  const sendtTidligere = tilbudId ? lesObjekt('sendteTilbud')[tilbudId] : null
  const grunnlag = sendtTidligere ?? testdataTilbud ?? null

  // Kundens svar
  const status = tilbudId ? normaliserTilbudsstatus(hentLagredeTilbudsstatuser()[tilbudId]) : null
  const kundensKommentar = tilbudId ? lesObjekt('tilbudKommentar')[tilbudId] : null
  const svarTittel = SVAR_TITTEL[status] ?? null
  const merke = tilbudsstatusMerke(status)
  const endringOnsket = status === ENDRING_ONSKET

  // Felt for pris og oppstart vises for nye tilbud og når kunden ber om endring
  const redigerbart = !grunnlag || endringOnsket

  const jobb = oppdrag.find((o) => o.id === befaring?.oppdragId)
  const henvendelse = henvendelser.find((h) => h.id === befaring?.henvendelseId)
  const kunde = kunder.find((k) => k.id === (grunnlag?.kundeId ?? befaring?.kundeId))
  const ansattId = grunnlag?.ansattId ?? jobb?.ansattId ?? henvendelse?.ansattId
  const ansatt = ansatte.find((a) => a.id === ansattId)
  const arbeid = grunnlag?.arbeid ?? storForbokstav(jobb?.tittel ?? henvendelse?.onsketJobb ?? '')

  const [pris, setPris] = useState(grunnlag?.pris ? String(grunnlag.pris) : '')
  const [oppstart, setOppstart] = useState(grunnlag?.oppstart ?? '')
  const [feil, setFeil] = useState('')
  const [smsOverstyrt, setSmsOverstyrt] = useState(null) // null = bruk automatisk tekst
  const [redigerer, setRedigerer] = useState(false)

  const prisOk = Number(pris) > 0
  const prisTekst = redigerbart ? (prisOk ? `${formaterPris(pris)} kr` : '') : grunnlag.prisTekst
  const oppstartTekst = redigerbart ? oppstart.trim() : grunnlag.oppstart

  const automatiskSms = redigerbart
    ? `Hei ${kunde?.fornavn ?? ''}! Tilbud fra ${ansatt?.fornavn ?? 'håndverkeren'} (OneDev): ${arbeid}, ${prisTekst || '[pris]'}, oppstart ${oppstartTekst || '[oppstart]'}. Svar OK for å godta, eller avslå eller be om endring.`
    : grunnlag.smsTekst
  const smsTekst = smsOverstyrt ?? automatiskSms

  if (!grunnlag && !befaring) {
    return (
      <Mobilramme tittel="Kontroller tilbud" tilbake>
        <p>Fant ikke tilbudet. Gå tilbake og start fra Befaring.</p>
      </Mobilramme>
    )
  }

  function byttRediger() {
    if (!redigerer && smsOverstyrt === null) setSmsOverstyrt(automatiskSms)
    setRedigerer(!redigerer)
  }

  // Det sendes ingen ekte SMS. Vi lagrer bare status og viser kundens mobil.
  function sendTilbud() {
    if (redigerbart && !prisOk) {
      setFeil('Skriv inn en pris større enn 0 før du sender tilbudet.')
      return
    }
    if (redigerbart && oppstart.trim() === '') {
      setFeil('Skriv inn oppstart før du sender tilbudet.')
      return
    }
    const fornavn = ansatt?.fornavn ?? 'Håndverkeren'
    const basis = grunnlag ?? {
      id: tilbudId,
      oppdragId: befaring.oppdragId,
      kundeId: kunde?.id,
      ansattId,
      arbeid,
    }
    const sendt = {
      ...basis,
      ...(redigerbart
        ? {
            pris: Number(pris),
            prisTekst,
            oppstart: oppstartTekst,
            bekreftelseMelding: `Takk! Avtalen er bekreftet. ${fornavn} starter ${oppstartTekst}.`,
          }
        : {}),
      smsTekst,
    }
    skrivObjekt('sendteTilbud', sendt.id, sendt)
    skrivObjekt('tilbudKommentar', sendt.id, null) // gammel kommentar fjernes
    lagreStatus(sendt.id, TILBUD_SENDT)
    navigate('/kunde', { state: { tilbudId: sendt.id, tilbud: sendt } })
  }

  const rader = [
    ['Kunde', kunde?.navn ?? 'Ukjent kunde'],
    ['Arbeid', arbeid],
  ]
  if (!redigerbart) rader.push(['Pris', grunnlag.prisTekst], ['Oppstart', grunnlag.oppstart])

  return (
    <Mobilramme tittel="Kontroller tilbudet" tilbake>
      {svarTittel && (
        <div style={{ ...styles.svarKort, background: merke.bakgrunn, borderColor: merke.farge }}>
          <div style={{ fontWeight: 700, color: merke.farge }}>{svarTittel}</div>
          {endringOnsket && kundensKommentar && (
            <div style={styles.kommentar}>«{kundensKommentar}»</div>
          )}
          {endringOnsket && (
            <div style={styles.hint}>Endre pris eller oppstart under og send nytt tilbud.</div>
          )}
        </div>
      )}

      <p style={styles.etikett}>DETALJER FRA BEFARINGEN</p>
      <div style={styles.kort}>
        {rader.map(([navn, verdi], i) => (
          <div
            key={navn}
            style={{
              ...styles.rad,
              borderBottom: i < rader.length - 1 || redigerbart ? '1px solid #e5e7eb' : 'none',
            }}
          >
            <div style={styles.radNavn}>{navn}</div>
            <div style={styles.radVerdi}>{verdi}</div>
          </div>
        ))}

        {redigerbart && (
          <>
            <div style={{ ...styles.rad, borderBottom: '1px solid #e5e7eb' }}>
              <div style={styles.radNavn}>Pris (kr)</div>
              <input
                type="number"
                inputMode="numeric"
                min="0"
                value={pris}
                onChange={(e) => {
                  setPris(e.target.value)
                  setFeil('')
                }}
                placeholder="F.eks. 18500"
                style={styles.felt}
              />
            </div>
            <div style={styles.rad}>
              <div style={styles.radNavn}>Oppstart</div>
              <input
                type="text"
                value={oppstart}
                onChange={(e) => {
                  setOppstart(e.target.value)
                  setFeil('')
                }}
                placeholder="F.eks. Uke 50"
                style={styles.felt}
              />
            </div>
          </>
        )}
      </div>

      {!grunnlag && befaring?.notatFraBefaring?.trim() && (
        <>
          <p style={styles.etikett}>NOTAT FRA BEFARINGEN</p>
          <div style={styles.notat}>{befaring.notatFraBefaring}</div>
        </>
      )}

      <p style={styles.etikett}>SLIK SER KUNDEN SMS-EN</p>
      {redigerer ? (
        <textarea
          value={smsTekst}
          onChange={(e) => setSmsOverstyrt(e.target.value)}
          rows={6}
          style={styles.smsFelt}
        />
      ) : (
        <div style={styles.smsBoks}>{smsTekst}</div>
      )}

      {feil && <p style={styles.feil}>{feil}</p>}

      <button style={styles.rediger} onClick={byttRediger}>
        {redigerer ? 'Ferdig' : 'Rediger'}
      </button>
      <button style={styles.send} onClick={sendTilbud}>
        {endringOnsket ? 'Send nytt tilbud på SMS' : 'Send tilbud på SMS'}
      </button>
    </Mobilramme>
  )
}

const styles = {
  svarKort: {
    border: '2px solid',
    borderRadius: 14,
    padding: 14,
    marginBottom: 4,
    fontSize: 15,
  },
  kommentar: { marginTop: 8, fontSize: 15, color: '#111827', lineHeight: 1.4 },
  hint: { marginTop: 8, fontSize: 13, color: '#4b5563' },
  etikett: { margin: '16px 0 8px', fontSize: 11, color: '#6b7280', letterSpacing: 0.5 },
  kort: {
    background: '#f6f7fb',
    border: '1px solid #e5e7eb',
    borderRadius: 14,
    padding: '4px 16px',
  },
  rad: { padding: '12px 0' },
  radNavn: { fontSize: 12, color: '#6b7280' },
  radVerdi: { fontSize: 16, fontWeight: 700, color: '#111827', marginTop: 2 },
  felt: {
    width: '100%',
    boxSizing: 'border-box',
    marginTop: 4,
    padding: '10px 12px',
    borderRadius: 10,
    border: '1px solid #9ca3af',
    fontSize: 16,
    fontFamily: 'inherit',
    background: '#fff',
  },
  notat: {
    background: '#f6f7fb',
    border: '1px solid #e5e7eb',
    borderRadius: 14,
    padding: 14,
    fontSize: 14,
    lineHeight: 1.4,
    color: '#374151',
  },
  smsBoks: {
    background: '#eff4ff',
    border: '1px solid #dbe5fb',
    borderRadius: 14,
    padding: 16,
    fontSize: 15,
    lineHeight: 1.4,
    minHeight: 100,
  },
  smsFelt: {
    width: '100%',
    boxSizing: 'border-box',
    background: '#fff',
    border: '2px solid #2563eb',
    borderRadius: 14,
    padding: 16,
    fontSize: 15,
    lineHeight: 1.4,
    fontFamily: 'inherit',
    resize: 'none',
  },
  feil: { margin: '12px 0 0', color: '#b91c1c', fontSize: 14 },
  rediger: {
    width: '100%',
    marginTop: 16,
    padding: 14,
    borderRadius: 12,
    border: '2px solid #2563eb',
    background: '#fff',
    color: '#2563eb',
    fontSize: 16,
    fontWeight: 600,
    cursor: 'pointer',
  },
  send: {
    width: '100%',
    marginTop: 12,
    padding: 14,
    borderRadius: 12,
    border: 'none',
    background: '#16a34a',
    color: '#fff',
    fontSize: 16,
    fontWeight: 600,
    cursor: 'pointer',
  },
}