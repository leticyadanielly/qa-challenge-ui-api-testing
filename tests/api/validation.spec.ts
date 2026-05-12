import { test, expect } from '@playwright/test';

test('Validar campos obrigatórios', async ({ request }) => {

  const response = await request.post(
    'https://restful-booker.herokuapp.com/booking',
    {
      data: {}
    }
  );

  expect(response.status()).not.toBe(200);
});
