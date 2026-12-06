import type { ReactNode } from 'react';
import './ListRow.css';

export interface ListRowProps {
  leading?: ReactNode;
  title: ReactNode;
  meta?: ReactNode;
  trailing?: ReactNode;
  selected?: boolean;
  onSelect?: () => void;
}

/** One line of a list: leading, title, meta, trailing. A button when selectable, a div otherwise. */
export function ListRow({ leading, title, meta, trailing, selected = false, onSelect }: ListRowProps) {
  const body = (
    <>
      {leading !== undefined && <span className="ds-lrow__leading">{leading}</span>}
      <span className="ds-lrow__title">{title}</span>
      {meta !== undefined && <span className="ds-lrow__meta">{meta}</span>}
      {trailing !== undefined && <span className="ds-lrow__trailing">{trailing}</span>}
    </>
  );
  const common = { className: 'ds-lrow', 'aria-current': selected ? ('true' as const) : undefined };
  return onSelect ? (
    <button type="button" {...common} onClick={onSelect}>
      {body}
    </button>
  ) : (
    <div {...common}>{body}</div>
  );
}
