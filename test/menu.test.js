import assert from 'node:assert/strict';
import { execFile } from 'node:child_process';
import { existsSync } from 'node:fs';
import { mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { test } from 'node:test';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { promisify } from 'node:util';

import { build } from 'esbuild';
import { compile } from 'svelte/compiler';

const run = promisify(execFile);
const fixtureDirectory = dirname(fileURLToPath(import.meta.url));

async function bundle(entry, generate, outfile) {
  await build({
    entryPoints: [join(fixtureDirectory, entry)],
    bundle: true,
    platform: generate === 'ssr' ? 'node' : 'browser',
    outfile,
    plugins: [{
      name: 'svelte',
      setup(builder) {
        builder.onLoad({ filter: /\.svelte$/ }, async ({ path }) => {
          const source = await readFile(path, 'utf8');
          const { js } = compile(source, { filename: path, generate });
          return { contents: js.code };
        });
      }
    }]
  });
}

async function temporaryDirectory(t) {
  const directory = await mkdtemp(join(tmpdir(), 'svelte-contextmenu-'));
  t.after(() => rm(directory, { recursive: true, force: true, maxRetries: 3 }));
  return directory;
}

test('the packaged menu renders in Node without browser globals', async (t) => {
  assert.equal(typeof document, 'undefined');
  assert.equal(typeof window, 'undefined');

  const app = join(await temporaryDirectory(t), 'fixture.cjs');
  await bundle('Fixture.svelte', 'ssr', app);
  const { default: fixture } = await import(pathToFileURL(app));
  const { html } = fixture.default.render();

  assert.match(html, /<ul class="context-menu context-menu-default\b/);
  assert.match(html, /Menu item/);
  assert.doesNotMatch(html, /context-menu-default show/);
});

test('the packaged menu opens and dismisses in Chromium', async (t) => {
  const windowsChrome = join(process.env.ProgramFiles || 'C:\\Program Files', 'Google', 'Chrome', 'Application', 'chrome.exe');
  const browser = process.env.CHROME_BIN || (process.platform === 'win32' && existsSync(windowsChrome)
    ? windowsChrome
    : 'google-chrome');
  const directory = await temporaryDirectory(t);
  const page = join(directory, 'index.html');
  await bundle('browser.js', 'dom', join(directory, 'browser.js'));
  await writeFile(page, '<!doctype html><html><body><script src="browser.js" defer></script></body></html>');

  const { stdout } = await run(browser, [
    '--headless', '--no-sandbox', '--disable-gpu', '--dump-dom',
    `--user-data-dir=${join(directory, 'profile')}`, String(pathToFileURL(page))
  ], { timeout: 30000 });
  assert.match(stdout, /data-test-result="passed"/, stdout);
});
