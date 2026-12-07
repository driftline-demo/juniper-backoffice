const rules = require('./rules');
const { _bookings, BookingError } = require('./bookings');
const members = require('./members');

const HOUR = 60 * 60 * 1000;

/** Cancel a booking of `memberId`. Refunds the credits when on time. */
function cancelBooking(memberId, bookingId, now = new Date()) {
  const booking = _bookings.get(String(bookingId));
  if (!booking || booking.memberId !== memberId) throw new BookingError(404, 'Booking not found.');
  if (booking.cancelled) throw new BookingError(409, 'This booking is already cancelled.');
  const hoursLeft = (booking.start - now) / HOUR;
  if (hoursLeft < rules.CANCELLATION_WINDOW_HOURS) {
    throw new BookingError(409, `Bookings can only be cancelled up to ${rules.CANCELLATION_WINDOW_HOURS} hours before they start.`);
  }
  booking.cancelled = true;
  const balance = members.credit(memberId, booking.credits);
  return { booking, refunded: booking.credits, balance };
}

module.exports = { cancelBooking };
