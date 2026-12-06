import { useEffect, useState } from 'react';

export const HOME = 'getting-started';

export function parseHash(hash: string): string {
  const p = hash.replace(/^#\/?/, '').replace(/\/+$/, '');
  return p === '' ? HOME : p;
}

export function useRoute(): string {
  const [route, setRoute] = useState(() => parseHash(location.hash));
  useEffect(() => {
    const on = () => setRoute(parseHash(location.hash));
    on();
    window.addEventListener('hashchange', on);
    return () => window.removeEventListener('hashchange', on);
  }, []);
  return route;
}

export function navigate(path: string): void {
  location.hash = `#/${path}`;
}
