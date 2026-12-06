import { readdirSync, readFileSync, statSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';

function walk(dir: string, exts: string[]): string[] {
  if (!existsSync(dir)) return [];
  return readdirSync(dir).flatMap((e) => {
    const p = join(dir, e);
    return statSync(p).isDirectory() ? walk(p, exts) : exts.some((x) => p.endsWith(x)) ? [p] : [];
  });
}

/** Module specifiers of a source text: static imports/exports (incl. multi-line, `export *`, type-only),
 *  side-effect imports and dynamic `import('…')`. */
function extractSpecifiers(src: string): string[] {
  return [
    ...src.matchAll(
      /(?:import|export)\s[^'"]*?from\s*['"]([^'"]+)['"]|import\s*['"]([^'"]+)['"]|import\s*\(\s*['"]([^'"]+)['"]\s*\)/g
    )
  ].map((m) => (m[1] ?? m[2] ?? m[3]) as string);
}

function specifiers(file: string): string[] {
  return extractSpecifiers(readFileSync(file, 'utf8'));
}

const SAME_FOLDER_CSS = /^\.\/[\w-]+\.css$/;

const badOf = (specs: string[]) =>
  specs.filter((s) => !(s === 'react' || s === 'react/jsx-runtime' || s === 'react-dom' || SAME_FOLDER_CSS.test(s)));
/** The one exception to "react and its own css": the Atelier skin folds the chosen accent in, so `skin.ts` imports
 *  `./accent`. Copy the two together. */
const CORE_EXCEPTIONS: Record<string, string[]> = { 'src/core/skin.ts': ['./accent'] };
function badCoreImports(file: string): string[] {
  const allowed = CORE_EXCEPTIONS[file.replaceAll('\\', '/')] ?? [];
  return badOf(specifiers(file)).filter((s) => !allowed.includes(s));
}
function badBrandImports(file: string): string[] {
  return specifiers(file).filter(
    (s) => !(s === 'react' || s === 'react/jsx-runtime' || s.startsWith('./') || s === '../core/motion')
  );
}

const coreFiles = walk('src/core', ['.ts', '.tsx']);
const brandFiles = walk('src/brand', ['.ts', '.tsx']);

describe('import extractor', () => {
  it('flags every import form that leaves the allowed set', () => {
    const cases: Array<[string, string]> = [
      [`import x from '../brand/Foo';`, '../brand/Foo'],
      [`import {\n  a,\n  b\n} from '../bad/path';`, '../bad/path'],
      [`export * from '../x';`, '../x'],
      [`export type { A } from '../x';`, '../x'],
      [`const m = await import('../x');`, '../x'],
      [`import '../side-effect';`, '../side-effect']
    ];
    for (const [src, spec] of cases) {
      expect(extractSpecifiers(src)).toEqual([spec]);
      expect(badOf(extractSpecifiers(src))).toEqual([spec]);
    }
  });
  it('lets react and a sibling css through', () => {
    const src = `import { useState } from 'react';\nimport './Button.css';\nimport type { X } from 'react';`;
    expect(badOf(extractSpecifiers(src))).toEqual([]);
  });
});

describe('copyable core', () => {
  it.skipIf(coreFiles.length === 0)('has component files to check', () => {
    expect(coreFiles.length).toBeGreaterThan(0);
  });
  it.each(coreFiles)('%s imports only react and its own css', (f) => {
    expect(badCoreImports(f)).toEqual([]);
  });
  it('allows ./accent from skin.ts only', () => {
    expect(coreFiles.map((f) => f.replaceAll('\\', '/'))).toContain('src/core/skin.ts');
    for (const f of coreFiles.filter((f) => !f.replaceAll('\\', '/').endsWith('src/core/skin.ts'))) {
      expect(specifiers(f), f).not.toContain('./accent');
    }
  });
  it.each(brandFiles)('%s imports only react, siblings and core/motion', (f) => {
    expect(badBrandImports(f)).toEqual([]);
  });
});
