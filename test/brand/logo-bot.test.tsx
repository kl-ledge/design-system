import { describe, it, expect, vi } from 'vitest';
import { render } from '@testing-library/react';
import { LogoBot } from '../../src/brand/LogoBot';

const base = { tool: 'claude' as const, state: 'working' as const, size: 32, theme: 'dark' as const, seed: 'logo-a' };

describe('LogoBot', () => {
  it('wears the brand material by default and draws a distinct shell per tool', () => {
    const shells = (['claude', 'codex', 'cursor', 'omp'] as const).map(tool => {
      const { container, unmount } = render(<LogoBot {...base} tool={tool} />);
      const svg = container.querySelector('svg.ds-logo-bot')!;
      expect(svg).toHaveAttribute('data-branded', 'true');
      expect(svg).toHaveAttribute('data-material', 'signal');
      const d = svg.querySelector('.ds-shell')!.getAttribute('d')!;
      unmount();
      return d;
    });
    expect(new Set(shells).size).toBe(4);
  });

  it('follows the theme and can drop the brand tint', () => {
    const { container } = render(<LogoBot {...base} theme="light" branded={false} />);
    const svg = container.querySelector('svg')!;
    expect(svg).toHaveAttribute('data-material', 'pebble');
    expect(svg).toHaveAttribute('data-branded', 'false');
  });

  it('runs no animation under reduced motion: data-reduced on, the working hop off', () => {
    const { container, rerender } = render(<LogoBot {...base} reducedMotion />);
    const svg = container.querySelector('svg')!;
    expect(svg).toHaveAttribute('data-reduced', 'true');
    expect(svg).toHaveAttribute('data-hop', 'false');
    rerender(<LogoBot {...base} />);
    expect(svg).toHaveAttribute('data-reduced', 'false');
    expect(svg).toHaveAttribute('data-hop', 'true');
  });

  it('follows the OS preference, which the prop cannot override', () => {
    vi.stubGlobal('matchMedia', (q: string) => ({ media: q, matches: true, addEventListener() {}, removeEventListener() {} }));
    try {
      const { container, rerender } = render(<LogoBot {...base} />);
      const svg = container.querySelector('svg')!;
      expect(svg).toHaveAttribute('data-reduced', 'true');
      rerender(<LogoBot {...base} reducedMotion={false} />);
      expect(svg).toHaveAttribute('data-reduced', 'true');
      expect(svg).toHaveAttribute('data-hop', 'false');
    } finally { vi.unstubAllGlobals(); }
  });

  it('marks read-only and done bots without a halo', () => {
    const { container, rerender } = render(<LogoBot {...base} readOnly />);
    const svg = container.querySelector('svg')!;
    expect(svg).toHaveAttribute('data-readonly', 'true');
    expect(svg).toHaveAttribute('data-halo', 'false');
    rerender(<LogoBot {...base} state="done" />);
    expect(svg).toHaveAttribute('data-halo', 'false');
  });
});
