import { Button } from '../../../src/core/primitives/Button';
import { Kbd } from '../../../src/core/primitives/Kbd';
import { PropsTable } from '../../PropsTable';
import { ComponentPage, Example } from '../../doc';
import type { PageProps } from '../../page';

export function KbdPage(p: PageProps) {
  return (
    <ComponentPage {...p}
      lead="A keyboard key or shortcut, in Geist Mono."
      when={['Next to an action to teach its shortcut.', <><code>accent</code> for the key that does the expected thing.</>, 'Inside a Button, a Kbd takes the button’s ink.']}
      props={<PropsTable rows={[
        { name: 'accent', type: 'boolean', description: 'Filled with the primary hover colour.' },
        { name: 'children', type: 'ReactNode', description: 'The key label.' }
      ]} />}>
      <Example title="Keys"><Kbd>⌘</Kbd><Kbd>K</Kbd><Kbd>Esc</Kbd><Kbd>Ctrl Shift P</Kbd><Kbd accent>⏎</Kbd></Example>
      <Example title="In buttons"><Button variant="primary">Approve <Kbd>⏎</Kbd></Button><Button>Deny <Kbd>Esc</Kbd></Button></Example>
    </ComponentPage>
  );
}
