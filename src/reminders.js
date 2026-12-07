const { listAll } = require('./bookings');

const REMINDER_HOUR = 18; // the evening before the booking
const sent = new Set(); // booking ids already reminded (one e-mail per booking)

/** Bookings that need a reminder e-mail now: they start tomorrow, it is 18:00, not cancelled. */
function remindersDue(now = new Date()) {
  if (now.getHours() !== REMINDER_HOUR) return [];
  const tomorrow = new Date(now);
  tomorrow.setDate(now.getDate() + 1);
  return listAll().filter(
    (b) => !b.cancelled && !sent.has(b.id) && b.start.toDateString() === tomorrow.toDateString()
  );
}

/** E-mail sent to the member: room, time and the link to cancel. */
function reminderEmail(booking, baseUrl = 'https://juniper.house') {
  const time = booking.start.toTimeString().slice(0, 5);
  return {
    to: booking.memberId,
    subject: `Reminder: room ${booking.roomId} tomorrow at ${time}`,
    text: `Your booking of room ${booking.roomId} starts tomorrow at ${time}.
` +
      `Cannot come? Cancel it here: ${baseUrl}/bookings/${booking.id}/cancel`,
  };
}

async function sendReminders(mailer, now = new Date()) {
  const due = remindersDue(now);
  for (const b of due) {
    await mailer.send(reminderEmail(b));
    sent.add(b.id);
  }
  return due.length;
}

module.exports = { remindersDue, reminderEmail, sendReminders, REMINDER_HOUR };
