import assert from 'node:assert/strict';
export async function exercise(page, folder) {
  for (let i = 0; i < 4; i++) {
    await page.locator('#preset' + i).click();
    await page.locator('#one').click();
    const root = page.locator('.context-menu');
    await root.waitFor({ state: 'visible' });
    const styles = await root.evaluate((el) =>
      [el, ...el.querySelectorAll('button,a,hr')].map((e) => [
        e.className,
        getComputedStyle(e).backgroundColor,
        getComputedStyle(e).color,
      ]),
    );
    console.log(i, styles);
    assert.match(styles[0][0], /\bshow\b/);
    if (i === 0) assert.equal(styles[0][1], 'rgb(238, 238, 238)');
    if (i === 1) assert.match(styles[1][0], /dropdown-item/);
    if (i === 2) assert.equal(styles[0][1], 'rgba(0, 0, 0, 0)');
    if (i === 3) {
      assert.equal(styles[0][1], 'rgb(24, 48, 68)');
      for (const row of [styles[1], styles[3]]) assert.match(row[0], /context-item/);
      assert.match(styles[2][0], /context-divider/);
    }
    if (folder) await page.screenshot({ path: folder + '/preset-' + i + '.png' });
    await root.locator('input').fill('retained');
    await root.locator('strong').click();
    await page.waitForSelector('.context-menu.show', { state: 'detached' });
    assert.equal(await page.locator('output').textContent(), String(i + 1));
    assert.doesNotMatch(await root.getAttribute('class'), /context-menu-active/);
    await page.locator('#two').click({ button: 'right' });
    assert.equal(await root.locator('input').inputValue(), 'retained');
    await page.locator('#one').focus();
    await page.mouse.click(600, 300);
  }
}
