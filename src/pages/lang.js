// Language for the /support and /privacy pages. Store listings link to the
// plain address, so the browser's language normally decides; a choice made in
// the menu is remembered and wins over it. ?lang= in the URL still works and
// wins over both. Anything unknown falls back to English.
export const STORAGE_KEY = 'patrion-lang';
// Regional tags fold into one version: es-MX gets es, pt-BR gets pt.
const SUPPORTED = ['en', 'ja', 'fr', 'es', 'pt'];

const normalise = (value) => {
  const code = String(value ?? '').toLowerCase().split('-')[0];
  return SUPPORTED.includes(code) ? code : null;
};

export function pickLang({ search = '', stored = null, languages = [] } = {}) {
  const fromUrl = normalise(new URLSearchParams(search).get('lang'));
  if (fromUrl) return fromUrl;
  const fromStorage = normalise(stored);
  if (fromStorage) return fromStorage;
  for (const l of languages) {
    const code = normalise(l);
    if (code) return code;
  }
  return 'en';
}

export function readStoredLang() {
  try {
    return window.localStorage.getItem(STORAGE_KEY);
  } catch {
    return null;
  }
}

export function storeLang(lang) {
  try {
    window.localStorage.setItem(STORAGE_KEY, lang);
  } catch {
    // storage unavailable; the choice just won't persist
  }
}
