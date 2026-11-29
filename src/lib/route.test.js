import { describe, it, expect, beforeEach } from 'vitest';
import { renderHook, act } from '@testing-library/react';
import { parseHash, toHash, useHashRoute } from './route.js';

const s = ['lucky-line', 'tumbler', 'chameleons', 'clutch', 'gantry', 'mortise', 'cairn'];

describe('parseHash', () => {
  it('parses the empty hash as the all filter with no work', () => {
    expect(parseHash('', s)).toEqual({ filter: 'all', workSlug: null });
  });
  it('parses a filter hash', () => {
    expect(parseHash('#games', s)).toEqual({ filter: 'games', workSlug: null });
  });
  it('parses a known work slug', () => {
    expect(parseHash('#/work/lucky-line', s)).toEqual({ filter: 'all', workSlug: 'lucky-line' });
  });
  it('ignores an unknown work slug', () => {
    expect(parseHash('#/work/nope', s)).toEqual({ filter: 'all', workSlug: null });
  });
  it('survives a malformed hash', () => {
    expect(parseHash('#%%%', s)).toEqual({ filter: 'all', workSlug: null });
  });
});

describe('toHash', () => {
  it('writes a filter hash', () => {
    expect(toHash({ filter: 'tools', workSlug: null })).toBe('#tools');
  });
  it('writes a work hash', () => {
    expect(toHash({ filter: 'all', workSlug: 'tumbler' })).toBe('#/work/tumbler');
  });
  it('writes an empty hash for the default route', () => {
    expect(toHash({ filter: 'all', workSlug: null })).toBe('');
  });
});

describe('useHashRoute', () => {
  beforeEach(() => {
    history.replaceState(null, '', '/');
  });

  it('setRoute writes the hash and updates the route', () => {
    const { result } = renderHook(() => useHashRoute(s));
    act(() => {
      result.current[1]({ filter: 'tools', workSlug: null });
    });
    expect(location.hash).toBe('#tools');
    expect(result.current[0]).toEqual({ filter: 'tools', workSlug: null });
  });

  it('updates the route on popstate after the hash changes', () => {
    const { result } = renderHook(() => useHashRoute(s));
    act(() => {
      location.hash = '#games';
      window.dispatchEvent(new PopStateEvent('popstate'));
    });
    expect(result.current[0]).toEqual({ filter: 'games', workSlug: null });
  });
});
