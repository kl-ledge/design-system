import { useState } from 'react';
import { Switch } from '../../../src/core/primitives/Switch';
import { PropsTable } from '../../PropsTable';
import { ComponentPage, Example } from '../../doc';
import type { PageProps } from '../../page';

export function SwitchPage(p: PageProps) {
  const [on, setOn] = useState(true);
  const [off, setOff] = useState(false);
  return (
    <ComponentPage {...p}
      lead={<>An on/off setting that applies at once: a button with <code>role=&quot;switch&quot;</code>.</>}
      when={['A setting that takes effect immediately (no Save).', 'Not for a choice among more than two options: use Segmented.']}
      props={<PropsTable rows={[
        { name: 'checked', type: 'boolean', description: 'Controlled state.' },
        { name: 'onChange', type: '(v: boolean) => void', description: 'Called with the next state.' },
        { name: 'label', type: 'string', description: 'Accessible name (aria-label).' },
        { name: 'disabled', type: 'boolean', description: 'Greyed and inert.' }
      ]} />}>
      <Example title="Interactive">
        <Switch label="Notifications" checked={on} onChange={setOn} />
        <Switch label="Do not disturb" checked={off} onChange={setOff} />
      </Example>
      <Example title="Disabled">
        <Switch label="Locked on" checked onChange={() => {}} disabled />
        <Switch label="Locked off" checked={false} onChange={() => {}} disabled />
      </Example>
    </ComponentPage>
  );
}
