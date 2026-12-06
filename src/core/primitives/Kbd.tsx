import type { ReactNode } from 'react';
import './Kbd.css';

export function Kbd({ children, accent }: { children: ReactNode; accent?: boolean }) {
  return (
    <kbd className="ds-kbd mono" data-accent={accent ? 'true' : undefined}>
      {children}
    </kbd>
  );
}
