import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { LedgeMark } from '../../src/brand/LedgeMark';
import { ProviderLogo, PROVIDER_TITLES, providerOf } from '../../src/brand/ProviderLogo';
import { HARNESS_PROVIDER, PROVIDER_MARKS } from '../../src/brand/providers';

describe('LedgeMark', () => {
  it('draws the 16 grid below 24 px and the 64 grid from 24 px', () => {
    const small = render(<LedgeMark />).container.querySelector('svg')!;
    expect(small).toHaveAttribute('viewBox', '0 0 16 16');
    expect(small).toHaveAttribute('width', '16');
    const big = render(<LedgeMark size={24} />).container.querySelector('svg')!;
    expect(big).toHaveAttribute('viewBox', '0 0 64 64');
    expect(big).toHaveAttribute('aria-hidden', 'true');
  });
});

describe('ProviderLogo', () => {
  it('maps each tool to its provider', () => {
    expect([providerOf('claude'), providerOf('codex'), providerOf('cursor'), providerOf('omp')]).toEqual(['anthropic', 'openai', 'cursor', 'omp']);
    expect(HARNESS_PROVIDER).toEqual({ claude: 'anthropic', codex: 'openai', cursor: 'cursor' });
  });

  it('titles the logo with the provider name', () => {
    const { container } = render(<ProviderLogo provider="openai" size={20} />);
    expect(container.querySelector('.ds-logo')).toHaveAttribute('title', PROVIDER_TITLES.openai);
    expect(screen.getByRole('img', { name: PROVIDER_TITLES.openai })).toBe(container.querySelector('.ds-logo'));
    expect(container.querySelector('svg')).toHaveAttribute('width', '20');
    expect(container.querySelector('svg')).toHaveAttribute('fill', 'currentColor');
  });

  it('keeps Anthropic in its own orange', () => {
    const { container } = render(<ProviderLogo provider="anthropic" />);
    expect(container.querySelector('path')).toHaveAttribute('fill', PROVIDER_MARKS.anthropic.fill);
  });

  it('gives each omp logo its own gradient id', () => {
    const { container } = render(<><ProviderLogo provider="omp" /><ProviderLogo provider="omp" /></>);
    const ids = [...container.querySelectorAll('linearGradient')].map(g => g.id);
    expect(new Set(ids).size).toBe(2);
    container.querySelectorAll('path').forEach((p, i) => expect(p.getAttribute('fill')).toBe(`url(#${ids[i]})`));
  });
});
