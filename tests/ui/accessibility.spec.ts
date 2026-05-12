import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test('Teste de acessibilidade', async ({ page }) => {

  await page.goto('https://www.saucedemo.com/');

  const accessibilityScanResults =
    await new AxeBuilder({ page }).analyze();

  console.log(
    'Quantidade de violações:',
    accessibilityScanResults.violations.length
  );

  accessibilityScanResults.violations.forEach((violation) => {
    console.log(`
      Regra: ${violation.id}
      Impacto: ${violation.impact}
      Descrição: ${violation.description}
    `);
  });

  expect(accessibilityScanResults.violations.length)
    .toBeLessThan(10);
});
