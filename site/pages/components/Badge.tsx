import { Badge, type Tone } from '../../../src/core/primitives/Badge';
import { PropsTable } from '../../PropsTable';
import { ComponentPage, Example } from '../../doc';
import type { PageProps } from '../../page';

const TONES: Tone[] = ['neutral', 'info', 'success', 'warning', 'danger'];
const LABEL: Record<Tone, string> = { neutral: 'Idle', info: 'Working', success: 'Done', warning: 'Question', danger: 'Error' };

export function BadgePage(p: PageProps) {
  return (
    <ComponentPage {...p}
      lead="A small status label: coloured text on a 10 % tint of the same colour, no dot."
      when={['A state next to a title (Working, Done, Error).', <><code>caps</code> for an eyebrow above a group.</>, 'Not for counts in a sidebar (the Sidebar draws its own pills) nor for clickable filters.']}
      props={<PropsTable rows={[
        { name: 'tone', type: "'neutral' | 'info' | 'success' | 'warning' | 'danger'", default: "'neutral'", description: 'Status colour.' },
        { name: 'caps', type: 'boolean', default: 'false', description: 'Uppercase, tracked eyebrow variant.' },
        { name: 'children', type: 'ReactNode', description: 'The label.' }
      ]} />}>
      <Example title="Tones">{TONES.map((t) => <Badge key={t} tone={t}>{LABEL[t]}</Badge>)}</Example>
      <Example title="Caps">{TONES.map((t) => <Badge key={t} tone={t} caps>{t}</Badge>)}</Example>
    </ComponentPage>
  );
}
