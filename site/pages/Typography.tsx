import { CodeTabs } from '../CodeTabs';
import { Section, rootVar, useRootVersion } from '../doc';
import type { PageProps } from '../page';

const SIZES: { name: string; use: string }[] = [
  { name: '--text-xs', use: 'eyebrows, chips, keys, counts' },
  { name: '--text-sm', use: 'meta, hints, badges' },
  { name: '--text-base', use: 'controls, menus, dense UI' },
  { name: '--text-md', use: 'body text (the body default)' },
  { name: '--text-lg', use: 'dialog titles' },
  { name: '--text-xl', use: 'page titles' }
];
const WEIGHTS = [{ w: 400, use: 'body' }, { w: 500, use: 'controls, labels' }, { w: 600, use: 'titles, the row one is on' }];

export function Typography({ title, sources }: PageProps) {
  useRootVersion();
  return (
    <>
      <h1>{title}</h1>
      <p className="site-lead">Geist for text, Geist Mono for code, paths and keys. Sizes are small and dense, as in a desktop tool.</p>

      <Section title="Families">
        <div className="site-type-family">
          <p style={{ fontFamily: "'Geist', system-ui, sans-serif", fontSize: 'var(--text-xl)', margin: 0 }}>Geist — The agent is waiting for you.</p>
          <code className="mono">font-family: 'Geist', system-ui, sans-serif</code>
        </div>
        <div className="site-type-family">
          <p className="mono" style={{ fontSize: 'var(--text-xl)', margin: 0 }}>Geist Mono — feat/notch-activity</p>
          <code className="mono">.mono {'{'} font-family: 'Geist Mono', ui-monospace, monospace {'}'}</code>
        </div>
      </Section>

      <Section title="Size scale" lead={<>Line height: <code>--leading-md</code> ({rootVar('--leading-md') || 'unset'}) on the body.</>}>
        <table className="site-table">
          <thead><tr><th>Token</th><th>Value</th><th>Sample</th><th>Use</th></tr></thead>
          <tbody>
            {SIZES.map((s) => (
              <tr key={s.name}>
                <td className="mono">{s.name}</td>
                <td className="mono">{rootVar(s.name) || 'unset'}</td>
                <td style={{ fontSize: `var(${s.name})` }}>Approve the change</td>
                <td className="site-muted">{s.use}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Section>

      <Section title="Weights">
        <table className="site-table">
          <tbody>
            {WEIGHTS.map((w) => (
              <tr key={w.w}><td className="mono">{w.w}</td><td style={{ fontWeight: w.w, fontSize: 'var(--text-lg)' }}>Session title</td><td className="site-muted">{w.use}</td></tr>
            ))}
          </tbody>
        </table>
      </Section>

      <Section title="Source"><CodeTabs files={sources} /></Section>
    </>
  );
}
