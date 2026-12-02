import { test, expect, type Page } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

async function story(page: Page, name: string) {
  await page.goto(
    `http://127.0.0.1:6007/iframe.html?id=account-workspace--${name}&viewMode=story`,
  );
  await expect(page.locator('#account-content')).toBeAttached();
}

test('sign-in accepts pasted groups, validates and opens the account preview', async ({
  page,
}) => {
  await story(page, 'sign-in');
  await page.getByRole('button', { name: 'Sign in', exact: true }).click();
  await expect(page.getByText('Enter all 16 digits')).toBeVisible();
  await page.getByLabel('Hush Key digits 1 to 4').fill('0000 1111 2222 3333');
  await expect(page.getByLabel('Hush Key digits 13 to 16')).toHaveValue('3333');
  await page.getByRole('button', { name: 'Sign in', exact: true }).click();
  await expect(
    page.getByRole('heading', { name: 'Account', exact: true }),
  ).toBeVisible();
  await expect(
    page.locator('[aria-label="Your Hush Key is hidden"]'),
  ).toBeVisible();
  await expect(page.locator('#account-content')).toBeFocused();
  expect(
    await page.evaluate(() => [localStorage.length, sessionStorage.length]),
  ).toEqual([0, 0]);
});

test('destructive dialog starts on safe action, blocks duplicates and restores focus', async ({
  page,
}) => {
  await story(page, 'overview');
  await page
    .getByRole('button', { name: 'Remove Samsung Galaxy S24', exact: true })
    .click();
  const dialog = page.getByRole('dialog');
  await expect(
    dialog.getByRole('button', { name: 'Keep device' }),
  ).toBeFocused();
  await dialog
    .getByRole('button', { name: 'Remove device', exact: true })
    .click();
  await expect(
    dialog.getByRole('button', { name: 'Remove device', exact: true }),
  ).toBeDisabled();
  await expect(dialog).not.toBeVisible();
  await expect(page.getByText('1 of 5 devices in use')).toBeVisible();
  await expect(
    page.getByRole('button', {
      name: 'Remove Samsung Galaxy S24',
      exact: true,
    }),
  ).toHaveCount(0);
  await expect(page.locator('#account-content')).toBeFocused();
});

test('failed operation keeps dialog and original data for recovery', async ({
  page,
}) => {
  await story(page, 'operation-error');
  await page
    .getByRole('dialog')
    .getByRole('button', { name: 'Remove device', exact: true })
    .click();
  await expect(page.getByRole('dialog').getByRole('alert')).toContainText(
    'wasn’t completed',
  );
  await expect(page.getByText('2 of 5 devices in use')).toBeAttached();
  await page.getByRole('button', { name: 'Keep device' }).click();
  await expect(page.getByRole('dialog')).not.toBeVisible();
});

test('subscription cancellation keeps access and can be renewed in the preview', async ({
  page,
}) => {
  await story(page, 'subscription');
  await page
    .getByRole('button', { name: 'Cancel subscription', exact: true })
    .click();
  await expect(
    page.getByRole('button', { name: 'Keep Premium' }),
  ).toBeFocused();
  await page
    .getByRole('dialog')
    .getByRole('button', { name: 'Cancel subscription', exact: true })
    .click();
  await expect(page.getByText('Premium until', { exact: true })).toBeVisible();
  await expect(page.getByText('20.11.2026', { exact: true })).toBeVisible();
  await expect(
    page.getByText('You won’t be charged again.', { exact: false }),
  ).toBeVisible();
  await page.getByRole('button', { name: 'Reactivate subscription' }).click();
  await expect(
    page.getByRole('button', { name: 'Cancel subscription', exact: true }),
  ).toBeVisible();
});

test('card addition, default change and removal stay consistent with next charge', async ({
  page,
}) => {
  await story(page, 'billing');
  await page.getByRole('button', { name: 'Add new card' }).click();
  await expect(page.locator('input[autocomplete="cc-number"]')).toHaveCount(0);
  await page.getByRole('button', { name: 'Preview card added' }).click();
  await expect(page.getByText('Card added and set as default')).toBeVisible();
  await expect(
    page
      .getByRole('region', { name: 'Next charge' })
      .getByText('Mastercard •••• 4242'),
  ).toBeVisible();
  await page.getByRole('button', { name: 'Edit', exact: true }).click();
  await page.getByRole('button', { name: 'Remove Visa ending 7398' }).click();
  await page
    .getByRole('dialog')
    .getByRole('button', { name: 'Remove card', exact: true })
    .click();
  await expect(
    page
      .getByRole('region', { name: 'Payment methods', exact: true })
      .getByText('Visa •••• 7398', { exact: true }),
  ).toHaveCount(0);
  await page.getByRole('tab', { name: 'History' }).click();
  await expect(page.getByRole('table')).toBeVisible();
  await page.getByRole('tab', { name: 'History' }).press('ArrowLeft');
  await expect(
    page.getByRole('tab', { name: 'Payment methods' }),
  ).toHaveAttribute('aria-selected', 'true');
});

