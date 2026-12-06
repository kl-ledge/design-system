import { useState } from 'react';
import { CommandPalette, type CommandItem } from '../../../src/core/patterns/CommandPalette';
import { Button } from '../../../src/core/primitives/Button';
import { Kbd } from '../../../src/core/primitives/Kbd';
import { PropsTable } from '../../PropsTable';
import { ComponentPage, Example } from '../../doc';
import type { PageProps } from '../../page';

const ITEMS: CommandItem[] = [
  { id: 'new', label: 'New session', hint: 'Ctrl N', group: 'Sessions' },
  { id: 'resume', label: 'Resume last session', group: 'Sessions' },
  { id: 'archive', label: 'Archive session', group: 'Sessions' },
  { id: 'theme', label: 'Toggle theme', hint: 'Ctrl Shift L', group: 'View' },
  { id: 'sidebar', label: 'Toggle sidebar', hint: 'Ctrl B', group: 'View' },
  { id: 'settings', label: 'Open settings', hint: 'Ctrl ,', group: 'App' }
];

export function CommandPalettePage(p: PageProps) {
  const [open, setOpen] = useState(false);
  const [ran, setRan] = useState<string | null>(null);
  return (
    <ComponentPage {...p}
      lead="A search-and-run palette. Typing filters the labels, arrows move, Enter runs and closes, Escape closes."
      when={['Keyboard access to every command of an app.', <>Group items with <code>group</code>; give items with a shortcut a <code>hint</code>.</>, 'You bind the shortcut that opens it.']}
      props={<PropsTable rows={[
        { name: 'open', type: 'boolean', description: 'Rendered only when true; opening resets the query.' },
        { name: 'onClose', type: '() => void', description: 'Escape, backdrop click, or after a run.' },
        { name: 'items', type: 'ReadonlyArray<{ id; label; hint?; group? }>', description: 'Commands; consecutive items of one group share a heading.' },
        { name: 'onRun', type: '(id: string) => void', description: 'Called with the chosen id.' },
        { name: 'placeholder', type: 'string', default: "'Search…'", description: 'Search field placeholder.' },
        { name: 'emptyLabel', type: 'string', default: "'No results'", description: 'Shown when nothing matches (outside the listbox).' },
        { name: 'label', type: 'string', default: "'Command palette'", description: 'Accessible name of the dialog.' },
        { name: 'inputLabel', type: 'string', default: "'Search commands'", description: 'Accessible name of the search field.' }
      ]} />}>
      <Example title="Open the palette" note={ran ? `Ran: ${ran}` : undefined}>
        <Button onClick={() => setOpen(true)}>Command palette <Kbd>Ctrl K</Kbd></Button>
      </Example>
      <CommandPalette open={open} onClose={() => setOpen(false)} items={ITEMS} onRun={setRan} placeholder="Type a command…" />
    </ComponentPage>
  );
}
