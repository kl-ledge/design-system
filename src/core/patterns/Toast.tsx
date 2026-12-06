import { useEffect, useRef, useState } from 'react';
import './Toast.css';

/** The glyph before the message: a check (`ok`), a warning (`warn`), a red "!" (`bad`) or a link (`info`). */
export type ToastMark = 'ok' | 'warn' | 'bad' | 'info';

const MARK_PATHS: Record<Exclude<ToastMark, 'bad'>, readonly string[]> = {
  ok: ['M20 6 9 17l-5-5'],
  warn: ['M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z', 'M12 9v4', 'M12 17h.01'],
  info: ['M10 14a4 4 0 0 0 5.66 0l3-3a4 4 0 0 0-5.66-5.66l-1 1', 'M14 10a4 4 0 0 0-5.66 0l-3 3a4 4 0 0 0 5.66 5.66l1-1']
};

export interface ToastProps {
  message: string;
  mark?: ToastMark;
  action?: { label: string; onAction: () => void };
  onClose: () => void;
  /** Milliseconds before auto-close. 0 keeps it until closed by the caller. */
  duration?: number;
}

/** A transient status message. The timer pauses while hovered or while focus is inside it (keyboard users reaching the
 *  action), and restarts with the remaining time; with an action, a
 *  line along the bottom shows that time running out (and pauses with it). */
export function Toast({ message, mark, action, onClose, duration = 5000 }: ToastProps) {
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const paused = hovered || focused;
  const root = useRef<HTMLDivElement>(null);
  // A focused child that unmounts (the action removed while the toast stays) sends no blur: re-check focus when the action changes.
  const hasAction = action !== undefined;
  useEffect(() => {
    if (!root.current?.contains(document.activeElement)) setFocused(false);
  }, [hasAction]);
  const remaining = useRef(duration);
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  useEffect(() => {
    if (duration === 0 || paused) return;
    const started = Date.now();
    const id = setTimeout(() => onCloseRef.current(), remaining.current);
    return () => {
      clearTimeout(id);
      remaining.current = Math.max(0, remaining.current - (Date.now() - started));
    };
  }, [paused, duration]);

  return (
    <div ref={root} className="ds-toast" role="status" data-paused={paused || undefined} onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}
      onFocus={() => setFocused(true)}
      onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setFocused(false); }}>
      {mark && (
        <span className="ds-toast__mark" data-mark={mark} aria-hidden="true">
          {mark === 'bad' ? '!' : (
            <svg width={14} height={14} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              {MARK_PATHS[mark].map((p, i) => <path key={i} d={p} />)}
            </svg>
          )}
        </span>
      )}
      <span className="ds-toast__message">{message}</span>
      {action && (
        <button type="button" className="ds-toast__action" onClick={action.onAction}>
          {action.label}
        </button>
      )}
      {action && duration > 0 && <i className="ds-toast__time" style={{ animationDuration: `${duration / 1000}s` }} />}
    </div>
  );
}
