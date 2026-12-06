import { useState } from 'react';
import { ICONS, Icon } from '../../src/core/primitives/Icon';
import { Input } from '../../src/core/primitives/Input';
import { PropsTable } from '../PropsTable';
import { CodeTabs } from '../CodeTabs';
import { copyText } from '../clipboard';
import { Section } from '../doc';
import type { PageProps } from '../page';

type Name = keyof typeof ICONS;
const NAMES = Object.keys(ICONS) as Name[];
const snippet = (n: Name) => `<Icon {...ICONS.${n}} />`;

export function Icons({ title, sources }: PageProps) {
  const [query, setQuery] = useState('');
  const [copied, setCopied] = useState<{ name: Name; ok: boolean } | null>(null);
  const q = query.trim().toLowerCase();
  const shown = q ? NAMES.filter((n) => n.toLowerCase().includes(q)) : NAMES;
  const copy = async (n: Name) => setCopied({ name: n, ok: await copyText(snippet(n)) });

  return (
    <>
      <h1>{title}</h1>
      <p className="site-lead">
        Line icons on a 24 px grid, 1.5 stroke, in <code>currentColor</code>. They are decorative: the button around an icon
        carries its accessible name. Click an icon to copy its JSX.
      </p>

      <Section title="Glyphs">
        <div className="site-filter">
          <Input type="search" placeholder="Filter icons" aria-label="Filter icons" value={query} onChange={(e) => setQuery(e.target.value)} />
          <span className="site-muted" role="status">
            {copied ? (copied.ok ? `Copied ${snippet(copied.name)}` : 'Copy failed: the clipboard is not available') : `${shown.length} of ${NAMES.length}`}
          </span>
        </div>
        <div className="site-icons">
          {shown.map((n) => (
            <button key={n} type="button" className="site-icon" onClick={() => copy(n)} title={snippet(n)}>
              <Icon {...ICONS[n]} size={20} />
              <span className="mono">{n}</span>
            </button>
          ))}
          {shown.length === 0 && <p className="site-muted">No icon matches "{query}".</p>}
        </div>
      </Section>

      <Section title="Sizes">
        <div className="site-stage">{[12, 14, 16, 20, 24].map((s) => <span key={s} className="site-icon-size"><Icon {...ICONS.gear} size={s} /><span className="mono site-muted">{s}</span></span>)}</div>
      </Section>

      <Section title="Props">
        <PropsTable rows={[
          { name: 'd', type: 'readonly string[]', description: 'Stroked path data (24 px grid). Spread an ICONS entry.' },
          { name: 'fill', type: 'readonly string[]', description: 'Paths filled with currentColor (the dnd quarter, the die pips).' },
          { name: 'size', type: 'number', default: '16', description: 'Width and height in px.' }
        ]} />
      </Section>

      <Section title="Source" lead="Icon and ICONS live in one file. Copy the glyphs you need, or the whole set.">
        <CodeTabs files={sources} />
      </Section>
    </>
  );
}
