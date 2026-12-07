const http = require('http');
const { createBooking, listBookings, BookingError } = require('./bookings');
const { cancelBooking } = require('./cancel');

function send(res, status, body) {
  res.writeHead(status, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify(body));
}

const server = http.createServer(async (req, res) => {
  const memberId = req.headers['x-member-id'];
  if (!memberId) return send(res, 401, { error: 'Missing X-Member-Id header' });
  try {
    if (req.method === 'GET' && req.url === '/bookings') return send(res, 200, listBookings(memberId));
    if (req.method === 'POST' && req.url === '/bookings') {
      let raw = '';
      for await (const chunk of req) raw += chunk;
      return send(res, 201, createBooking({ ...JSON.parse(raw), memberId }));
    }
    const cancel = req.method === 'DELETE' && req.url.match(/^\/bookings\/(\w+)$/);
    if (cancel) return send(res, 200, cancelBooking(memberId, cancel[1]));
    return send(res, 404, { error: `No route for ${req.method} ${req.url}` });
  } catch (e) {
    if (e instanceof BookingError) return send(res, e.status, { error: e.message });
    return send(res, 500, { error: 'Unexpected error' });
  }
});

if (require.main === module) {
  server.listen(process.env.PORT || 3000);
  require('./jobs').startReminderJob(); // 18:00 reminder e-mails
}
module.exports = server;
