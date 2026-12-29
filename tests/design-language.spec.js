import { test, expect } from '@playwright/test';
import { readFileSync } from 'node:fs';

test('homepage shows Design languages section and navigates to Dot & Pill Ceramic Pop page', async ({ page }) => {
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));

  await page.goto('/');
  await expect(page.locator('#section-design-languages')).toHaveText('Design languages 1');
  const card = page.locator('.language-card[data-language="dot-pill"]');
  await expect(card).toBeVisible();
  await expect(card.locator('.dot-pill-icon')).toHaveCount(4);

  await card.hover();
  await expect(card.locator('.dot-pill-icon.dot-pill-icon-active')).toHaveCount(4);
  await page.mouse.move(0, 0);
  await expect(card.locator('.dot-pill-icon.dot-pill-icon-active')).toHaveCount(0);

  await card.click();
  await expect(page.getByRole('heading', { level: 1, name: 'Dot & Pill' })).toBeVisible();
  await expect(page.locator('.dl-icon-tile')).toHaveCount(18);

  // Ceramic Pop palette is applied to the showcase canvas.
  const bg = await page.locator('.dl-ceramic').evaluate(el => getComputedStyle(el).backgroundColor);
  expect(bg).toBe('rgb(236, 240, 246)');

  // Toggle an icon and verify usage + clipboard copy.
  const searchBtn = page.getByRole('button', { name: 'Search icon (Search)' });
  await searchBtn.click();
  await expect(page.getByRole('button', { name: 'Search icon (Target)' })).toHaveAttribute('aria-pressed', 'true');
  await expect(page.locator('.dl-usage-code')).toContainText('name="search"');

  await page.getByRole('button', { name: 'Copy JSX' }).click();
  expect(await page.evaluate(() => navigator.clipboard.readText())).toContain('<DotPillIcon name="search"');

  // Test size (24 / 48 only) and matrix controls.
  const sizeGroup = page.getByRole('group', { name: 'Icon size' });
  await expect(sizeGroup.getByRole('button')).toHaveCount(2);
  await sizeGroup.getByRole('button', { name: '24' }).click();
  await expect(page.locator('.dl-icon-tile .dot-pill-icon-svg').first()).toHaveAttribute('width', '24');
  await sizeGroup.getByRole('button', { name: '48' }).click();
  await expect(page.locator('.dl-icon-tile .dot-pill-icon-svg').first()).toHaveAttribute('width', '48');

  const matrixBtn = page.getByRole('button', { name: '9×9 matrix' });
  await expect(matrixBtn).toHaveAttribute('aria-pressed', 'true');
  await matrixBtn.click();
  await expect(matrixBtn).toHaveAttribute('aria-pressed', 'false');
  await expect(page.locator('.dl-icon-tile .dot-pill-icon-matrix')).toHaveCount(0);

  // Toggle all flips every icon active.
  await page.getByRole('button', { name: 'Toggle all' }).click();
  await expect(page.locator('.dl-icon-tile button[aria-pressed="true"]')).toHaveCount(18);

  expect(errors).toEqual([]);
});

test('dot-pill-icon detail page toggles, plays with controls, copies exact files, and honors reduced motion', async ({ page, request }) => {
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));

  await page.goto('/#/dot-pill-icon');
  await expect(page.getByRole('heading', { level: 1, name: 'Dot & Pill icon' })).toBeVisible();

  const previewBtn = page.locator('#panel-preview .dot-pill-icon');
  await expect(previewBtn).toHaveAttribute('aria-pressed', 'false');
  await previewBtn.click();
  await expect(previewBtn).toHaveAttribute('aria-pressed', 'true');
  await previewBtn.focus();
  await page.keyboard.press('Space');
  await expect(previewBtn).toHaveAttribute('aria-pressed', 'false');

  // Playground icon selector changes rendered icon.
  await page.locator('#playground-name').selectOption('folder');
  await expect(previewBtn).toHaveAttribute('aria-label', 'Folder');
  await expect(page.locator('.playground-usage pre')).toContainText('name={"folder"}');

  // Hold active forces active state without losing local state on release.
  const hold = page.getByRole('button', { name: 'Hold active' });
  await hold.click();
  await expect(previewBtn).toHaveAttribute('aria-pressed', 'true');
  await hold.click();
  await expect(previewBtn).toHaveAttribute('aria-pressed', 'false');

  // Reduced motion disables CSS transitions cleanly.
  await page.emulateMedia({ reducedMotion: 'reduce' });
  const duration = await previewBtn.evaluate(el => getComputedStyle(el).transitionDuration);
  expect(duration).toBe('0s');

  // Exact source files match repository files.
  await page.getByRole('tab', { name: 'Code', exact: true }).click();
  for (const file of ['DotPillIcon.jsx', 'DotPillIcon.css']) {
    const path = `elements/dot-pill-icon/${file}`;
    await page.getByLabel('Code file').selectOption(path);
    const expected = readFileSync(path, 'utf8');
    await expect.poll(() => page.locator('#source').textContent()).toBe(expected);
    const response = await request.get(`/${path}`);
    expect(response.ok()).toBe(true);
    expect(await response.text()).toBe(expected);
  }

  expect(errors).toEqual([]);
});

test('Design language page and dot-pill-icon have no responsive overflow from 320 to 1920px', async ({ page }) => {
  for (const width of [320, 390, 768, 1024, 1440, 1920]) {
    await page.setViewportSize({ width, height: 900 });
    for (const path of ['/', '/#/styles/dot-pill', '/#/dot-pill-icon']) {
      await page.goto(path);
      await expect(page.locator('h1')).toBeVisible();
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), `${path} at ${width}`).toBe(true);
    }
  }
});
