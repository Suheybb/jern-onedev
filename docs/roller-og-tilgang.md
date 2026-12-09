# Roller og tilgang

Gruppe Jern · PRO203 Smidig prosjekt · OneDev-caset «Dagen i felt» · Sprint 1

Dokumentet svarer på to spørsmål fra casen: **hvem har tilgang til hva**, og **hvordan holdes hver bedrifts data adskilt fra andre bedrifter**.

## Utgangspunkt fra design sprinten

Rollene bygger på storyboardet i Dokumentasjon 1 («Aldri en kald kunde»), der flyten har seks steg:

1. Håndverkeren åpner appen og ser en ny henvendelse.
2. Håndverkeren ringer kunden, avtaler befaring og finner veien.
3. Tale blir til et tilbud med kunde, arbeid, pris og oppstart.
4. Håndverkeren kontrollerer tilbudet før det sendes på SMS.
5. Kunden leser tilbudet og svarer «OK».
6. Både håndverkeren og kontoret kan se at avtalen er bekreftet.

Det gir tre brukergrupper: håndverkeren (steg 1–4 og 6), kunden (steg 5) og kontoret (steg 6, huben). Admin er lagt til fordi casen spør om tilgang per rolle og om innstillinger.

## 1. Roller

| Rolle | Hvem | Kort beskrivelse |
|---|---|---|
| Håndverker | Ansatt i felt (f.eks. Ola og Ali i testdataen) | Bruker mobilappen: ser sine oppdrag, gjennomfører befaring, sender tilbud |
| Kontor / leder | Kontorleder i bedriften | Bruker huben: ser status på alle jobber og ansatte |
| Admin | Systemansvarlig hos bedriften | Styrer brukere, roller og innstillinger |
| Kunde | Privatperson som får tilbud | Ingen innlogging. Ser kun sin egen SMS med tilbudet og svarer OK |

## 2. Tilgangstabell

✔ = full tilgang · (egne) = bare det som gjelder personen selv · ✘ = ingen tilgang

| Type data | Håndverker | Kontor / leder | Admin | Kunde |
|---|---|---|---|---|
| Egne oppdrag | ✔ | ✔ | ✔ | ✘ |
| Alle oppdrag i bedriften | ✘ | ✔ | ✔ | ✘ |
| Kundeinfo (navn, adresse, telefon) | (egne) – kun kunder på egne oppdrag | ✔ | ✔ | (egne) – kun sine egne opplysninger |
| Priser og tilbud | (egne) – tilbud han selv lager | ✔ | ✔ | (egne) – kun sitt eget tilbud |
| Ansattes status (f.eks. på vei, på jobb) | (egen) | ✔ | ✔ | ✘ |
| Ansattes posisjon (GPS) | (egen) – vises ikke til andre kolleger | Kun som status, ikke som rute | Kun som status, ikke som rute | ✘ |
| Innstillinger | ✘ | ✘ | ✔ | ✘ |

### Forklaring til tabellen

- **Håndverker** ser bare oppdragene som er tildelt ham. Dagens oversikt og kartet viser derfor bare egne oppdrag.
- **Kontor/leder** ser alle jobber i huben: tallkort (nye henvendelser, tilbud sendt, avtaler landet) og tabellen med kunde, jobb, ansatt, pris og status.
- **Admin** har samme innsyn som kontor, pluss tilgang til innstillinger og brukerstyring.
- **Kunden** logger ikke inn. Kunden ser bare SMS-tråden med sitt eget tilbud (skjermen «Kundens mobil»). Ingen ekte SMS sendes i prototypen.
- **Bekreftet avtale** (steg 6 i storyboardet) er synlig både for håndverkeren som lagde tilbudet og for kontoret i huben.
- **Posisjon** vises bare som status. Kontoret ser ikke ruten til en ansatt, og GPS er av etter kl. 16. Se `gdpr.md`.

### Hva prototypen viser i dag

- Appen (mobil) er håndverkerens visning: Dagens oversikt, Henvendelse, Befaring, Kontroller tilbud, Avtale bekreftet.
- Huben (`/hub`) er kontorets visning.
- Kundens mobil er kundens visning.
- Admin og innstillinger er ikke bygget i sprint 1 (menypunktet «Innstillinger» i huben er en lenke uten innhold).

**Sprint 2 (oppgave 3):** prototypen har innlogging der man velger en testbruker (`/innlogging`). Håndverkeren ser bare sin egen dag og kommer ikke inn i huben, heller ikke ved å skrive `/hub` i adressefeltet. Lederen lander i huben og kan se dagen til hver ansatt i appen. Kundens mobil krever ingen innlogging. Tilgangen ligger i feltet `tilgang` (`src/data/brukere.js`) og i `AnsattContext`. Innloggingen har ingen passord. Det gjelder bare prototypen, og den ekte løsningen bruker innloggingen på OneDevOS.

## 3. Hvordan holdes bedriftenes data adskilt?

Plattformen er tenkt som en tjeneste flere bedrifter bruker samtidig (flere kunder av OneDev). Dataene holdes adskilt slik:

1. **Bedrifts-ID på alle data.** Alle poster (kunder, oppdrag, henvendelser, tilbud, ansatte) har et felt `bedriftId`.
2. **Bruker tilhører én bedrift.** Hver bruker er knyttet til én `bedriftId` og én rolle. Dette hentes fra innloggingen, ikke fra noe brukeren selv kan endre.
3. **Alle spørringer filtreres på bedrifts-ID.** Serveren legger alltid til `WHERE bedriftId = <brukerens bedrift>` før data returneres. Frontend får aldri data fra andre bedrifter.
4. **Rolle sjekkes i tillegg.** Etter bedriftsfilteret avgjør rollen hva som vises (tabellen over), f.eks. at håndverkeren bare får oppdrag der `ansattId` er hans egen.
5. **Tilgangskontroll på serversiden.** Det er ikke nok å skjule knapper i appen. Serveren avviser forespørsler om data fra en annen bedrift eller utenfor rollen.
6. **Kunden får en engangslenke.** Kunden når tilbudet via en unik, tidsbegrenset lenke i SMS-en, ikke via en konto.

### Eksempel (testdata)

```js
{ id: 12, bedriftId: "bedrift-A", kunde: "Kari Hansen", ansattId: "ali", status: "Avtale landet" }
```

En kontorleder i `bedrift-B` får aldri denne raden, selv om han kjenner id-en. En håndverker i `bedrift-A` som ikke er `ali`, får den heller ikke.

### Begrensninger i prototypen

Rollene og tilgangene er ikke testet med faktiske håndverkere eller kontorledere; det gjelder også antakelsen om at GPS er aktiv til kl. 16 (jf. refleksjonen i Dokumentasjon 1). Prototypen har ingen innlogging og én felles testbedrift. Bedrifts-ID og rolle er beskrevet som design og er ikke implementert i sprint 1. Rollevelger i prototypen er et mulig tillegg i sprint 2.

## 4. Sammenheng med GDPR

- Rollene følger prinsippet om dataminimering: hver rolle ser bare det den trenger.
- Posisjon vises bare som status, og GPS er av etter kl. 16.
- Se `docs/gdpr.md` for formål, lagringstid, samtykke, innsyn og sletting.
