import type { BotState } from './types';

/** Stable 32-bit hash of a session/helper ID; the same function seeds the ambient motion. */
export function seedHash(seed: string): number {
  let h = 7;
  for (let i = 0; i < seed.length; i++) h = (h * 31 + seed.charCodeAt(i)) >>> 0;
  return h;
}

/** One of three sober tilt variants, deterministic from the stable ID (never the display name) and the state. */
export function poseFor(seed: string, state: BotState): 1 | 2 | 3 {
  return ((seedHash(`${seed}:${state}`) % 3) + 1) as 1 | 2 | 3;
}
