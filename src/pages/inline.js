// Splits copy into plain text and Markdown-style links: "See [this](/x/)."
const LINK = /\[([^\]]+)\]\(([^)\s]+)\)/g;

export function parseInline(text) {
  const parts = [];
  let last = 0;
  for (const m of text.matchAll(LINK)) {
    if (m.index > last) parts.push({ text: text.slice(last, m.index) });
    parts.push({ text: m[1], href: m[2] });
    last = m.index + m[0].length;
  }
  if (last < text.length) parts.push({ text: text.slice(last) });
  return parts;
}

export const isInternal = (href) => href.startsWith('/');
export const isExternal = (href) => /^https?:\/\//.test(href);
