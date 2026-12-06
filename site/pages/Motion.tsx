import { useState, type CSSProperties } from 'react';
import { MOTION, ms, transition, useReducedMotion, type MotionKind } from '../../src/core/motion';
import { Button } from '../../src/core/primitives/Button';
import { CodeBlock, CodeTabs } from '../CodeTabs';
import { Section } from '../doc';
import type { PageProps } from '../page';

const USE: Record<MotionKind, string> = {
  grow: 'something opens or takes room',
  shrink: 'something closes or gives room back',
  cardExit: 'a card leaves a list once handled',
  pop: 'a popover, menu or dialog appears (slight overshoot)',
  fadeIn: 'content appears after its container',
  fadeOut: 'content goes before its container',
  hover: 'hover and press feedback (--dur-hover)'
};

/** What each kind moves in the demo: size for grow/shrink, scale for pop, opacity for fades, a slide otherwise. */
function demoStyle(kind: MotionKind, on: boolean): CSSProperties {
  switch (kind) {
    case 'grow': return { width: on ? '100%' : '24px', transition: transition([['width', kind]]) };
    case 'shrink': return { width: on ? '24px' : '100%', transition: transition([['width', kind]]) };
    case 'pop': return { transform: on ? 'scale(1)' : 'scale(.6)', opacity: on ? 1 : 0, transition: transition([['transform', kind], ['opacity', 'fadeIn', 0]]) };
    case 'fadeIn': return { opacity: on ? 1 : 0, transition: transition([['opacity', kind]]) };
    case 'fadeOut': return { opacity: on ? 0 : 1, transition: transition([['opacity', kind]]) };
    case 'cardExit': return { transform: on ? 'translateX(40px)' : 'none', opacity: on ? 0 : 1, transition: transition([['transform', kind], ['opacity', kind]]) };
    case 'hover': return { transform: on ? 'translateX(48px)' : 'none', transition: transition([['transform', kind]]) };
  }
}

function Row({ kind }: { kind: MotionKind }) {
  const [on, setOn] = useState(false);
  const m = MOTION[kind];
  return (
    <tr>
      <td className="mono">{kind}</td>
      <td className="mono">{ms(m.ms)}</td>
      <td className="mono">{m.ease}</td>
      <td className="mono">{ms(m.delayMs)}</td>
      <td className="site-motion-cell">
        <div className="site-motion-track"><span className="site-motion-box" data-kind={kind} style={demoStyle(kind, on)} /></div>
      </td>
      <td><Button size="sm" onClick={() => setOn((v) => !v)} aria-label={`Replay ${kind}`}>Play</Button></td>
    </tr>
  );
}

const EXAMPLE = `import { transition, useReducedMotion } from './core/motion';

const reduced = useReducedMotion();
const style = { transition: reduced ? 'none' : transition([['height', 'grow'], ['opacity', 'fadeIn']]) };
// → "height 320ms cubic-bezier(.22,1,.36,1) 0ms, opacity 180ms ease-out 140ms"`;

export function Motion({ title, sources }: PageProps) {
  const reduced = useReducedMotion();
  return (
    <>
      <h1>{title}</h1>
      <p className="site-lead">
        A small vocabulary of named moves. <code>hover</code> and <code>pop</code> are also CSS tokens
        (<code>--dur-hover</code>, <code>--dur-pop</code>, <code>--ease-out</code>, <code>--ease-pop</code>); the rest are used from
        TypeScript with <code>transition()</code>. Components drop their animations under <code>prefers-reduced-motion</code>.
      </p>
      {reduced && <p className="site-note">Your system asks for reduced motion: the demos below still play so you can see them.</p>}

      <Section title="Kinds" lead="Press Play to run a kind, again to run it back.">
        <table className="site-table site-motion">
          <thead><tr><th>Kind</th><th>Duration</th><th>Easing</th><th>Delay</th><th>Demo</th><th /></tr></thead>
          <tbody>{(Object.keys(MOTION) as MotionKind[]).map((k) => <Row key={k} kind={k} />)}</tbody>
        </table>
        <ul className="site-list">
          {(Object.keys(MOTION) as MotionKind[]).map((k) => <li key={k}><code>{k}</code>: {USE[k]}</li>)}
        </ul>
      </Section>

      <Section title="Use"><CodeBlock code={EXAMPLE} lang="ts" /></Section>
      <Section title="Source"><CodeTabs files={sources} /></Section>
    </>
  );
}
