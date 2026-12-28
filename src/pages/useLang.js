import { useState } from 'react';
import { pickLang, readStoredLang, storeLang } from './lang';

// The page language and a setter that remembers the choice.
export function useLang() {
  const [lang, setLangState] = useState(() =>
    pickLang({
      search: window.location.search,
      stored: readStoredLang(),
      languages: navigator.languages ?? [navigator.language],
    }),
  );
  const setLang = (next) => {
    setLangState(next);
    storeLang(next);
    // A ?lang= in the address would override the choice on the next visit.
    if (new URLSearchParams(window.location.search).has('lang')) {
      window.history.replaceState(null, '', window.location.pathname);
    }
  };
  return [lang, setLang];
}
