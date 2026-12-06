import { useRef } from 'react';
import type { KeyboardEvent } from 'react';
import './Segmented.css';

export interface SegmentedOption<T extends string> { value: T; label: string }

/** A radio group in the segmented look: one stop in the tab order, Left/Right/Up/Down wrap, Home/End jump. */
export function Segmented<T extends string>({ label, value, options, onChange }: {
  label: string; value: T; options: ReadonlyArray<SegmentedOption<T>>; onChange: (v: T) => void;
}) {
  const group = useRef<HTMLDivElement>(null);
  const choose = (i: number) => {
    onChange(options[i]!.value);
    group.current?.querySelectorAll<HTMLElement>('[role="radio"]')[i]?.focus();
  };
  const onKeyDown = (e: KeyboardEvent, i: number) => {
    const n = options.length;
    const next = e.key === 'ArrowRight' || e.key === 'ArrowDown' ? (i + 1) % n
      : e.key === 'ArrowLeft' || e.key === 'ArrowUp' ? (i + n - 1) % n
      : e.key === 'Home' ? 0 : e.key === 'End' ? n - 1 : -1;
    if (next < 0) return;
    e.preventDefault();
    choose(next);
  };
  return (
    <div ref={group} role="radiogroup" aria-label={label} className="ds-seg">
      {options.map((o, i) => {
        const on = o.value === value;
        return (
          <button key={o.value} type="button" role="radio" aria-checked={on} tabIndex={on ? 0 : -1}
            className="ds-seg-option" onClick={() => onChange(o.value)} onKeyDown={(e) => onKeyDown(e, i)}>
            {o.label}
          </button>
        );
      })}
    </div>
  );
}
