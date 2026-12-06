import { Card } from '../../../src/core/patterns/Card';
import { Button } from '../../../src/core/primitives/Button';
import { ICONS, Icon } from '../../../src/core/primitives/Icon';
import { PropsTable } from '../../PropsTable';
import { ComponentPage, Example } from '../../doc';
import type { PageProps } from '../../page';

export function CardPage(p: PageProps) {
  return (
    <ComponentPage {...p}
      lead="A bordered surface on the card step of the ladder, with an optional header: a title and actions."
      when={['Grouping related content in a pane.', 'A string title also names the section (aria-label).', 'For a question waiting on the person, use DecisionCard.']}
      props={<PropsTable rows={[
        { name: 'title', type: 'ReactNode', description: 'Header title; a string also labels the section.' },
        { name: 'actions', type: 'ReactNode', description: 'Header actions, right-aligned.' },
        { name: 'children', type: 'ReactNode', description: 'The body.' }
      ]} />}>
      <Example title="Title and actions" stage={false}>
        <div style={{ width: '100%' }}>
          <Card title="Usage" actions={<Button size="icon" variant="ghost" aria-label="Refresh"><Icon {...ICONS.refresh} /></Button>}>
            42 % of the weekly limit used. Resets on Monday.
          </Card>
        </div>
      </Example>
      <Example title="Body only" stage={false}>
        <div style={{ width: '100%' }}><Card>A card without a header.</Card></div>
      </Example>
    </ComponentPage>
  );
}
