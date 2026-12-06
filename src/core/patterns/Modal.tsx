import { useEffect, useId, useLayoutEffect, useRef, type KeyboardEvent as ReactKeyboardEvent, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import './Modal.css';

export interface ModalProps {
  open: boolean;
  title: string;
  onClose: () => void;
  children: ReactNode;
  footer?: ReactNode;
  /** aria-label of the close button. */
  closeLabel?: string;
  /** A line icon before the title (24 px grid paths, as an `ICONS` entry's `d`). */
  icon?: readonly string[];
}

const FOCUSABLE = 'a[href], button:not(:disabled), input:not(:disabled), select:not(:disabled), textarea:not(:disabled), [tabindex]:not([tabindex="-1"])';

/** The Tab stops inside `root`, in order: roving items (tabIndex -1, as in Tabs and Segmented) and hidden or inert ones are skipped. */
function tabStops(root: HTMLElement | null): HTMLElement[] {
  if (!root) return [];
  return [...root.querySelectorAll<HTMLElement>(FOCUSABLE)].filter((el) => el.tabIndex >= 0 && !el.closest('[hidden], [inert]'));
}

/** A dialog in a portal on document.body. Focus moves in, Tab stays inside, Escape or a backdrop click closes, focus goes back to the opener. */
export function Modal({ open, title, onClose, children, footer, closeLabel = 'Close', icon }: ModalProps) {
  const id = useId();
  const box = useRef<HTMLElement>(null);
  const opener = useRef<HTMLElement | null>(null);

  useLayoutEffect(() => {
    if (!open) return;
    opener.current = document.activeElement as HTMLElement | null;
    return () => { if (opener.current?.isConnected) opener.current.focus(); };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const first = tabStops(box.current)[0];
    (first ?? box.current)?.focus();
  }, [open]);

  if (!open) return null;

  const trap = (e: ReactKeyboardEvent) => {
    // Element-level (not window): the innermost overlay handles Escape and stops it there.
    if (e.key === 'Escape') { e.stopPropagation(); onClose(); return; }
    if (e.key !== 'Tab') return;
    const els = tabStops(box.current);
    if (els.length === 0) { e.preventDefault(); return; }
    const first = els[0]!, last = els[els.length - 1]!;
    const active = document.activeElement;
    if (e.shiftKey && (active === first || active === box.current)) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && active === last) { e.preventDefault(); first.focus(); }
  };

  return createPortal(
    <div className="ds-modal__backdrop" onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <section ref={box} className="ds-modal" role="dialog" aria-modal="true" aria-labelledby={id} tabIndex={-1} onKeyDown={trap}>
        <header className="ds-modal__head">
          <h2 id={id} className="ds-modal__title">
            {icon && (
              <svg width={15} height={15} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                {icon.map((p, i) => <path key={i} d={p} />)}
              </svg>
            )}
            {title}
          </h2>
          <button type="button" className="ds-modal__close" aria-label={closeLabel} onClick={onClose}>
            <svg width={14} height={14} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </header>
        <div className="ds-modal__body">{children}</div>
        {footer && <footer className="ds-modal__foot">{footer}</footer>}
      </section>
    </div>,
    document.body
  );
}
