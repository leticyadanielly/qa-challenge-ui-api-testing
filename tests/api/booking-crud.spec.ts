import { test, expect } from '@playwright/test';

let bookingId: number;

test('Criar reserva', async ({ request }) => {

  const response = await request.post(
    'https://restful-booker.herokuapp.com/booking',
    {
      data: {
        firstname: 'Leticya',
        lastname: 'QA',
        totalprice: 1000,
        depositpaid: true,
        bookingdates: {
          checkin: '2026-05-10',
          checkout: '2026-05-15'
        },
        additionalneeds: 'Breakfast'
      }
    }
  );

  const body = await response.json();

  bookingId = body.bookingid;

  expect(response.ok()).toBeTruthy();
});

test('Buscar reserva', async ({ request }) => {

  const response = await request.get(
    `https://restful-booker.herokuapp.com/booking/${bookingId}`
  );

  expect(response.ok()).toBeTruthy();
});
