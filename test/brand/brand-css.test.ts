import { describe, it, expect } from 'vitest';
import { readFileSync, readdirSync } from 'node:fs';
import { resolve } from 'node:path';

const dir = resolve(__dirname, '../../src/brand');
const read = (f: string) => readFileSync(resolve(dir, f), 'utf8');

describe('brand CSS', () => {
  it('owns the mascot custom properties moved out of the tokens', () => {
    const css = read('bots.css');
    for (const p of ['--bot-shell-top', '--bot-shell-bottom', '--bot-shell-line', '--bot-visor', '--bot-shine', '--bot-halo-a']) {
      expect(css).toContain(`@property ${p} `);
    }
    expect(css).toMatch(/--bot-eye-approval:\s*#f2b09c/);
  });

  it('reads the accent through --ds-glow, --ds-glow-soft and --ds-eye', () => {
    const css = read('resident.css');
    for (const v of ['--ds-glow', '--ds-glow-soft', '--ds-eye']) expect(css).toContain(`var(${v},`);
  });

  it('carries no ledge-* class, keyframe or variable', () => {
    for (const f of readdirSync(dir).filter(f => /\.(css|tsx?)$/.test(f))) {
      expect(read(f), f).not.toMatch(/--ledge-|\.ledge-|@keyframes ledge-|className="ledge-/);
    }
  });

  it('prefixes every brand class with ds-', () => {
    for (const f of readdirSync(dir).filter(f => f.endsWith('.css'))) {
      const css = read(f).replace(/\/\*[\s\S]*?\*\//g, '');
      const bare = [...css.matchAll(/\.([a-zA-Z_][\w-]*)/g)].map(m => m[1]).filter(n => !n!.startsWith('ds-'));
      expect(bare, f).toEqual([]);
    }
    for (const f of readdirSync(dir).filter(f => f.endsWith('.tsx'))) {
      const tokens = [...read(f).matchAll(/className="([^"]*)"/g)].flatMap(m => m[1]!.split(/\s+/)).filter(Boolean);
      expect(tokens.filter(t => !t.startsWith('ds-')), f).toEqual([]);
    }
  });
});
