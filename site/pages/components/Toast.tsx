import { useState } from 'react';
import { Toast, type ToastMark } from '../../../src/core/patterns/Toast';
import { Button } from '../../../src/core/primitives/Button';
import { PropsTable } from '../../PropsTable';
import { ComponentPage, Example } from '../../doc';
import type { PageProps } from '../../page';

const MARKS: { mark: ToastMark; message: string }[] = [
  { mark: 'ok', message: 'Branch pushed' }, { mark: 'warn', message: 'The daemon restarted' },
  { mark: 'bad', message: 'Could not reach the relay' }, { mark: 'info', message: 'Link copied' }
];

export function ToastPage(p: PageProps) {
  const [live, setLive] = useState<number | null>(null);
  const [undone, setUndone] = useState(false);
  return (
    <ComponentPage {...p}
      lead="A transient status message. Its timer pauses on hover and while focus is inside; with an action, a line along the bottom shows the time left."
      when={['Confirming something that just happened, or offering Undo.', 'Not for errors that need a decision: use a Modal or a DecisionCard.', 'You place and stack toasts yourself; the component is one toast.']}
      props={<PropsTable rows={[
        { name: 'message', type: 'string', description: 'The text.' },
        { name: 'mark', type: "'ok' | 'warn' | 'bad' | 'info'", description: 'Glyph before the message.' },
        { name: 'action', type: '{ label: string; onAction: () => void }', description: 'One action button, and the time line.' },
        { name: 'onClose', type: '() => void', description: 'Called when the time runs out.' },
        { name: 'duration', type: 'number', default: '5000', description: 'Milliseconds before onClose; 0 keeps it.' }
      ]} />}>
      <Example title="Marks (duration 0)" column stage={false}>
        {MARKS.map((m) => <Toast key={m.mark} mark={m.mark} message={m.message} onClose={() => {}} duration={0} />)}
      </Example>
      <Example title="With an action" column note="Hover the toast or Tab to its action to pause its timer.">
        <Button onClick={() => { setUndone(false); setLive((n) => (n ?? 0) + 1); }}>Archive a session</Button>
        {live !== null && <Toast key={live} mark="ok" message={undone ? 'Restored' : 'Session archived'} action={undone ? undefined : { label: 'Undo', onAction: () => setUndone(true) }} onClose={() => setLive(null)} duration={6000} />}
      </Example>
    </ComponentPage>
  );
}
