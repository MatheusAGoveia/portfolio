import { cp, mkdir } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

const root = new URL('../', import.meta.url);
const output = new URL('dist/', root);
const publicFiles = ['index.html', 'assets', 'css', 'js'];

await mkdir(output, { recursive: true });
for (const path of publicFiles) {
  await cp(fileURLToPath(new URL(path, root)), fileURLToPath(new URL(path, output)), { recursive: true });
}
