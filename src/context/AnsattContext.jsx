import { createContext, useContext, useState } from 'react';
import { ansatte } from '../data/testdata.js';

const AnsattContext = createContext();

export function AnsattProvider({ children }) {
  // Hent lagret ansatt fra localStorage, eller bruk første ansatt (Ola) som standard
  const [valgtAnsattId, setValgtAnsattId] = useState(() => {
    return localStorage.getItem('valgtAnsattId') || ansatte[0]?.id;
  });

  const innloggetAnsatt =
    ansatte.find((a) => a.id === valgtAnsattId) || ansatte[0];

  function byttAnsatt(nyId) {
    setValgtAnsattId(nyId);
    localStorage.setItem('valgtAnsattId', nyId);
  }

  return (
    <AnsattContext.Provider value={{ innloggetAnsatt, byttAnsatt, ansatte }}>
      {children}
    </AnsattContext.Provider>
  );
}

export function useAnsatt() {
  return useContext(AnsattContext);
}