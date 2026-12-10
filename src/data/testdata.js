// Felles testdata for appen og huben

// Ansatte med id, navn, rolle, bedrift, telefon, tider på når GPS-sporingen er aktiv, nåværende posisjon (lat/lng) og ansattes samtykke til posisjonssporing (true/false)
export const ansatte = [
    {
        id: 'ansatt-1',
        navn: 'Ola Nordmann',
        fornavn: 'Ola',
        etternavn: 'Nordmann',
        rolle: 'Maler og prosjektleder',
        bedrift: 'OneDev',
        telefon: '400 00 001',
        gpsAktivFra: '8:00',
        gpsAktivTil: '16:00',
        posisjon: { lat: 59.9142, lng: 10.7522 }, // Oslo sentrum
        samtykkePosisjon: true                    // (Posisjonen varierer, avhengig av hvor den ansatte befinner seg på GPS-en)
    },
    {
        id: 'ansatt-2',
        navn: 'Kari Solberg',
        fornavn: 'Kari',
        etternavn: 'Solberg',
        rolle: 'Tømrer',
        bedrift: 'OneDev',
        telefon: '400 00 002',
        gpsAktivFra: '8:00',
        gpsAktivTil: '16:00',
        posisjon: { lat: 59.9225, lng: 10.7594 }, // Grünerløkka
        samtykkePosisjon: false                 // (Posisjonen varierer, avhengig av hvor den ansatte befinner seg på GPS-en)
    },
    {
        id: 'ansatt-3',
        navn: 'Henrik Nilsen',
        fornavn: 'Henrik',
        rolle: 'Elektriker',
        bedrift: 'OneDev',
        telefon: '400 00 003',
        gpsAktivFra: '7:00',
        gpsAktivTil: '15:00',
        posisjon: { lat: 59.9288, lng: 10.7145 }, // Majorstuen 
        samtykkePosisjon: true                    // (Posisjonen varierer, avhengig av hvor den ansatte befinner seg på GPS-en)
    }
];

// Kunder med id, navn, adresse, telefon og nåværende posisjon (lat/lng)
export const kunder = [
    {
        id: 'kunde-1',
        navn: 'Andreas Nordmann',
        fornavn: 'Andreas',
        etternavn: 'Nordmann',
        adresse: 'Storgata 12',
        postnummer: '0155',
        poststed: 'Oslo',
        telefon: '412 34 567',
        posisjon: { lat: 59.9149, lng: 10.7518 } // (Posisjonen varierer, avhengig av hvor kunden befinner seg på GPS-en)
    },
    {
        id: 'kunde-2',
        navn: 'Maja Berg',
        fornavn: 'Maja',
        etternavn: 'Berg',
        adresse: 'Kirkeveien 5',
        postnummer: '0260',
        poststed: 'Oslo',
        telefon: '400 00 004',
        posisjon: { lat: 59.9261, lng: 10.7131 } // (Posisjonen varierer, avhengig av hvor kunden befinner seg på GPS-en)
    },
    {
        id: 'kunde-3',
        navn: 'Jonas Lie',
        fornavn: 'Jonas',
        etternavn: 'Lie',
        adresse: 'Thorvald Meyers gate 44',
        postnummer: '0552',
        poststed: 'Oslo',
        telefon: '400 00 005',
        posisjon: { lat: 59.9244, lng: 10.7587 } // (Posisjonen varierer, avhengig av hvor kunden befinner seg på GPS-en)
    },
    {
        id: 'kunde-4',
        navn: 'Sofie Dahl',
        fornavn: 'Sofie',
        etternavn: 'Dahl',
        adresse: 'Bygdøy allé 21',
        postnummer: '0262',
        poststed: 'Oslo',
        telefon: '900 00 001',
        posisjon: { lat: 59.9168, lng: 10.7089 } // (Posisjonen varierer, avhengig av hvor kunden befinner seg på GPS-en)
    },
    {
        id: 'kunde-5',
        navn: 'Lukas Strand',
        fornavn: 'Lukas',
        etternavn: 'Strand',
        adresse: 'Ullevålsveien 35',
        postnummer: '0171',
        poststed: 'Oslo',
        telefon: '900 00 002',
        posisjon: { lat: 59.9269, lng: 10.7376 } // (Posisjonen varierer, avhengig av hvor kunden befinner seg på GPS-en)
    }
];
// Relative tidspunkt gjør at testdataene fungerer på demodagen.
const demoNaa = Date.now()

