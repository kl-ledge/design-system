import { useEffect, useRef, useState } from 'react';
import { Button } from '../src/core/primitives/Button';
import { copyText } from './clipboard';
import { source } from './source';

type CopyState = 'idle' | 'copied' | 'failed';
const COPY_LABEL: Record<CopyState, string> = { idle: 'Copy', copied: 'Copied', failed: 'Copy failed' };

/** A Copy button that says "Copied" only when the clipboard took the text. */
export function CopyButton({ text, label = 'Copy' }: { text: string; label?: string }) {
  const [state, setState] = useState<CopyState>('idle');
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);
  const copy = async () => {
    const ok = await copyText(text);
    setState(ok ? 'copied' : 'failed');
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setState('idle'), 1500);
  };
  return <Button size="sm" variant="ghost" onClick={copy}>{state === 'idle' ? label : COPY_LABEL[state]}</Button>;
}

/** One tab per repo file, the raw source underneath, and a Copy button. Back to the first tab when `files` changes. */
export function CodeTabs({ files }: { files: string[] }) {
  const key = files.join('\n');
  const [tab, setTab] = useState({ key, active: 0 });
  if (tab.key !== key) setTab({ key, active: 0 });
  const active = tab.key === key ? tab.active : 0;
  const file = files[Math.min(active, files.length - 1)];
  if (file === undefined) return null;
  const text = source(file);
  return (
    <div className="site-code">
      <div className="site-code-bar">
        <div role="tablist" aria-label="Source files" className="site-code-tabs">
          {files.map((f, i) => (
            <button key={f} role="tab" type="button" aria-selected={i === active} title={f} className="mono" onClick={() => setTab({ key, active: i })}>{f.split('/').pop()}</button>
          ))}
        </div>
        <CopyButton text={text} />
      </div>
      <pre><code>{text}</code></pre>
    </div>
  );
}

/** A static snippet (not a repo file) with its own Copy button. */
export function CodeBlock({ code, lang }: { code: string; lang?: string }) {
  return (
    <div className="site-code site-snippet">
      <div className="site-code-bar">
        <span className="site-code-lang mono">{lang ?? ''}</span>
        <CopyButton text={code} />
      </div>
      <pre><code>{code}</code></pre>
    </div>
  );
}
