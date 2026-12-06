import { Input } from '../../../src/core/primitives/Input';
import { PropsTable } from '../../PropsTable';
import { ComponentPage, Example } from '../../doc';
import type { PageProps } from '../../page';

export function InputPage(p: PageProps) {
  return (
    <ComponentPage {...p}
      lead="A native text input with the field surface, the input border and the focus ring."
      when={['Short text: a name, a path, a filter.', <><code>invalid</code> sets <code>aria-invalid</code> and the danger border; say why next to it.</>, 'Pair it with a visible label or an aria-label.']}
      props={<PropsTable rows={[
        { name: 'invalid', type: 'boolean', description: 'Sets aria-invalid="true" and the error style.' },
        { name: '…rest', type: "ComponentPropsWithRef<'input'>", description: 'Any input prop, ref included. className is appended to ds-input.' }
      ]} />}>
      <Example title="States" column>
        <Input aria-label="Session name" placeholder="Session name" />
        <Input aria-label="Branch" defaultValue="feat/notch-activity" />
        <Input aria-label="Folder" defaultValue="/home/me/nowhere" invalid />
        <Input aria-label="Disabled" defaultValue="Read-only session" disabled />
      </Example>
    </ComponentPage>
  );
}
