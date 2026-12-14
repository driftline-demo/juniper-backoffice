const test = require('node:test');
const assert = require('node:assert');
const { createBooking, _bookings } = require('../src/bookings');
const { remindersDue, reminderEmail } = require('../src/reminders');

test('reminds at 18:00 the day before, not for cancelled bookings', () => {
  _bookings.clear();
  const kept = createBooking({ memberId: 'r1', roomId: 'r2', start: '2030-03-02T10:00:00', end: '2030-03-02T11:00:00' }, new Date('2030-03-01T09:00:00'));
  const cancelled = createBooking({ memberId: 'r2', roomId: 'r3', start: '2030-03-02T12:00:00', end: '2030-03-02T13:00:00' }, new Date('2030-03-01T09:00:00'));
  cancelled.cancelled = true;
  assert.deepEqual(remindersDue(new Date('2030-03-01T18:00:00')).map((b) => b.id), [kept.id]);
  assert.deepEqual(remindersDue(new Date('2030-03-01T17:00:00')), []);
});

test('the e-mail gives the room, the time and the cancellation link', () => {
  const mail = reminderEmail({ id: '7', memberId: 'm', roomId: 'r2', start: new Date('2030-03-02T10:00:00') });
  assert.match(mail.subject, /room r2 tomorrow at 10:00/);
  assert.match(mail.text, /\/bookings\/7\/cancel/);
});
