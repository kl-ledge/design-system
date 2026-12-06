import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { skinTokens } from '../src/core/skin';

const css = readFileSync('tokens/tokens.css', 'utf8');
const base = readFileSync('tokens/base.css', 'utf8');
const themeBase = readFileSync('tokens/theme-base.css', 'utf8');

// Declared once (light block) and shared by both themes.
const THEME_INVARIANT = ['--radius', '--radius-sm', '--radius-md', '--radius-lg', '--radius-xl', '--at-gap', '--radius-seg'];

const LIGHT = ':root, :root[data-theme="light"]';
const DARK = ':root[data-theme="dark"]';

/** The declarations of the first block whose selector is exactly `selector`, by name. */
function block(selector: string, text = css): Record<string, string> {
  const blocks = [...text.replace(/\/\*[\s\S]*?\*\//g, '').matchAll(/([^{}]+)\{([^}]*)\}/g)];
  const hit = blocks.find((m) => (m[1] as string).trim() === selector);
  if (!hit) throw new Error(`block not found: ${selector}`);
  return Object.fromEntries([...(hit[2] as string).matchAll(/(--[\w-]+)\s*:\s*([^;]+);/g)].map((m) => [m[1], (m[2] as string).trim()]));
}
function names(selector: string): string[] {
  const blocks = [...css.replace(/\/\*[\s\S]*?\*\//g, '').matchAll(/([^{}]+)\{([^}]*)\}/g)];
  const hit = blocks.find((m) => (m[1] as string).trim() === selector);
  if (!hit) throw new Error(`block not found: ${selector}`);
  return [...(hit[2] as string).matchAll(/(--[\w-]+)\s*:/g)].map((m) => m[1] as string);
}

describe('tokens', () => {
  it('light and dark define the same token names', () => {
    const lightNames = names(LIGHT);
    const darkNames = names(DARK);
    for (const [block, list] of [['light', lightNames], ['dark', darkNames]] as const) {
      const dupes = list.filter((n, i) => list.indexOf(n) !== i);
      expect(dupes, `duplicate names in ${block} block`).toEqual([]);
    }
    const sorted = (a: string[]) => [...a].sort();
    expect(sorted(darkNames)).toEqual(sorted(lightNames.filter((n) => !THEME_INVARIANT.includes(n))));
  });
  it('defines the scales', () => {
    for (const n of ['--text-md', '--space-4', '--control-md', '--dur-hover', '--primary', '--radius-md']) {
      expect(css).toContain(`${n}:`);
    }
  });
  it.each(['light', 'dark'] as const)('bakes the Atelier Établi values skin.ts computes (%s)', (theme) => {
    // What the theme resolves to: its own block over the shared light block.
    const resolved = theme === 'light' ? block(LIGHT) : { ...block(LIGHT), ...block(DARK) };
    for (const [name, value] of Object.entries(skinTokens({ theme }))) {
      expect(resolved[name], name).toBe(value);
    }
  });
  it('segmented frames have their own radius (9 px in Atelier)', () => {
    expect(block(LIGHT)['--radius-seg']).toBe('9px');
  });
  it('keeps the Ledge v0.73.0 tokens the skin leaves alone', () => {
    for (const n of ['--task', '--term-ansi-15', '--term-selection', '--notch', '--shadow-overlay', '--edge-hot', '--danger-text',
      '--destructive', '--destructive-foreground', '--status-danger-soft', '--success', '--warning', '--info']) {
      expect(block(LIGHT)[n], `${n} light`).toBeDefined();
      expect(block(DARK)[n], `${n} dark`).toBeDefined();
    }
  });
  it('theme-base.css holds the pre-Atelier look under data-skin="base"', () => {
    expect(block(':root[data-skin="base"]', themeBase)['--primary']).toBe('oklch(0.505 0.213 27.518)');
    expect(block(':root[data-skin="base"][data-theme="dark"]', themeBase)['--primary']).toBe('oklch(0.444 0.177 26.899)');
    expect(block(':root[data-skin="base"]', themeBase)['--radius-md']).toBe('8px');
    expect(block(':root[data-skin="base"]', themeBase)['--radius-seg']).toBe('8px');
  });
  it('theme-base.css overrides every name the skin sets', () => {
    const baseLight = block(':root[data-skin="base"]', themeBase);
    for (const name of Object.keys(skinTokens({ theme: 'light' }))) expect(baseLight[name], name).toBeDefined();
  });
  it('base.css has no app-only rules', () => {
    expect(base).not.toMatch(/#root|ledge-|background:\s*transparent/);
    expect(base).toMatch(/prefers-reduced-motion:\s*reduce[^}]*\.ds-spin/);
  });
  it('base.css paints the page and sets color-scheme per theme', () => {
    expect(base).toMatch(/body\s*\{[^}]*background:\s*var\(--background\)/);
    expect(base).toMatch(/:root\s*\{\s*color-scheme:\s*light;?\s*\}/);
    expect(base).toMatch(/:root\[data-theme="dark"\]\s*\{\s*color-scheme:\s*dark;?\s*\}/);
  });
});
