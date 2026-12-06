/** The expression a bot shows. `readonly` is only a fallback for an unknown expression, never a replacement for a known one. */
export type BotState = 'starting' | 'working' | 'question' | 'approval' | 'idle' | 'done' | 'error' | 'readonly';

/** The agent tool a bot stands for: its silhouette, tint and provider logo. */
export type BotIdentity = 'claude' | 'codex' | 'cursor' | 'omp';

/** Every word the mascots say: their accessible labels and the resident's title. */
export interface BotCopy {
  /** The state part of a bot's label ("Claude Code · Needs your approval"). */
  stateLabel: Record<BotState, string>;
  /** The tool part of a bot's label. */
  toolName: Record<BotIdentity, string>;
  /** The resident mascot's title. */
  residentName: string;
  /** Appended to a read-only bot's label whose state is known. */
  readOnly: string;
  /** Appended to a frozen (connection lost) bot's label. */
  notLive: string;
  /** The resident's title when frozen. */
  residentOffline: string;
}

export const DEFAULT_BOT_COPY: BotCopy = {
  stateLabel: { starting: 'Starting', working: 'Working', approval: 'Needs your approval', question: 'Has a question', idle: 'Available', error: 'Error', done: 'Finished', readonly: 'Read-only' },
  toolName: { claude: 'Claude Code', codex: 'Codex', cursor: 'Cursor Agent', omp: 'omp' },
  residentName: 'Ledge',
  readOnly: 'Read-only',
  notLive: 'Not live',
  residentOffline: 'Ledge · connection lost'
};

/** The defaults with a caller's overrides on top. */
export const botCopy = (copy?: Partial<BotCopy>): BotCopy => (copy ? { ...DEFAULT_BOT_COPY, ...copy } : DEFAULT_BOT_COPY);

/** A bot's accessible label: tool, state, then read-only / not-live markers. */
export function botLabel(c: BotCopy, tool: BotIdentity, state: BotState, readOnly: boolean, frozen: boolean): string {
  return `${c.toolName[tool]} · ${c.stateLabel[state]}${readOnly && state !== 'readonly' ? ` · ${c.readOnly}` : ''}${frozen ? ` · ${c.notLive}` : ''}`;
}
