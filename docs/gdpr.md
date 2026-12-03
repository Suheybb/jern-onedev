# GDPR-vurdering

Sprint 1 · Gruppe Jern

Her går vi gjennom hvilke personopplysninger appen og huben behandler, hvorfor vi trenger dem, hvem som ser dem og hvor lenge de lagres. I prototypen bruker vi bare oppdiktet testdata, men vurderingen gjelder for hvordan løsningen ville fungert i virkeligheten.

## Hvilke opplysninger vi har

| Opplysning | Hvem den gjelder | Hvorfor vi trenger den | Hvem ser den | Hvor lenge lagres den |
|---|---|---|---|---|
| Navn | Kunde | For å vite hvem jobben er for | Håndverkeren på jobben, kontoret og admin | Så lenge kundeforholdet varer *(forslag)* |
| Adresse | Kunde | For å finne frem til befaringen | Håndverkeren på jobben, kontoret og admin | Så lenge kundeforholdet varer *(forslag)* |
| Telefonnummer | Kunde | For å ringe og sende tilbud på SMS | Håndverkeren på jobben, kontoret og admin | Så lenge kundeforholdet varer *(forslag)* |
| Tilbud og pris | Kunde | For å sende og bekrefte avtalen | Håndverkeren på jobben, kontoret, admin og kunden selv | Etter regnskapsreglene *(må sjekkes)* |
| Ansattes navn og jobbstatus | Ansatt | Kontoret må se hvem som har hvilken jobb | Kontoret, admin og den ansatte selv. Håndverkeren ser bare egne jobber | — |
| Posisjon | Ansatt | For å vise at den ansatte er på jobb hos kunden | Den ansatte selv, og kontoret og admin bare som status | Slettes samme dag *(forslag)* |

## Posisjonen til de ansatte

Dette er det viktigste personvernpunktet i caset. Eksperten fra OneDev sa selv at løsningen ikke må føles som overvåking.

- Huben viser bare **status**, for eksempel «På jobb hos kunde». Den viser aldri ruten den ansatte har kjørt.
- **GPS er av etter kl. 16.** Utenfor arbeidstid samles det ikke inn noe.
- Posisjonen brukes bare til å vise status. Den brukes ikke til å sjekke timelister eller hvor raskt folk jobber.
- Appen viser tydelig når GPS er på, slik som «GPS aktiv til 16:00» på Dagens oversikt.

## Samtykke

**Ansatte:** Vi bygger ikke på samtykke for posisjonen. En ansatt kan ha vanskelig for å si nei til sjefen sin, og Datatilsynet anbefaler derfor å unngå samtykke som grunnlag på arbeidsplassen. Grunnlaget er i stedet at bedriften har en saklig grunn til å vite hvem som er hos hvilken kunde. Sporing av ansatte er et kontrolltiltak etter arbeidsmiljøloven kapittel 9, så de ansatte skal få informasjon før det tas i bruk, og tiltaket bør drøftes med dem.

**Kunder:** Kundens opplysninger trengs for å lage og sende tilbudet de har bedt om. Det er en del av avtalen med kunden, så vi trenger ikke eget samtykke for det.

## Innsyn

- Ansatte kan selv se hva som er registrert om dem, og at det bare er status og ikke rute.
- Kunder kan be bedriften om å få se opplysningene som er lagret om dem.

## Sletting

- Posisjonen slettes automatisk samme dag *(forslag)*.
- Kunder kan be om å bli slettet når kundeforholdet er over. Opplysninger som må beholdes etter regnskapsreglene, som fakturaer, slettes når fristen har gått ut.
- Ansatte som slutter, fjernes fra appen.

## Sikkerhet

- Hver rolle ser bare det den trenger. Se `roller-og-tilgang.md` (oppgave 6).
- Hver bedrift har sin egen bedrifts-ID, så ingen kan se data fra andre bedrifter.
- Ingen ekte personopplysninger i testdataen eller i repoet.

## Hva som må avklares

- Hvor lenge kundeopplysninger og posisjon faktisk skal lagres. Tallene over er forslag.
- Om en ekte løsning med sporing av ansatte trenger en personvernkonsekvensvurdering (DPIA).
