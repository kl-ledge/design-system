import { useEffect, useId, useRef, useState, type KeyboardEvent as ReactKeyboardEvent, type ReactNode, type RefObject } from 'react';
import './Menu.css';

export interface MenuTriggerProps {
  ref: RefObject<HTMLButtonElement | null>;
  onClick: () => void;
  'aria-expanded': boolean;
  'aria-haspopup': 'menu';
}
export interface MenuItemSpec {
  id: string; label: string; icon?: { d: readonly string[] }; danger?: boolean; disabled?: boolean;
}
export interface MenuProps {
  /** Render the button; spread the given props on it (they carry the ref). */
  trigger: (props: MenuTriggerProps) => ReactNode;
  items: ReadonlyArray<MenuItemSpec>;
  onSelect: (id: string) => void;
  /** Shown under the items, in the same popup but outside role="menu" (a note on the choice, not a choice); it describes the menu. */
  footer?: ReactNode;
}

const ENABLED = '[role="menuitem"]:not(:disabled)';

/** A popup menu. Arrows, Home and End move between enabled items, Enter selects, Escape closes and refocuses the trigger; a click outside just closes. */
export function Menu({ trigger, items, onSelect, footer }: MenuProps) {
  const [open, setOpen] = useState(false);
  const wrap = useRef<HTMLSpanElement>(null);
  const button = useRef<HTMLButtonElement | null>(null);
  const list = useRef<HTMLDivElement>(null);
  const id = useId();
  const footerId = useId();

  const close = () => { setOpen(false); button.current?.focus(); };
  const closeRef = useRef(close);
  closeRef.current = close;

  useEffect(() => {
    if (open) list.current?.querySelector<HTMLElement>(ENABLED)?.focus();
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const outside = (e: MouseEvent) => { if (!wrap.current?.contains(e.target as Node)) setOpen(false); };
    document.addEventListener('mousedown', outside);
    return () => document.removeEventListener('mousedown', outside);
  }, [open]);

  const onKeyDown = (e: ReactKeyboardEvent) => {
    // Element-level (not window): the innermost overlay handles Escape and stops it there.
    if (e.key === 'Escape') { e.stopPropagation(); close(); return; }
    const els = [...(list.current?.querySelectorAll<HTMLElement>(ENABLED) ?? [])];
    if (els.length === 0) return;
    const at = els.indexOf(document.activeElement as HTMLElement);
    let to: number;
    if (e.key === 'ArrowDown') to = (at + 1) % els.length;
    else if (e.key === 'ArrowUp') to = (at <= 0 ? els.length : at) - 1;
    else if (e.key === 'Home') to = 0;
    else if (e.key === 'End') to = els.length - 1;
    else if (e.key === 'Tab') { setOpen(false); return; }
    else return;
    e.preventDefault();
    els[to]!.focus();
  };

  const menu = (
    <div ref={list} id={id} className={footer === undefined ? 'ds-menu__list' : 'ds-menu__items'} role="menu"
      aria-describedby={footer === undefined ? undefined : footerId} onKeyDown={onKeyDown}>
      {items.map((it) => (
        <button
          key={it.id}
          type="button"
          role="menuitem"
          className="ds-menu__item"
          data-danger={it.danger ? 'true' : undefined}
          disabled={it.disabled}
          onClick={() => { close(); onSelect(it.id); }}
        >
          {it.icon && (
            <svg width={14} height={14} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              {it.icon.d.map((p, i) => <path key={i} d={p} />)}
            </svg>
          )}
          <span>{it.label}</span>
        </button>
      ))}
    </div>
  );

  return (
    <span className="ds-menu" ref={wrap}>
      {trigger({ ref: button, onClick: () => setOpen((o) => !o), 'aria-expanded': open, 'aria-haspopup': 'menu' })}
      {open && (footer === undefined ? menu : (
        <div className="ds-menu__list">
          {menu}
          <div id={footerId} className="ds-menu__footer">{footer}</div>
        </div>
      ))}
    </span>
  );
}
