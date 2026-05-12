import { test, expect } from '@playwright/test';

test('Tempo de resposta da API', async ({ request }) => {

  const start = Date.now();

  const response = await request.get(
    'https://restful-booker.herokuapp.com/booking'
  );

  const duration = Date.now() - start;

  expect(response.ok()).toBeTruthy();

  expect(duration).toBeLessThan(2000);
});
