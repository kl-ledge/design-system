import { describe, it, expect } from 'vitest';
import { render } from '@testing-library/react';
import { Bot } from '../../src/brand/Bot';
import { LogoBot } from '../../src/brand/LogoBot';
import { DEFAULT_BOT_COPY, type BotCopy, type BotState } from '../../src/brand/types';

const all = (s: string) => ({ starting: s, working: s, approval: s, question: s, idle: s, done: s, error: s, readonly: s }) as Record<BotState, string>;

describe('mascot labels', () => {
  it('speaks English by default', () => {
    expect(DEFAULT_BOT_COPY.stateLabel.approval).toBe('Needs your approval');
    expect(DEFAULT_BOT_COPY.toolName).toEqual({ claude: 'Claude Code', codex: 'Codex', cursor: 'Cursor Agent', omp: 'omp' });
    expect(DEFAULT_BOT_COPY.residentName).toBe('Ledge');
    const { container } = render(<Bot tool="claude" state="question" pose={1} size={32} theme="dark" seed="s1" readOnly frozen />);
    expect(container.querySelector('svg')).toHaveAttribute('aria-label', 'Claude Code · Has a question · Read-only · Not live');
  });

  it('takes a partial copy prop that wins over the defaults', () => {
    const copy: Partial<BotCopy> = { stateLabel: all('fr'), readOnly: 'fr-ro', toolName: { ...DEFAULT_BOT_COPY.toolName, codex: 'Codex CLI' } };
    const { container } = render(<Bot tool="codex" state="working" pose={2} size={32} theme="light" seed="s2" readOnly copy={copy} />);
    expect(container.querySelector('svg')).toHaveAttribute('aria-label', 'Codex CLI · fr · fr-ro');
  });

  it('labels the logo bot from the same copy', () => {
    const { container } = render(<LogoBot tool="cursor" state="idle" size={32} theme="dark" seed="s3" frozen copy={{ notLive: 'frozen' }} />);
    expect(container.querySelector('svg')).toHaveAttribute('aria-label', 'Cursor Agent · Available · frozen');
  });
});
