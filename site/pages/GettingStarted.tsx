import { CodeBlock, CodeTabs } from '../CodeTabs';
import { Section } from '../doc';
import type { PageProps } from '../page';

const GEIST = `<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Geist:wght@400;500;600;700&family=Geist+Mono:wght@400;500&display=swap" />`;

const IMPORT_TOKENS = `// once, at your entry point (base.css imports tokens.css and theme-base.css)
import './tokens/base.css';`;

const TREE = `your-app/src/
  tokens/
    tokens.css        the Atelier look, light and dark (required)
    base.css          body font, focus ring, scrollbars (required)
    theme-base.css    the older neutral/red look (optional)
  ui/
    Button.tsx        copied as is
    Button.css        imported by Button.tsx`;

const USE = `import { Button } from './ui/Button';

<Button variant="primary">Approve</Button>`;

const THEME = `<html data-theme="dark">   <!-- or "light"; the default is light -->
<html data-theme="dark" data-skin="base">   <!-- the older neutral look, needs theme-base.css -->`;

const RUNTIME = `import { applySkin, PALETTES } from './core/skin';
import { applyAccent } from './core/accent';

const theme = 'dark';
const accent = '#3366ff';          // or null for the palette's own coral

// Wear a palette: accent first, then the skin (it folds the accent in).
applyAccent(accent, theme);
applySkin({ theme, palette: PALETTES.find(p => p.id === 'sauge'), accent });

// Back to tokens.css: skin off first, then the accent.
applySkin(null);
applyAccent(accent, theme);`;

export function GettingStarted({ title, sources }: PageProps) {
  return (
    <>
      <h1>{title}</h1>
      <p className="site-lead">
        The Ledge design system is a reference base, not a package. Nothing is published and there is nothing to install:
        you copy the tokens and the files of the components you want into your own project, and they are yours to change.
        Every snippet on this site is the real file from the repository.
      </p>

      <Section title="1. Copy the tokens">
        <p>
          Copy the <code>tokens/</code> folder. <code>tokens.css</code> holds every colour, size and duration, in light and dark;
          its default is Ledge&apos;s <em>Atelier</em> look, palette <em>Établi</em>. <code>base.css</code> imports it and sets
          the body font, the focus ring and thin scrollbars. <code>theme-base.css</code> is optional: keep it only if you want
          the older neutral look (drop its <code>@import</code> line from <code>base.css</code> otherwise).
        </p>
        <CodeBlock code={TREE} lang="tree" />
      </Section>

      <Section title="2. Add Geist and base.css">
        <p>The type is Geist and Geist Mono. Add the font link to your HTML head, then import <code>base.css</code> once.</p>
        <CodeBlock code={GEIST} lang="html" />
        <CodeBlock code={IMPORT_TOKENS} lang="ts" />
      </Section>

      <Section title="3. Copy a component">
        <p>
          Open a component&apos;s page, copy its <code>.tsx</code> and its <code>.css</code> into the same folder. A component
          imports only React and its own stylesheet, so it works alone. The brand components (bots, resident) also need{' '}
          <code>src/core/motion.ts</code>, at <code>../core/motion</code> from them, and their sibling helpers listed on their page.
        </p>
        <CodeBlock code={USE} lang="tsx" />
      </Section>

      <Section title="Theming">
        <p>
          Light or dark is the <code>data-theme</code> attribute on <code>&lt;html&gt;</code>. The look switches with{' '}
          <code>data-skin</code>: unset is Atelier, <code>base</code> is the older neutral look.
        </p>
        <CodeBlock code={THEME} lang="html" />
        <p>
          Optional: to wear another Atelier palette or a chosen accent at runtime, copy <code>src/core/skin.ts</code> and{' '}
          <code>src/core/accent.ts</code> together (<code>skin.ts</code> imports <code>accent.ts</code>). Both write inline
          custom properties on the root, some of them the same, so the order matters:
        </p>
        <CodeBlock code={RUNTIME} lang="ts" />
        <p>Use the Skin, Accent and theme controls in the top bar to see every page in each look.</p>
      </Section>

      <Section title="Requirements">
        <ul className="site-list">
          <li>React 19 (components use <code>ref</code> as a prop and React 19&apos;s <code>useId</code> format).</li>
          <li><code>react-dom</code> for <code>Modal</code>, which renders in a portal.</li>
          <li>A bundler that imports CSS from JavaScript (Vite, webpack, Next.js, …).</li>
          <li>Browsers with <code>color-mix()</code> and <code>@property</code> (current Chrome, Edge, Firefox, Safari).</li>
        </ul>
      </Section>

      <Section title="The token files">
        <CodeTabs files={sources} />
      </Section>
    </>
  );
}
