import { PALETTES, DEFAULT_PALETTE } from '../../src/core/skin';
import { CodeTabs } from '../CodeTabs';
import { Section, rootVar, useRootVersion } from '../doc';
import type { PageProps } from '../page';

interface Token { name: string; note?: string }
const t = (name: string, note?: string): Token => ({ name, note });

const LADDER: Token[] = [
  t('--at-bench', 'the floor panes sit on'), t('--at-side', 'side panes'), t('--at-pane', 'the main pane, the base colour'),
  t('--at-well', 'sunken areas, terminals'), t('--at-card', 'cards and popovers'), t('--at-raise', 'raised: hover, the row one is on'),
  t('--at-field', 'inputs'), t('--at-ink', 'text'), t('--at-ink2', 'secondary text'),
  t('--at-line', 'hairlines'), t('--at-line2', 'input borders'), t('--at-line3', 'the focused group'),
  t('--at-coral', 'brand, and "your turn"'), t('--at-coral-ink', 'text on coral'), t('--at-warning-ink', 'text on an amber pill')
];

const GROUPS: { title: string; lead: string; tokens: Token[] }[] = [
  {
    title: 'Surface', lead: 'Backgrounds, text and lines, shadcn-style names fed by the ladder.',
    tokens: ['--background', '--foreground', '--card', '--card-foreground', '--popover', '--popover-foreground', '--secondary', '--secondary-foreground',
      '--muted', '--muted-foreground', '--accent', '--accent-foreground', '--border', '--input', '--ring', '--well', '--notch', '--edge-hot'].map((n) => t(n))
  },
  {
    title: 'Brand', lead: 'The coral and what follows the accent; destructive and task stay fixed.',
    tokens: [t('--primary'), t('--primary-foreground'), t('--primary-hover'), t('--ide-tab-front', 'the line under the tab in front'),
      t('--destructive'), t('--destructive-foreground'), t('--task', 'a task handed between agents'), t('--close-hover', 'window close on hover'), t('--close-fg')]
  },
  {
    title: 'Status', lead: 'State colours. Neither the skin nor the accent touches them.',
    tokens: ['--success', '--warning', '--info', '--danger-text', '--status-success-soft', '--status-warning-soft', '--status-info-soft', '--status-danger-soft'].map((n) => t(n))
  },
  {
    title: 'Sidebar', lead: 'The navigation pane.',
    tokens: ['--sidebar', '--sidebar-foreground', '--sidebar-primary', '--sidebar-primary-foreground', '--sidebar-accent', '--sidebar-accent-foreground', '--sidebar-border', '--sidebar-ring'].map((n) => t(n))
  },
  {
    title: 'Terminal', lead: 'An embedded terminal: background, text and cursor from the ladder, then sixteen ANSI colours.',
    tokens: ['--term-bg', '--term-fg', '--term-cursor', '--term-selection', ...Array.from({ length: 16 }, (_, i) => `--term-ansi-${i}`)].map((n) => t(n))
  }
];

function Swatch({ token }: { token: Token }) {
  const value = rootVar(token.name);
  return (
    <div className="site-swatch">
      <span className="site-swatch-chip" style={{ background: `var(${token.name})` }} />
      <span className="site-swatch-text">
        <code className="mono">{token.name}</code>
        <span className="site-swatch-value mono">{value || 'unset'}</span>
        {token.note && <span className="site-swatch-note">{token.note}</span>}
      </span>
    </div>
  );
}

function Swatches({ tokens }: { tokens: Token[] }) {
  return <div className="site-swatches">{tokens.map((tk) => <Swatch key={tk.name} token={tk} />)}</div>;
}

export function Colors({ title, sources }: PageProps) {
  useRootVersion();
  const skin = document.documentElement.dataset.skin === 'base' ? 'Base' : 'Atelier';
  return (
    <>
      <h1>{title}</h1>
      <p className="site-lead">
        Every value below is read live from the page, so it follows the theme, the skin and the accent chosen in the top bar.
        Now showing <strong>{skin}</strong>, {document.documentElement.dataset.theme === 'light' ? 'light' : 'dark'}.
      </p>

      <Section title="The Atelier ladder" lead="One base colour per theme, surfaces stepped in OKLCH lightness, and one coral. Components draw from these.">
        <div className="site-ladder" aria-hidden="true">
          {['--at-bench', '--at-side', '--at-pane', '--at-well', '--at-card', '--at-raise'].map((n) => (
            <span key={n} style={{ background: `var(${n})` }}><code className="mono">{n.replace('--at-', '')}</code></span>
          ))}
        </div>
        <Swatches tokens={LADDER} />
      </Section>

      <Section title="Palettes" lead={<>Seven palettes, each a base and a coral per theme. {DEFAULT_PALETTE.id} is baked into tokens.css; the others are painted at runtime with <code>applySkin</code>. Pick one with Skin in the top bar.</>}>
        <table className="site-table">
          <thead><tr><th>Palette</th><th>Dark base</th><th>Dark coral</th><th>Light base</th><th>Light coral</th></tr></thead>
          <tbody>
            {PALETTES.map((p) => (
              <tr key={p.id}>
                <td className="mono">{p.id}{p.id === DEFAULT_PALETTE.id ? ' (default)' : ''}</td>
                {[p.dark.base, p.dark.coral, p.light.base, p.light.coral].map((c, i) => (
                  <td key={i}><span className="site-dot" style={{ background: c }} /> <span className="mono">{c}</span></td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </Section>

      {GROUPS.map((g) => (
        <Section key={g.title} title={g.title} lead={g.lead}><Swatches tokens={g.tokens} /></Section>
      ))}

      <Section title="Source"><CodeTabs files={sources} /></Section>
    </>
  );
}
