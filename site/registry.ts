import type { ComponentType } from 'react';
import type { PageProps } from './page';
import { GettingStarted } from './pages/GettingStarted';
import { Colors } from './pages/Colors';
import { Typography } from './pages/Typography';
import { Spacing } from './pages/Spacing';
import { Elevation } from './pages/Elevation';
import { Motion } from './pages/Motion';
import { Icons } from './pages/Icons';
import { Accent } from './pages/Accent';
import { ButtonPage } from './pages/components/Button';
import { BadgePage } from './pages/components/Badge';
import { KbdPage } from './pages/components/Kbd';
import { TabsPage } from './pages/components/Tabs';
import { InputPage } from './pages/components/Input';
import { SwitchPage } from './pages/components/Switch';
import { SegmentedPage } from './pages/components/Segmented';
import { ChipPage } from './pages/components/Chip';
import { ListRowPage } from './pages/components/ListRow';
import { CardPage } from './pages/components/Card';
import { SettingsPage } from './pages/components/Settings';
import { DecisionCardPage } from './pages/components/DecisionCard';
import { ToastPage } from './pages/components/Toast';
import { MenuPage } from './pages/components/Menu';
import { ModalPage } from './pages/components/Modal';
import { CommandPalettePage } from './pages/components/CommandPalette';
import { SidebarPage } from './pages/components/Sidebar';
import { TitleBarPage } from './pages/components/TitleBar';
import { BotPage } from './pages/components/Bot';
import { LogoBotPage } from './pages/components/LogoBot';
import { ResidentPage } from './pages/components/Resident';
import { MarksPage } from './pages/components/Marks';

export const GROUPS = ['Getting started', 'Foundations', 'Primitives', 'Patterns', 'Brand'] as const;
export type Group = (typeof GROUPS)[number];

export interface DocPage {
  path: string;
  group: Group;
  title: string;
  /** Rendered by App with `{ title, sources }`; the page shows `title` as its h1 and `sources` in its CodeTabs. */
  Page: ComponentType<PageProps>;
  /** Repo paths shown in CodeTabs, e.g. '/src/core/primitives/Button.tsx'. */
  sources?: string[];
}

export { source } from './source';

const P = '/src/core/primitives/';
const T = '/src/core/patterns/';
const B = '/src/brand/';
const prim = (name: string, css = true) => [`${P}${name}.tsx`, ...(css ? [`${P}${name}.css`] : [])];
const pat = (name: string) => [`${T}${name}.tsx`, `${T}${name}.css`];

/** Add a page = add one entry here. */
export const PAGES: DocPage[] = [
  { path: 'getting-started', group: 'Getting started', title: 'Getting started', Page: GettingStarted, sources: ['/tokens/tokens.css', '/tokens/base.css', '/tokens/theme-base.css'] },

  { path: 'foundations/colors', group: 'Foundations', title: 'Colors', Page: Colors, sources: ['/tokens/tokens.css', '/tokens/theme-base.css', '/src/core/skin.ts'] },
  { path: 'foundations/typography', group: 'Foundations', title: 'Typography', Page: Typography, sources: ['/tokens/tokens.css', '/tokens/base.css'] },
  { path: 'foundations/spacing', group: 'Foundations', title: 'Spacing and radii', Page: Spacing, sources: ['/tokens/tokens.css'] },
  { path: 'foundations/elevation', group: 'Foundations', title: 'Elevation', Page: Elevation, sources: ['/tokens/tokens.css'] },
  { path: 'foundations/motion', group: 'Foundations', title: 'Motion', Page: Motion, sources: ['/src/core/motion.ts', '/tokens/tokens.css'] },
  { path: 'foundations/icons', group: 'Foundations', title: 'Icons', Page: Icons, sources: prim('Icon', false) },
  { path: 'foundations/accent', group: 'Foundations', title: 'Accent', Page: Accent, sources: ['/src/core/accent.ts', '/src/core/skin.ts'] },

  { path: 'primitives/button', group: 'Primitives', title: 'Button', Page: ButtonPage, sources: prim('Button') },
  { path: 'primitives/badge', group: 'Primitives', title: 'Badge', Page: BadgePage, sources: prim('Badge') },
  { path: 'primitives/chip', group: 'Primitives', title: 'Chip', Page: ChipPage, sources: prim('Chip') },
  { path: 'primitives/kbd', group: 'Primitives', title: 'Kbd', Page: KbdPage, sources: prim('Kbd') },
  { path: 'primitives/input', group: 'Primitives', title: 'Input', Page: InputPage, sources: prim('Input') },
  { path: 'primitives/switch', group: 'Primitives', title: 'Switch', Page: SwitchPage, sources: prim('Switch') },
  { path: 'primitives/segmented', group: 'Primitives', title: 'Segmented', Page: SegmentedPage, sources: prim('Segmented') },
  { path: 'primitives/tabs', group: 'Primitives', title: 'Tabs', Page: TabsPage, sources: prim('Tabs') },

  { path: 'patterns/list-row', group: 'Patterns', title: 'ListRow', Page: ListRowPage, sources: pat('ListRow') },
  { path: 'patterns/card', group: 'Patterns', title: 'Card', Page: CardPage, sources: pat('Card') },
  { path: 'patterns/settings', group: 'Patterns', title: 'Settings', Page: SettingsPage, sources: pat('Settings') },
  { path: 'patterns/decision-card', group: 'Patterns', title: 'DecisionCard', Page: DecisionCardPage, sources: pat('DecisionCard') },
  { path: 'patterns/toast', group: 'Patterns', title: 'Toast', Page: ToastPage, sources: pat('Toast') },
  { path: 'patterns/menu', group: 'Patterns', title: 'Menu', Page: MenuPage, sources: pat('Menu') },
  { path: 'patterns/modal', group: 'Patterns', title: 'Modal', Page: ModalPage, sources: pat('Modal') },
  { path: 'patterns/command-palette', group: 'Patterns', title: 'CommandPalette', Page: CommandPalettePage, sources: pat('CommandPalette') },
  { path: 'patterns/sidebar', group: 'Patterns', title: 'Sidebar', Page: SidebarPage, sources: pat('Sidebar') },
  { path: 'patterns/title-bar', group: 'Patterns', title: 'TitleBar', Page: TitleBarPage, sources: pat('TitleBar') },

  { path: 'brand/bot', group: 'Brand', title: 'Bot', Page: BotPage,
    sources: [`${B}Bot.tsx`, `${B}bots.css`, `${B}types.ts`, `${B}material.ts`, `${B}pose.ts`, `${B}useBotMotion.ts`, '/src/core/motion.ts'] },
  { path: 'brand/logo-bot', group: 'Brand', title: 'LogoBot', Page: LogoBotPage,
    sources: [`${B}LogoBot.tsx`, `${B}logo.css`, `${B}bots.css`, `${B}Bot.tsx`, `${B}types.ts`, `${B}material.ts`, `${B}pose.ts`, `${B}useBotMotion.ts`, '/src/core/motion.ts'] },
  { path: 'brand/resident', group: 'Brand', title: 'ResidentMascot', Page: ResidentPage,
    sources: [`${B}ResidentMascot.tsx`, `${B}resident.css`, `${B}types.ts`, '/src/core/motion.ts'] },
  { path: 'brand/marks', group: 'Brand', title: 'Marks and provider logos', Page: MarksPage,
    sources: [`${B}LedgeMark.tsx`, `${B}ProviderLogo.tsx`, `${B}providers.ts`, `${B}types.ts`] }
];
