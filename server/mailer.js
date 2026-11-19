import nodemailer from 'nodemailer';

const {
  SMTP_HOST, SMTP_PORT = '587', SMTP_SECURE, SMTP_USER, SMTP_PASS,
  MAIL_FROM, ADMIN_EMAIL, SITE_NAME = 'DevTech Solutions',
} = process.env;

const transporter = SMTP_HOST && MAIL_FROM && ADMIN_EMAIL
  ? nodemailer.createTransport({
    host: SMTP_HOST,
    port: Number(SMTP_PORT),
    secure: SMTP_SECURE === 'true',
    auth: SMTP_USER ? { user: SMTP_USER, pass: SMTP_PASS } : undefined,
  })
  : null;

export async function verifyMailer() {
  if (!transporter) {
    console.warn('Email notifications disabled: set SMTP_HOST, MAIL_FROM and ADMIN_EMAIL in server/.env');
    return;
  }
  try {
    await transporter.verify();
    console.log('SMTP ready');
  } catch (err) {
    console.error('SMTP verification failed:', err.message);
  }
}

const esc = (v) => String(v ?? '').replace(/[&<>"']/g, (c) => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
}[c]));
const oneLine = (v) => String(v ?? '').replace(/[\r\n]+/g, ' ').slice(0, 120);
const inr = (n) => new Intl.NumberFormat('en-IN', {
  style: 'currency', currency: 'INR', maximumFractionDigits: 0,
}).format(n ?? 0);

const table = (rows) => `
  <table cellpadding="6" style="border-collapse:collapse;font-size:14px">
    ${rows
    .filter(([, v]) => v !== undefined && v !== null && v !== '')
    .map(([k, v]) => `<tr>
        <td style="color:#555;vertical-align:top;white-space:nowrap"><b>${esc(k)}</b></td>
        <td style="white-space:pre-wrap">${esc(v)}</td>
      </tr>`)
    .join('')}
  </table>`;

const layout = (title, body) => `
  <div style="font-family:Arial,sans-serif;max-width:600px;color:#111">
    <h2 style="margin:0 0 16px">${esc(title)}</h2>
    ${body}
    <p style="color:#999;font-size:12px;margin-top:32px">${esc(SITE_NAME)}</p>
  </div>`;

const send = (msg) => (transporter ? transporter.sendMail({ from: MAIL_FROM, ...msg }) : null);

export const notify = {
  async enquiry(d) {
    const details = table([
      ['Name', d.name], ['Email', d.email], ['Phone', d.phone], ['Company', d.company],
      ['Service', d.service], ['Budget', d.budget], ['Timeline', d.timeline], ['Message', d.message],
    ]);
    await Promise.all([
      send({
        to: ADMIN_EMAIL,
        replyTo: d.email,
        subject: `New enquiry: ${oneLine(d.name)} - ${oneLine(d.service)}`,
        html: layout('New project enquiry', details),
      }),
      send({
        to: d.email,
        subject: `We received your message - ${SITE_NAME}`,
        html: layout(`Thanks, ${d.name}`, `
          <p>We have received your enquiry and will get back to you within one working day.</p>
          <p>Here is a copy of what you sent:</p>${details}`),
      }),
    ]);
  },

  async application(d) {
    await Promise.all([
      send({
        to: ADMIN_EMAIL,
        replyTo: d.email,
        subject: `New application: ${oneLine(d.job)} - ${oneLine(d.name)}`,
        html: layout('New job application', table([
          ['Role', d.job], ['Name', d.name], ['Email', d.email], ['Phone', d.phone],
          ['Portfolio', d.portfolio], ['Resume file', d.resume], ['Note', d.note],
        ])),
      }),
      send({
        to: d.email,
        subject: `Application received - ${SITE_NAME}`,
        html: layout(`Thanks for applying, ${d.name}`, `
          <p>We have received your application for <b>${esc(d.job)}</b>.</p>
          <p>We reply to every applicant within 5 working days.</p>`),
      }),
    ]);
  },

  async estimate(d) {
    const c = d.config ?? {};
    const details = table([
      ['Project type', c.type], ['Scale', c.scale], ['Features', (c.features ?? []).join(', ')],
      ['Design', c.design], ['Timeline', c.timeline], ['Support', c.support],
      ['Estimated total', `${inr(d.total)} + GST`],
    ]);
    await Promise.all([
      send({
        to: ADMIN_EMAIL,
        replyTo: d.email,
        subject: `New estimate request: ${oneLine(d.email)} - ${inr(d.total)}`,
        html: layout('New estimate request', table([['Email', d.email]]) + details),
      }),
      send({
        to: d.email,
        subject: `Your project estimate - ${SITE_NAME}`,
        html: layout('Your project estimate', `
          <p>Thanks for using our quote builder. Here is the breakdown you configured:</p>
          ${details}
          <p>This is an indicative range. Reply to this email to book a free consultation and get a fixed quote.</p>`),
      }),
    ]);
  },

  async subscriber(d) {
    await Promise.all([
      send({
        to: ADMIN_EMAIL,
        subject: `New newsletter subscriber: ${oneLine(d.email)}`,
        html: layout('New newsletter subscriber', table([['Email', d.email]])),
      }),
      send({
        to: d.email,
        subject: `You're subscribed - ${SITE_NAME}`,
        html: layout('Welcome aboard', '<p>Thanks for subscribing. We send one email a month, no spam.</p>'),
      }),
    ]);
  },
};
