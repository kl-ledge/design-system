import { fireEvent, render, screen } from '@testing-library/react';
import { useState } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { Menu } from '../src/core/patterns/Menu';
import { Modal } from '../src/core/patterns/Modal';
import { CommandPalette } from '../src/core/patterns/CommandPalette';
import { Sidebar } from '../src/core/patterns/Sidebar';
import { TitleBar, TitleBarCaps } from '../src/core/patterns/TitleBar';
import { Segmented } from '../src/core/primitives/Segmented';

const items = [
  { id: 'a', label: 'Alpha' },
  { id: 'b', label: 'Beta', disabled: true },
  { id: 'c', label: 'Gamma', danger: true }
];
const renderMenu = (onSelect = vi.fn()) =>
  render(<Menu items={items} onSelect={onSelect} trigger={(p) => <button type="button" {...p}>More</button>} />);

describe('Menu', () => {
  it('opens with the first item focused and aria wiring on the trigger', () => {
    renderMenu();
    const trigger = screen.getByRole('button', { name: 'More' });
    expect(trigger).toHaveAttribute('aria-expanded', 'false');
    fireEvent.click(trigger);
    expect(trigger).toHaveAttribute('aria-expanded', 'true');
    expect(screen.getByRole('menu')).toBeInTheDocument();
    expect(document.activeElement).toBe(screen.getByRole('menuitem', { name: 'Alpha' }));
  });
  it('Escape closes and refocuses the trigger', () => {
    renderMenu();
    const trigger = screen.getByRole('button', { name: 'More' });
    fireEvent.click(trigger);
    fireEvent.keyDown(document.activeElement!, { key: 'Escape' });
    expect(screen.queryByRole('menu')).toBeNull();
    expect(document.activeElement).toBe(trigger);
  });
  it('outside mousedown closes', () => {
    renderMenu();
    fireEvent.click(screen.getByRole('button', { name: 'More' }));
    fireEvent.mouseDown(document.body);
    expect(screen.queryByRole('menu')).toBeNull();
  });
  it('ArrowDown skips disabled, wraps, Home/End work', () => {
    renderMenu();
    fireEvent.click(screen.getByRole('button', { name: 'More' }));
    fireEvent.keyDown(document.activeElement!, { key: 'ArrowDown' });
    expect(document.activeElement).toBe(screen.getByRole('menuitem', { name: 'Gamma' }));
    fireEvent.keyDown(document.activeElement!, { key: 'ArrowDown' });
    expect(document.activeElement).toBe(screen.getByRole('menuitem', { name: 'Alpha' }));
    fireEvent.keyDown(document.activeElement!, { key: 'End' });
    expect(document.activeElement).toBe(screen.getByRole('menuitem', { name: 'Gamma' }));
    fireEvent.keyDown(document.activeElement!, { key: 'Home' });
    expect(document.activeElement).toBe(screen.getByRole('menuitem', { name: 'Alpha' }));
  });
  it('selecting calls onSelect, closes and refocuses the trigger', () => {
    const onSelect = vi.fn();
    renderMenu(onSelect);
    fireEvent.click(screen.getByRole('button', { name: 'More' }));
    fireEvent.click(screen.getByRole('menuitem', { name: 'Gamma' }));
    expect(onSelect).toHaveBeenCalledWith('c');
    expect(screen.queryByRole('menu')).toBeNull();
    expect(document.activeElement).toBe(screen.getByRole('button', { name: 'More' }));
  });
});

describe('Menu footer', () => {
  it('shows a note under the items, outside role="menu", describing it', () => {
    render(<Menu items={items} onSelect={() => {}} footer="Applies to new sessions" trigger={(p) => <button type="button" {...p}>More</button>} />);
    fireEvent.click(screen.getByRole('button', { name: 'More' }));
    const menu = screen.getByRole('menu');
    const note = screen.getByText('Applies to new sessions');
    expect(menu).not.toContainElement(note);
    expect(menu).toHaveAttribute('aria-describedby', note.id);
    expect(document.activeElement).toBe(screen.getByRole('menuitem', { name: 'Alpha' }));
    fireEvent.keyDown(document.activeElement!, { key: 'End' });
    expect(document.activeElement).toBe(screen.getByRole('menuitem', { name: 'Gamma' }));
  });
});

