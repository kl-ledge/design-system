import { CodeTabs } from '../CodeTabs';
import { Section, rootVar, useRootVersion } from '../doc';
import type { PageProps } from '../page';

const SPACE = ['--space-1', '--space-2', '--space-3', '--space-4', '--space-5', '--space-6', '--space-8'];
const CONTROLS = [{ name: '--control-xs', use: 'menu rows, small icon buttons' }, { name: '--control-sm', use: 'sm buttons, sidebar rows' }, { name: '--control-md', use: 'md buttons, inputs' }];
const RADII = [
  { name: '--radius-sm', use: 'buttons, chips, rows' }, { name: '--radius-seg', use: 'segmented frames (Tabs, Segmented)' },
  { name: '--radius-md', use: 'palette items' }, { name: '--radius-lg', use: 'cards, panes, toasts' }, { name: '--radius-xl', use: 'dialogs, menus (minus 2 px)' }
];

export function Spacing({ title, sources }: PageProps) {
  useRootVersion();
  return (
    <>
      <h1>{title}</h1>
      <p className="site-lead">A 4 px grid, three control heights and five radii. Radii change with the skin: Atelier rounds more than Base.</p>

      <Section title="Spacing">
        <div className="site-scale">
          {SPACE.map((n) => (
            <div key={n} className="site-scale-row">
              <code className="mono">{n}</code><span className="mono site-muted">{rootVar(n) || 'unset'}</span>
              <span className="site-bar" style={{ width: `var(${n})` }} />
            </div>
          ))}
        </div>
      </Section>

      <Section title="Control heights">
        <div className="site-scale">
          {CONTROLS.map((c) => (
            <div key={c.name} className="site-scale-row">
              <code className="mono">{c.name}</code><span className="mono site-muted">{rootVar(c.name) || 'unset'}</span>
              <span className="site-control" style={{ height: `var(${c.name})` }}>{c.use}</span>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Radii" lead={<>And <code>--at-gap</code> ({rootVar('--at-gap') || 'unset'}), the gap between Atelier panes.</>}>
        <div className="site-radii">
          {RADII.map((r) => (
            <div key={r.name} className="site-radius">
              <span className="site-radius-box" style={{ borderRadius: `var(${r.name})` }} />
              <code className="mono">{r.name}</code>
              <span className="mono site-muted">{rootVar(r.name) || 'unset'}</span>
              <span className="site-muted">{r.use}</span>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Source"><CodeTabs files={sources} /></Section>
    </>
  );
}
