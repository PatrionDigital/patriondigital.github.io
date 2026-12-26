// Splits copy into plain text, **bold** text and Markdown-style links:
// "See [this](/x/)." Links can't sit inside bold, and the other way round.
const TOKEN = /\[([^\]]+)\]\(([^)\s]+)\)|\*\*([^*]+)\*\*/g;

export function parseInline(text) {
  const parts = [];
  let last = 0;
  for (const m of text.matchAll(TOKEN)) {
    if (m.index > last) parts.push({ text: text.slice(last, m.index) });
    parts.push(m[3] !== undefined ? { text: m[3], bold: true } : { text: m[1], href: m[2] });
    last = m.index + m[0].length;
  }
  if (last < text.length) parts.push({ text: text.slice(last) });
  return parts;
}

export const isInternal = (href) => href.startsWith('/');
export const isExternal = (href) => /^https?:\/\//.test(href);
