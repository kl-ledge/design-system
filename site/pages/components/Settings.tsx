import { useState } from 'react';
import { SettingsRow, SettingsWell } from '../../../src/core/patterns/Settings';
import { Input } from '../../../src/core/primitives/Input';
import { Segmented } from '../../../src/core/primitives/Segmented';
import { Switch } from '../../../src/core/primitives/Switch';
import { PropsTable } from '../../PropsTable';
import { ComponentPage, Example } from '../../doc';
import type { PageProps } from '../../page';

type Pos = 'top' | 'bottom';

export function SettingsPage(p: PageProps) {
  const [notify, setNotify] = useState(true);
  const [pos, setPos] = useState<Pos>('top');
  return (
    <ComponentPage {...p}
      lead={<>Settings rows grouped in a sunken well: <code>SettingsWell</code> around <code>SettingsRow</code>s, label and description on the left, the control on the right.</>}
      when={['A settings screen or panel.', 'One control per row; the description says what changes.']}
      props={<>
        <h3 className="site-h3">SettingsWell</h3>
        <PropsTable rows={[{ name: 'children', type: 'ReactNode', description: 'SettingsRow elements.' }]} />
        <h3 className="site-h3">SettingsRow</h3>
        <PropsTable rows={[
          { name: 'label', type: 'ReactNode', description: 'The setting name.' },
          { name: 'description', type: 'ReactNode', description: 'A muted line under it.' },
          { name: 'control', type: 'ReactNode', description: 'The control, right-aligned, at most 60 % of the row.' }
        ]} />
      </>}>
      <Example title="A well of settings" stage={false}>
        <div style={{ width: '100%' }}>
          <SettingsWell>
            <SettingsRow label="Notifications" description="Show a card in the notch when an agent waits for you." control={<Switch label="Notifications" checked={notify} onChange={setNotify} />} />
            <SettingsRow label="Position" description="Where the island sits on the screen." control={<Segmented<Pos> label="Position" value={pos} onChange={setPos} options={[{ value: 'top', label: 'Top' }, { value: 'bottom', label: 'Bottom' }]} />} />
            <SettingsRow label="Workspace" control={<Input aria-label="Workspace" defaultValue="~/projects" />} />
          </SettingsWell>
        </div>
      </Example>
    </ComponentPage>
  );
}
