import { createContext, useContext, useEffect, useState } from 'react';
import { ansatte } from '../data/testdata.js';
import { brukere, HANDVERKER, LEDER } from '../data/brukere.js';

const AnsattContext = createContext();

function lesLagret(nokkel) {
  try {
    return localStorage.getItem(nokkel);
  } catch {
    return null;
  }
}

function lagre(nokkel, verdi) {
  try {
    if (verdi === null) localStorage.removeItem(nokkel);
    else localStorage.setItem(nokkel, verdi);
  } catch {
    console.warn('Kunne ikke lagre på enheten.');
  }
}

export function AnsattProvider({ children }) {
  // Hvem som er logget inn (oppgave 3). null = ikke logget inn.
  const [innloggetBrukerId, setInnloggetBrukerId] = useState(() => {
    const lagret = lesLagret('innloggetBrukerId');
    return brukere.some((b) => b.id === lagret) ? lagret : null;
  });

  // Hvilken ansatts dag lederen ser på i appen.
  const [valgtAnsattId, setValgtAnsattId] = useState(() => {
    return lesLagret('valgtAnsattId') || ansatte[0]?.id;
  });

  // Lagrer hvilke henvendelser som er bekreftet, f.eks. { "h1": true }
  const [bekreftedeHenvendelser, setBekreftedeHenvendelser] = useState(() => {
    try {
      const lagret = localStorage.getItem('bekreftedeHenvendelser');
      return lagret ? JSON.parse(lagret) : {};
    } catch {
      return {};
    }
  });

  const bruker = brukere.find((b) => b.id === innloggetBrukerId) || null;
  const tilgang = bruker?.tilgang || null;
  const erLeder = tilgang === LEDER;

  // Ansatten som appen viser dagen til:
  // en håndverker ser alltid seg selv, en leder kan velge ansatt.
  const innloggetAnsatt =
    (tilgang === HANDVERKER && ansatte.find((a) => a.id === bruker.id)) ||
    ansatte.find((a) => a.id === valgtAnsattId) ||
    ansatte[0];

  function loggInn(brukerId) {
    if (!brukere.some((b) => b.id === brukerId)) return;
    setInnloggetBrukerId(brukerId);
    lagre('innloggetBrukerId', brukerId);
  }

  function loggUt() {
    setInnloggetBrukerId(null);
    lagre('innloggetBrukerId', null);
  }

  // Bare lederen kan bytte hvilken ansatt som vises.
  function byttAnsatt(nyId) {
    if (!erLeder) return;
    setValgtAnsattId(nyId);
    lagre('valgtAnsattId', nyId);
  }

  function settOppmoteSvar(henvendelseId, kanKomme) {
    if (!henvendelseId || typeof kanKomme !== 'boolean') return;

    setBekreftedeHenvendelser((prev) => ({
      ...prev,
      [henvendelseId]: kanKomme
    }));
  }

  // Beholdes for eventuelle andre skjermer som bruker funksjonen.
  function toggleBekreftHenvendelse(henvendelseId) {
    if (!henvendelseId) return;

    setBekreftedeHenvendelser((prev) => ({
      ...prev,
      [henvendelseId]: !prev[henvendelseId]
    }));
  }

  useEffect(() => {
    try {
      localStorage.setItem(
        'bekreftedeHenvendelser',
        JSON.stringify(bekreftedeHenvendelser)
      );
    } catch {
      console.warn('Kunne ikke lagre oppmøtesvaret på enheten.');
    }
  }, [bekreftedeHenvendelser]);

  return (
    <AnsattContext.Provider
      value={{
        // Innlogging og roller (oppgave 3)
        bruker,
        tilgang,
        erLeder,
        brukere,
        loggInn,
        loggUt,
        // Fra sprint 1
        innloggetAnsatt,
        byttAnsatt,
        ansatte,
        bekreftedeHenvendelser,
        toggleBekreftHenvendelse,
        settOppmoteSvar
      }}
    >
      {children}
    </AnsattContext.Provider>
  );
}

export function useAnsatt() {
  return useContext(AnsattContext);
}
