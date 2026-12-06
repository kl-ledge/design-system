import { useState } from 'react';
import { Tabs, tabIds } from '../../../src/core/primitives/Tabs';
import { PropsTable } from '../../PropsTable';
import { ComponentPage, Example } from '../../doc';
import type { PageProps } from '../../page';

type View = 'thread' | 'files' | 'terminal';
const TABS = [{ value: 'thread' as const, label: 'Thread' }, { value: 'files' as const, label: 'Files' }, { value: 'terminal' as const, label: 'Terminal' }];
const BODY: Record<View, string> = { thread: 'The conversation with the agent.', files: 'The files it changed.', terminal: 'Its terminal.' };

function Demo({ id, fit }: { id: string; fit?: boolean }) {
  const [view, setView] = useState<View>('thread');
  const { tabId, panelId } = tabIds(id, view);
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 8, width: '100%' }}>
      <Tabs<View> id={id} label="Session view" value={view} tabs={TABS} onChange={setView} fit={fit} />
      <div role="tabpanel" id={panelId} aria-labelledby={tabId} className="site-muted">{BODY[view]}</div>
    </div>
  );
}

export function TabsPage(p: PageProps) {
  return (
    <ComponentPage {...p}
      lead={<>A row of tabs in the segmented look. You render the chosen panel yourself, with the ids from <code>tabIds</code>.</>}
      when={['Switching between views of one thing (thread, files, terminal).', <><code>fit</code> when the row should not stretch.</>, 'For a setting, use Segmented.']}
      props={<PropsTable rows={[
        { name: 'id', type: 'string', description: 'Prefix of the tab and panel ids (see tabIds).' },
        { name: 'label', type: 'string', description: 'Accessible name of the tablist.' },
        { name: 'value', type: 'T extends string', description: 'The tab in front.' },
        { name: 'tabs', type: 'ReadonlyArray<{ value: T; label: string }>', description: 'The tabs, in order.' },
        { name: 'onChange', type: '(v: T) => void', description: 'Called with the chosen value; a keyboard choice also moves focus.' },
        { name: 'fit', type: 'boolean', default: 'false', description: 'Each tab at its label’s width instead of sharing the row.' }
      ]} />}>
      <Example title="Full width"><Demo id="tabs-full" /></Example>
      <Example title="Fit"><Demo id="tabs-fit" fit /></Example>
    </ComponentPage>
  );
}
