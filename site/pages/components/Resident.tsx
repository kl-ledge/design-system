import { useState } from 'react';
import { ResidentMascot, type ResidentGesture } from '../../../src/brand/ResidentMascot';
import { Button } from '../../../src/core/primitives/Button';
import { Switch } from '../../../src/core/primitives/Switch';
import { PropsTable } from '../../PropsTable';
import { ComponentPage, Example, useTheme } from '../../doc';
import type { PageProps } from '../../page';
import '../../../src/brand/resident.css';

const GESTURES: ResidentGesture[] = ['blink', 'curious', 'hello', 'boop', 'happy', 'look', 'stretch', 'tap', 'pulse', 'nod', 'yawn', 'sleep'];

export function ResidentPage(p: PageProps) {
  const theme = useTheme();
  const [g, setG] = useState<{ kind: ResidentGesture; key: number }>({ kind: 'hello', key: 0 });
  const [dnd, setDnd] = useState(false);
  const [frozen, setFrozen] = useState(false);
  const play = (kind: ResidentGesture) => setG((s) => ({ kind, key: s.key + 1 }));
  return (
    <ComponentPage {...p}
      lead="Ledge's watcher: a deep red head peeking over its own ledge, keeping an eye on every agent. It belongs to the product, not to an agent tool. Its halo and antenna light follow the accent."
      when={['Once per app, where the product itself speaks (the notch, the home).', 'It idles by itself (blinks, looks, stretches); play a gesture to react to something.', <><code>dnd</code> holds it still and drops the glow.</>]}
      copy={<>Copy with <code>types.ts</code> and <code>resident.css</code> (import it once), and <code>motion.ts</code> at <code>../core/motion.ts</code>.</>}
      props={<PropsTable rows={[
        { name: 'size', type: 'number', description: 'Drawn size; 24 px and under uses a tighter crop.' },
        { name: 'theme', type: "'dark' | 'light'", description: 'Halo strength.' },
        { name: 'gestureKey', type: 'number', description: 'Change it to play gestureKind once.' },
        { name: 'gestureKind', type: 'ResidentGesture', default: "'hello'", description: GESTURES.join(', ') + '.' },
        { name: 'boopKey', type: 'number', description: 'Change it to play boop.' },
        { name: 'pointer, center', type: '{ x; y }', description: 'Screen coordinates: within 140 px the eyes follow.' },
        { name: 'dnd', type: 'boolean', default: 'false', description: 'Do not disturb.' },
        { name: 'frozen', type: 'boolean', default: 'false', description: 'Connection lost: greyed, still.' },
        { name: 'paused, reducedMotion', type: 'boolean', description: 'Hold still; the OS setting always wins.' },
        { name: 'copy', type: 'Partial<BotCopy>', description: 'Title words; English by default.' }
      ]} />}>
      <Example title="Gestures" note="Each button changes gestureKey with that gestureKind. Hover the mascot for happy.">
        <div className="site-resident">
          <ResidentMascot size={96} theme={theme} gestureKey={g.key} gestureKind={g.kind} dnd={dnd} frozen={frozen} />
          <div className="site-gestures">
            {GESTURES.map((k) => <Button key={k} size="sm" variant={g.kind === k && g.key > 0 ? 'secondary' : 'outline'} onClick={() => play(k)}>{k}</Button>)}
          </div>
        </div>
      </Example>
      <Example title="States">
        <label className="site-field"><Switch label="Do not disturb" checked={dnd} onChange={setDnd} /><span>Do not disturb</span></label>
        <label className="site-field"><Switch label="Frozen" checked={frozen} onChange={setFrozen} /><span>Frozen</span></label>
      </Example>
      <Example title="Sizes">
        {[20, 32, 48, 96].map((s) => <span key={s} className="site-icon-size"><ResidentMascot size={s} theme={theme} paused /><span className="mono site-muted">{s}</span></span>)}
      </Example>
    </ComponentPage>
  );
}
