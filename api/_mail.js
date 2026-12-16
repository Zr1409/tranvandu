import nodemailer from 'nodemailer';

/**
 * Shared by the Vercel function (api/contact.js) and the Vite dev server (vite.config.js).
 *
 * Sends a contact-form message from the owner's Gmail account to the owner's inbox,
 * with the visitor's address as Reply-To.
 *
 * Environment variables (set them in Vercel → Project → Settings → Environment Variables,
 * or in a local .env.local file that is never committed):
 *   GMAIL_USER          the Gmail address that sends the mail, e.g. tranvandu1409@gmail.com
 *   GMAIL_APP_PASSWORD  a 16-character Google App Password (not the normal Gmail password)
 *   CONTACT_TO          optional, where messages go; defaults to GMAIL_USER
 */

const LIMITS = { name: 80, email: 120, message: 4000 };
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const escapeHtml = (value) =>
  value.replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[ch]);

/** Returns { status, body } so both callers can answer with JSON. */
export async function handleContact(payload, env = process.env) {
  const input = payload && typeof payload === 'object' ? payload : {};
  const name = String(input.name ?? '').trim();
  const email = String(input.email ?? '').trim();
  const message = String(input.message ?? '').trim();
  const lang = input.lang === 'en' ? 'en' : 'vi';

  // Hidden "website" field: people leave it empty, simple bots fill it in.
  if (String(input.website ?? '').trim()) return { status: 200, body: { ok: true } };

  if (!name || !email || !message) return { status: 400, body: { ok: false, error: 'missing_fields' } };
  if (name.length > LIMITS.name || email.length > LIMITS.email || message.length > LIMITS.message) {
    return { status: 400, body: { ok: false, error: 'too_long' } };
  }
  if (!EMAIL_RE.test(email)) return { status: 400, body: { ok: false, error: 'invalid_email' } };

  const user = env.GMAIL_USER;
  const pass = env.GMAIL_APP_PASSWORD;
  if (!user || !pass) return { status: 500, body: { ok: false, error: 'not_configured' } };
  const to = env.CONTACT_TO || user;

  const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: { user, pass: String(pass).replace(/\s+/g, '') },
  });

  const subject = `${lang === 'vi' ? 'Liên hệ từ portfolio' : 'Portfolio enquiry'}: ${name}`.replace(/[\r\n]+/g, ' ');
  const text = `${message}\n\n---\n${name}\n${email}`;
  const html = `
    <div style="font-family:Arial,sans-serif;font-size:15px;line-height:1.6;color:#0b4a44">
      <p style="white-space:pre-wrap;margin:0 0 20px">${escapeHtml(message)}</p>
      <hr style="border:none;border-top:1px solid #d6e9e3;margin:16px 0">
      <p style="margin:0"><strong>${escapeHtml(name)}</strong><br>
      <a href="mailto:${escapeHtml(email)}" style="color:#0f766e">${escapeHtml(email)}</a></p>
      <p style="margin:16px 0 0;font-size:12px;color:#6b8a84">Sent from the contact form on your portfolio.</p>
    </div>`;

  try {
    await transporter.sendMail({
      from: { name: `${name} (portfolio)`, address: user },
      to,
      replyTo: { name, address: email },
      subject,
      text,
      html,
    });
    return { status: 200, body: { ok: true } };
  } catch (error) {
    console.error('[contact] Gmail refused the message:', error?.code || '', error?.message || error);
    return { status: 502, body: { ok: false, error: error?.code === 'EAUTH' ? 'auth_failed' : 'send_failed' } };
  }
}
