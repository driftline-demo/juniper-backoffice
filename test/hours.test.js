const test = require('node:test');
const assert = require('node:assert');
const { createBooking } = require('../src/bookings');

test('accepts a booking from 07:00 to 08:00', () => {
  const b = createBooking({ memberId: 'h1', roomId: 'r3', start: '2030-02-01T07:00:00', end: '2030-02-01T08:00:00' });
  assert.equal(b.roomId, 'r3');
});

test('refuses a booking ending after 21:00 with 422', () => {
  assert.throws(
    () => createBooking({ memberId: 'h2', roomId: 'r3', start: '2030-02-01T20:00:00', end: '2030-02-01T21:30:00' }),
    (e) => e.status === 422
  );
});
