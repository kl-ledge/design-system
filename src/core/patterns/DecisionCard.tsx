import type { ReactNode } from 'react';
import './DecisionCard.css';

export interface DecisionChoice {
  id: string;
  label: string;
  variant?: 'primary' | 'outline' | 'destructive';
}

export interface DecisionCardProps {
  title: ReactNode;
  body?: ReactNode;
  choices: ReadonlyArray<DecisionChoice>;
  onChoose: (id: string) => void;
  status?: 'pending' | 'decided';
  /** What it waits on: an approval (the default; coral tint while pending) or a question (amber). */
  kind?: 'approval' | 'question';
  decided?: string;
}

/** A decision the agent waits on: an approval by default, or a question (`kind`). Pending: choice buttons. Decided: a quiet line with the outcome. */
export function DecisionCard({ title, body, choices, onChoose, status = 'pending', kind = 'approval', decided }: DecisionCardProps) {
  return (
    <section className="ds-decision" data-status={status} data-kind={kind}>
      <div className="ds-decision__title">{title}</div>
      {body !== undefined && <div className="ds-decision__body">{body}</div>}
      {status === 'decided' ? (
        <div className="ds-decision__decided">{decided}</div>
      ) : (
        <div className="ds-decision__choices">
          {choices.map((c) => (
            <button key={c.id} type="button" className="ds-decision__choice" data-variant={c.variant ?? 'outline'} onClick={() => onChoose(c.id)}>
              {c.label}
            </button>
          ))}
        </div>
      )}
    </section>
  );
}
