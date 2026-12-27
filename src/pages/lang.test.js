import { describe, expect, it } from 'vitest';
import { pickLang } from './lang';

describe('pickLang', () => {
  it('prefers ?lang= in the URL', () => {
    expect(pickLang({ search: '?lang=ja', stored: 'en', languages: ['en-GB'] })).toBe('ja');
  });
  it('falls back to the stored choice, then the browser language', () => {
    expect(pickLang({ search: '', stored: 'ja', languages: ['en-US'] })).toBe('ja');
    expect(pickLang({ languages: ['de-DE', 'ja-JP'] })).toBe('ja');
  });
  it('folds regional tags into the supported language', () => {
    expect(pickLang({ languages: ['es-MX'] })).toBe('es');
    expect(pickLang({ languages: ['pt-BR'] })).toBe('pt');
    expect(pickLang({ search: '?lang=fr-CA' })).toBe('fr');
  });
  it('ignores unknown values and defaults to English', () => {
    expect(pickLang({ search: '?lang=xx', stored: 'de', languages: ['ko'] })).toBe('en');
    expect(pickLang()).toBe('en');
  });
});
