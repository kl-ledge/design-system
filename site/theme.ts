import { PALETTES, DEFAULT_PALETTE, applySkin, oklchToHex } from '../src/core/skin';
import { DEFAULT_ACCENT, applyAccent, loadAccent, parseAccent } from '../src/core/accent';

export type Theme = 'light' | 'dark';
/** A palette id, or 'base' for the old neutral look. */
export type Skin = string;

const THEME_KEY = 'ds.theme';
const SKIN_KEY = 'ds.skin';

/** Display names of the palettes, for the skin picker (ids stay ASCII in storage). */
export const PALETTE_NAMES: Record<string, string> = {
  etabli: 'Établi', sable: 'Sable', sauge: 'Sauge', ardoise: 'Ardoise', nuit: 'Nuit', prune: 'Prune', encre: 'Encre'
};
export const paletteName = (id: string): string => PALETTE_NAMES[id] ?? id;

/** The coral the page wears now, as #rrggbb: the root's `--primary` (inline from the skin or accent, else the stylesheet's). */
export function currentCoral(el: HTMLElement = document.documentElement): string {
  const raw = (el.style.getPropertyValue('--primary') || getComputedStyle(el).getPropertyValue('--primary')).trim();
  const hex = parseAccent(raw);
  if (hex) return hex;
  // The base theme declares oklch(L C H).
  const m = /^oklch\(\s*([\d.]+)(%?)\s+([\d.]+)\s+([\d.]+)/i.exec(raw);
  if (m) return oklchToHex([Number(m[1]) / (m[2] ? 100 : 1), Number(m[3]), Number(m[4])]);
  return DEFAULT_ACCENT;
}

export function loadTheme(): Theme {
  try { const v = localStorage.getItem(THEME_KEY); return v === 'light' || v === 'dark' ? v : 'dark'; } catch { return 'dark'; }
}
export function saveTheme(t: Theme): void {
  try { localStorage.setItem(THEME_KEY, t); } catch { /* in-memory only */ }
}

export function loadSkin(): Skin {
  try {
    const v = localStorage.getItem(SKIN_KEY);
    return v === 'base' || PALETTES.some(p => p.id === v) ? v! : DEFAULT_PALETTE.id;
  } catch { return DEFAULT_PALETTE.id; }
}
export function saveSkin(s: Skin): void {
  try { localStorage.setItem(SKIN_KEY, s); } catch { /* in-memory only */ }
}

export function applyTheme(t: Theme): void {
  document.documentElement.dataset.theme = t;
  applyAccent(loadAccent(), t);
}

/** The one entry that paints the look. Order matters (see skin.ts): skin on, accent then skin; skin off, skin off then accent. */
export function applyLook({ theme, skin, accent }: { theme: Theme; skin: Skin; accent: string | null }): void {
  document.documentElement.dataset.theme = theme;
  if (skin === 'base') {
    applySkin(null);
    document.documentElement.dataset.skin = 'base';
    applyAccent(accent, theme);
  } else {
    applyAccent(accent, theme);
    applySkin({ theme, palette: PALETTES.find(p => p.id === skin) ?? DEFAULT_PALETTE, accent });
  }
}
