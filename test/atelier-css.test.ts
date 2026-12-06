import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';

const read = (p: string) => readFileSync(p, 'utf8');
/** The declarations of the first rule whose selector is exactly `selector`. */
function rule(file: string, selector: string): string {
  const hit = [...read(file).replace(/\/\*[\s\S]*?\*\//g, '').matchAll(/([^{}]+)\{([^}]*)\}/g)].find((m) => (m[1] as string).trim() === selector);
  if (!hit) throw new Error(`${selector} not found in ${file}`);
  return hit[2] as string;
}
const cssFiles = (dir: string): string[] => readdirSync(dir).flatMap((e) => {
  const p = join(dir, e);
  return statSync(p).isDirectory() ? cssFiles(p) : p.endsWith('.css') ? [p] : [];
});

// Ledge v0.73.0's Atelier skin stylesheet, its rules made the default styling here.
describe('Atelier rules as the default styling', () => {
  it('no component CSS scopes rules to data-skin', () => {
    for (const f of cssFiles('src')) expect(read(f), f).not.toMatch(/data-skin/);
  });
  it('small parts keep no tight corner', () => {
    expect(rule('src/core/primitives/Kbd.css', '.ds-kbd')).toMatch(/border-radius:\s*6px/);
    expect(rule('src/core/primitives/Badge.css', '.ds-badge')).toMatch(/border-radius:\s*var\(--radius-sm\)/);
    expect(rule('src/core/primitives/Button.css', '.ds-btn')).toMatch(/border-radius:\s*var\(--radius-sm\)/);
    expect(rule('src/core/primitives/Input.css', '.ds-input')).toMatch(/border-radius:\s*var\(--radius-sm\)/);
    expect(rule('src/core/patterns/DecisionCard.css', '.ds-decision__choice')).toMatch(/border-radius:\s*var\(--radius-sm\)/);
  });
  it('segmented frames round to --radius-seg and clip their segments', () => {
    for (const [f, sel] of [['src/core/primitives/Segmented.css', '.ds-seg'], ['src/core/primitives/Tabs.css', '.ds-tabs']] as const) {
      expect(rule(f, sel)).toMatch(/border-radius:\s*var\(--radius-seg\)/);
      expect(rule(f, sel)).toMatch(/overflow:\s*hidden/);
    }
  });
  it('segments draw their focus ring inside, so the clipping frame does not cut it', () => {
    expect(rule('src/core/primitives/Segmented.css', '.ds-seg-option:focus-visible')).toMatch(/outline-offset:\s*-2px/);
    expect(rule('src/core/primitives/Tabs.css', '.ds-tab:focus-visible')).toMatch(/outline-offset:\s*-2px/);
  });
  it('a key inside a button borrows the button\'s ink', () => {
    expect(rule('src/core/primitives/Kbd.css', '.ds-btn .ds-kbd, .ds-decision__choice .ds-kbd')).toMatch(/color:\s*inherit/);
  });
  it('the palette is as round as the panels, an approval card takes the coral tint', () => {
    expect(rule('src/core/patterns/CommandPalette.css', '.ds-palette')).toMatch(/border-radius:\s*var\(--radius-lg\)/);
    expect(rule('src/core/patterns/DecisionCard.css', '.ds-decision[data-status="pending"][data-kind="approval"]')).toMatch(/var\(--at-coral\)/);
  });
  it('the selected list row is raised and neutral, no line', () => {
    const r = rule('src/core/patterns/ListRow.css', '.ds-lrow[aria-current="true"]');
    expect(r).toMatch(/var\(--at-raise\)/);
    expect(r).not.toMatch(/box-shadow/);
  });
});
