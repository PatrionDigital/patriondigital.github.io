// The whole description as plain text, for the press kit's copy button.
export function fullText(copy) {
  const blocks = copy.blocks.map(({ heading, text, items = [], after }) =>
    [heading, text, ...items.map(([name, desc]) => `- ${name}: ${desc}`), after].filter(Boolean).join('\n'),
  );
  return [copy.tagline, ...blocks].join('\n\n');
}

// A path with {lang} has one file per language.
export function inLang(value, lang) {
  if (typeof value === 'string') return value.replace('{lang}', lang);
  return value && Object.fromEntries(Object.entries(value).map(([k, v]) => [k, inLang(v, lang)]));
}

// Dates are whole days, so they never shift with the visitor's time zone.
export function formatDate(iso, tag) {
  return new Intl.DateTimeFormat(tag === 'en' ? 'en-US' : tag, { dateStyle: 'long', timeZone: 'UTC' }).format(new Date(iso));
}
