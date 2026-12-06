import { describe, it, expect, afterEach, vi } from 'vitest';
import { renderHook, act } from '@testing-library/react';
import { transition, ms, MOTION, useReducedMotion } from '../src/core/motion';

describe('motion', () => {
  it('formats a duration in ms at scale 1', () => {
    expect(ms(320)).toBe('320ms');
    expect(ms(0)).toBe('0ms');
  });
  it('builds a transition string from the vocabulary', () => {
    expect(transition([['width', 'grow'], ['opacity', 'fadeIn', 200]])).toBe(
      `width 320ms ${MOTION.grow.ease} 0ms, opacity 180ms ease-out 200ms`
    );
  });
  it('keeps the curves exactly as the design system states', () => {
    expect(MOTION.grow).toEqual({ ms: 320, ease: 'cubic-bezier(.22,1,.36,1)', delayMs: 0 });
    expect(MOTION.shrink).toEqual({ ms: 260, ease: 'cubic-bezier(.65,0,.35,1)', delayMs: 60 });
    expect(MOTION.pop.ease).toBe('cubic-bezier(.34,1.3,.64,1)');
    expect(MOTION.hover).toEqual({ ms: 150, ease: 'ease-out', delayMs: 0 });
  });
  it('card exit is 300 ms after 180 ms', () => {
    expect(MOTION.cardExit).toEqual({ ms: 300, ease: 'cubic-bezier(.65,0,.35,1)', delayMs: 180 });
    expect(transition([['max-height', 'cardExit']])).toBe('max-height 300ms cubic-bezier(.65,0,.35,1) 180ms');
  });
});

describe('useReducedMotion', () => {
  afterEach(() => vi.unstubAllGlobals());

  function stubMatchMedia(initial: boolean) {
    let matches = initial;
    const listeners = new Set<() => void>();
    vi.stubGlobal('matchMedia', () => ({
      get matches() { return matches; },
      addEventListener: (_: string, l: () => void) => listeners.add(l),
      removeEventListener: (_: string, l: () => void) => listeners.delete(l)
    }));
    return (v: boolean) => { matches = v; listeners.forEach((l) => l()); };
  }

  it('is false when matchMedia is unavailable', () => {
    vi.stubGlobal('matchMedia', undefined);
    expect(renderHook(() => useReducedMotion()).result.current).toBe(false);
  });
  it('follows the OS preference live', () => {
    const set = stubMatchMedia(false);
    const { result } = renderHook(() => useReducedMotion());
    expect(result.current).toBe(false);
    act(() => set(true));
    expect(result.current).toBe(true);
  });
});
