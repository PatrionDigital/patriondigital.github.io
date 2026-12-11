import { describe, expect, it } from 'vitest';
import { pickLang, withLang } from './lang';

describe('pickLang', () => {
  it('prefers ?lang= in the URL', () => {
    expect(pickLang({ search: '?lang=ja', stored: 'en', languages: ['en-GB'] })).toBe('ja');
  });
  it('falls back to the stored choice, then the browser language', () => {
    expect(pickLang({ search: '', stored: 'ja', languages: ['en-US'] })).toBe('ja');
    expect(pickLang({ languages: ['fr-FR', 'ja-JP'] })).toBe('ja');
  });
  it('ignores unknown values and defaults to English', () => {
    expect(pickLang({ search: '?lang=xx', stored: 'de', languages: ['fr'] })).toBe('en');
    expect(pickLang()).toBe('en');
  });
});

describe('withLang', () => {
  it('adds the language to a link', () => {
    expect(withLang('/privacy/', 'ja')).toBe('/privacy/?lang=ja');
  });
});