test('store subscribers have external management and no website billing actions', async ({
  page,
}) => {
  for (const name of ['app-store', 'google-play']) {
    await story(page, name);
    await expect(
      page.getByRole('link', { name: 'Billing', exact: true }),
    ).toHaveCount(0);
    await expect(
      page.getByRole('button', { name: 'Cancel subscription', exact: true }),
    ).toHaveCount(0);
    await expect(page.getByRole('button', { name: /Manage in/ })).toBeVisible();
  }
  await story(page, 'delete-app-store-account');
  await expect(
    page
      .getByRole('dialog')
      .getByRole('button', { name: 'Delete account', exact: true }),
  ).toHaveCount(0);
});

test('phone connection and key rotation update the corresponding preview state', async ({
  page,
}) => {
  await story(page, 'add-phone');
  await page.getByRole('button', { name: 'Android', exact: true }).click();
  await expect(
    page.getByRole('button', {
      name: 'Download HushVPN from Google Play',
      exact: true,
    }),
  ).toBeVisible();
  await page.getByRole('button', { name: 'Check connection' }).click();
  await expect(
    page.getByText('Phone connected.', { exact: true }),
  ).toBeVisible();
  await page
    .getByRole('dialog')
    .getByRole('button', { name: 'Close', exact: true })
    .click();
  await expect(page.getByText('3 of 5 devices in use')).toBeVisible();
  await page.getByRole('button', { name: 'Regenerate key' }).click();
  await page
    .getByRole('button', { name: 'Generate new key', exact: true })
    .click();
  await expect(page.getByText('0 of 5 devices in use')).toBeVisible();
  await page.getByRole('button', { name: 'Show key', exact: true }).click();
  await expect(
    page.getByRole('group', { name: 'Your Hush Key', exact: true }),
  ).toHaveText('4444555566667777');
});

test('account screens reflow and mobile navigation closes after selection', async ({
  page,
}) => {
  for (const width of [320, 375, 768, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    for (const name of [
      'overview',
      'sign-in',
      'subscription',
      'billing-history',
      'downloads',
    ]) {
      await story(page, name);
      expect(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= window.innerWidth,
        ),
      ).toBe(true);
    }
  }
  await page.setViewportSize({ width: 375, height: 812 });
  await story(page, 'overview');
  await page.getByRole('button', { name: 'Open account menu' }).click();
  await page
    .getByRole('dialog')
    .getByRole('link', { name: 'Subscription', exact: true })
    .click();
  await expect(page.getByRole('dialog')).not.toBeVisible();
  await expect(
    page.getByRole('heading', { name: 'Subscription', exact: true }),
  ).toBeVisible();
  await expect(page.locator('#account-content')).toBeFocused();
});

test('representative account screens and dialogs pass automated accessibility checks', async ({
  page,
}) => {
  const violations: unknown[] = [];
  for (const name of [
    'overview',
    'sign-in',
    'billing-history',
    'subscription',
    'delete-account',
    'add-phone',
    'payment-failed',
    'delete-google-play-account',
    'add-card',
    'downloads',
  ]) {
    await story(page, name);
    if (name.includes('delete') || name === 'add-phone')
      await expect(page.getByRole('dialog')).toBeVisible();
    const results = await new AxeBuilder({ page }).analyze();
    if (results.violations.length)
      violations.push({ name, violations: results.violations });
  }
  expect(violations).toEqual([]);
});

test('key reveal is temporary and clipboard failure has a manual fallback', async ({
  page,
}) => {
  await page.addInitScript(() =>
    Object.defineProperty(navigator, 'clipboard', {
      configurable: true,
      value: {
        writeText: async () => {
          throw new Error('Denied');
        },
      },
    }),
  );
  await story(page, 'overview');
  await page.clock.install();
  await page.getByRole('button', { name: 'Show key', exact: true }).click();
  await page.getByRole('button', { name: 'Copy key', exact: true }).click();
  await expect(
    page.getByText('Copy isn’t available.', { exact: false }),
  ).toBeVisible();
  await page.clock.fastForward(60_001);
  await expect(
    page.getByRole('group', { name: 'Your Hush Key is hidden', exact: true }),
  ).toBeVisible();
});

test('all account story states render on mobile without JavaScript errors', async ({
  page,
  request,
}) => {
  test.setTimeout(60_000);
  const index = await (
    await request.get('http://127.0.0.1:6007/index.json')
  ).json();
  const ids = Object.keys(index.entries).filter((id) =>
    id.startsWith('account-workspace--'),
  );
  expect(ids.length).toBeGreaterThanOrEqual(36);
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.setViewportSize({ width: 375, height: 812 });
  for (const id of ids) {
    await story(page, id.replace('account-workspace--', ''));
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
      id,
    ).toBe(true);
  }
  expect(errors).toEqual([]);
});

