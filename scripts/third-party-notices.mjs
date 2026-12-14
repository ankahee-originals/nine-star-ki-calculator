// Copy the actual installed runtime license texts into the deployable output.
import { readFile, writeFile, readdir } from 'node:fs/promises';
import { createRequire } from 'node:module';
import { dirname, join } from 'node:path';
const req = createRequire(import.meta.url);
const seen = new Set();
const notices = ['THIRD-PARTY NOTICES\nThird-party components are governed by their own licenses.'];
async function visit(name, resolver) {
  const manifest = resolver.resolve(name + '/package.json');
  if (seen.has(manifest)) return;
  seen.add(manifest);
  const dir = dirname(manifest);
  const info = JSON.parse(await readFile(manifest, 'utf8'));
  const files = (await readdir(dir)).filter(x => /^(licen[cs]e|copying|notice)([.-].*)?$/i.test(x));
  if (!files.length) throw new Error('Missing license file: ' + name);
  for (const file of files) notices.push(`${info.name} ${info.version} — ${file}\n${await readFile(join(dir, file), 'utf8')}`);
  for (const dep of Object.keys(info.dependencies || {})) await visit(dep, createRequire(manifest));
}
for (const name of ['react', 'react-dom']) await visit(name, req);
await writeFile('dist/THIRD-PARTY-NOTICES.txt', notices.join('\n\n--------------------------------------------------\n\n') + '\n');
