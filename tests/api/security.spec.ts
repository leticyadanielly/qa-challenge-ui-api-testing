import { test, expect } from '@playwright/test';

test('Acesso sem token deve falhar', async ({ request }) => {

  const response = await request.put(
    'https://restful-booker.herokuapp.com/booking/1',
    {
      data: {
        firstname: 'Hack'
      }
    }
  );

  expect(response.status()).toBe(403);
});
