import { describe, it, expect, beforeEach, vi } from 'vitest';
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
  it('parses a filtered work route', () => {
    expect(parseHash('#tools/work/tumbler', s)).toEqual({ filter: 'tools', workSlug: 'tumbler' });
    expect(parseHash('#games/work/lucky-line', s)).toEqual({ filter: 'games', workSlug: 'lucky-line' });
  });
  it('keeps the filter but drops an unknown slug in a filtered work route', () => {
    expect(parseHash('#tools/work/nope', s)).toEqual({ filter: 'tools', workSlug: null });
  });
  it('treats an unknown filter in a work route as all', () => {
    expect(parseHash('#nope/work/tumbler', s)).toEqual({ filter: 'all', workSlug: 'tumbler' });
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
  it('keeps a games or tools filter in a work hash', () => {
    expect(toHash({ filter: 'tools', workSlug: 'tumbler' })).toBe('#tools/work/tumbler');
    expect(toHash({ filter: 'games', workSlug: 'lucky-line' })).toBe('#games/work/lucky-line');
  });
  it('round-trips every route', () => {
    for (const route of [
      { filter: 'all', workSlug: null },
      { filter: 'games', workSlug: null },
      { filter: 'tools', workSlug: 'clutch' },
      { filter: 'all', workSlug: 'cairn' },
    ]) {
      expect(parseHash(toHash(route), s)).toEqual(route);
    }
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

  it('does not push a history entry when the hash would not change', () => {
    history.replaceState(null, '', '/#tools');
    const { result } = renderHook(() => useHashRoute(s));
    const push = vi.spyOn(window.history, 'pushState');
    try {
      act(() => {
        result.current[1]({ filter: 'tools', workSlug: null });
      });
      expect(push).not.toHaveBeenCalled();
      act(() => {
        result.current[1]({ filter: 'tools', workSlug: 'clutch' });
      });
      expect(push).toHaveBeenCalledTimes(1);
      expect(location.hash).toBe('#tools/work/clutch');
      expect(result.current[0]).toEqual({ filter: 'tools', workSlug: 'clutch' });
    } finally {
      push.mockRestore();
    }
  });
});
