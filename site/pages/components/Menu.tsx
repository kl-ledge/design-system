import { useState } from 'react';
import { Menu, type MenuItemSpec } from '../../../src/core/patterns/Menu';
import { Button } from '../../../src/core/primitives/Button';
import { ICONS, Icon } from '../../../src/core/primitives/Icon';
import { PropsTable } from '../../PropsTable';
import { ComponentPage, Example } from '../../doc';
import type { PageProps } from '../../page';

const ITEMS: MenuItemSpec[] = [
  { id: 'open', label: 'Open in terminal', icon: ICONS.external },
  { id: 'rename', label: 'Rename', icon: ICONS.text },
  { id: 'archive', label: 'Archive', icon: ICONS.listRemove, disabled: true },
  { id: 'delete', label: 'Delete', icon: ICONS.close, danger: true }
];

export function MenuPage(p: PageProps) {
  const [last, setLast] = useState<string | null>(null);
  return (
    <ComponentPage {...p}
      lead="A popup menu under a trigger you render. Arrows, Home and End move between enabled items, Enter selects, Escape closes and returns focus."
      when={['A few actions on one thing (a session, a file).', <><code>danger</code> for destructive items, <code>disabled</code> for unavailable ones.</>, <>A <code>footer</code> explains the choice without being one.</>]}
      props={<PropsTable rows={[
        { name: 'trigger', type: '(props: MenuTriggerProps) => ReactNode', description: 'Render the button and spread the props (ref, onClick, aria-expanded, aria-haspopup).' },
        { name: 'items', type: 'ReadonlyArray<{ id; label; icon?; danger?; disabled? }>', description: 'The menu items.' },
        { name: 'onSelect', type: '(id: string) => void', description: 'Called with the chosen id, after the menu closes.' },
        { name: 'footer', type: 'ReactNode', description: 'A note under the items, outside role="menu".' }
      ]} />}>
      <Example title="Icon trigger" note={last ? `Selected: ${last}` : 'Open the menu and pick an item.'}>
        <div className="site-menu-room">
          <Menu items={ITEMS} onSelect={setLast} trigger={(t) => <Button {...t} size="icon" variant="ghost" aria-label="Session actions"><Icon {...ICONS.gear} /></Button>} />
          <Menu items={ITEMS.slice(0, 2)} onSelect={setLast} footer="Changes apply to this session only."
            trigger={(t) => <Button {...t}>With a footer <Icon {...ICONS.chevronRight} /></Button>} />
        </div>
      </Example>
    </ComponentPage>
  );
}
