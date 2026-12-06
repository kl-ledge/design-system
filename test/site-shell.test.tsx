import { describe, it, expect, beforeEach, vi } from 'vitest';
import { render, screen, fireEvent, act } from '@testing-library/react';
import { afterEach } from 'vitest';
import { loadTheme, loadSkin, applyLook } from '../site/theme';
import { PAGES } from '../site/registry';
import { CodeTabs } from '../site/CodeTabs';
import { App } from '../site/App';

afterEach(() => vi.restoreAllMocks());

beforeEach(() => {
  localStorage.clear();
  location.hash = '';
  document.documentElement.removeAttribute('style');
  document.documentElement.removeAttribute('data-skin');
});

describe('theme', () => {
  it('garbage theme falls back to dark', () => {
    localStorage.setItem('ds.theme', 'purple');
    expect(loadTheme()).toBe('dark');
  });
  it('garbage skin falls back to etabli', () => {
    localStorage.setItem('ds.skin', 'neon');
    expect(loadSkin()).toBe('etabli');
  });
  it('applyLook sets the theme and the atelier skin, or base', () => {
    applyLook({ theme: 'light', skin: 'sable', accent: null });
    expect(document.documentElement.dataset.theme).toBe('light');
    expect(document.documentElement.dataset.skin).toBe('atelier');
    applyLook({ theme: 'dark', skin: 'base', accent: '#3366ff' });
    expect(document.documentElement.dataset.skin).toBe('base');
    expect(document.documentElement.style.getPropertyValue('--primary')).not.toBe('');
  });
});

describe('App', () => {
  it('shows Not found for an unknown hash', () => {
    location.hash = '#/nope/nothing';
    render(<App />);
    expect(screen.getByText('Not found')).toBeInTheDocument();
  });
  it('nav lists every page title', () => {
    render(<App />);
    const nav = screen.getByRole('navigation');
    for (const p of PAGES) expect(nav).toHaveTextContent(p.title);
  });
  it('navigates on hash change', () => {
    render(<App />);
    act(() => { location.hash = '#/foundations/colors'; window.dispatchEvent(new HashChangeEvent('hashchange')); });
    expect(screen.queryByText('Not found')).toBeNull();
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Colors');
  });
});

describe('App top bar', () => {
  it('names palettes by display name, not id', () => {
    render(<App />);
    const skin = screen.getByRole('combobox', { name: 'Skin' });
    expect(skin).toHaveTextContent('Atelier · Établi (default)');
    expect(skin).toHaveTextContent('Atelier · Ardoise');
    expect(skin).not.toHaveTextContent('etabli');
  });
  it('with no accent saved, the accent picker shows the coral the skin wears', () => {
    render(<App />);
    const picker = document.querySelector<HTMLInputElement>('.site-tools input[type="color"]')!;
    expect(picker.value).toBe('#f27a63'); // Établi, dark
    fireEvent.change(screen.getByRole('combobox', { name: 'Skin' }), { target: { value: 'sable' } });
    expect(picker.value).toBe('#f08a52');
  });
});

