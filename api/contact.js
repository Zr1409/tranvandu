import { handleContact } from './_mail.js';

/** Vercel function: POST /api/contact with { name, email, message, lang }. */
export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ ok: false, error: 'method_not_allowed' });
  }
  let payload = req.body;
  if (typeof payload === 'string') {
    try {
      payload = JSON.parse(payload);
    } catch {
      payload = {};
    }
  }
  const { status, body } = await handleContact(payload);
  return res.status(status).json(body);
}
