import { readFile, writeFile } from 'node:fs/promises';

const path = new URL('../package/package.json', import.meta.url);
const manifest = JSON.parse(await readFile(path, 'utf8'));

// SvelteKit emits subpath exports in filesystem order, which differs across hosts.
const subpaths = Object.keys(manifest.exports).sort();
manifest.exports = Object.fromEntries(subpaths.map((key) => [key, manifest.exports[key]]));

await writeFile(path, JSON.stringify(manifest, null, 2) + '\n');