describe('Modal', () => {
  const Harness = ({ onClose = () => {} }: { onClose?: () => void }) => {
    const [open, setOpen] = useState(false);
    return (
      <>
        <button type="button" onClick={() => setOpen(true)}>Open</button>
        <Modal open={open} title="Confirm" onClose={() => { onClose(); setOpen(false); }} footer={<button type="button">Last</button>}>
          <input aria-label="Name" />
        </Modal>
      </>
    );
  };
  it('renders nothing when closed, a labelled modal dialog in document.body when open', () => {
    const { container } = render(<Harness />);
    expect(screen.queryByRole('dialog')).toBeNull();
    fireEvent.click(screen.getByRole('button', { name: 'Open' }));
    const dlg = screen.getByRole('dialog', { name: 'Confirm' });
    expect(dlg).toHaveAttribute('aria-modal', 'true');
    expect(container.contains(dlg)).toBe(false);
    expect(document.body.contains(dlg)).toBe(true);
  });
  it('focuses the first focusable and traps Tab', () => {
    render(<Harness />);
    fireEvent.click(screen.getByRole('button', { name: 'Open' }));
    expect(document.activeElement).toBe(screen.getByRole('button', { name: 'Close' }));
    screen.getByRole('button', { name: 'Last' }).focus();
    fireEvent.keyDown(document.activeElement!, { key: 'Tab' });
    expect(document.activeElement).toBe(screen.getByRole('button', { name: 'Close' }));
    fireEvent.keyDown(document.activeElement!, { key: 'Tab', shiftKey: true });
    expect(document.activeElement).toBe(screen.getByRole('button', { name: 'Last' }));
  });
  it('skips roving (tabIndex -1) items: Tab from the checked radio of a last Segmented wraps to the first focusable', () => {
    render(
      <Modal open title="Prefs" onClose={() => {}}>
        <Segmented label="Theme" value="b" options={[{ value: 'a', label: 'A' }, { value: 'b', label: 'B' }, { value: 'c', label: 'C' }]} onChange={() => {}} />
      </Modal>
    );
    screen.getByRole('radio', { name: 'B' }).focus();
    fireEvent.keyDown(document.activeElement!, { key: 'Tab' });
    expect(document.activeElement).toBe(screen.getByRole('button', { name: 'Close' }));
    fireEvent.keyDown(document.activeElement!, { key: 'Tab', shiftKey: true });
    expect(document.activeElement).toBe(screen.getByRole('radio', { name: 'B' }));
  });
  it('Escape calls onClose and focus returns to the opener', () => {
    const onClose = vi.fn();
    render(<Harness onClose={onClose} />);
    const opener = screen.getByRole('button', { name: 'Open' });
    opener.focus();
    fireEvent.click(opener);
    fireEvent.keyDown(document.activeElement!, { key: 'Escape' });
    expect(onClose).toHaveBeenCalledTimes(1);
    expect(screen.queryByRole('dialog')).toBeNull();
    expect(document.activeElement).toBe(opener);
  });
});

describe('Modal icon', () => {
  it('draws a decorative line icon before the title, the name unchanged', () => {
    render(<Modal open title="Report" icon={['M4 22V4']} onClose={() => {}}>x</Modal>);
    const h = screen.getByRole('heading', { name: 'Report' });
    expect(h.querySelector('svg')).toHaveAttribute('aria-hidden', 'true');
    expect(screen.getByRole('dialog', { name: 'Report' })).toBeInTheDocument();
  });
});

