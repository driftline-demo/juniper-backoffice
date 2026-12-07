const test = require('node:test');
const assert = require('node:assert');
const { createBooking } = require('../src/bookings');
const { cancelBooking } = require('../src/cancel');
const members = require('../src/members');

const now = new Date('2030-01-10T08:00:00');

test('cancels on time and refunds credits', () => {
  const b = createBooking({ memberId: 'm2', roomId: 'r1', start: '2030-01-12T09:00:00', end: '2030-01-12T10:00:00', credits: 2 }, now);
  const before = members.balance('m2');
  const r = cancelBooking('m2', b.id, now);
  assert.equal(r.refunded, 2);
  assert.equal(members.balance('m2'), before + 2);
});

test('refuses a late cancellation with 409', () => {
  const b = createBooking({ memberId: 'm3', roomId: 'r1', start: '2030-01-10T15:00:00', end: '2030-01-10T16:00:00' }, now);
  assert.throws(() => cancelBooking('m3', b.id, now), (e) => e.status === 409);
});
