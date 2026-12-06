import { useState } from 'react';
import { Segmented } from '../../../src/core/primitives/Segmented';
import { PropsTable } from '../../PropsTable';
import { ComponentPage, Example } from '../../doc';
import type { PageProps } from '../../page';

type Theme = 'system' | 'light' | 'dark';
type Size = 's' | 'm' | 'l';

export function SegmentedPage(p: PageProps) {
  const [theme, setTheme] = useState<Theme>('system');
  const [size, setSize] = useState<Size>('m');
  return (
    <ComponentPage {...p}
      lead="A radio group in the segmented look: one stop in the tab order, arrows move and choose, Home and End jump."
      when={['A choice among two to four short options that applies at once.', 'For views that swap a panel below, use Tabs.']}
      props={<PropsTable rows={[
        { name: 'label', type: 'string', description: 'Accessible name of the radiogroup.' },
        { name: 'value', type: 'T extends string', description: 'The chosen option.' },
        { name: 'options', type: 'ReadonlyArray<{ value: T; label: string }>', description: 'The options, in order.' },
        { name: 'onChange', type: '(v: T) => void', description: 'Called with the chosen value.' }
      ]} />}>
      <Example title="Three options" note={`Chosen: ${theme}`}>
        <Segmented<Theme> label="Theme" value={theme} onChange={setTheme} options={[{ value: 'system', label: 'System' }, { value: 'light', label: 'Light' }, { value: 'dark', label: 'Dark' }]} />
      </Example>
      <Example title="Short labels">
        <Segmented<Size> label="Size" value={size} onChange={setSize} options={[{ value: 's', label: 'S' }, { value: 'm', label: 'M' }, { value: 'l', label: 'L' }]} />
      </Example>
    </ComponentPage>
  );
}
