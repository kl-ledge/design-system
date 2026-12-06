import { useState } from 'react';
import { TitleBar, TitleBarCaps } from '../../../src/core/patterns/TitleBar';
import { Button } from '../../../src/core/primitives/Button';
import { ICONS, Icon } from '../../../src/core/primitives/Icon';
import { LedgeMark } from '../../../src/brand/LedgeMark';
import { PropsTable } from '../../PropsTable';
import { ComponentPage, Example } from '../../doc';
import type { PageProps } from '../../page';

export function TitleBarPage(p: PageProps) {
  const [max, setMax] = useState(false);
  const [last, setLast] = useState<string | null>(null);
  return (
    <ComponentPage {...p}
      lead={<>A command-style title bar for a frameless desktop window, on the bench. The bar is a drag region (<code>data-drag-region</code>, <code>app-region: drag</code>); leading and actions stay clickable.</>}
      when={['The top of a frameless window (Tauri, Electron).', <>Put <code>TitleBarCaps</code> last in <code>actions</code> for the Windows buttons.</>]}
      props={<>
        <h3 className="site-h3">TitleBar</h3>
        <PropsTable rows={[
          { name: 'title', type: 'ReactNode', description: 'Centered title.' },
          { name: 'leading', type: 'ReactNode', description: 'Left: a mark, a back button.' },
          { name: 'actions', type: 'ReactNode', description: 'Right: icon buttons, then TitleBarCaps.' }
        ]} />
        <h3 className="site-h3">TitleBarCaps</h3>
        <PropsTable rows={[
          { name: 'onMinimize', type: '() => void', description: 'Minimize button.' },
          { name: 'onMaximize', type: '() => void', description: 'Maximize, or restore when maximized.' },
          { name: 'onClose', type: '() => void', description: 'Close button (red on hover).' },
          { name: 'maximized', type: 'boolean', default: 'false', description: 'Shows the restore glyph and label.' },
          { name: 'labels', type: '{ minimize; maximize; restore; close }', default: 'English', description: 'aria-labels and tooltips.' }
        ]} />
      </>}>
      <Example title="With caps" stage={false} note={last ? `Pressed: ${last}` : 'Press a window button.'}>
        <div className="site-window">
          <TitleBar title="Ledge" leading={<LedgeMark size={16} />}
            actions={<>
              <Button size="icon" variant="ghost" aria-label="Settings"><Icon {...ICONS.gear} /></Button>
              <TitleBarCaps maximized={max} onMinimize={() => setLast('minimize')} onMaximize={() => { setMax((m) => !m); setLast(max ? 'restore' : 'maximize'); }} onClose={() => setLast('close')} />
            </>} />
          <div className="site-window-body" />
        </div>
      </Example>
      <Example title="Title only" stage={false}>
        <div className="site-window"><TitleBar title="Settings" /></div>
      </Example>
    </ComponentPage>
  );
}
