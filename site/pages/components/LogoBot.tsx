import { useState } from 'react';
import { LogoBot } from '../../../src/brand/LogoBot';
import { Segmented } from '../../../src/core/primitives/Segmented';
import { PropsTable } from '../../PropsTable';
import { ComponentPage, Example, useTheme } from '../../doc';
import type { PageProps } from '../../page';
import { MATERIAL_OPTIONS, STATES, TOOLS, themeFor, type MaterialPick } from './Bot';
import '../../../src/brand/bots.css';
import '../../../src/brand/logo.css';

export function LogoBotPage(p: PageProps) {
  const site = useTheme();
  const [pick, setPick] = useState<MaterialPick>('theme');
  const theme = themeFor(pick, site);
  return (
    <ComponentPage {...p}
      lead="The provider mark as a bot: the approved logo shape with eyes on the shell and, by default, the provider's own tint. Separate from the session mascot (Bot)."
      when={['Where a tool is named rather than a session: a picker of agents, a launch screen.', <><code>branded=false</code> for the neutral material.</>]}
      copy={<>LogoBot reuses the bot motion and CSS: copy <code>bots.css</code> and <code>logo.css</code> (both imported once) and the helpers, with <code>motion.ts</code> at <code>../core/motion.ts</code>. <code>Bot.tsx</code> is needed for its <code>BotProps</code> type.</>}
      props={<PropsTable rows={[
        { name: 'tool, state, size, theme, seed', type: 'as Bot', description: 'Same meaning as on Bot.' },
        { name: 'branded', type: 'boolean', default: 'true', description: 'The provider-tinted material.' },
        { name: 'frozen, paused, readOnly, reducedMotion', type: 'boolean', description: 'As on Bot.' },
        { name: 'askKey, nodKey', type: 'string, number', description: 'As on Bot.' },
        { name: 'copy', type: 'Partial<BotCopy>', description: 'Words of the accessible label.' }
      ]} />}>
      <div className="site-filter"><Segmented<MaterialPick> label="Material" value={pick} onChange={setPick} options={MATERIAL_OPTIONS} /></div>
      <Example title="Branded and neutral">
        {TOOLS.map((tool) => <span key={tool} className="site-icon-size"><LogoBot tool={tool} state="idle" size={64} theme={theme} seed={`logo-${tool}`} /><span className="mono site-muted">{tool}</span></span>)}
        {TOOLS.map((tool) => <span key={`n-${tool}`} className="site-icon-size"><LogoBot tool={tool} state="idle" size={64} theme={theme} seed={`logo-${tool}`} branded={false} /><span className="mono site-muted">neutral</span></span>)}
      </Example>
      <Example title="States" stage={false}>
        <div className="site-bot-grid" style={{ gridTemplateColumns: `72px repeat(${STATES.length}, 1fr)` }}>
          <span />
          {STATES.map((s) => <span key={s} className="site-bot-head mono">{s}</span>)}
          {TOOLS.map((tool) => (
            <div key={tool} className="site-bot-row">
              <span className="site-bot-head mono">{tool}</span>
              {STATES.map((state) => <span key={state} className="site-bot-cell"><LogoBot tool={tool} state={state} size={40} theme={theme} seed={`logo-${tool}`} /></span>)}
            </div>
          ))}
        </div>
      </Example>
    </ComponentPage>
  );
}