const timerSiden = (timer) =>
    new Date(demoNaa - timer * 60 * 60 * 1000).toISOString()

// Henvendelser med eget id samt kundeId og ansattId, status (Ny/Behandlet), kort beskrivelse, mer detaljert beskrivelse under onsketJobb, befaringens tidspunkt og tidspunkt på når henvendelsen ble opprettet
export const henvendelser = [
    {
        id: 'h1',
        kundeId: 'kunde-1',
        ansattId: 'ansatt-1',
        status: 'Ny',
        kortBeskrivelse: 'maling',
        onsketJobb: 'maling av stue',
        befaringTidspunkt: '11.12.2026 09:00',
        opprettet: timerSiden(2)
    },
    {
        id: 'h2',
        kundeId: 'kunde-3',
        ansattId: 'ansatt-2',
        status: 'Ny',
        kortBeskrivelse: 'gulvlegging',
        onsketJobb: 'legging av eikeparkett i gang og kjøkken',
        befaringTidspunkt: '11.12.2026 14:30',
        opprettet: timerSiden(30)
    },
    {
        id: 'h3',
        kundeId: 'kunde-4',
        ansattId: 'ansatt-3',
        status: 'Ny',
        kortBeskrivelse: 'elbillader',
        onsketJobb: 'montering av elbillader i garasje',
        befaringTidspunkt: 'i dag 12:00',
        opprettet: timerSiden(48)
    },
    {
        id: 'h4',
        kundeId: 'kunde-5',
        ansattId: 'ansatt-1',
        status: 'Behandlet',
        kortBeskrivelse: 'sparkling og maling',
        onsketJobb: 'helsparkling og maling av soverom',
        befaringTidspunkt: '02.12.2026 11:00',
        opprettet: timerSiden(72)
    },
];

