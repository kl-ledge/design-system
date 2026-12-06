import { useSyncExternalStore } from 'react';

/** Motion vocabulary. `hover` and `pop` match --dur-hover / --dur-pop and --ease-out / --ease-pop in tokens.css. */
export const MOTION = {
  grow: { ms: 320, ease: 'cubic-bezier(.22,1,.36,1)', delayMs: 0 },
  shrink: { ms: 260, ease: 'cubic-bezier(.65,0,.35,1)', delayMs: 60 },
  cardExit: { ms: 300, ease: 'cubic-bezier(.65,0,.35,1)', delayMs: 180 },
  pop: { ms: 260, ease: 'cubic-bezier(.34,1.3,.64,1)', delayMs: 0 },
  fadeIn: { ms: 180, ease: 'ease-out', delayMs: 140 },
  fadeOut: { ms: 100, ease: 'ease-in', delayMs: 0 },
  hover: { ms: 150, ease: 'ease-out', delayMs: 0 }
} as const;
export type MotionKind = keyof typeof MOTION;

/** A duration as a CSS time. */
export const ms = (n: number): string => `${Math.round(n)}ms`;

/** A CSS `transition` value from `[property, kind, delayOverrideMs?]` parts. */
export function transition(parts: Array<[string, MotionKind, number?]>): string {
  return parts.map(([prop, kind, delay]) => {
    const m = MOTION[kind];
    return `${prop} ${ms(m.ms)} ${m.ease} ${ms(delay ?? m.delayMs)}`;
  }).join(', ');
}

const QUERY = '(prefers-reduced-motion: reduce)';
const media = (): MediaQueryList | null =>
  typeof window !== 'undefined' && typeof window.matchMedia === 'function' ? window.matchMedia(QUERY) : null;

function subscribe(listener: () => void) {
  const m = media();
  m?.addEventListener('change', listener);
  return () => m?.removeEventListener('change', listener);
}

/** Live OS `prefers-reduced-motion`. False on the server and where matchMedia is missing. */
export function useReducedMotion(): boolean {
  return useSyncExternalStore(subscribe, () => media()?.matches ?? false, () => false);
}
