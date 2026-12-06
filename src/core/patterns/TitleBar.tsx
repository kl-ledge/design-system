import type { ReactNode } from 'react';
import './TitleBar.css';

export interface TitleBarProps {
  title: ReactNode;
  /** Left of the title (a mark, a back button). */
  leading?: ReactNode;
  /** Right of the title (icon buttons, then `TitleBarCaps`). */
  actions?: ReactNode;
}

/** A command-style title bar (a quiet strip with a title and actions), on the Atelier bench. The bar is a drag region for desktop shells (`data-drag-region`);
 *  leading and actions opt out so they stay clickable. */
export function TitleBar({ title, leading, actions }: TitleBarProps) {
  return (
    <header className="ds-titlebar" data-drag-region>
      {leading && <div className="ds-titlebar__leading">{leading}</div>}
      <div className="ds-titlebar__title">{title}</div>
      {actions && <div className="ds-titlebar__actions">{actions}</div>}
    </header>
  );
}

export interface TitleBarCapsProps {
  onMinimize: () => void;
  /** Maximise, or restore when `maximized`. */
  onMaximize: () => void;
  onClose: () => void;
  maximized?: boolean;
  labels?: { minimize: string; maximize: string; restore: string; close: string };
}

const CAPS_LABELS = { minimize: 'Minimize', maximize: 'Maximize', restore: 'Restore', close: 'Close' };

/** The window buttons of a frameless window (Windows look): minimise, maximise or restore, close, each the bar's full height.
 *  Put them last in `TitleBar`'s `actions`. */
export function TitleBarCaps({ onMinimize, onMaximize, onClose, maximized = false, labels = CAPS_LABELS }: TitleBarCapsProps) {
  const max = maximized ? labels.restore : labels.maximize;
  return (
    <div className="ds-titlebar__caps">
      <button type="button" aria-label={labels.minimize} title={labels.minimize} onClick={onMinimize}>
        <svg viewBox="0 0 10 10" aria-hidden="true"><path d="M0 5.5h10" /></svg>
      </button>
      <button type="button" aria-label={max} title={max} onClick={onMaximize}>
        {maximized
          ? <svg viewBox="0 0 10 10" aria-hidden="true"><rect x=".5" y="2.5" width="7" height="7" rx="1" /><path d="M2.5 2.5V1.5a1 1 0 0 1 1-1h5a1 1 0 0 1 1 1v5a1 1 0 0 1-1 1h-1" /></svg>
          : <svg viewBox="0 0 10 10" aria-hidden="true"><rect x=".5" y=".5" width="9" height="9" rx="1" /></svg>}
      </button>
      <button type="button" data-close="true" aria-label={labels.close} title={labels.close} onClick={onClose}>
        <svg viewBox="0 0 10 10" aria-hidden="true"><path d="M.5.5l9 9M9.5.5l-9 9" /></svg>
      </button>
    </div>
  );
}
