import { useState } from 'react';
import { Sidebar, type SidebarSection } from '../../../src/core/patterns/Sidebar';
import { ICONS } from '../../../src/core/primitives/Icon';
import { PropsTable } from '../../PropsTable';
import { ComponentPage, Example } from '../../doc';
import type { PageProps } from '../../page';

const SECTIONS: SidebarSection[] = [
  { items: [{ id: 'home', label: 'Home', icon: ICONS.folder }, { id: 'new', label: 'New session', icon: ICONS.plus }] },
  { title: 'ledge', items: [
    { id: 's1', label: 'Fix the notch fade', icon: ICONS.branch, badge: 2 },
    { id: 's2', label: 'Review the login form', icon: ICONS.branch },
    { id: 's3', label: 'A long session title that does not fit the row', icon: ICONS.branch }
  ] },
  { title: 'design-system', items: [{ id: 's4', label: 'Docs pages', icon: ICONS.branch, badge: 12 }] }
];

export function SidebarPage(p: PageProps) {
  const [active, setActive] = useState('s1');
  return (
    <ComponentPage {...p}
      lead={<>Navigation as a card on the bench: an optional header and footer around titled sections. The active item carries <code>aria-current=&quot;page&quot;</code>.</>}
      when={['The main navigation of an app window.', 'Counts go in badge (16 px pills); the active row is raised, never coral.', 'It fills its parent’s height: give the parent one.']}
      props={<PropsTable rows={[
        { name: 'sections', type: 'ReadonlyArray<{ title?; items: { id; label; icon?; badge? }[] }>', description: 'Groups of items.' },
        { name: 'activeId', type: 'string', description: 'The item one is on.' },
        { name: 'onNavigate', type: '(id: string) => void', description: 'Called with the clicked item id.' },
        { name: 'header', type: 'ReactNode', description: 'Above the sections.' },
        { name: 'footer', type: 'ReactNode', description: 'Below, with a top border.' },
        { name: 'label', type: 'string', default: "'Main'", description: 'aria-label of the nav landmark.' }
      ]} />}>
      <Example title="On the bench" stage={false}>
        <div className="site-bench" style={{ height: 380 }}>
          <Sidebar label="Demo" header="Sessions" sections={SECTIONS} activeId={active} onNavigate={setActive} footer={<span className="site-muted">3 agents running</span>} />
        </div>
      </Example>
    </ComponentPage>
  );
}
