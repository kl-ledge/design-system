import { Button, type ButtonVariant } from '../../../src/core/primitives/Button';
import { ICONS, Icon } from '../../../src/core/primitives/Icon';
import { Kbd } from '../../../src/core/primitives/Kbd';
import { PropsTable } from '../../PropsTable';
import { ComponentPage, Example } from '../../doc';
import type { PageProps } from '../../page';

const VARIANTS: ButtonVariant[] = ['primary', 'outline', 'secondary', 'ghost', 'destructive'];

export function ButtonPage(p: PageProps) {
  return (
    <ComponentPage {...p}
      lead="A native button in five variants and three sizes. Colours, hover and disabled live in the CSS, so :hover and :disabled just work."
      when={[
        <><strong>primary</strong>: the one action the person is expected to take (Approve, Send). One per view.</>,
        <><strong>outline</strong> (default): any other action.</>,
        <><strong>secondary</strong>: a filled but quiet action beside a primary.</>,
        <><strong>ghost</strong>: toolbar and icon buttons that should recede.</>,
        <><strong>destructive</strong>: deletes or stops something; red text, never a red fill.</>
      ]}
      props={<PropsTable rows={[
        { name: 'variant', type: "'primary' | 'outline' | 'ghost' | 'secondary' | 'destructive'", default: "'outline'", description: 'Colour role.' },
        { name: 'size', type: "'sm' | 'md' | 'icon'", default: "'md'", description: 'Height 32 / 36 px; icon is a 36 px square.' },
        { name: 'type', type: "'button' | 'submit' | 'reset'", default: "'button'", description: 'Not submit by default, unlike the native element.' },
        { name: '…rest', type: "ComponentPropsWithRef<'button'>", description: 'Any button prop, ref included (React 19). className is appended to ds-btn.' }
      ]} />}>
      <Example title="Variants">{VARIANTS.map((v) => <Button key={v} variant={v}>{v[0]!.toUpperCase() + v.slice(1)}</Button>)}</Example>
      <Example title="Disabled">{VARIANTS.map((v) => <Button key={v} variant={v} disabled>{v[0]!.toUpperCase() + v.slice(1)}</Button>)}</Example>
      <Example title="Sizes">
        <Button variant="primary" size="sm">Small</Button>
        <Button variant="primary">Medium</Button>
        <Button size="icon" aria-label="Settings"><Icon {...ICONS.gear} /></Button>
        <Button size="icon" variant="ghost" aria-label="Close"><Icon {...ICONS.close} /></Button>
      </Example>
      <Example title="With an icon or a key" note="A key inside a button borrows the button's ink.">
        <Button variant="primary"><Icon {...ICONS.check} />Approve <Kbd>⏎</Kbd></Button>
        <Button><Icon {...ICONS.refresh} />Refresh</Button>
        <Button variant="destructive"><Icon {...ICONS.stop} />Stop</Button>
      </Example>
    </ComponentPage>
  );
}
