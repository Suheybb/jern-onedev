import { createContext, useContext, useEffect, useState } from 'react';
import { ansatte } from '../data/testdata.js';

const AnsattContext = createContext();

export function AnsattProvider({ children }) {
  const [valgtAnsattId, setValgtAnsattId] = useState(() => {
    return localStorage.getItem('valgtAnsattId') || ansatte[0]?.id;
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

  const innloggetAnsatt =
    ansatte.find((a) => a.id === valgtAnsattId) || ansatte[0];

  function byttAnsatt(nyId) {
    setValgtAnsattId(nyId);
    localStorage.setItem('valgtAnsattId', nyId);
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