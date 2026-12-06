import { useState } from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { Button } from '../src/core/primitives/Button';
import { Badge } from '../src/core/primitives/Badge';
import { Kbd } from '../src/core/primitives/Kbd';
import { Tabs, tabIds } from '../src/core/primitives/Tabs';
import { Icon, ICONS } from '../src/core/primitives/Icon';
import { Input } from '../src/core/primitives/Input';
import { Switch } from '../src/core/primitives/Switch';
import { Segmented } from '../src/core/primitives/Segmented';
import { Chip } from '../src/core/primitives/Chip';

const OPTS = [
  { value: 'a', label: 'A' },
  { value: 'b', label: 'B' },
  { value: 'c', label: 'C' }
] as const;

describe('primitives', () => {
  it('Button defaults', () => {
    render(<Button>Go</Button>);
    const b = screen.getByRole('button', { name: 'Go' });
    expect(b).toHaveAttribute('type', 'button');
    expect(b).toHaveAttribute('data-variant', 'outline');
    expect(b).toHaveAttribute('data-size', 'md');
    expect(b).toHaveClass('ds-btn');
  });

  it('Button variant, size and className', () => {
    render(<Button variant="destructive" size="icon" className="x">Del</Button>);
    const b = screen.getByRole('button', { name: 'Del' });
    expect(b).toHaveAttribute('data-variant', 'destructive');
    expect(b).toHaveAttribute('data-size', 'icon');
    expect(b).toHaveClass('ds-btn', 'x');
  });

  it('Badge tone', () => {
    render(<Badge tone="danger">Error</Badge>);
    expect(screen.getByText('Error')).toHaveAttribute('data-tone', 'danger');
  });

  it('Badge defaults to neutral, caps flag', () => {
    render(<Badge caps>Idle</Badge>);
    const b = screen.getByText('Idle');
    expect(b).toHaveAttribute('data-tone', 'neutral');
    expect(b).toHaveAttribute('data-caps', 'true');
  });

  it('Kbd', () => {
    render(<Kbd accent>K</Kbd>);
    expect(screen.getByText('K')).toHaveClass('ds-kbd');
    expect(screen.getByText('K').tagName).toBe('KBD');
  });

  it('Tabs keyboard wraps', () => {
    const onChange = vi.fn();
    render(<Tabs id="t" label="T" value="a" tabs={OPTS} onChange={onChange} />);
    const a = screen.getByRole('tab', { name: 'A' });
    expect(a).toHaveAttribute('aria-selected', 'true');
    expect(a).toHaveAttribute('id', tabIds('t', 'a').tabId);
    fireEvent.keyDown(a, { key: 'ArrowLeft' });
    expect(onChange).toHaveBeenLastCalledWith('c');
    fireEvent.keyDown(a, { key: 'End' });
    expect(onChange).toHaveBeenLastCalledWith('c');
    fireEvent.keyDown(a, { key: 'Home' });
    expect(onChange).toHaveBeenLastCalledWith('a');
    fireEvent.keyDown(a, { key: 'ArrowRight' });
    expect(onChange).toHaveBeenLastCalledWith('b');
  });

  it('Tabs fit: the row and each tab take their label\'s width', () => {
    render(<Tabs id="f" label="F" value="a" tabs={OPTS} onChange={() => {}} fit />);
    expect(screen.getByRole('tablist')).toHaveAttribute('data-fit', 'true');
    render(<Tabs id="g" label="G" value="a" tabs={OPTS} onChange={() => {}} />);
    expect(screen.getByRole('tablist', { name: 'G' })).not.toHaveAttribute('data-fit');
  });

  it('ICONS has the Ledge v0.73.0 risk and play glyphs', () => {
    for (const name of ['eye', 'undo', 'warning', 'play'] as const) expect(ICONS[name].d.length).toBeGreaterThan(0);
  });

  it('Icon renders paths and ICONS has branch', () => {
    const { container } = render(<Icon {...ICONS.dnd} size={20} />);
    const svg = container.querySelector('svg')!;
    expect(svg).toHaveAttribute('width', '20');
    expect(svg).toHaveAttribute('aria-hidden', 'true');
    expect(svg.querySelectorAll('path')).toHaveLength(2);
    expect(ICONS.branch.d.length).toBeGreaterThan(0);
  });

  it('Input invalid', () => {
    render(<Input invalid aria-label="n" />);
    const i = screen.getByLabelText('n');
    expect(i).toHaveAttribute('aria-invalid', 'true');
    expect(i).toHaveClass('ds-input');
  });

  it('Input valid has no aria-invalid', () => {
    render(<Input aria-label="n" />);
    expect(screen.getByLabelText('n')).not.toHaveAttribute('aria-invalid');
  });

  it('Switch toggles', () => {
    const onChange = vi.fn();
    render(<Switch checked={false} onChange={onChange} label="Dark" />);
    const s = screen.getByRole('switch', { name: 'Dark' });
    expect(s).toHaveAttribute('aria-checked', 'false');
    fireEvent.click(s);
    expect(onChange).toHaveBeenCalledWith(true);
  });

  it('Switch disabled does not toggle', () => {
    const onChange = vi.fn();
    render(<Switch checked disabled onChange={onChange} label="Dark" />);
    fireEvent.click(screen.getByRole('switch'));
    expect(onChange).not.toHaveBeenCalled();
  });

  it('Segmented arrows', () => {
    const onChange = vi.fn();
    render(<Segmented label="Pick" value="a" options={OPTS} onChange={onChange} />);
    expect(screen.getByRole('radiogroup', { name: 'Pick' })).toBeInTheDocument();
    const a = screen.getByRole('radio', { name: 'A' });
    expect(a).toHaveAttribute('aria-checked', 'true');
    fireEvent.keyDown(a, { key: 'ArrowRight' });
    expect(onChange).toHaveBeenLastCalledWith('b');
    fireEvent.keyDown(a, { key: 'ArrowLeft' });
    expect(onChange).toHaveBeenLastCalledWith('c');
  });

  it('Segmented click selects (controlled)', () => {
    function Host() {
      const [v, setV] = useState<'a' | 'b' | 'c'>('a');
      return <Segmented label="Pick" value={v} options={OPTS} onChange={setV} />;
    }
    render(<Host />);
    fireEvent.click(screen.getByRole('radio', { name: 'B' }));
    expect(screen.getByRole('radio', { name: 'B' })).toHaveAttribute('aria-checked', 'true');
  });

  it('Chip modifiers', () => {
    render(<Chip dashed mono title="t" icon={ICONS.branch}>main</Chip>);
    const c = screen.getByText('main').closest('.ds-chip')!;
    expect(c).toHaveAttribute('data-dashed', 'true');
    expect(c).toHaveAttribute('data-mono', 'true');
    expect(c).toHaveAttribute('title', 't');
    expect(c.querySelector('svg')).not.toBeNull();
  });
});
