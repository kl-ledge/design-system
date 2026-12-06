import { useEffect, useState, type ReactNode } from 'react';
import { CodeTabs } from './CodeTabs';
import type { PageProps } from './page';

/** A titled block of a page. */
export function Section({ title, children, lead }: { title: string; lead?: ReactNode; children: ReactNode }) {
  return (
    <section className="site-section">
      <h2>{title}</h2>
      {lead !== undefined && <p className="site-lead">{lead}</p>}
      {children}
    </section>
  );
}

/** A live example: a caption above a stage where the component runs. */
export function Example({ title, children, note, column = false, stage = true }: {
  title: string; children: ReactNode; note?: ReactNode; column?: boolean; stage?: boolean;
}) {
  return (
    <figure className="site-example">
      <figcaption>{title}</figcaption>
      <div className={stage ? 'site-stage' : 'site-stage site-stage--bare'} data-column={column || undefined}>{children}</div>
      {note !== undefined && <p className="site-note">{note}</p>}
    </figure>
  );
}

/** The layout every component page shares: lead, when to use, examples, props, source. */
export function ComponentPage({ title, sources, lead, when, children, props, copy }: PageProps & {
  lead: ReactNode; when: ReadonlyArray<ReactNode>; children: ReactNode; props?: ReactNode; copy?: ReactNode;
}) {
  return (
    <>
      <h1>{title}</h1>
      <p className="site-lead">{lead}</p>
      <Section title="When to use">
        <ul className="site-list">{when.map((w, i) => <li key={i}>{w}</li>)}</ul>
      </Section>
      <Section title="Examples">{children}</Section>
      {props !== undefined && <Section title="Props">{props}</Section>}
      <Section title="Source" lead={copy ?? 'Copy these files next to each other. The .tsx imports its own .css; everything else comes from tokens/.'}>
        <CodeTabs files={sources} />
      </Section>
    </>
  );
}

/** Re-renders when the root's theme, skin or inline tokens change, so values read with getComputedStyle stay live. */
export function useRootVersion(): number {
  const [v, setV] = useState(0);
  useEffect(() => {
    const mo = new MutationObserver(() => setV((n) => n + 1));
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ['style', 'data-theme', 'data-skin'] });
    return () => mo.disconnect();
  }, []);
  return v;
}

/** The computed value of a custom property on the root, '' when unset. */
export const rootVar = (name: string): string => getComputedStyle(document.documentElement).getPropertyValue(name).trim();

/** The current theme, read from the root and kept live. */
export function useTheme(): 'dark' | 'light' {
  useRootVersion();
  return document.documentElement.dataset.theme === 'light' ? 'light' : 'dark';
}
