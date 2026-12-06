import { useEffect, useId, useLayoutEffect, useMemo, useRef, useState, type KeyboardEvent as ReactKeyboardEvent } from 'react';
import './CommandPalette.css';

export interface CommandItem { id: string; label: string; hint?: string; group?: string }
export interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  items: ReadonlyArray<CommandItem>;
  onRun: (id: string) => void;
  placeholder?: string;
  /** Shown when nothing matches. */
  emptyLabel?: string;
  /** The dialog's accessible name. */
  label?: string;
  /** The search field's accessible name. */
  inputLabel?: string;
}

/** A search-and-run palette. Typing filters by case-insensitive substring on the label; arrows move the active item, Enter runs it and closes, Escape closes.
 *  Focus stays on the search field (Tab does not leave the dialog) and goes back to the opener on close, unless `onRun` moved it elsewhere. */
export function CommandPalette({ open, onClose, items, onRun, placeholder = 'Search…', emptyLabel = 'No results', label = 'Command palette', inputLabel = 'Search commands' }: CommandPaletteProps) {
  const [query, setQuery] = useState('');
  const [active, setActive] = useState(0);
  const input = useRef<HTMLInputElement>(null);
  const root = useRef<HTMLDivElement>(null);
  const uid = useId();

  const shown = useMemo(() => {
    const q = query.trim().toLowerCase();
    return q ? items.filter((i) => i.label.toLowerCase().includes(q)) : items;
  }, [items, query]);

  const opener = useRef<HTMLElement | null>(null);
  useLayoutEffect(() => {
    if (!open) return;
    opener.current = document.activeElement as HTMLElement | null;
    const node = root.current;
    return () => {
      // Restore only if focus is still ours (inside the palette, or dropped to body when it closed): onRun may have moved it on purpose.
      const now = document.activeElement;
      const ours = !now || now === document.body || (node?.contains(now) ?? false);
      if (ours && opener.current?.isConnected) opener.current.focus();
    };
  }, [open]);
  useEffect(() => { if (open) { setQuery(''); setActive(0); input.current?.focus(); } }, [open]);
  useEffect(() => { setActive(0); }, [query]);

  if (!open) return null;

  const optId = (i: number) => `${uid}-opt-${i}`;
  const run = (item: CommandItem | undefined) => { if (!item) return; onRun(item.id); onClose(); };

  const onKeyDown = (e: ReactKeyboardEvent) => {
    if (e.key === 'ArrowDown' && shown.length) { e.preventDefault(); setActive((a) => (a + 1) % shown.length); }
    else if (e.key === 'ArrowUp' && shown.length) { e.preventDefault(); setActive((a) => (a - 1 + shown.length) % shown.length); }
    else if (e.key === 'Enter') { e.preventDefault(); run(shown[active]); }
    else if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); onClose(); }
    // The search field is the only focusable: Tab stays on it rather than leaving for the page behind the modal.
    else if (e.key === 'Tab') { e.preventDefault(); input.current?.focus(); }
  };

  let lastGroup: string | undefined;
  return (
    <div className="ds-palette__backdrop" onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div ref={root} className="ds-palette" role="dialog" aria-modal="true" aria-label={label} onKeyDown={onKeyDown}>
        <div className="ds-palette__search">
          <input
            ref={input}
            type="text"
            role="combobox"
            aria-expanded="true"
            aria-controls={`${uid}-list`}
            aria-activedescendant={shown.length ? optId(active) : undefined}
            aria-autocomplete="list"
            aria-label={inputLabel}
            placeholder={placeholder}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
        <div className="ds-palette__results" id={`${uid}-list`} role="listbox">
          {shown.map((it, i) => {
            const heading = it.group && it.group !== lastGroup ? it.group : undefined;
            lastGroup = it.group;
            return (
              <div key={it.id} role="presentation">
                {heading && <div className="ds-palette__group">{heading}</div>}
                <div
                  id={optId(i)}
                  role="option"
                  aria-selected={i === active}
                  className="ds-palette__item"
                  onMouseMove={() => setActive(i)}
                  onClick={() => run(it)}
                >
                  <span className="ds-palette__label">{it.label}</span>
                  {it.hint && <span className="ds-palette__hint">{it.hint}</span>}
                </div>
              </div>
            );
          })}
        </div>
        {shown.length === 0 && <div className="ds-palette__empty" role="status">{emptyLabel}</div>}
      </div>
    </div>
  );
}
