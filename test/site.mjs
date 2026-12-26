import { execFileSync } from 'node:child_process';
import { readFile, mkdir, writeFile } from 'node:fs/promises';
import { createServer } from 'node:http';
import { resolve, extname, sep } from 'node:path';
import assert from 'node:assert/strict';
import { chromium } from 'playwright';
import AxeBuilder from '@axe-core/playwright';

const base = '/svelte-contextmenu';
if (!process.env.REUSE_BUILD)
  execFileSync(process.execPath, ['node_modules/vite/bin/vite.js', 'build'], {
    env: { ...process.env, BASE_PATH: base },
    stdio: 'inherit',
  });
const root = resolve('build');
const server = createServer(async (req, res) => {
  const url = new URL(req.url, 'http://localhost');
  const file = resolve(
    root,
    url.pathname.slice(base.length + 1) + (url.pathname.endsWith('/') ? 'index.html' : ''),
  );
  try {
    if (!url.pathname.startsWith(base + '/') || !file.startsWith(root + sep)) throw Error();
    const data = await readFile(file);
    res.setHeader(
      'Content-Type',
      {
        '.js': 'application/javascript',
        '.css': 'text/css',
        '.html': 'text/html',
        '.json': 'application/json',
      }[extname(file)] || 'application/octet-stream',
    );
    res.end(data);
  } catch {
    res.writeHead(404);
    res.end();
  }
});
await new Promise((done) => server.listen(0, '127.0.0.1', done));
const origin = 'http://127.0.0.1:' + server.address().port,
  home = origin + base + '/';
