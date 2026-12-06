import { useState } from 'react';
import { Bot } from '../../../src/brand/Bot';
import { poseFor } from '../../../src/brand/pose';
import { DEFAULT_BOT_COPY, type BotIdentity, type BotState } from '../../../src/brand/types';
import { Button } from '../../../src/core/primitives/Button';
import { Segmented } from '../../../src/core/primitives/Segmented';
import { PropsTable } from '../../PropsTable';
import { ComponentPage, Example, useTheme } from '../../doc';
import type { PageProps } from '../../page';
import '../../../src/brand/bots.css';

export const TOOLS: BotIdentity[] = ['claude', 'codex', 'cursor', 'omp'];
export const STATES: BotState[] = ['starting', 'working', 'question', 'approval', 'idle', 'done', 'error', 'readonly'];
export type MaterialPick = 'theme' | 'signal' | 'pebble';
export const MATERIAL_OPTIONS = [{ value: 'theme' as const, label: 'Follow theme' }, { value: 'signal' as const, label: 'Signal' }, { value: 'pebble' as const, label: 'Pebble' }];
/** The material follows the bot's theme prop: Signal is drawn for dark, Pebble for light. */
export const themeFor = (pick: MaterialPick, site: 'dark' | 'light'): 'dark' | 'light' => (pick === 'theme' ? site : pick === 'signal' ? 'dark' : 'light');

export function BotPage(p: PageProps) {
  const site = useTheme();
  const [pick, setPick] = useState<MaterialPick>('theme');
  const [nod, setNod] = useState(0);
  const [ask, setAsk] = useState(1);
  const theme = themeFor(pick, site);
  return (
    <ComponentPage {...p}
      lead="The session mascot: one bot per agent, its silhouette from the tool, its eyes and halo from the state. One persistent SVG: changing state or theme only changes attributes, so transitions stay smooth."
      when={['Beside a session wherever agents are listed, so its state reads at a glance.', 'At 20 px or less it crops to the head and drops microgestures; the working hop remains.', <>Seed it with a stable session id, never the display name: pose and rhythm derive from it (<code>poseFor</code>).</>]}
      copy={<>Copy all of these into one folder, with <code>motion.ts</code> at <code>../core/motion.ts</code>. Import <code>bots.css</code> once.</>}
      props={<PropsTable rows={[
        { name: 'tool', type: "'claude' | 'codex' | 'cursor' | 'omp'", description: 'Silhouette.' },
        { name: 'state', type: 'BotState', description: 'starting, working, question, approval, idle, done, error, readonly.' },
        { name: 'pose', type: '1 | 2 | 3', description: 'Tilt variant; use poseFor(seed, state).' },
        { name: 'size', type: 'number', description: 'Drawn size in px.' },
        { name: 'theme', type: "'dark' | 'light'", description: 'Material: Signal (dark) or Pebble (light).' },
        { name: 'seed', type: 'string', description: 'Stable session id; seeds pose, breathing and blinks.' },
        { name: 'shownSize', type: 'number', description: 'On-screen size when a parent scales the SVG.' },
        { name: 'readOnly', type: 'boolean', description: 'No halo, no motion; label says read-only.' },
        { name: 'frozen', type: 'boolean', description: 'Connection lost: keeps the expression, freezes, fades.' },
        { name: 'paused', type: 'boolean', description: 'Freezes animations without the frozen look.' },
        { name: 'reducedMotion', type: 'boolean', description: 'Adds reduction; the OS setting always wins.' },
        { name: 'askKey', type: 'string', description: 'A new value in approval plays the hand gesture once.' },
        { name: 'nodKey', type: 'number', description: 'Increment to nod once (a decision received).' },
        { name: 'copy', type: 'Partial<BotCopy>', description: 'Words of the accessible label; English by default.' },
        { name: 'className', type: 'string', description: 'Extra class on the svg.' }
      ]} />}>
      <div className="site-filter">
        <Segmented<MaterialPick> label="Material" value={pick} onChange={setPick} options={MATERIAL_OPTIONS} />
        <span className="site-muted">Material follows the theme prop; there is no separate picker in the component.</span>
      </div>
      <Example title="Every state, every tool" stage={false}>
        <div className="site-bot-grid" style={{ gridTemplateColumns: `72px repeat(${STATES.length}, 1fr)` }}>
          <span />
          {STATES.map((s) => <span key={s} className="site-bot-head mono">{s}</span>)}
          {TOOLS.map((tool) => (
            <div key={tool} className="site-bot-row">
              <span className="site-bot-head mono">{tool}</span>
              {STATES.map((state) => (
                <span key={state} className="site-bot-cell">
                  <Bot tool={tool} state={state} pose={poseFor(`${tool}-demo`, state)} size={44} theme={theme} seed={`${tool}-demo`} />
                </span>
              ))}
            </div>
          ))}
        </div>
      </Example>
      <Example title="Sizes" note="20 px and under: the head crop.">
        {[16, 20, 28, 44, 64].map((s) => <span key={s} className="site-icon-size"><Bot tool="claude" state="working" pose={1} size={s} theme={theme} seed="size-demo" /><span className="mono site-muted">{s}</span></span>)}
      </Example>
      <Example title="Read-only, frozen, paused">
        <span className="site-icon-size"><Bot tool="codex" state="working" pose={1} size={44} theme={theme} seed="ro" readOnly /><span className="site-muted">readOnly</span></span>
        <span className="site-icon-size"><Bot tool="codex" state="approval" pose={1} size={44} theme={theme} seed="fr" frozen /><span className="site-muted">frozen</span></span>
        <span className="site-icon-size"><Bot tool="codex" state="working" pose={1} size={44} theme={theme} seed="pa" paused /><span className="site-muted">paused</span></span>
      </Example>
      <Example title="Gestures" note={`Labels come from copy: "${DEFAULT_BOT_COPY.toolName.claude} · ${DEFAULT_BOT_COPY.stateLabel.approval}".`}>
        <Bot tool="claude" state="approval" pose={1} size={64} theme={theme} seed="gesture-demo" askKey={String(ask)} nodKey={nod} />
        <Button size="sm" onClick={() => setAsk((a) => a + 1)}>New approval (hand)</Button>
        <Button size="sm" onClick={() => setNod((n) => n + 1)}>Decision received (nod)</Button>
      </Example>
    </ComponentPage>
  );
}
