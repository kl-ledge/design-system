import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent, act } from '@testing-library/react';
import { ResidentMascot } from '../../src/brand/ResidentMascot';

describe('the resident Ledge mascot', () => {
  it('finishes a hover greeting and releases its animation clock on unmount', () => {
    vi.useFakeTimers();
    try {
      const { unmount } = render(<ResidentMascot size={48} theme="dark" />);
      const face = screen.getByRole('img', { name: 'Ledge' });
      fireEvent.mouseEnter(face);
      expect(face).toHaveAttribute('data-gesture', 'happy');
      act(() => vi.advanceTimersByTime(900));
      expect(face).not.toHaveAttribute('data-gesture');
      unmount();
      expect(vi.getTimerCount()).toBe(0);
    } finally { vi.useRealTimers(); }
  });

  it('names itself from the copy prop, offline when frozen', () => {
    const { rerender, container } = render(<ResidentMascot size={48} theme="dark" copy={{ residentName: 'Watcher' }} />);
    expect(container.querySelector('title')).toHaveTextContent('Watcher');
    rerender(<ResidentMascot size={48} theme="dark" frozen />);
    expect(container.querySelector('title')).toHaveTextContent('Ledge · connection lost');
  });

  it('goes quiet under reduced motion, from the prop or the OS', () => {
    const { container, rerender } = render(<ResidentMascot size={48} theme="light" reducedMotion />);
    expect(container.querySelector('svg')).toHaveAttribute('data-quiet', 'true');
    rerender(<ResidentMascot size={48} theme="light" />);
    expect(container.querySelector('svg')).toHaveAttribute('data-quiet', 'false');
    vi.stubGlobal('matchMedia', (q: string) => ({ media: q, matches: true, addEventListener() {}, removeEventListener() {} }));
    try {
      const os = render(<ResidentMascot size={48} theme="light" />);
      expect(os.container.querySelector('svg')).toHaveAttribute('data-quiet', 'true');
      os.rerender(<ResidentMascot size={48} theme="light" reducedMotion={false} />);
      expect(os.container.querySelector('svg')).toHaveAttribute('data-quiet', 'true');
    } finally { vi.unstubAllGlobals(); }
  });
});
