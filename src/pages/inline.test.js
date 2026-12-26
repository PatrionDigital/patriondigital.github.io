import { describe, expect, it } from 'vitest';
import { isExternal, isInternal, parseInline } from './inline';

describe('parseInline', () => {
  it('returns plain text as one part', () => {
    expect(parseInline('Hello.')).toEqual([{ text: 'Hello.' }]);
  });
  it('splits out links', () => {
    expect(parseInline('Email [us](mailto:a@b.c) or see [help](/support/).')).toEqual([
      { text: 'Email ' },
      { text: 'us', href: 'mailto:a@b.c' },
      { text: ' or see ' },
      { text: 'help', href: '/support/' },
      { text: '.' },
    ]);
  });
});

describe('bold', () => {
  it('splits out bold text', () => {
    expect(parseInline('**Consent:** where the law requires it')).toEqual([
      { text: 'Consent:', bold: true },
      { text: ' where the law requires it' },
    ]);
  });
});

describe('link kinds', () => {
  it('tells internal, external and mail links apart', () => {
    expect(isInternal('/privacy/')).toBe(true);
    expect(isExternal('https://policies.google.com/privacy')).toBe(true);
    expect(isInternal('mailto:a@b.c') || isExternal('mailto:a@b.c')).toBe(false);
  });
});
