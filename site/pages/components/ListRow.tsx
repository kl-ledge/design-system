import { useState } from 'react';
import { ListRow } from '../../../src/core/patterns/ListRow';
import { Badge } from '../../../src/core/primitives/Badge';
import { ICONS, Icon } from '../../../src/core/primitives/Icon';
import { PropsTable } from '../../PropsTable';
import { ComponentPage, Example } from '../../doc';
import type { PageProps } from '../../page';

const ROWS = [
  { id: 'a', title: 'Fix the notch fade', meta: '2 min', badge: <Badge tone="info">Working</Badge> },
  { id: 'b', title: 'Review the login form', meta: '12 min', badge: <Badge tone="warning">Question</Badge> },
  { id: 'c', title: 'Release v0.60.0', meta: '1 h', badge: <Badge tone="success">Done</Badge> }
];

export function ListRowPage(p: PageProps) {
  const [sel, setSel] = useState('b');
  return (
    <ComponentPage {...p}
      lead="One line of a list: leading, title, meta, trailing. A button when it can be selected, a plain div otherwise."
      when={['Lists of sessions, files or results.', <>The row one is on gets <code>selected</code>: raised and semi-bold, never coral.</>, 'Long titles ellipse; meta and trailing keep their width.']}
      props={<PropsTable rows={[
        { name: 'title', type: 'ReactNode', description: 'The main text.' },
        { name: 'leading', type: 'ReactNode', description: 'Before the title (an icon, a bot).' },
        { name: 'meta', type: 'ReactNode', description: 'Muted text after the title.' },
        { name: 'trailing', type: 'ReactNode', description: 'At the end (a badge, buttons).' },
        { name: 'selected', type: 'boolean', default: 'false', description: 'aria-current="true" and the raised look.' },
        { name: 'onSelect', type: '() => void', description: 'Makes the row a button.' }
      ]} />}>
      <Example title="Selectable" column>
        <div className="site-list-box">
          {ROWS.map((r) => <ListRow key={r.id} leading={<Icon {...ICONS.branch} />} title={r.title} meta={r.meta} trailing={r.badge} selected={sel === r.id} onSelect={() => setSel(r.id)} />)}
        </div>
      </Example>
      <Example title="Static, long title" column>
        <div className="site-list-box" style={{ maxWidth: 360 }}>
          <ListRow leading={<Icon {...ICONS.folder} />} title="src/features/settings/preferences/notifications-panel.tsx" meta="file" />
          <ListRow title="No leading, no trailing" />
        </div>
      </Example>
    </ComponentPage>
  );
}
