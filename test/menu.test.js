import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createServer } from 'vite';
import { svelte } from '@sveltejs/vite-plugin-svelte';
import { chromium } from 'playwright';
import { resolve } from 'node:path';
import { exercise } from './compatibility.mjs';

test('packaged Node SSR and Chromium hydration', async (t) => {
  const server = await createServer({
    configFile: false,
    logLevel: 'error',
    server: { host: '127.0.0.1', port: 0 },
    plugins: [svelte({ configFile: false })],
    resolve: { alias: { 'svelte-contextmenu': resolve('dist/index.js') } },
    ssr: { noExternal: ['popright'] },
  });
  t.after(() => server.close());
  await server.listen();
  const { render } = await server.ssrLoadModule('svelte/server');
  const fixtures = {};
  for (const name of ['Fixture', 'Compatibility']) {
    const file = '/test/' + name + '.svelte';
    const view = await server.ssrLoadModule(file);
    const { body } = render(view.default);
    assert.match(body, /Copy/);
    assert.equal(typeof document, 'undefined');
    fixtures[name] =
      '<!doctype html><html lang="en"><title>Menu tests</title><main>' +
      body +
      '</main><script type="module" src="/test/mount.js"></script></html>';
  }

  const browser = await chromium.launch();
  t.after(() => browser.close());
  const page = await browser.newPage({ viewport: { width: 800, height: 500 } });
  page.setDefaultTimeout(4500);
  const errors = [];
  page.on('pageerror', (err) => {
    console.error(err);
    errors.push(err.message);
  });
  page.on('console', (msg) => {
    if (/hydration|error/i.test(msg.text())) {
      console.error(msg.text());
      errors.push(msg.text());
    }
  });
  async function visit(name) {
    await page.route('**/' + name, (route) =>
      route.fulfill({ body: fixtures[name], contentType: 'text/html' }),
    );
    await page.goto(server.resolvedUrls.local[0] + name);
    await page.waitForSelector('body[ready]');
  }
  await visit('Compatibility');
  await exercise(page, process.env.SHOTS);
  await page.locator('#one').click();
  await page.locator('#store').evaluate((button) => button.click());
  await page.locator('button.updated').waitFor();
  await visit('Fixture');
  const showing = page.locator('.context-menu:visible');
  const key = (k) => page.keyboard.press(k);
  const click = (selector) => page.locator(selector).click();
  await page.locator('#one').click({ button: 'right' });
  await showing.waitFor();
  await click('strong');
  await page.waitForSelector('.context-menu:visible', { state: 'hidden' });
  assert.match(await page.locator('output').textContent(), /^1 false/);
  await click('#one');
  await page.getByText('Toggle', { exact: true }).click();
  assert.equal(await showing.count(), 1);
  await showing.locator('input').focus();
  await key('Space');
  assert.match(await page.locator('output').textContent(), /^1 false/);
  await key('Escape');
  assert.equal(await page.evaluate(() => document.activeElement.id), 'one');
  await click('#drop');
  await key('Space');
  assert.match(await page.locator('output').textContent(), /^1 true/);
  await key('ArrowDown');
  await key('ArrowRight');
  await page.getByText('Duplicate').waitFor();
  await key('ArrowLeft');
  assert.equal(await showing.count(), 1);
  await key('ArrowRight');
  await key('Enter');
  assert.match(await page.locator('output').textContent(), /^2 true/);
  await click('#data');
  await showing.locator('.file-icon').first().waitFor();
  assert.equal(await showing.locator('.hint').count(), 1);
  assert.equal(await showing.locator('.fw-bold').count(), 2);
  assert.equal(await showing.getByText('Hidden').count(), 0);
  await key('Escape');
  await click('#disable');
  await click('#data');
  await showing.locator('.context-menu-disabled').waitFor();
  await key('Enter');
  assert.match(await page.locator('output').textContent(), /delete/);
  await click('#one');
  await page.locator('#update').evaluate((el) => el.click());
  await showing.locator('.replaced').first().waitFor();
  await page.locator('#other').evaluate((el) => el.click());
  assert.equal(await showing.count(), 0);
  await page.locator('#one').evaluate((el) => el.click());
  await showing.waitFor();
  assert.equal(await page.locator('[data-popright-menu]').count(), 0);
  await page.locator('#remove').evaluate((el) => el.click());
  assert.equal(await page.locator('strong').count(), 0);
  assert.deepEqual(errors, []);
});
