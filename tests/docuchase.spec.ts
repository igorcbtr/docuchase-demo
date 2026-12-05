import { expect, test } from '@playwright/test';

test.describe('DocuChase static prototype E2E', () => {
  test.beforeEach(async ({ page }) => {
    await page.addInitScript(() => {
      window.localStorage.clear();
    });
  });

  test('1. renders initial client magic-link portal with zero console or page errors', async ({
    page,
  }) => {
    const consoleErrors: string[] = [];
    const pageErrors: string[] = [];

    page.on('console', (msg) => {
      if (msg.type() === 'error') consoleErrors.push(msg.text());
    });
    page.on('pageerror', (err) => {
      pageErrors.push(err.message);
    });

    await page.goto('/');
    await page.waitForLoadState('networkidle');

    await expect(page.getByTestId('client-company-name')).toHaveText('SRL PrimEx Logistic');
    await expect(page.getByText('IDNO 1021600045128')).toBeVisible();
    await expect(page.getByTestId('client-progress')).toContainText('3 из 5 загружено');

    expect(consoleErrors).toEqual([]);
    expect(pageErrors).toEqual([]);
  });

  test('2. client clear invoice upload updates accountant counter and archive filename', async ({
    page,
  }) => {
    await page.goto('/');
    await page.waitForLoadState('networkidle');

    await page.getByTestId('demo-upload-clear-primex-fuel').click();
    await expect(page.getByTestId('scanning-state-primex-fuel')).toBeVisible();

    await expect(page.getByTestId('doc-filename-primex-fuel')).toHaveText(
      '2026-11_Lukoil_1450MDL.pdf',
      { timeout: 5000 }
    );
    await expect(page.getByTestId('client-progress')).toContainText('4 из 5 загружено');

    await page.getByTestId('mode-accountant').click();
    await expect(page.getByTestId('company-progress-primex')).toHaveText('4/5');
    await expect(
      page.getByTestId('accountant-doc-primex-fuel').getByText('2026-11_Lukoil_1450MDL.pdf')
    ).toBeVisible();
  });

  test('3. accountant rejection with reason syncs immediately to client phone view', async ({
    page,
  }) => {
    const customReason = 'Нечитаемая печать поставщика на скане';

    await page.goto('/');
    await page.waitForLoadState('networkidle');

    await page.getByTestId('mode-accountant').click();
    await page.getByTestId('reject-doc-primex-orange').click();
    await page.getByTestId('reject-reason-input-primex-orange').fill(customReason);
    await page.getByTestId('confirm-reject-primex-orange').click();

    await page.getByTestId('mode-client').click();
    await expect(page.getByTestId('rejection-reason-primex-orange')).toContainText(
      customReason
    );
    await expect(page.getByTestId('client-progress')).toContainText('2 из 5 загружено');
  });

  test('4. switches languages RO / EN / RU dynamically', async ({ page }) => {
    await page.goto('/');
    await page.waitForLoadState('networkidle');

    await page.getByTestId('lang-ro').click();
    await expect(page.getByTestId('client-progress')).toContainText('3 din 5 încărcate');
    await expect(page.getByTestId('mode-accountant')).toContainText('Cabinet contabil');

    await page.getByTestId('lang-en').click();
    await expect(page.getByTestId('client-progress')).toContainText('3 of 5 uploaded');
    await expect(page.getByTestId('mode-accountant')).toContainText('Accountant Desk');

    await page.getByTestId('lang-ru').click();
    await expect(page.getByTestId('client-progress')).toContainText('3 из 5 загружено');
    await expect(page.getByTestId('mode-accountant')).toContainText('Кабинет бухгалтера');
  });

  test('5. mobile viewports 390x844 and 375x667 have no horizontal overflow and support blurry triage', async ({
    page,
  }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/');
    await page.waitForLoadState('networkidle');

    const overflow390 = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth
    );
    expect(overflow390).toBe(false);

    await page.getByTestId('demo-upload-blurry-primex-fuel').click();
    await expect(page.getByTestId('blurry-warning-primex-fuel')).toContainText(
      'Фото размыто: не читается сумма и фискальный код. Пожалуйста, переснимите'
    );

    await page.setViewportSize({ width: 375, height: 667 });
    const overflow375 = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth
    );
    expect(overflow375).toBe(false);
  });
});
