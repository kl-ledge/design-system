const raw = import.meta.glob(['../src/**/*.{tsx,ts,css}', '../tokens/*.css'], { query: '?raw', import: 'default', eager: true }) as Record<string, string>;
const files = new Map(Object.entries(raw).map(([k, v]) => [k.replace(/^(\.\.\/|\/)+/, ''), v]));

/** Raw text of a repo file ('/src/core/primitives/Button.tsx' or 'src/...'). */
export function source(path: string): string {
  return files.get(path.replace(/^\/+/, '')) ?? `/* ${path}: source not found */`;
}
