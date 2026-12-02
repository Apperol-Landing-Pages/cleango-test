import { test, expect, type Page } from '@playwright/test';

async function story(page: Page, name: string) {
  await page.goto(
    'http://127.0.0.1:6007/iframe.html?id=account-workspace--' +
      name +
      '&viewMode=story',
  );
  await expect(page.locator('#account-content')).toBeAttached();
}

test('device-limit list keeps cancellation safe and frees a slot after confirmation', async ({
  page,
}) => {
  await story(page, 'device-limit');
  const limit = page.getByRole('dialog', { name: 'Device limit reached' });
  await expect(limit.getByRole('button', { name: /^Remove / })).toHaveCount(5);
  await limit
    .getByRole('button', { name: 'Remove Samsung Galaxy S24', exact: true })
    .click();
  const confirmation = page.getByRole('dialog', {
    name: 'Remove Samsung Galaxy S24?',
  });
  await expect(
    confirmation.getByRole('button', { name: 'Keep device' }),
  ).toBeFocused();
  await confirmation.getByRole('button', { name: 'Keep device' }).click();
  await expect(
    limit.getByRole('button', {
      name: 'Remove Samsung Galaxy S24',
      exact: true,
    }),
  ).toBeFocused();
  await expect(limit.getByRole('button', { name: /^Remove / })).toHaveCount(5);
  await limit
    .getByRole('button', { name: 'Remove Samsung Galaxy S24', exact: true })
    .click();
  await confirmation
    .getByRole('button', { name: 'Remove device', exact: true })
    .click();
  await expect(page.getByRole('dialog')).toHaveCount(0);
  await expect(page.getByText('4 of 5 devices in use')).toBeVisible();
  await page.getByRole('button', { name: 'Add a phone', exact: false }).click();
  await expect(page.getByRole('dialog', { name: 'Add a phone' })).toBeVisible();
});

test('mobile account menu opens at the top with Support and returns focus', async ({
  page,
}) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await story(page, 'billing');
  const trigger = page.getByRole('button', { name: 'Open account menu' });
  await trigger.click();
  const menu = page.getByRole('dialog', { name: 'My account' });
  const box = await menu.boundingBox();
  expect(box?.x).toBe(8);
  expect(box?.y).toBe(8);
  expect(box?.width).toBe(359);
  await expect(
    menu.getByRole('link', { name: 'Support', exact: true }),
  ).toBeVisible();
  await menu.getByRole('link', { name: 'Support', exact: true }).click();
  await page
    .getByRole('dialog', { name: 'Help Center' })
    .getByRole('button', { name: 'Close', exact: true })
    .click();
  await expect(
    menu.getByRole('link', { name: 'Support', exact: true }),
  ).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(trigger).toBeFocused();
});

test('compact key stays masked until reveal and fits narrow screens including after reveal', async ({
  page,
}) => {
  for (const width of [320, 375]) {
    await page.setViewportSize({ width, height: 812 });
    for (const screen of ['downloads', 'add-phone']) {
      await story(page, screen);
      await expect(
        page.getByRole('group', {
          name: 'Your Hush Key is hidden',
          exact: true,
        }),
      ).toBeVisible();
      await page.getByRole('button', { name: 'Show key', exact: true }).click();
      await expect(
        page.getByRole('group', { name: 'Your Hush Key', exact: true }),
      ).toBeVisible();
      expect(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
      ).toBe(true);
      const digits = await page
        .getByRole('group', { name: 'Your Hush Key', exact: true })
        .boundingBox();
      const copy = await page
        .getByRole('button', { name: 'Copy', exact: true })
        .boundingBox();
      expect(
        digits &&
          copy &&
          (digits.x + digits.width <= copy.x + 1 ||
            digits.y + digits.height <= copy.y + 1),
      ).toBeTruthy();
      await page.getByRole('button', { name: 'Hide key', exact: true }).click();
      await expect(
        page.getByRole('group', {
          name: 'Your Hush Key is hidden',
          exact: true,
        }),
      ).toBeVisible();
    }
  }
});

test('key rotation explains next steps and keeps the new key masked', async ({
  page,
}) => {
  await story(page, 'regenerate-key');
  await page
    .getByRole('button', { name: 'Generate new key', exact: true })
    .click();
  await expect(
    page.getByRole('complementary', { name: 'Sign in again on your phones' }),
  ).toBeVisible();
  await expect(
    page.getByRole('group', { name: 'Your Hush Key is hidden', exact: true }),
  ).toBeVisible();
  await expect(page.getByText('0 of 5 devices in use')).toBeVisible();
});

test('mobile confirmations fill the width and keep the safe initial focus', async ({
  page,
}) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await story(page, 'regenerate-key');
  const dialog = page.getByRole('dialog');
  const bounds = await dialog.boundingBox();
  expect(bounds?.x).toBe(0);
  expect(bounds?.width).toBe(375);
  expect(Math.round((bounds?.y ?? 0) + (bounds?.height ?? 0))).toBe(812);
  await expect(
    dialog.getByRole('button', { name: 'Keep current key' }),
  ).toBeFocused();
  for (const name of ['add-phone', 'remove-card']) {
    await story(page, name);
    const sheet = await page.getByRole('dialog').boundingBox();
    expect(sheet?.x).toBe(0);
    expect(sheet?.width).toBe(375);
    expect(Math.round((sheet?.y ?? 0) + (sheet?.height ?? 0))).toBe(812);
  }
});

test('sign-in pending status is visible and secondary actions cannot interrupt submission', async ({
  page,
}) => {
  await story(page, 'signing-in');
  await expect(
    page.getByText('Checking your Hush Key…', { exact: true }),
  ).toBeVisible();
  await expect(page.locator('button[aria-busy="true"]')).toContainText(
    'Signing in…',
  );
  await expect(
    page.getByRole('button', { name: 'I lost my Hush Key' }),
  ).toBeDisabled();
  await expect(
    page.getByRole('button', { name: 'Get the app' }),
  ).toBeDisabled();
});
