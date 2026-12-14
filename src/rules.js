// Business rules of Juniper House bookings.
// Source of truth: Confluence > Juniper House Handbook > Booking policy.
module.exports = {
  OPENING_HOUR: 7,
  CLOSING_HOUR: 21,
  MAX_UPCOMING_BOOKINGS: 3,
  MAX_DURATION_HOURS: 4,
  // Members can cancel free of charge until 24 hours before the start.
  CANCELLATION_WINDOW_HOURS: 24,
};
