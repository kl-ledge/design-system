import type { ReactNode } from 'react';
import './Card.css';

/** A bordered surface with an optional header (title + actions). */
export function Card({ title, actions, children }: { title?: ReactNode; actions?: ReactNode; children: ReactNode }) {
  return (
    <section className="ds-card" aria-label={typeof title === 'string' ? title : undefined}>
      {(title !== undefined || actions !== undefined) && (
        <header className="ds-card__head">
          <h3 className="ds-card__title">{title}</h3>
          {actions !== undefined && <div className="ds-card__actions">{actions}</div>}
        </header>
      )}
      <div className="ds-card__body">{children}</div>
    </section>
  );
}
