import { test, expect } from '@playwright/test';

test('Fluxo completo de compra', async ({ page }) => {

  await page.goto('https://www.saucedemo.com/');

  await page.fill('#user-name', 'standard_user');
  await page.fill('#password', 'secret_sauce');

  await page.click('#login-button');

  await page.click('text=Add to cart');

  await page.click('.shopping_cart_link');

  await page.click('#checkout');

  await page.fill('#first-name', 'Leticya');
  await page.fill('#last-name', 'QA');
  await page.fill('#postal-code', '50000');

  await page.click('#continue');

  await page.click('#finish');

  await expect(page.locator('.complete-header'))
    .toContainText('Thank you for your order!');
});
