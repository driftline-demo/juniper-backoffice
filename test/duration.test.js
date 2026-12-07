const test = require('node:test');
const assert = require('node:assert');
const { createBooking } = require('../src/bookings');

test('rejects bookings longer than 4 hours with 422', () => {
  assert.throws(
    () => createBooking({ memberId: 'm4', roomId: 'r2', start: '2030-01-11T09:00:00', end: '2030-01-11T14:00:00' }),
    (e) => e.status === 422 && /at most 4 hours/.test(e.message)
  );
});
