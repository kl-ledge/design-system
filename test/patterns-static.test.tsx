import { act, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { ListRow } from '../src/core/patterns/ListRow';
import { Card } from '../src/core/patterns/Card';
import { SettingsRow, SettingsWell } from '../src/core/patterns/Settings';
import { DecisionCard } from '../src/core/patterns/DecisionCard';
import { Toast } from '../src/core/patterns/Toast';

afterEach(() => vi.useRealTimers());

describe('ListRow', () => {
  it('is a button when onSelect is given, with aria-current when selected', () => {
    const onSelect = vi.fn();
    render(<ListRow title="Row" meta="2m" leading="L" trailing="T" selected onSelect={onSelect} />);
    const row = screen.getByRole('button', { name: /Row/ });
    expect(row).toHaveAttribute('aria-current', 'true');
    fireEvent.click(row);
    expect(onSelect).toHaveBeenCalled();
  });
  it('is a div otherwise', () => {
    render(<ListRow title="Plain" />);
    expect(screen.queryByRole('button')).toBeNull();
    expect(screen.getByText('Plain').closest('.ds-lrow')?.tagName).toBe('DIV');
    expect(screen.getByText('Plain').closest('.ds-lrow')).not.toHaveAttribute('aria-current');
  });
});

describe('Card and Settings', () => {
  it('Card is a labelled section', () => {
    render(<Card title="Stats" actions={<i>act</i>}>body</Card>);
    expect(screen.getByRole('region', { name: 'Stats' })).toHaveTextContent('body');
    expect(screen.getByText('act')).toBeInTheDocument();
  });
  it('SettingsRow shows label, description and control', () => {
    render(<SettingsWell><SettingsRow label="Theme" description="Pick one" control={<button>c</button>} /></SettingsWell>);
    expect(screen.getByText('Theme')).toBeInTheDocument();
    expect(screen.getByText('Pick one')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'c' })).toBeInTheDocument();
  });
});

describe('DecisionCard', () => {
  const choices = [{ id: 'allow', label: 'Allow', variant: 'primary' as const }, { id: 'deny', label: 'Deny' }];
  it('calls onChoose', () => {
    const onChoose = vi.fn();
    render(<DecisionCard title="Run?" choices={choices} onChoose={onChoose} />);
    fireEvent.click(screen.getByRole('button', { name: 'Allow' }));
    expect(onChoose).toHaveBeenCalledWith('allow');
  });
  it('kind: an approval (default) or a question, for the tint', () => {
    const { container, rerender } = render(<DecisionCard title="Run?" choices={[]} onChoose={() => {}} />);
    expect(container.querySelector('.ds-decision')).toHaveAttribute('data-kind', 'approval');
    rerender(<DecisionCard title="Which?" kind="question" choices={[]} onChoose={() => {}} />);
    expect(container.querySelector('.ds-decision')).toHaveAttribute('data-kind', 'question');
  });
  it('hides choices when decided and shows the decision', () => {
    render(<DecisionCard title="Run?" choices={choices} onChoose={() => {}} status="decided" decided="Allowed" />);
    expect(screen.queryByRole('button')).toBeNull();
    expect(screen.getByText('Allowed')).toBeInTheDocument();
  });
});

