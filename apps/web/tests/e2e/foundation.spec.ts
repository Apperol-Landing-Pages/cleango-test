import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test('serves the public shell, liveness and genuine 404 responses', async ({
  page,
  request,
  browserName,
}) => {
  const response = await page.goto('/');
  expect(response?.status()).toBe(200);
  expect(response?.headers()['x-content-type-options']).toBe('nosniff');
  expect(response?.headers()['x-powered-by']).toBeUndefined();
  await expect(page).toHaveTitle('HushVPN');
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  await expect(
    page.getByRole('img', { name: 'HushVPN', exact: true }),
  ).toBeVisible();
  // macOS WebKit uses Option+Tab to include links in keyboard navigation.
  await page.keyboard.press(
    browserName === 'webkit' && process.platform === 'darwin'
      ? 'Alt+Tab'
      : 'Tab',
  );
  await expect(
    page.getByRole('link', { name: 'Skip to content' }),
  ).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page.locator('#main-content')).toBeFocused();
  expect(
    (
      await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa', 'wcag21aa'])
        .analyze()
    ).violations,
  ).toEqual([]);
  const health = await request.get('/api/health');
  expect(await health.json()).toEqual({ status: 'ok' });
  expect(health.headers()['cache-control']).toBe('no-store');
  const missing = await request.get('/does-not-exist');
  expect(missing.status()).toBe(404);
});

for (const width of [320, 375, 768, 1440]) {
  test(`public shell stays within a ${width}px viewport`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('/');
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth,
    );
    expect(overflow).toBe(false);
  });
}

for (const theme of ['light', 'dark']) {
  test(`dialog traps and restores focus in ${theme} theme`, async ({
    page,
  }) => {
    await page.goto(
      `http://127.0.0.1:6007/iframe.html?id=ui-dialog--default&viewMode=story&globals=theme:${theme}`,
    );
    await page.getByRole('button', { name: 'Open dialog' }).click();
    const dialog = page.getByRole('dialog', { name: 'Example dialog' });
    await expect(dialog).toBeVisible();
    await expect(dialog).toHaveAttribute('data-theme', theme);
    await page.keyboard.press('Shift+Tab');
    expect(
      await dialog.evaluate((element) =>
        element.contains(document.activeElement),
      ),
    ).toBe(true);
    expect(
      (
        await new AxeBuilder({ page })
          .withTags(['wcag2a', 'wcag2aa', 'wcag21aa'])
          .analyze()
      ).violations,
    ).toEqual([]);
    await page.keyboard.press('Escape');
    await expect(dialog).toBeHidden();
    await expect(
      page.getByRole('button', { name: 'Open dialog' }),
    ).toBeFocused();
  });
}

test('mobile navigation closes after choosing a link', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 700 });
  await page.goto(
    'http://127.0.0.1:6007/iframe.html?id=layout-public-shell--page-composition&viewMode=story',
  );
  await page.getByRole('button', { name: 'Menu', exact: true }).click();
  const dialog = page.getByRole('dialog', { name: 'Menu', exact: true });
  await expect(dialog).toBeVisible();
  await dialog.getByRole('link', { name: 'Details' }).click();
  await expect(dialog).toBeHidden();
  await expect(page).toHaveURL(/#details$/);
});

test('button pending state keeps its geometry and respects reduced motion', async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto(
    'http://127.0.0.1:6007/iframe.html?id=ui-button--primary&viewMode=story',
  );
  const idle = await page
    .getByRole('button', { name: 'Continue' })
    .boundingBox();
  await page.goto(
    'http://127.0.0.1:6007/iframe.html?id=ui-button--pending&viewMode=story',
  );
  const pending = page.getByRole('button', { name: 'Continue' });
  await expect(pending).toBeDisabled();
  const busy = await pending.boundingBox();
  expect(busy?.width).toBe(idle?.width);
  expect(busy?.height).toBe(idle?.height);
  expect(
    await page
      .locator('[role="status"]')
      .evaluate((element) => getComputedStyle(element).animationName),
  ).toBe('none');
});
