const { sendReminders } = require('./reminders');
const { mailer } = require('./mailer');

const HOUR = 3600 * 1000;

/** Run `fn` at the start of every hour (reminders are only due at 18:00). */
function everyHour(fn) {
  const now = new Date();
  const wait = HOUR - (now.getMinutes() * 60000 + now.getSeconds() * 1000 + now.getMilliseconds());
  setTimeout(() => {
    fn();
    setInterval(fn, HOUR);
  }, wait);
}

function startReminderJob() {
  everyHour(() => sendReminders(mailer).catch((e) => console.error('reminders failed', e)));
}

module.exports = { startReminderJob, everyHour };
