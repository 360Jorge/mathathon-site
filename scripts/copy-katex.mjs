import { createRequire } from 'node:module';
import { cp, mkdir, rm } from 'node:fs/promises';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const require = createRequire(import.meta.url);
const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const dist = dirname(require.resolve('katex'));
const target = join(root, 'public', 'research-site', 'vendor', 'katex');
await rm(target, { recursive: true, force: true });
await mkdir(join(target, 'contrib'), { recursive: true });
for (const file of ['katex.min.js', 'katex.min.css', 'fonts', 'contrib/auto-render.min.js']) {
  await cp(join(dist, file), join(target, file), { recursive: true });
}
console.log('Prepared local KaTeX scripts, styles, and fonts.');
