// The whole description as plain text, for the press kit's copy button.
export function fullText(copy) {
  const blocks = copy.blocks.map(({ heading, text, items = [], after }) =>
    [heading, text, ...items.map(([name, desc]) => `- ${name}: ${desc}`), after].filter(Boolean).join('\n'),
  );
  return [copy.tagline, ...blocks].join('\n\n');
}

// Dates are whole days, so they never shift with the visitor's time zone.
export function formatDate(iso, tag) {
  return new Intl.DateTimeFormat(tag === 'en' ? 'en-US' : tag, { dateStyle: 'long', timeZone: 'UTC' }).format(new Date(iso));
}
