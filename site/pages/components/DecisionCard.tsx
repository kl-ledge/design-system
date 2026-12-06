import { useState } from 'react';
import { DecisionCard, type DecisionChoice } from '../../../src/core/patterns/DecisionCard';
import { PropsTable } from '../../PropsTable';
import { ComponentPage, Example } from '../../doc';
import type { PageProps } from '../../page';

const APPROVAL: DecisionChoice[] = [{ id: 'allow', label: 'Allow', variant: 'primary' }, { id: 'always', label: 'Always allow' }, { id: 'deny', label: 'Deny', variant: 'destructive' }];
const QUESTION: DecisionChoice[] = [{ id: 'a', label: 'Option A', variant: 'primary' }, { id: 'b', label: 'Option B' }];

function Live() {
  const [decided, setDecided] = useState<string | null>(null);
  return (
    <DecisionCard title="Run pnpm build?" body="Claude Code wants to run a command in ~/ledge." choices={APPROVAL}
      status={decided ? 'decided' : 'pending'} decided={decided ? `${APPROVAL.find((c) => c.id === decided)?.label} · just now` : undefined}
      onChoose={setDecided} />
  );
}

export function DecisionCardPage(p: PageProps) {
  const [key, setKey] = useState(0);
  return (
    <ComponentPage {...p}
      lead="A question the agent waits on. Pending, it shows its choices; decided, a quiet line with the outcome."
      when={[<>An <strong>approval</strong> (a tool call to allow) takes the coral tint: it is the person&apos;s turn.</>, <>A <strong>question</strong> takes the amber border.</>, 'Keep one primary choice; destructive for a refusal that stops work.']}
      props={<PropsTable rows={[
        { name: 'title', type: 'ReactNode', description: 'The question.' },
        { name: 'body', type: 'ReactNode', description: 'Context, muted.' },
        { name: 'choices', type: "ReadonlyArray<{ id; label; variant?: 'primary' | 'outline' | 'destructive' }>", description: 'Buttons while pending.' },
        { name: 'onChoose', type: '(id: string) => void', description: 'Called with the chosen id.' },
        { name: 'status', type: "'pending' | 'decided'", default: "'pending'", description: 'Decided hides the choices.' },
        { name: 'kind', type: "'approval' | 'question'", default: "'approval'", description: 'Coral tint or amber border while pending.' },
        { name: 'decided', type: 'string', description: 'The outcome line when decided.' }
      ]} />}>
      <Example title="Approval, pending" stage={false}>
        <div style={{ width: '100%' }}><DecisionCard title="Edit src/App.tsx?" body="Codex wants to change 12 lines." choices={APPROVAL} onChoose={() => {}} /></div>
      </Example>
      <Example title="Question, pending" stage={false}>
        <div style={{ width: '100%' }}><DecisionCard kind="question" title="Which layout do you prefer?" body="A keeps the sidebar, B folds it." choices={QUESTION} onChoose={() => {}} /></div>
      </Example>
      <Example title="Decided" stage={false}>
        <div style={{ width: '100%' }}><DecisionCard status="decided" title="Edit src/App.tsx?" choices={APPROVAL} onChoose={() => {}} decided="Allowed · 2 min ago" /></div>
      </Example>
      <Example title="Try it" stage={false} note={<button type="button" className="site-link" onClick={() => setKey((k) => k + 1)}>Reset</button>}>
        <div style={{ width: '100%' }}><Live key={key} /></div>
      </Example>
    </ComponentPage>
  );
}
