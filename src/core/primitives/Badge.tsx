import type { ReactNode } from 'react';
import './Badge.css';

export type Tone = 'neutral' | 'info' | 'success' | 'warning' | 'danger';

/** A rounded rectangle, no dot: coloured text on a 10 % tint of the same colour. `caps` is the eyebrow variant. */
export function Badge({ tone = 'neutral', caps = false, children }: { tone?: Tone; caps?: boolean; children: ReactNode }) {
  return (
    <span className="ds-badge" data-tone={tone} data-caps={caps ? 'true' : undefined}>
      {children}
    </span>
  );
}
