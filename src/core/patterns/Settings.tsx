import type { ReactNode } from 'react';
import './Settings.css';

/** A bordered group of settings rows. */
export function SettingsWell({ children }: { children: ReactNode }) {
  return <div className="ds-set-well">{children}</div>;
}

/** Label and description on the left, the control on the right. */
export function SettingsRow({ label, description, control }: { label: ReactNode; description?: ReactNode; control: ReactNode }) {
  return (
    <div className="ds-set-row">
      <div className="ds-set-row__copy">
        <div className="ds-set-row__label">{label}</div>
        {description !== undefined && <div className="ds-set-row__hint">{description}</div>}
      </div>
      <div className="ds-set-row__control">{control}</div>
    </div>
  );
}
