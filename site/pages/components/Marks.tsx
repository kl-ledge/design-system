import { LedgeMark } from '../../../src/brand/LedgeMark';
import { PROVIDER_TITLES, ProviderLogo, providerOf, type Provider } from '../../../src/brand/ProviderLogo';
import { PropsTable } from '../../PropsTable';
import { ComponentPage, Example } from '../../doc';
import type { PageProps } from '../../page';

const PROVIDERS: Provider[] = ['anthropic', 'openai', 'cursor', 'omp'];

export function MarksPage(p: PageProps) {
  return (
    <ComponentPage {...p}
      lead="LedgeMark is the product icon: a black square, a white L, a red dot, the same in both themes. ProviderLogo is the mark of the company behind an agent tool."
      when={[<><code>LedgeMark</code> in title bars, the app icon, the tray. Below 24 px it switches to a drawing with thicker strokes.</>, <><code>ProviderLogo</code> beside an agent in the chrome; <code>providerOf(tool)</code> maps a tool to its provider.</>, 'Claude keeps its orange; OpenAI and Cursor follow the text colour.']}
      copy={<>LedgeMark copies alone. ProviderLogo needs <code>providers.ts</code> and <code>types.ts</code>. The provider marks are from @lobehub/icons (MIT).</>}
      props={<>
        <h3 className="site-h3">LedgeMark</h3>
        <PropsTable rows={[{ name: 'size', type: 'number', default: '16', description: 'px; 24 and up uses the 64 px drawing.' }]} />
        <h3 className="site-h3">ProviderLogo</h3>
        <PropsTable rows={[
          { name: 'provider', type: "'anthropic' | 'openai' | 'cursor' | 'omp'", description: 'Whose mark; see providerOf(tool).' },
          { name: 'size', type: 'number', default: '14', description: 'px.' }
        ]} />
      </>}>
      <Example title="LedgeMark sizes">
        {[16, 20, 24, 32, 48, 64].map((s) => <span key={s} className="site-icon-size"><LedgeMark size={s} /><span className="mono site-muted">{s}</span></span>)}
      </Example>
      <Example title="ProviderLogo">
        {PROVIDERS.map((pr) => <span key={pr} className="site-icon-size"><ProviderLogo provider={pr} size={24} /><span className="site-muted">{PROVIDER_TITLES[pr]}</span></span>)}
      </Example>
      <Example title="Inline, at text size">
        {(['claude', 'codex', 'cursor', 'omp'] as const).map((t) => <span key={t} className="site-inline-logo"><ProviderLogo provider={providerOf(t)} /> {t}</span>)}
      </Example>
    </ComponentPage>
  );
}