// Oppdrag med eget id samt kundeId og ansattId, henvendelseId (hvis oppdraget er opprettet fra en henvendelse), type (Befaring/Jobb), tittel, adresse, dato, tidspunkt, klokkeslett for når ansatt har sjekket inn på oppdraget), status (Planlagt/Pågår/Fullført), den ansattes notat fra befaringen og en plass for bilder
export const oppdrag = [
    {
        id: 'oppdrag-1',
        kundeId: 'kunde-1',
        ansattId: 'ansatt-1',
        henvendelseId: 'h1',
        type: 'Befaring',
        tittel: 'Maling av stue',
        adresse: 'Storgata 12',
        dato: 'I dag',
        tidspunkt: '09:00',
        sjekketInnKl: '09:02',
        status: 'Pågår',
        notatFraBefaring: 'Maling av stue, 2 strøk, 18 500 kr, oppstart uke 50',
        bilder: []
  },
  {
        id: 'oppdrag-2',
        kundeId: 'kunde-2',
        ansattId: 'ansatt-1',
        henvendelseId: null,
        type: 'Jobb',
        tittel: 'Maling av entré og trappeoppgang',
        adresse: 'Kirkeveien 5',
        dato: 'I dag',
        tidspunkt: '13:00',
        sjekketInnKl: null,
        status: 'Planlagt',
        notatFraBefaring: '2 strøk Jotun Beige, 15 000kr, oppstart 04.12.2026',
        bilder: []
  },
  {
        id: 'oppdrag-3',
        kundeId: 'kunde-3',
        ansattId: 'ansatt-2',
        henvendelseId: 'h2',
        type: 'Befaring',
        tittel: 'Legging av parkett',
        adresse: 'Thorvald Meyers gate 44',
        dato: 'I dag',
        tidspunkt: '14:30',
        sjekketInnKl: null,
        status: 'Planlagt',
        notatFraBefaring: '',
        bilder: []
  },
  {
        id: 'oppdrag-4',
        kundeId: 'kunde-4',
        ansattId: 'ansatt-2',
        henvendelseId: null,
        type: 'Jobb',
        tittel: 'Montering av nye innerdører (4 stk)',
        adresse: 'Bygdøy allé 21',
        dato: 'I dag',
        tidspunkt: '08:30',
        sjekketInnKl: '08:31',
        status: 'Pågår',
        notatFraBefaring: 'Bytte av 4 dører inkl. karmer og gerikter, 22 000kr, oppstart: 04.12.2026',
        bilder: []
  },
  {
        id: 'oppdrag-5',
        kundeId: 'kunde-5',
        ansattId: 'ansatt-3',
        henvendelseId: null,
        type: 'Jobb',
        tittel: 'Oppgradering av sikringsskap',
        adresse: 'Ullevålsveien 35',
        dato: 'I dag',
        tidspunkt: '10:00',
        sjekketInnKl: '10:00',
        status: 'Fullført',
        notatFraBefaring: 'Montering av nye sikringer som kutter strømmen raskt ved feil, og beskyttelse som hindrer at lyn og strømstøt ødelegger det elektriske utstyret, 17 000kr, oppstart: 04.12.2026 kl. 10:00',
        bilder: []
  },
  {
        id: 'oppdrag-6',
        kundeId: 'kunde-4',
        ansattId: 'ansatt-3',
        henvendelseId: 'h3',
        type: 'Befaring',
        tittel: 'Montering av elbillader',
        adresse: 'Bygdøy allé 21',
        dato: 'I dag',
        tidspunkt: '12:00',
        sjekketInnKl: null,
        status: 'Planlagt',
        notatFraBefaring: '',
        bilder: []
  },
  {
        id: 'oppdrag-7',
        kundeId: 'kunde-5',
        ansattId: 'ansatt-1',
        henvendelseId: 'h4',
        type: 'Jobb',
        tittel: 'Helsparkling og maling av soverom',
        adresse: 'Ullevålsveien 35',
        dato: 'I morgen',
        tidspunkt: '09:00',
        sjekketInnKl: null,
        status: 'Planlagt',
        notatFraBefaring: 'Helsparkling av vegger og tak, 2 strøk maling, 28 000kr, oppstart i morgen, 09:00',
        bilder: []
  },
  {
        id: 'oppdrag-8',
        kundeId: 'kunde-2',
        ansattId: 'ansatt-2',
        henvendelseId: null,
        type: 'Befaring',
        tittel: 'Bygging av plassbygd bokhylle',
        adresse: 'Kirkeveien 5',
        dato: 'I morgen',
        tidspunkt: '12:00',
        sjekketInnKl: null,
        status: 'Planlagt',
        notatFraBefaring: '',
        bilder: []
  },
  {
        id: 'oppdrag-9',
        kundeId: 'kunde-1',
        ansattId: 'ansatt-3',
        henvendelseId: null,
        type: 'Jobb',
        tittel: 'Montering av dimmere og spotter i stue',
        adresse: 'Storgata 12',
        dato: 'Torsdag',
        tidspunkt: '08:00',
        sjekketInnKl: null,
        status: 'Planlagt',
        notatFraBefaring: '6 LED-spotter og 2 smartdimmere, 13 500kr, oppstart torsdag 8:00',
        bilder: []
  },
  {
        id: 'oppdrag-10',
        kundeId: 'kunde-3',
        ansattId: 'ansatt-1',
        henvendelseId: null,
        type: 'Jobb',
        tittel: 'Maling av kjøkkenfronter og vegger',
        adresse: 'Thorvald Meyers gate 44',
        dato: 'Fredag',
        tidspunkt: '09:30',
        sjekketInnKl: null,
        status: 'Planlagt',
        notatFraBefaring: 'Grunning + 2 strøk halvblank på kjøkkenvegger, 112 000kr, oppstart 11.11.2026',
        bilder: []
  }
];

