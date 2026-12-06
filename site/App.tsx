import { useEffect, useState } from 'react';
import { PALETTES, DEFAULT_PALETTE } from '../src/core/skin';
import { loadAccent, saveAccent } from '../src/core/accent';
import { Button } from '../src/core/primitives/Button';
import { Icon } from '../src/core/primitives/Icon';
import { GROUPS, PAGES } from './registry';
import { HOME, navigate, useRoute } from './router';
import { applyLook, currentCoral, loadSkin, loadTheme, paletteName, saveSkin, saveTheme, type Skin, type Theme } from './theme';

const SUN = ['M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8z', 'M12 2v2', 'M12 20v2', 'm4.9 4.9 1.4 1.4', 'm17.7 17.7 1.4 1.4', 'M2 12h2', 'M20 12h2', 'm6.3 17.7-1.4 1.4', 'm19.1 4.9-1.4 1.4'];
const MOON = ['M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9z'];

function NotFound() {
  return (
    <>
      <h1>Not found</h1>
      <p><a href={`#/${HOME}`}>Back to the start</a></p>
    </>
  );
}

export function App() {
  const route = useRoute();
  const [theme, setTheme] = useState<Theme>(loadTheme);
  const [skin, setSkin] = useState<Skin>(loadSkin);
  const [accent, setAccent] = useState<string | null>(() => loadAccent());

  // With no accent saved, the picker shows the coral the skin wears (read back once the look is applied).
  const [coral, setCoral] = useState<string>(() => currentCoral());
  useEffect(() => { applyLook({ theme, skin, accent }); setCoral(currentCoral()); }, [theme, skin, accent]);

  const page = PAGES.find(p => p.path === route);
  const Page = page?.Page;
  const pickAccent = (hex: string) => { saveAccent(hex); setAccent(loadAccent()); };

  return (
    <div className="site-shell">
      <header className="site-top">
        <a className="site-brand" href={`#/${HOME}`}>Ledge design system</a>
        <div className="site-tools">
          <label className="site-field">
            <span>Skin</span>
            <select value={skin} onChange={e => { saveSkin(e.target.value); setSkin(e.target.value); }}>
              {PALETTES.map(p => <option key={p.id} value={p.id}>Atelier · {paletteName(p.id)}{p.id === DEFAULT_PALETTE.id ? ' (default)' : ''}</option>)}
              <option value="base">Base</option>
            </select>
          </label>
          <label className="site-field">
            <span>Accent</span>
            <input type="color" value={accent ?? coral} onChange={e => pickAccent(e.target.value)} />
          </label>
          <Button size="sm" onClick={() => { saveAccent(null); setAccent(null); }} disabled={accent === null}>Reset</Button>
          <Button size="icon" variant="ghost" aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            onClick={() => { const t = theme === 'dark' ? 'light' : 'dark'; saveTheme(t); setTheme(t); }}>
            <Icon d={theme === 'dark' ? SUN : MOON} />
          </Button>
        </div>
      </header>
      <nav className="site-nav" aria-label="Pages">
        {GROUPS.map(g => {
          const items = PAGES.filter(p => p.group === g);
          return items.length === 0 ? null : (
            <div key={g} className="site-nav-group">
              <h2>{g}</h2>
              {items.map(p => (
                <a key={p.path} href={`#/${p.path}`} aria-current={p.path === route ? 'page' : undefined}
                  onClick={e => { e.preventDefault(); navigate(p.path); }}>{p.title}</a>
              ))}
            </div>
          );
        })}
      </nav>
      <main className="site-main" key={route}>{Page && page ? <Page title={page.title} sources={page.sources ?? []} /> : <NotFound />}</main>
    </div>
  );
}
