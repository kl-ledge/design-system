import type { KeyboardEvent } from 'react';
import './Tabs.css';

export interface TabItem<T extends string> { value: T; label: string }

/** The ids a tab and its panel share: the panel renders with `id={panelId}` and `aria-labelledby={tabId}`. */
export const tabIds = (id: string, value: string) => ({ tabId: `${id}-tab-${value}`, panelId: `${id}-panel-${value}` });

/** A row of tabs in the segmented look: one tab in the tab order, Left/Right wrap, Home/End jump, and a tab chosen
 *  from the keyboard takes focus. The caller renders the chosen panel with `tabIds`. `fit`: each tab at its label's
 *  width, the row too, instead of tabs sharing the row's width. */
export function Tabs<T extends string>({ id, label, value, tabs, onChange, fit = false }: {
  id: string; label: string; value: T; tabs: ReadonlyArray<TabItem<T>>; onChange: (v: T) => void; fit?: boolean;
}) {
  const choose = (v: T) => { onChange(v); document.getElementById(tabIds(id, v).tabId)?.focus(); };
  const onKeyDown = (e: KeyboardEvent, i: number) => {
    const n = tabs.length;
    const to = e.key === 'ArrowRight' ? (i + 1) % n : e.key === 'ArrowLeft' ? (i + n - 1) % n : e.key === 'Home' ? 0 : e.key === 'End' ? n - 1 : -1;
    if (to < 0) return;
    e.preventDefault();
    choose(tabs[to]!.value);
  };
  return (
    <div role="tablist" aria-label={label} className="ds-tabs" data-fit={fit || undefined}>
      {tabs.map((tab, i) => {
        const on = tab.value === value;
        const { tabId, panelId } = tabIds(id, tab.value);
        return (
          <button key={tab.value} type="button" role="tab" id={tabId} aria-selected={on} aria-controls={panelId}
            tabIndex={on ? 0 : -1} className="ds-tab" onClick={() => onChange(tab.value)} onKeyDown={(e) => onKeyDown(e, i)}>
            {tab.label}
          </button>
        );
      })}
    </div>
  );
}
