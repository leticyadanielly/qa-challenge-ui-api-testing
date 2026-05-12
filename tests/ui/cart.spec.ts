import { test, expect } from '@playwright/test';

test('Remover item do carrinho', async ({ page }) => {

  await page.goto('https://www.saucedemo.com/');

  await page.fill('#user-name', 'standard_user');
  await page.fill('#password', 'secret_sauce');

  await page.click('#login-button');

  await page.click('text=Add to cart');

  await page.click('.shopping_cart_link');

  await page.click('text=Remove');

  const cartItems = page.locator('.cart_item');

  await expect(cartItems).toHaveCount(0);
});
