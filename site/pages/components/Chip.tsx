import { Chip } from '../../../src/core/primitives/Chip';
import { ICONS } from '../../../src/core/primitives/Icon';
import { PropsTable } from '../../PropsTable';
import { ComponentPage, Example } from '../../doc';
import type { PageProps } from '../../page';

export function ChipPage(p: PageProps) {
  return (
    <ComponentPage {...p}
      lead="A small pill for a label: a branch, a tag, a path. It draws its own icon, so it copies alone."
      when={['Metadata beside a title: the branch, the folder, the model.', <><code>dashed</code> for something derived or linked (a worktree of a branch).</>, <><code>mono</code> for code-like values.</>]}
      props={<PropsTable rows={[
        { name: 'icon', type: '{ d: readonly string[] }', description: 'An ICONS entry, drawn at 10 px.' },
        { name: 'dashed', type: 'boolean', description: 'Transparent with a dashed border.' },
        { name: 'mono', type: 'boolean', description: 'Geist Mono.' },
        { name: 'title', type: 'string', description: 'Tooltip, e.g. the full value when the label is cut.' },
        { name: 'children', type: 'ReactNode', description: 'The label; ellipsed when too long.' }
      ]} />}>
      <Example title="Plain, with an icon, mono">
        <Chip>design</Chip>
        <Chip icon={ICONS.branch} mono>feat/notch-activity</Chip>
        <Chip icon={ICONS.folder}>ledge</Chip>
      </Example>
      <Example title="Dashed">
        <Chip icon={ICONS.branch} mono dashed>worktree-cursor</Chip>
        <Chip dashed>linked</Chip>
      </Example>
      <Example title="Long label in a narrow box">
        <span style={{ width: 140, display: 'inline-flex' }}><Chip icon={ICONS.branch} mono title="feat/a-very-long-branch-name-that-gets-cut">feat/a-very-long-branch-name-that-gets-cut</Chip></span>
      </Example>
    </ComponentPage>
  );
}
