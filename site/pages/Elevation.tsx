import { CodeTabs } from '../CodeTabs';
import { Section, rootVar, useRootVersion } from '../doc';
import type { PageProps } from '../page';

export function Elevation({ title, sources }: PageProps) {
  useRootVersion();
  return (
    <>
      <h1>{title}</h1>
      <p className="site-lead">
        Atelier lifts things with colour, not shadows: each layer is one step on the ladder, with a hairline. One shadow is kept,
        for what floats above everything.
      </p>

      <Section title="Layers" lead="From the floor up. Hover and the row one is on use raise; inputs and terminals sink into the well.">
        <div className="site-elev" style={{ background: 'var(--at-bench)' }}>
          <span className="site-elev-label mono">--at-bench</span>
          <div className="site-elev" style={{ background: 'var(--at-pane)', border: '1px solid var(--at-line)' }}>
            <span className="site-elev-label mono">--at-pane</span>
            <div className="site-elev-row">
              <div className="site-elev" style={{ background: 'var(--at-well)', border: '1px solid var(--at-line)' }}><span className="site-elev-label mono">--at-well</span></div>
              <div className="site-elev" style={{ background: 'var(--at-card)', border: '1px solid var(--at-line)' }}>
                <span className="site-elev-label mono">--at-card</span>
                <div className="site-elev" style={{ background: 'var(--at-raise)' }}><span className="site-elev-label mono">--at-raise</span></div>
              </div>
            </div>
          </div>
        </div>
      </Section>

      <Section title="Overlay shadow" lead={<>Menus, dialogs, the command palette and toasts. <code className="mono">--shadow-overlay</code>: <span className="mono">{rootVar('--shadow-overlay') || 'unset'}</span></>}>
        <div className="site-stage">
          <div className="site-floating" style={{ boxShadow: 'var(--shadow-overlay)' }}>A popover above the pane</div>
        </div>
      </Section>

      <Section title="Source"><CodeTabs files={sources} /></Section>
    </>
  );
}
