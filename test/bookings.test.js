const test = require('node:test');
const assert = require('node:assert');
const { createBooking } = require('../src/bookings');

test('refuses bookings outside opening hours', () => {
  assert.throws(() => createBooking({ memberId: 'm1', roomId: 'r1', start: '2030-01-10T06:00:00', end: '2030-01-10T07:00:00' }), /between/);
});

test('creates a booking within opening hours', () => {
  const b = createBooking({ memberId: 'm1', roomId: 'r1', start: '2030-01-10T09:00:00', end: '2030-01-10T10:00:00' });
  assert.equal(b.roomId, 'r1');
});
