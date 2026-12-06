import type { ReactNode } from 'react';
import './Chip.css';

/** Self-contained (draws its own svg) so it copies alone. A small pill for a label: a branch, a tag, a path. `dashed` marks a derived or linked thing, `mono` a code-like value. */
export function Chip({ icon, dashed, mono, children, title }: {
  icon?: { d: readonly string[] }; dashed?: boolean; mono?: boolean; children: ReactNode; title?: string;
}) {
  return (
    <span className={mono ? 'ds-chip mono' : 'ds-chip'} data-dashed={dashed ? 'true' : undefined} data-mono={mono ? 'true' : undefined} title={title}>
      {icon && (
        <svg width={10} height={10} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          {icon.d.map((p, i) => <path key={i} d={p} />)}
        </svg>
      )}
      <span className="ds-chip-label">{children}</span>
    </span>
  );
}