// Tilbud med eget id samt oppdragId, kundeId og ansattId, beskrivelse av arbeid, pris i verdi og i tekst, oppstart, smsTekst, tidspunkt på når, status (Ny/Sendt), svar fra kunden (OK/Avbryt) og melding som sendes til kunden når avtalen er bekreftet
export const tilbud = [
    {
        id: 'tilbud-1',
        oppdragId: 'oppdrag-1',
        kundeId: 'kunde-1',
        ansattId: 'ansatt-1',
        arbeid: 'Maling av stue, 2 strøk',
        pris: 18500,
        prisTekst: '18 500 kr',
        oppstart: 'Uke 50',
        smsTekst:
            'Hei Andreas! Tilbud fra Ola (OneDev): Maling av stue, 2 strøk, 18 500 kr, oppstart uke 50. Svar OK for å godta, eller avslå eller be om endring.',
        sendtTidspunkt: '10:40',
        status: 'Ny',
        kundeSvar: 'OK',
        bekreftelseMelding: 'Takk! Avtalen er bekreftet. Ola starter uke 50.'
  },
  {
        id: 'tilbud-2',
        oppdragId: 'oppdrag-2',
        kundeId: 'kunde-2',
        ansattId: 'ansatt-1',
        arbeid: 'Maling av entré og trappeoppgang',
        pris: 15000,
        prisTekst: '15 000 kr',
        oppstart: '04.12.2026',
        smsTekst:
            'Hei Maja! Tilbud fra Ola (OneDev): Maling av entré og trappeoppgang, 15 000 kr, oppstart 04.12.2026. Svar OK for å godta, eller avslå eller be om endring.',
        sendtTidspunkt: 'I går 15:12',
        status: 'Ny',
        kundeSvar: 'OK',
        bekreftelseMelding: 'Takk! Avtalen er bekreftet. Ola starter 04.12.2026.'
  },
  {
        id: 'tilbud-3',
        oppdragId: 'oppdrag-7',
        kundeId: 'kunde-5',
        ansattId: 'ansatt-1',
        arbeid: 'Helsparkling og maling av soverom',
        pris: 28000,
        prisTekst: '28 000 kr',
        oppstart: 'I morgen 09:00',
        smsTekst:
            'Hei Lukas! Tilbud fra Ola (OneDev): Helsparkling og maling av soverom, 28 000 kr, oppstart i morgen 09:00. Svar OK for å godta, eller avslå eller be om endring.',
        sendtTidspunkt: 'I går 12:05',
        status: 'Ny',
        kundeSvar: 'OK',
        bekreftelseMelding: 'Takk! Avtalen er bekreftet. Ola starter i morgen 09:00.'
  },
  {
        id: 'tilbud-4',
        oppdragId: 'oppdrag-9',
        kundeId: 'kunde-1',
        ansattId: 'ansatt-3',
        arbeid: 'Montering av 6 LED-spotter og 2 dimmere',
        pris: 13500,
        prisTekst: '13 500 kr',
        oppstart: 'Torsdag 08:00',
        smsTekst:
            'Hei Andreas! Tilbud fra Henrik (OneDev): Montering av 6 LED-spotter og 2 dimmere, 13 500 kr, oppstart torsdag 08:00. Svar OK for å godta, eller avslå eller be om endring.',
        sendtTidspunkt: '08:10',
        status: 'Ny',
        kundeSvar: null,
        bekreftelseMelding: null
  }
];