describe('App runtime look', () => {
  it('switching palette + accent, then base, then no accent leaves no skin or glow inline', () => {
    render(<App />);
    const root = document.documentElement;
    fireEvent.change(screen.getByRole('combobox', { name: 'Skin' }), { target: { value: 'sable' } });
    fireEvent.change(screen.getByLabelText('Accent'), { target: { value: '#3366ff' } });
    expect(root.style.getPropertyValue('--at-pane')).not.toBe('');
    expect(root.style.getPropertyValue('--ds-glow')).not.toBe('');
    fireEvent.change(screen.getByRole('combobox', { name: 'Skin' }), { target: { value: 'base' } });
    expect(root.dataset.skin).toBe('base');
    expect(root.style.getPropertyValue('--at-pane')).toBe('');
    fireEvent.click(screen.getByRole('button', { name: 'Reset' }));
    expect(root.style.getPropertyValue('--at-pane')).toBe('');
    expect(root.style.getPropertyValue('--ds-glow')).toBe('');
    expect(root.style.getPropertyValue('--primary')).toBe('');
  });
  it('a garbage stored accent does not crash and paints nothing', () => {
    localStorage.setItem('ds.accent', 'javascript:alert(1)');
    render(<App />);
    expect(screen.getByRole('navigation', { name: 'Pages' })).toBeInTheDocument();
    expect(document.documentElement.style.getPropertyValue('--ds-glow')).toBe('');
  });
  it('a throwing localStorage does not crash the App', () => {
    vi.spyOn(Storage.prototype, 'getItem').mockImplementation(() => { throw new Error('denied'); });
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => { throw new Error('denied'); });
    vi.spyOn(Storage.prototype, 'removeItem').mockImplementation(() => { throw new Error('denied'); });
    render(<App />);
    fireEvent.click(screen.getByRole('button', { name: 'Switch to light theme' }));
    fireEvent.change(screen.getByLabelText('Accent'), { target: { value: '#3366ff' } });
    expect(document.documentElement.dataset.theme).toBe('light');
  });
});

describe('CodeTabs', () => {
  it('copies the active file', async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.assign(navigator, { clipboard: { writeText } });
    render(<CodeTabs files={['/src/core/primitives/Button.tsx']} />);
    await act(async () => { fireEvent.click(screen.getByRole('button', { name: 'Copy' })); });
    expect(writeText).toHaveBeenCalledTimes(1);
    expect(writeText.mock.calls[0]![0]).toContain('export function Button');
    expect(screen.getByRole('button', { name: 'Copied' })).toBeInTheDocument();
  });
  it('does not claim Copied when the clipboard is missing', async () => {
    Object.defineProperty(navigator, 'clipboard', { value: undefined, configurable: true });
    render(<CodeTabs files={['/src/core/primitives/Button.tsx']} />);
    await act(async () => { fireEvent.click(screen.getByRole('button', { name: 'Copy' })); });
    expect(screen.queryByRole('button', { name: 'Copied' })).toBeNull();
    expect(screen.getByRole('button', { name: 'Copy failed' })).toBeInTheDocument();
  });
  it('does not claim Copied when writeText rejects', async () => {
    const writeText = vi.fn().mockRejectedValue(new Error('denied'));
    Object.defineProperty(navigator, 'clipboard', { value: { writeText }, configurable: true });
    render(<CodeTabs files={['/src/core/primitives/Button.tsx']} />);
    await act(async () => { fireEvent.click(screen.getByRole('button', { name: 'Copy' })); });
    expect(writeText).toHaveBeenCalledTimes(1);
    expect(screen.queryByRole('button', { name: 'Copied' })).toBeNull();
  });
  it('goes back to the first tab when the files change', () => {
    const { rerender } = render(<CodeTabs files={['/src/core/primitives/Button.tsx', '/src/core/primitives/Button.css']} />);
    fireEvent.click(screen.getByRole('tab', { name: 'Button.css' }));
    expect(screen.getByRole('tab', { name: 'Button.css' })).toHaveAttribute('aria-selected', 'true');
    rerender(<CodeTabs files={['/src/core/primitives/Badge.tsx', '/src/core/primitives/Badge.css']} />);
    expect(screen.getByRole('tab', { name: 'Badge.tsx' })).toHaveAttribute('aria-selected', 'true');
    expect(screen.getByText(/export function Badge/)).toBeInTheDocument();
  });
});

describe('import graph', () => {
  it('pages never import the registry (no cycle)', async () => {
    const { readdirSync, readFileSync, statSync } = await import('node:fs');
    const { join } = await import('node:path');
    const walk = (d: string): string[] => readdirSync(d).flatMap((e) => { const p = join(d, e); return statSync(p).isDirectory() ? walk(p) : [p]; });
    const files = [...walk(join(__dirname, '../site/pages')), join(__dirname, '../site/CodeTabs.tsx')];
    for (const f of files) expect(readFileSync(f, 'utf8'), f).not.toMatch(/from ['"][./]*registry['"]/);
  });
});
