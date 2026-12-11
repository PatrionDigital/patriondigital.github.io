// Language for the /support and /privacy pages: ?lang= in the URL wins (so a
// store listing can link straight to a language), then the visitor's last
// choice, then the browser's language. Anything unknown falls back to English.
export const STORAGE_KEY = 'patrion-lang';
const SUPPORTED = ['en', 'ja'];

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

export function withLang(href, lang) {
  return `${href}?lang=${lang}`;
}
