import { useEffect, useRef, useState } from 'react';
import { accentTokens, applyAccent, loadAccent, type AccentTokens } from '../../src/core/accent';
import { Button } from '../../src/core/primitives/Button';
import { Kbd } from '../../src/core/primitives/Kbd';
import { CodeBlock, CodeTabs } from '../CodeTabs';
import { Section, useTheme } from '../doc';
import type { PageProps } from '../page';
import { currentCoral } from '../theme';

const ROWS: { key: keyof AccentTokens; css: string; use: string }[] = [
  { key: 'primary', css: '--primary', use: 'primary buttons, the coral' },
  { key: 'primaryHover', css: '--primary-hover', use: 'their hover' },
  { key: 'primaryForeground', css: '--primary-foreground', use: 'text on primary, picked for contrast' },
  { key: 'sidebarPrimary', css: '--sidebar-primary, --ide-tab-front', use: 'the sidebar coral, the line under the tab in front' },
  { key: 'residentGlow', css: '--ds-glow', use: 'the resident mascot halo' },
  { key: 'residentGlowSoft', css: '--ds-glow-soft', use: 'its soft halo' },
  { key: 'residentEye', css: '--ds-eye', use: 'its antenna light' }
];

const SNIPPET = `import { applyAccent, loadAccent, saveAccent } from './core/accent';

saveAccent('#3366ff');                       // stored under 'ds.accent'; null or garbage removes it
applyAccent(loadAccent(), 'dark');           // paints the tokens inline on <html>
applyAccent('#3366ff', 'light', panelEl);    // or on one element only`;

export function Accent({ title, sources }: PageProps) {
  const theme = useTheme();
  const [hex, setHex] = useState(() => loadAccent() ?? currentCoral());
  const preview = useRef<HTMLDivElement>(null);
  useEffect(() => { if (preview.current) applyAccent(hex, theme, preview.current); }, [hex, theme]);
  const light = accentTokens(hex, 'light');
  const dark = accentTokens(hex, 'dark');

  return (
    <>
      <h1>{title}</h1>
      <p className="site-lead">
        One colour, chosen by the person, tints the chrome: primary buttons, the sidebar coral, the tab line and the resident&apos;s glow.
        Danger, success, warning and info never follow it. The top bar&apos;s Accent sets it for the whole site; this page tries one
        without saving it.
      </p>

      <Section title="Try a colour">
        <div className="site-filter">
          <label className="site-field">
            <span>Accent</span>
            <input type="color" value={hex} onChange={(e) => setHex(e.target.value)} aria-label="Accent to try" />
          </label>
          <code className="mono">{hex}</code>
          <Button size="sm" variant="ghost" onClick={() => setHex(currentCoral())}>Current coral</Button>
        </div>
        <div ref={preview} className="site-stage">
          <Button variant="primary">Approve <Kbd>⏎</Kbd></Button>
          <Button variant="outline">Deny</Button>
          <span className="site-tabline">Tab in front</span>
          <Kbd accent>⌘K</Kbd>
        </div>
      </Section>

      <Section title="Derived tokens" lead="accentTokens(hex, theme): the same colour, adjusted per theme.">
        <table className="site-table">
          <thead><tr><th>Token</th><th>Light</th><th>Dark</th><th>Use</th></tr></thead>
          <tbody>
            {ROWS.map((r) => (
              <tr key={r.key}>
                <td className="mono">{r.css}</td>
                <td><span className="site-dot" style={{ background: light[r.key] }} /> <span className="mono">{light[r.key]}</span></td>
                <td><span className="site-dot" style={{ background: dark[r.key] }} /> <span className="mono">{dark[r.key]}</span></td>
                <td className="site-muted">{r.use}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Section>

      <Section title="Use" lead="With an Atelier palette, call applyAccent before applySkin (see Getting started for the order).">
        <CodeBlock code={SNIPPET} lang="ts" />
      </Section>
      <Section title="Source"><CodeTabs files={sources} /></Section>
    </>
  );
}