describe('Toast', () => {
  it('closes after 5000 ms, not before', () => {
    vi.useFakeTimers();
    const onClose = vi.fn();
    render(<Toast message="Saved" onClose={onClose} />);
    expect(screen.getByRole('status')).toHaveTextContent('Saved');
    act(() => { vi.advanceTimersByTime(4999); });
    expect(onClose).not.toHaveBeenCalled();
    act(() => { vi.advanceTimersByTime(1); });
    expect(onClose).toHaveBeenCalledTimes(1);
  });
  it('pauses on hover', () => {
    vi.useFakeTimers();
    const onClose = vi.fn();
    render(<Toast message="Saved" onClose={onClose} />);
    const t = screen.getByRole('status');
    act(() => { vi.advanceTimersByTime(3000); });
    fireEvent.mouseEnter(t);
    act(() => { vi.advanceTimersByTime(10000); });
    expect(onClose).not.toHaveBeenCalled();
    fireEvent.mouseLeave(t); // 2000 ms were left
    act(() => { vi.advanceTimersByTime(1999); });
    expect(onClose).not.toHaveBeenCalled();
    act(() => { vi.advanceTimersByTime(1); });
    expect(onClose).toHaveBeenCalledTimes(1);
  });
  it('pauses while focus is inside (the action) and resumes the remainder on blur', () => {
    vi.useFakeTimers();
    const onClose = vi.fn();
    render(<><Toast message="Deleted" action={{ label: 'Undo', onAction: () => {} }} onClose={onClose} /><button type="button">Elsewhere</button></>);
    act(() => { vi.advanceTimersByTime(3000); });
    const undo = screen.getByRole('button', { name: 'Undo' });
    act(() => { undo.focus(); });
    expect(document.activeElement).toBe(undo);
    expect(screen.getByRole('status')).toHaveAttribute('data-paused', 'true');
    act(() => { vi.advanceTimersByTime(10000); });
    expect(onClose).not.toHaveBeenCalled();
    act(() => { screen.getByRole('button', { name: 'Elsewhere' }).focus(); }); // 2000 ms were left
    act(() => { vi.advanceTimersByTime(1999); });
    expect(onClose).not.toHaveBeenCalled();
    act(() => { vi.advanceTimersByTime(1); });
    expect(onClose).toHaveBeenCalledTimes(1);
  });
  it('resumes when the focused action is removed while the toast stays', () => {
    vi.useFakeTimers();
    const onClose = vi.fn();
    const { rerender } = render(<Toast message="Deleted" action={{ label: 'Undo', onAction: () => {} }} onClose={onClose} />);
    act(() => { vi.advanceTimersByTime(3000); });
    act(() => { screen.getByRole('button', { name: 'Undo' }).focus(); });
    act(() => { vi.advanceTimersByTime(10000); });
    expect(onClose).not.toHaveBeenCalled();
    rerender(<Toast message="Restored" onClose={onClose} />);
    expect(screen.getByRole('status')).not.toHaveAttribute('data-paused');
    act(() => { vi.advanceTimersByTime(2000); });
    expect(onClose).toHaveBeenCalledTimes(1);
  });
  it('duration 0 is sticky', () => {
    vi.useFakeTimers();
    const onClose = vi.fn();
    render(<Toast message="Sticky" duration={0} onClose={onClose} />);
    act(() => { vi.advanceTimersByTime(60000); });
    expect(onClose).not.toHaveBeenCalled();
  });
  it('mark puts a decorative glyph before the message', () => {
    const { container, rerender } = render(<Toast message="Done" mark="ok" onClose={() => {}} duration={0} />);
    const mk = container.querySelector('.ds-toast__mark')!;
    expect(mk).toHaveAttribute('data-mark', 'ok');
    expect(mk).toHaveAttribute('aria-hidden', 'true');
    expect(mk.querySelector('svg')).not.toBeNull();
    rerender(<Toast message="Failed" mark="bad" onClose={() => {}} duration={0} />);
    expect(container.querySelector('.ds-toast__mark')).toHaveTextContent('!');
    rerender(<Toast message="Plain" onClose={() => {}} duration={0} />);
    expect(container.querySelector('.ds-toast__mark')).toBeNull();
  });
  it('a timed toast with an action shows its remaining time, paused on hover', () => {
    const { container, rerender } = render(<Toast message="Deleted" action={{ label: 'Undo', onAction: () => {} }} onClose={() => {}} duration={4000} />);
    const time = container.querySelector<HTMLElement>('.ds-toast__time')!;
    expect(time.style.animationDuration).toBe('4s');
    fireEvent.mouseEnter(screen.getByRole('status'));
    expect(container.querySelector('.ds-toast')).toHaveAttribute('data-paused', 'true');
    rerender(<Toast message="Deleted" action={{ label: 'Undo', onAction: () => {} }} onClose={() => {}} duration={0} />);
    expect(container.querySelector('.ds-toast__time')).toBeNull();
  });
  it('action fires onAction', () => {
    const onAction = vi.fn();
    render(<Toast message="Deleted" action={{ label: 'Undo', onAction }} onClose={() => {}} duration={0} />);
    fireEvent.click(screen.getByRole('button', { name: 'Undo' }));
    expect(onAction).toHaveBeenCalled();
  });
});
