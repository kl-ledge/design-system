import { useState } from 'react';
import { Modal } from '../../../src/core/patterns/Modal';
import { Button } from '../../../src/core/primitives/Button';
import { ICONS } from '../../../src/core/primitives/Icon';
import { Input } from '../../../src/core/primitives/Input';
import { PropsTable } from '../../PropsTable';
import { ComponentPage, Example } from '../../doc';
import type { PageProps } from '../../page';

export function ModalPage(p: PageProps) {
  const [open, setOpen] = useState<'plain' | 'form' | null>(null);
  const close = () => setOpen(null);
  return (
    <ComponentPage {...p}
      lead="A dialog in a portal on document.body. Focus moves in and stays inside, Escape or a click on the backdrop closes, focus returns to the opener."
      when={['A task that needs the person’s full attention: a form, a confirmation.', 'Not for a passing message: use a Toast.']}
      copy={<>Copy these files next to each other. Modal also needs <code>react-dom</code> (createPortal).</>}
      props={<PropsTable rows={[
        { name: 'open', type: 'boolean', description: 'Rendered only when true.' },
        { name: 'title', type: 'string', description: 'Dialog title (aria-labelledby).' },
        { name: 'onClose', type: '() => void', description: 'Escape, backdrop click or the close button.' },
        { name: 'children', type: 'ReactNode', description: 'The body.' },
        { name: 'footer', type: 'ReactNode', description: 'Right-aligned actions.' },
        { name: 'closeLabel', type: 'string', default: "'Close'", description: 'aria-label of the close button.' },
        { name: 'icon', type: 'readonly string[]', description: 'Line icon before the title (an ICONS entry’s d).' }
      ]} />}>
      <Example title="Open a dialog">
        <Button onClick={() => setOpen('plain')}>Simple dialog</Button>
        <Button variant="primary" onClick={() => setOpen('form')}>Dialog with a form</Button>
      </Example>
      <Modal open={open === 'plain'} title="About this session" onClose={close}>
        Started 12 minutes ago on feat/notch-activity, in ~/ledge.
      </Modal>
      <Modal open={open === 'form'} title="New session" icon={ICONS.rocket.d} onClose={close}
        footer={<><Button onClick={close}>Cancel</Button><Button variant="primary" onClick={close}>Start</Button></>}>
        <label className="site-form-row"><span>Folder</span><Input defaultValue="~/projects/ledge" /></label>
      </Modal>
    </ComponentPage>
  );
}