describe('nested overlays', () => {
  it('Escape in a Menu inside a Modal closes only the Menu', () => {
    const onClose = vi.fn();
    render(
      <Modal open title="Outer" onClose={onClose}>
        <Menu items={items} onSelect={() => {}} trigger={(p) => <button type="button" {...p}>Inner</button>} />
      </Modal>
    );
    const trigger = screen.getByRole('button', { name: 'Inner' });
    fireEvent.click(trigger);
    expect(screen.getByRole('menu')).toBeInTheDocument();
    fireEvent.keyDown(document.activeElement!, { key: 'Escape' });
    expect(screen.queryByRole('menu')).toBeNull();
    expect(onClose).not.toHaveBeenCalled();
    expect(screen.getByRole('dialog')).toBeInTheDocument();
    expect(document.activeElement).toBe(trigger);
    fireEvent.keyDown(document.activeElement!, { key: 'Escape' });
    expect(onClose).toHaveBeenCalledTimes(1);
  });
});

describe('CommandPalette', () => {
  const cmds = [
    { id: 'settings', label: 'Open Settings', group: 'Go' },
    { id: 'reset', label: 'Reset view', hint: 'R' },
    { id: 'set2', label: 'Set theme' },
    { id: 'quit', label: 'Quit' }
  ];
  it('renders nothing when closed', () => {
    render(<CommandPalette open={false} onClose={() => {}} items={cmds} onRun={() => {}} />);
    expect(screen.queryByRole('combobox')).toBeNull();
  });
  it('filters by case-insensitive substring and focuses the input', () => {
    render(<CommandPalette open onClose={() => {}} items={cmds} onRun={() => {}} />);
    const input = screen.getByPlaceholderText('Search…');
    expect(document.activeElement).toBe(input);
    expect(screen.getAllByRole('option')).toHaveLength(4);
    fireEvent.change(input, { target: { value: 'SET' } });
    expect(screen.getAllByRole('option').map((o) => o.textContent)).toEqual(['Open Settings', 'Reset viewR', 'Set theme']);
    fireEvent.change(input, { target: { value: 'set t' } });
    expect(screen.getAllByRole('option')).toHaveLength(1);
  });
  it('arrows move aria-activedescendant; Enter runs the active item then closes', () => {
    const onRun = vi.fn(), onClose = vi.fn();
    render(<CommandPalette open onClose={onClose} items={cmds} onRun={onRun} />);
    const input = screen.getByRole('combobox');
    const opts = screen.getAllByRole('option');
    expect(input).toHaveAttribute('aria-activedescendant', opts[0]!.id);
    fireEvent.keyDown(input, { key: 'ArrowDown' });
    expect(input).toHaveAttribute('aria-activedescendant', opts[1]!.id);
    expect(opts[1]).toHaveAttribute('aria-selected', 'true');
    fireEvent.keyDown(input, { key: 'Enter' });
    expect(onRun).toHaveBeenCalledWith('reset');
    expect(onClose).toHaveBeenCalled();
  });
  it('Escape closes and focus returns to the opener', () => {
    const onClose = vi.fn();
    const H = () => {
      const [open, setOpen] = useState(false);
      return (<><button type="button" onClick={() => setOpen(true)}>Opener</button>
        <CommandPalette open={open} onClose={() => { onClose(); setOpen(false); }} items={cmds} onRun={() => {}} /></>);
    };
    render(<H />);
    const opener = screen.getByRole('button', { name: 'Opener' });
    opener.focus();
    fireEvent.click(opener);
    expect(document.activeElement).toBe(screen.getByRole('combobox'));
    fireEvent.keyDown(screen.getByRole('combobox'), { key: 'Escape' });
    expect(onClose).toHaveBeenCalled();
    expect(screen.queryByRole('combobox')).toBeNull();
    expect(document.activeElement).toBe(opener);
  });
});

