const rules = require('./rules');

const bookings = new Map(); // id -> booking
let nextId = 1;

class BookingError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}

function upcomingFor(memberId, now = new Date()) {
  return [...bookings.values()].filter((b) => b.memberId === memberId && b.start > now && !b.cancelled);
}

function createBooking({ memberId, roomId, start, end, credits = 1 }, now = new Date()) {
  start = new Date(start);
  end = new Date(end);
  if (!(end > start)) throw new BookingError(422, 'The booking must end after it starts.');
  if ((end - start) / 3600000 > rules.MAX_DURATION_HOURS) {
    throw new BookingError(422, `A booking can last at most ${rules.MAX_DURATION_HOURS} hours. Please split it into shorter bookings.`);
  }
  if (start.getHours() < rules.OPENING_HOUR || end.getHours() > rules.CLOSING_HOUR || (end.getHours() === rules.CLOSING_HOUR && end.getMinutes() > 0)) {
    throw new BookingError(422, `Rooms can be booked between ${rules.OPENING_HOUR}:00 and ${rules.CLOSING_HOUR}:00.`);
  }
  if (upcomingFor(memberId, now).length >= rules.MAX_UPCOMING_BOOKINGS) {
    throw new BookingError(422, `You already have ${rules.MAX_UPCOMING_BOOKINGS} upcoming bookings.`);
  }
  const booking = { id: String(nextId++), memberId, roomId, start, end, credits, cancelled: false };
  bookings.set(booking.id, booking);
  return booking;
}

function listAll() {
  return [...bookings.values()];
}

function listBookings(memberId) {
  return [...bookings.values()].filter((b) => b.memberId === memberId);
}

module.exports = { createBooking, listAll, listBookings, upcomingFor, BookingError, _bookings: bookings };
