import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';

// Run after `pnpm build`. Locally it is skipped when dist/ is absent; CI sets REQUIRE_BUILD=1 so a missing build fails instead of skipping.
const index = resolve(__dirname, '../dist/index.html');
const required = process.env.REQUIRE_BUILD === '1';

describe.skipIf(!required && !existsSync(index))('built site', () => {
  it('has a dist/index.html', () => {
    expect(existsSync(index)).toBe(true);
  });
  it('references assets under the Pages base path', () => {
    const html = readFileSync(index, 'utf8');
    expect(html).toMatch(/(src|href)="\/design-system\/assets\//);
    expect(html).not.toMatch(/(src|href)="\/assets\//);
  });
});