test('billing access is independent of renewal and a free plan has no recurring price', async ({
  page,
}) => {
  for (const name of [
    'subscription',
    'subscription-cancelled',
    'payment-failed',
    'no-subscription',
  ]) {
    await story(page, name);
    const plan = page.getByRole('region', { name: 'Your subscription' });
    if (name === 'no-subscription') {
      await expect(plan).not.toContainText('$9.99');
      await expect(plan).not.toContainText('per week');
    } else await expect(plan).toContainText('$9.99');
    await page.getByRole('link', { name: 'Billing', exact: true }).click();
    await page.getByRole('tab', { name: 'History', exact: true }).click();
    await expect(
      page.getByRole('heading', {
        name: 'No active subscription',
        exact: true,
      }),
    ).toHaveCount(name === 'no-subscription' ? 1 : 0);
  }
});

test('default card changes retain keyboard focus and agree with subscription details', async ({
  page,
}) => {
  await story(page, 'card-added');
  await page.getByRole('link', { name: 'Subscription', exact: true }).click();
  await expect(
    page.getByRole('region', { name: 'Your subscription' }),
  ).toContainText('Mastercard •••• 4242');
  await page.getByRole('link', { name: 'Billing', exact: true }).click();
  const visa = page.getByRole('listitem', {
    name: 'Visa ending 7398',
    exact: true,
  });
  await visa.getByRole('button', { name: 'Set as default' }).focus();
  await page.keyboard.press('Enter');
  await expect(visa.getByText('Default', { exact: true })).toBeVisible();
  await expect(visa).toBeFocused();
  await expect(page.getByRole('region', { name: 'Next charge' })).toContainText(
    'Visa •••• 7398',
  );
  await page.getByRole('link', { name: 'Subscription', exact: true }).click();
  await expect(
    page.getByRole('region', { name: 'Your subscription' }),
  ).toContainText('Visa •••• 7398');
});

test('short mobile dialogs start at the title and keep their actions reachable', async ({
  page,
}) => {
  for (const viewport of [
    { width: 320, height: 568 },
    { width: 375, height: 812 },
    { width: 667, height: 375 },
  ]) {
    await page.setViewportSize(viewport);
    for (const name of [
      'add-phone',
      'logout',
      'cancel-subscription',
      'delete-account',
      'delete-google-play-account',
    ]) {
      await story(page, name);
      const dialog = page.getByRole('dialog');
      const heading = dialog.getByRole('heading');
      await expect(heading).toBeInViewport({ ratio: 1 });
      expect(await dialog.evaluate((element) => element.scrollTop)).toBe(0);
      const safe = dialog.getByRole('button', {
        name: /^(Close|Stay signed in|Keep Premium|Keep my account|Back to account)$/,
      });
      await safe.focus();
      await expect(safe).toBeInViewport({ ratio: 1 });
      await page.keyboard.press('Escape');
      await expect(dialog).not.toBeVisible();
    }
  }
});

test('phone preview can add successive phones, respects the limit and reuses a freed slot', async ({
  page,
}) => {
  await story(page, 'overview');
  for (let count = 3; count <= 5; count++) {
    await page.getByRole('button', { name: /^Add a phone/ }).click();
    await expect(
      page
        .getByRole('dialog')
        .getByRole('status')
        .filter({ hasText: 'Waiting for your phone' }),
    ).toBeVisible();
    await page.getByRole('button', { name: 'Android', exact: true }).click();
    await page.getByRole('button', { name: 'Check connection' }).click();
    await expect(
      page.getByText('Phone connected.', { exact: true }),
    ).toBeVisible();
    await page.getByRole('button', { name: 'Close', exact: true }).click();
    await expect(page.getByText(`${count} of 5 devices in use`)).toBeVisible();
  }
  await page.getByRole('button', { name: /^Add a phone/ }).click();
  await expect(
    page.getByRole('heading', { name: 'Device limit reached' }),
  ).toBeVisible();
  await page.getByRole('button', { name: 'Back to devices' }).click();
  await page
    .getByRole('button', { name: 'Remove Pixel 9', exact: true })
    .click();
  await page
    .getByRole('dialog')
    .getByRole('button', { name: 'Remove device', exact: true })
    .click();
  await expect(page.getByText('4 of 5 devices in use')).toBeVisible();
  await page.getByRole('button', { name: /^Add a phone/ }).click();
  await page.getByRole('button', { name: 'Check connection' }).click();
  await expect(
    page.getByText('Phone connected.', { exact: true }),
  ).toBeVisible();
  await page.getByRole('button', { name: 'Close', exact: true }).click();
  await expect(page.getByText('5 of 5 devices in use')).toBeVisible();
});

