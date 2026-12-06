import type { ReactNode } from 'react';
import './Sidebar.css';

export interface SidebarItem { id: string; label: string; icon?: { d: readonly string[] }; badge?: ReactNode }
export interface SidebarSection { title?: string; items: ReadonlyArray<SidebarItem> }
export interface SidebarProps {
  header?: ReactNode;
  sections: ReadonlyArray<SidebarSection>;
  activeId?: string;
  onNavigate: (id: string) => void;
  footer?: ReactNode;
  /** aria-label of the nav landmark. */
  label?: string;
}

/** A navigation sidebar: optional header and footer around titled sections of items. The active item carries aria-current="page". */
export function Sidebar({ header, sections, activeId, onNavigate, footer, label = 'Main' }: SidebarProps) {
  return (
    <nav className="ds-sidebar" aria-label={label}>
      {header && <div className="ds-sidebar__header">{header}</div>}
      <div className="ds-sidebar__body">
        {sections.map((s, si) => (
          <div className="ds-sidebar__section" key={s.title ?? si}>
            {s.title && <div className="ds-sidebar__title">{s.title}</div>}
            {s.items.map((it) => (
              <button
                key={it.id}
                type="button"
                className="ds-sidebar__item"
                aria-current={it.id === activeId ? 'page' : undefined}
                onClick={() => onNavigate(it.id)}
              >
                {it.icon && (
                  <svg width={16} height={16} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    {it.icon.d.map((p, i) => <path key={i} d={p} />)}
                  </svg>
                )}
                <span className="ds-sidebar__label">{it.label}</span>
                {it.badge != null && <span className="ds-sidebar__badge">{it.badge}</span>}
              </button>
            ))}
          </div>
        ))}
      </div>
      {footer && <div className="ds-sidebar__footer">{footer}</div>}
    </nav>
  );
}
