import { test, expect } from '@playwright/test';

const users = [
  'standard_user',
  'problem_user',
  'performance_glitch_user'
];

for (const user of users) {
  test(`Login com ${user}`, async ({ page }) => {

    await page.goto('https://www.saucedemo.com/');

    await page.fill('#user-name', user);
    await page.fill('#password', 'secret_sauce');

    await page.click('#login-button');

    await expect(page).toHaveURL(/inventory/);
  });
}
