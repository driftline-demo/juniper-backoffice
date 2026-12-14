/** E-mails go through the transactional e-mail API (token in MAIL_API_TOKEN). */
const mailer = {
  async send({ to, subject, text }) {
    const res = await fetch('https://api.mail.juniper.house/v1/send', {
      method: 'POST',
      headers: { Authorization: `Bearer ${process.env.MAIL_API_TOKEN}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ to, subject, text }),
    });
    if (!res.ok) throw new Error(`mail API ${res.status}`);
  },
};

module.exports = { mailer };