const browser = await chromium.launch();
const errors = [];
try {
  const ctx = await browser.newContext({ permissions: ['clipboard-read', 'clipboard-write'] });
  const page = await ctx.newPage();
  page.setDefaultTimeout(5000);
  const watch = (p) => {
    p.on('pageerror', (e) => {
      console.log(e.message);
      errors.push(e.message);
    });
    p.on('console', (m) => {
      if (/hydration/i.test(m.text())) errors.push(m.text());
    });
    p.on('response', (r) => {
      if (r.status() >= 400) errors.push(r.url());
    });
  };
  watch(page);
  const shot = async (p, name) => {
    if (process.env.SHOTS) await p.screenshot({ path: resolve(process.env.SHOTS, name + '.png') });
  };
  const actions = page.getByRole('button', { name: /Actions for/ }).first();
  const menu = page.locator('.context-menu:visible');
  const get = (label) =>
    page.getByLabel(label, { exact: !['Content', 'Placement', 'Preset'].includes(label) });
  const button = (name) => page.getByRole('button', { name, exact: true }).first();
  const snippets = new Set();
  for (const path of [
    '',
    'docs/',
    'docs/examples/',
    'docs/api/',
    'docs/migration/',
    'docs/settings/',
    'public/',
    'playground/',
  ]) {
    const response = await page.goto(home + path, { waitUntil: 'networkidle' });
    assert.equal(response.status(), 200);
    assert(await page.locator('h1').isVisible());
    for (const s of await page.locator('pre code').allTextContents()) snippets.add(s);
    for (const href of await page.locator('a[href]').evaluateAll((nodes) => nodes.map((e) => e.href))) {
      if (href.startsWith(origin)) assert.equal((await fetch(href)).status, 200, href);
    }
    assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), path);
    if (!path) {
      await actions.click({ button: 'right' });
      await menu.waitFor();
      await shot(page, 'first-menu');
      await page.keyboard.press('Escape');
      assert(await actions.evaluate((el) => el === document.activeElement));
      await page.keyboard.press('Enter');
      await menu.waitFor();
      await page.keyboard.press('Enter');
      await page.getByText('Edited Field notes.md', { exact: true }).waitFor();
      await button('Reset files').click();
    }
    if (path === 'docs/settings/') {
      const bg = [];
      for (const preview of await page.locator('.preview').all()) {
        console.log('testing preset', bg.length);
        await preview.scrollIntoViewIfNeeded();
        await page.evaluate(
          () => new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve))),
        );
        await preview
          .getByRole('button', { name: /Actions for/ })
          .first()
          .click();
        await menu.waitFor();
        bg.push(
          await menu.evaluate((el) => [
            el.className,
            getComputedStyle(el).backgroundColor,
            getComputedStyle(el).getPropertyValue('--popright-bg'),
            getComputedStyle(el).getPropertyValue('--bs-body-bg'),
          ]),
        );
        await page.keyboard.press('Escape');
      }
      console.log('Preset backgrounds', bg);
      for (const row of bg.slice(0, 3)) assert.notEqual(row[1], 'rgba(0, 0, 0, 0)');
      assert.equal(bg[3][1], 'rgba(0, 0, 0, 0)');
    }
    if (['', 'playground/', 'docs/api/'].includes(path)) {
      const { violations } = await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa', 'wcag21aa'])
        .analyze();
      console.log(
        'axe',
        path,
        violations.map((v) => [v.id, v.nodes[0].target]),
      );
      assert.deepEqual(
        violations.filter((v) => ['serious', 'critical'].includes(v.impact)).map((v) => v.id),
        [],
      );
    }
  }
  await page.reload({ waitUntil: 'networkidle' });
  const text = 'A "quote" {name} </script><b> &';
  await get('First label').fill(text);
  await get('Submenu').check();
  await get('Persistent checkbox').check();
  await button('Copy Svelte').click();
  const source = await page.evaluate(() => navigator.clipboard.readText());
  assert(source.includes('CheckboxItem') && source.includes('\\u003c'));
  snippets.add(source);
  await button('Copy share link').click();
  const url = await page.evaluate(() => navigator.clipboard.readText());
  await button('Reset').click();
  assert.equal(await get('First label').inputValue(), 'Rename');
  await page.goto(url);
  await page.reload({ waitUntil: 'networkidle' });
  assert.equal(await get('First label').inputValue(), text);
  await get('Content').selectOption({ label: 'Data' });
  await get('Placement').selectOption({ label: 'Dropdown' });
  await get('Preset').selectOption({ label: 'Bootstrap' });
  snippets.add(await page.locator('pre code').innerText());
  await actions.click();
  await menu.waitFor();
  assert(await menu.getByText(text, { exact: true }).isVisible());
  await page.getByRole('link', { name: 'Docs', exact: true }).click();
  await page.waitForURL(home + 'docs/');
  assert.equal(await menu.count(), 0);
  await page.goto(home + 'playground/#v1=%FF', { waitUntil: 'networkidle' });
  assert.equal(await get('First label').inputValue(), 'Rename');
  await page.getByLabel('Toggle color scheme').click();
  await shot(page, 'playground-dark');
  const phone = await browser.newPage({
    viewport: { width: 390, height: 844 },
    hasTouch: true,
    isMobile: true,
  });
  watch(phone);
  await phone.goto(home, { waitUntil: 'networkidle' });
  await phone
    .getByRole('button', { name: /Actions for/ })
    .first()
    .tap();
  await phone.locator('.context-menu:visible').waitFor();
  await shot(phone, 'phone');
  for (const path of ['', 'playground/', 'docs/settings/']) {
    await phone.goto(home + path, { waitUntil: 'networkidle' });
    assert(
      await phone.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
      'overflow ' + path,
    );
  }
  if (process.env.SNIPPETS) {
    await mkdir(process.env.SNIPPETS, { recursive: true });
    let i = 0;
    for (const snippet of snippets)
      await writeFile(resolve(process.env.SNIPPETS, 'Example' + ++i + '.svelte'), snippet);
  }
  assert.deepEqual(errors, []);
  console.log('Static site passed', browser.version(), snippets.size, 'examples');
} finally {
  await browser.close();
  server.close();
}