test('information dialogs restore focus to their opener, including nested dialogs', async ({
  page,
}) => {
  await story(page, 'downloads');
  const store = page.getByRole('button', {
    name: 'Download HushVPN from App Store',
  });
  await store.click();
  await page.getByRole('button', { name: 'Close', exact: true }).click();
  await expect(store).toBeFocused();
  await story(page, 'add-phone');
  const nestedStore = page.getByRole('button', {
    name: 'Download HushVPN from App Store',
    exact: true,
  });
  await nestedStore.click();
  await page.getByRole('button', { name: 'Close', exact: true }).click();
  await expect(nestedStore).toBeFocused();
  await expect(page.getByRole('dialog')).toHaveCount(1);
  await nestedStore.press('Tab');
  await expect(page.getByRole('dialog')).toBeVisible();
  expect(
    await page
      .getByRole('dialog')
      .evaluate((el) => el.contains(document.activeElement)),
  ).toBe(true);
});

test('account dialogs return focus to the clicked opener, including mobile logout', async ({
  page,
}) => {
  await story(page, 'overview');
  for (const name of [
    /^Regenerate key$/,
    /^Remove Samsung Galaxy S24$/,
    /^Add a phone/,
    /^Delete account$/,
    /^Log out$/,
  ]) {
    const opener = page.getByRole('button', { name });
    await opener.click();
    await expect(page.getByRole('dialog')).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(page.getByRole('dialog')).toHaveCount(0);
    await expect(opener).toBeFocused();
  }
  await page.getByRole('link', { name: 'Subscription', exact: true }).click();
  const cancel = page.getByRole('button', {
    name: 'Cancel subscription',
    exact: true,
  });
  await cancel.click();
  await page.keyboard.press('Escape');
  await expect(cancel).toBeFocused();
  await page.setViewportSize({ width: 375, height: 812 });
  const menu = page.getByRole('button', { name: 'Open account menu' });
  await menu.click();
  await page
    .getByRole('dialog')
    .getByRole('button', { name: 'Log out' })
    .click();
  await expect(
    page.getByRole('button', { name: 'Stay signed in' }),
  ).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(page.getByRole('dialog')).toHaveCount(0);
  await expect(menu).toBeFocused();
});

test('mobile billing retains its full-width tabs, compact default card and add-card panel', async ({
  page,
}) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await story(page, 'billing');
  const tabs = page.getByRole('tablist', { name: 'Billing view' });
  expect((await tabs.boundingBox())!.width).toBe(335);
  await expect(tabs.locator('svg')).toHaveCount(2);
  const card = page.getByRole('listitem', { name: 'Visa ending 7398' });
  expect((await card.boundingBox())!.height).toBeLessThan(100);
  const expiry = await card.getByLabel('Expires 08/28').boundingBox();
  const badge = await card.getByText('Default', { exact: true }).boundingBox();
  expect(Math.abs(expiry!.y - badge!.y)).toBeLessThan(12);
  const add = page.getByRole('button', { name: /^Add new card/ });
  expect(await add.evaluate((el) => getComputedStyle(el).borderTopStyle)).toBe(
    'dashed',
  );
  expect((await add.boundingBox())!.width).toBe(335);
  await tabs.getByRole('tab', { name: 'Payment methods' }).press('End');
  await expect(page.getByRole('tab', { name: 'History' })).toBeFocused();
  await expect(page.getByRole('table')).toBeVisible();
});

test('preview feedback does not shift mobile content after removing the banner', async ({
  page,
}) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await story(page, 'overview');
  const heading = page.getByRole('heading', { name: 'Account', exact: true });
  const before = await heading.boundingBox();
  await page.getByRole('button', { name: /^Add a phone/ }).click();
  await page.getByRole('button', { name: 'Check connection' }).click();
  await expect(
    page.getByText('Phone connected.', { exact: true }),
  ).toBeVisible();
  await page.getByRole('button', { name: 'Close', exact: true }).click();
  await expect(
    page.getByRole('button', { name: /^Add a phone/ }),
  ).toBeFocused();
  await page.evaluate(() => window.scrollTo(0, 0));
  const notice = page
    .getByRole('status')
    .filter({ hasText: 'Phone connected — preview only' });
  const noticeBox = await notice.boundingBox();
  const after = await heading.boundingBox();
  expect(noticeBox!.y + noticeBox!.height).toBeLessThan(after!.y);
  expect(Math.abs(after!.y - before!.y)).toBeLessThan(1);
  await page.getByRole('button', { name: 'Dismiss notification' }).click();
  await expect(notice).toHaveCount(0);
  await expect(page.locator('#account-content')).toBeFocused();
});
