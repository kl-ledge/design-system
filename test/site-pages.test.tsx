import { readdirSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { act, render, screen } from '@testing-library/react';
import { PAGES } from '../site/registry';
import { App } from '../site/App';

const ROOT = join(__dirname, '..');

function walk(dir: string): string[] {
  return readdirSync(dir).flatMap((e) => {
    const p = join(dir, e);
    return statSync(p).isDirectory() ? walk(p) : [p];
  });
}

beforeEach(() => {
  localStorage.clear();
  location.hash = '';
});
afterEach(() => vi.restoreAllMocks());

describe('docs pages', () => {
  it.each(PAGES.map((p) => [p.path, p] as const))('%s renders its title as the h1, without console errors', async (_path, page) => {
    const error = vi.spyOn(console, 'error');
    location.hash = `#/${page.path}`;
    render(<App />);
    await act(async () => {});
    const h1 = screen.getAllByRole('heading', { level: 1 });
    expect(h1).toHaveLength(1);
    expect(h1[0]).toHaveTextContent(page.title);
    expect(h1[0]!.textContent).toBe(page.title);
    expect(error).not.toHaveBeenCalled();
  });

  it('shows the source of every component under src/core and src/brand', () => {
    const shown = new Set(PAGES.flatMap((p) => p.sources ?? []));
    const components = [...walk(join(ROOT, 'src/core')), ...walk(join(ROOT, 'src/brand'))]
      .filter((f) => f.endsWith('.tsx'))
      .map((f) => `/${relative(ROOT, f).replaceAll('\\', '/')}`);
    expect(components.length).toBeGreaterThan(20);
    expect(components.filter((c) => !shown.has(c))).toEqual([]);
  });

  it('every listed source exists', () => {
    for (const p of PAGES) for (const s of p.sources ?? []) expect(statSync(join(ROOT, s)).isFile(), s).toBe(true);
  });

  it('has a page per foundation', () => {
    const titles = PAGES.filter((p) => p.group === 'Foundations').map((p) => p.title);
    expect(titles).toEqual(['Colors', 'Typography', 'Spacing and radii', 'Elevation', 'Motion', 'Icons', 'Accent']);
  });
});