describe('CommandPalette focus and names', () => {
  const cmds = [{ id: 'a', label: 'Alpha' }, { id: 'b', label: 'Beta' }];
  it('names the dialog and the search field (defaults and props)', () => {
    const { rerender } = render(<CommandPalette open onClose={() => {}} items={cmds} onRun={() => {}} />);
    expect(screen.getByRole('dialog', { name: 'Command palette' })).toBeInTheDocument();
    expect(screen.getByRole('combobox', { name: 'Search commands' })).toBeInTheDocument();
    rerender(<CommandPalette open onClose={() => {}} items={cmds} onRun={() => {}} label="Actions" inputLabel="Find an action" />);
    expect(screen.getByRole('dialog', { name: 'Actions' })).toBeInTheDocument();
    expect(screen.getByRole('combobox', { name: 'Find an action' })).toBeInTheDocument();
  });
  it('Tab and Shift+Tab keep focus on the search field', () => {
    render(<><button type="button">Behind</button><CommandPalette open onClose={() => {}} items={cmds} onRun={() => {}} /></>);
    const input = screen.getByRole('combobox');
    expect(fireEvent.keyDown(input, { key: 'Tab' })).toBe(false);
    expect(document.activeElement).toBe(input);
    expect(fireEvent.keyDown(input, { key: 'Tab', shiftKey: true })).toBe(false);
    expect(document.activeElement).toBe(input);
  });
  it('shows the empty state outside the listbox', () => {
    render(<CommandPalette open onClose={() => {}} items={cmds} onRun={() => {}} />);
    fireEvent.change(screen.getByRole('combobox'), { target: { value: 'zzz' } });
    const empty = screen.getByText('No results');
    expect(screen.getByRole('listbox').contains(empty)).toBe(false);
  });
  // React's commit also re-focuses the element that held focus before the commit; the palette's own guard makes this hold without relying on it.
  it('keeps focus where onRun moved it instead of restoring the opener', () => {
    const H = () => {
      const [open, setOpen] = useState(false);
      return (<><button type="button" onClick={() => setOpen(true)}>Opener</button><input aria-label="Target" />
        <CommandPalette open={open} onClose={() => setOpen(false)} items={cmds}
          onRun={() => (screen.getByRole('textbox', { name: 'Target' }) as HTMLInputElement).focus()} /></>);
    };
    render(<H />);
    const opener = screen.getByRole('button', { name: 'Opener' });
    opener.focus();
    fireEvent.click(opener);
    fireEvent.keyDown(screen.getByRole('combobox'), { key: 'Enter' });
    expect(screen.queryByRole('combobox')).toBeNull();
    expect(document.activeElement).toBe(screen.getByRole('textbox', { name: 'Target' }));
  });
});

describe('Sidebar and TitleBar', () => {
  it('Sidebar marks the active item and navigates', () => {
    const onNavigate = vi.fn();
    render(
      <Sidebar header="Brand" footer="v1" activeId="b" onNavigate={onNavigate}
        sections={[{ title: 'Main', items: [{ id: 'a', label: 'Home', badge: 3 }, { id: 'b', label: 'Inbox' }] }]} />
    );
    expect(screen.getByRole('navigation')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Inbox' })).toHaveAttribute('aria-current', 'page');
    expect(screen.getByRole('button', { name: /Home/ })).not.toHaveAttribute('aria-current');
    fireEvent.click(screen.getByRole('button', { name: /Home/ }));
    expect(onNavigate).toHaveBeenCalledWith('a');
  });
  it('TitleBar is a drag region with leading, title and actions', () => {
    render(<TitleBar title="Command" leading={<i>L</i>} actions={<b>A</b>} />);
    const bar = screen.getByText('Command').closest('[data-drag-region]');
    expect(bar).not.toBeNull();
    expect(bar).toContainElement(screen.getByText('L'));
    expect(bar).toContainElement(screen.getByText('A'));
  });
  it('TitleBarCaps: minimise, maximise or restore, close', () => {
    const onMinimize = vi.fn(), onMaximize = vi.fn(), onClose = vi.fn();
    const { rerender } = render(<TitleBarCaps onMinimize={onMinimize} onMaximize={onMaximize} onClose={onClose} />);
    fireEvent.click(screen.getByRole('button', { name: 'Minimize' }));
    fireEvent.click(screen.getByRole('button', { name: 'Maximize' }));
    fireEvent.click(screen.getByRole('button', { name: 'Close' }));
    expect([onMinimize, onMaximize, onClose].map((f) => f.mock.calls.length)).toEqual([1, 1, 1]);
    rerender(<TitleBarCaps maximized onMinimize={onMinimize} onMaximize={onMaximize} onClose={onClose} />);
    expect(screen.getByRole('button', { name: 'Restore' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Close' })).toHaveAttribute('data-close', 'true');
  });
});
