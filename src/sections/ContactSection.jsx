import { useRef, useState } from 'react';
import { useLanguage } from '../i18n/LanguageContext.jsx';
import useReveal from '../hooks/useReveal.js';
import profile from '../data/profile.js';
import { ButtonArrow } from '../components/ui/Icons.jsx';

/**
 * Contact: details on the left, a small form on the right.
 * "Send email" posts the form through FormSubmit (formsubmit.co), which delivers it to profile.email.
 * "Chat on Zalo" copies the message and opens Zalo.
 */
export default function ContactSection({ id = 'contact' }) {
  const { t, lang } = useLanguage();
  const vi = lang === 'vi';
  const ref = useRef(null);
  const formRef = useRef(null);
  const [status, setStatus] = useState('');
  const [sending, setSending] = useState(false);
  useReveal(ref);

  const readForm = () => {
    const data = new FormData(formRef.current);
    return {
      name: String(data.get('name') ?? '').trim(),
      email: String(data.get('email') ?? '').trim(),
      message: String(data.get('message') ?? '').trim(),
    };
  };

  const sendEmail = async (event) => {
    event.preventDefault();
    const form = formRef.current;
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }
    if (sending) return;
    const { name, email, message } = readForm();
    const subject = `${vi ? 'Liên hệ từ portfolio' : 'Portfolio enquiry'}: ${name}`;
    setSending(true);
    setStatus(vi ? 'Đang gửi…' : 'Sending…');
    try {
      // FormSubmit forwards the message to profile.email; the visitor's address is set as Reply-To.
      const res = await fetch(`https://formsubmit.co/ajax/${profile.email}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          name,
          email,
          message,
          _subject: subject,
          _replyto: email,
          _template: 'table',
          _captcha: 'false',
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || String(data.success) !== 'true') throw new Error(data.message || `HTTP ${res.status}`);
      form.reset();
      setStatus(
        vi
          ? 'Đã gửi! Mình đã nhận được tin nhắn và sẽ trả lời qua email của bạn sớm nhất.'
          : 'Sent! I have received your message and will reply to your email soon.',
      );
    } catch (error) {
      const reason = String(error?.message ?? '');
      console.warn('[contact] FormSubmit did not deliver the message:', reason);
      // Until the owner clicks "Activate Form" in FormSubmit's confirmation email, every submission is refused.
      if (/activat/i.test(reason)) {
        setStatus(
          vi
            ? 'Hộp thư nhận tin nhắn đang chờ kích hoạt. Bạn có thể gửi trực tiếp tới ' + profile.email + ' trong lúc này nhé.'
            : 'The contact inbox is waiting to be activated. Meanwhile, please email ' + profile.email + ' directly.',
        );
        return;
      }
      setStatus(
        vi
          ? `Chưa gửi được. Bạn thử lại sau, hoặc gửi trực tiếp tới ${profile.email} nhé.`
          : `Could not send right now. Please try again later or email ${profile.email} directly.`,
      );
    } finally {
      setSending(false);
    }
  };

  const openZalo = () => {
    const { name, email, message } = readForm();
    const lines = [name ? `${vi ? 'Mình là' : 'Hi, I am'} ${name}` : '', message, email ? `Email: ${email}` : ''].filter(Boolean);
    if (lines.length && navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(lines.join('\n')).catch(() => {});
      setStatus(
        vi
          ? 'Đã sao chép nội dung bạn điền và mở Zalo — bạn chỉ cần dán và gửi nhé.'
          : 'Copied your message and opened Zalo — just paste and send.',
      );
    } else {
      setStatus(vi ? 'Đang mở Zalo (0358 768 117) trong tab mới.' : 'Opening Zalo (0358 768 117) in a new tab.');
    }
    window.open(profile.zaloUrl, '_blank', 'noopener,noreferrer');
  };

  const profiles = [
    { href: profile.zaloUrl, label: 'Zalo' },
    { href: profile.githubUrl, label: 'GitHub' },
    { href: profile.linkedinUrl, label: 'LinkedIn' },
  ];

  return (
    <section ref={ref} id={id} className="portfolio-contact" data-surface="paper" aria-labelledby="contact-title">
      <div className="portfolio-contact__headline portfolio-reveal">
        <span className="section-kicker">{t({ vi: 'Kết nối với Văn Đủ', en: 'Connect with Van Du' })}</span>
        <h2 id="contact-title">
          {vi ? 'LIÊN HỆ' : 'LET’S TALK'}
        </h2>
      </div>

      <div className="portfolio-contact__grid">
        <div className="portfolio-contact__intro portfolio-reveal">
          <p className="portfolio-contact__lead">
            {t({ vi: 'Bạn đang làm dự án gì?', en: 'Have something in mind?' })}
            <br />
            {t({ vi: 'Kể mình nghe nhé.', en: 'I’d love to hear it.' })}
          </p>
          <p className="portfolio-contact__note">
            {t({
              vi: 'Mình đang tìm vị trí Fresher/Junior Fullstack, Java Backend hoặc React Developer. Bạn gửi mình vài dòng về công việc nhé.',
              en: 'Seeking a Fresher or Junior Fullstack, Java Backend or React Developer role.',
            })}
          </p>
          <a className="portfolio-contact__email" href={`mailto:${profile.email}`}>
            <span>{profile.email}</span>
            <ButtonArrow />
          </a>
          <div className="portfolio-contact__channels">
            <a href={profile.phoneHref}>
              {profile.phone} <ButtonArrow />
            </a>
            <span>{t(profile.location)}</span>
          </div>
          <div className="portfolio-contact__profiles">
            {profiles.map((p) => (
              <a key={p.label} href={p.href} target="_blank" rel="noreferrer">
                {p.label} <ButtonArrow />
              </a>
            ))}
          </div>
        </div>

        <form ref={formRef} className="portfolio-contact__form portfolio-reveal" onSubmit={sendEmail} noValidate>
          <div className="portfolio-contact__pair">
            <div className="portfolio-contact__field">
              <label htmlFor="contact-name">{t({ vi: 'Tên của bạn', en: 'Your name' })}</label>
              <input
                id="contact-name"
                name="name"
                autoComplete="name"
                required
                maxLength={80}
                placeholder={t({ vi: 'Mình nên gọi bạn là gì?', en: 'What should I call you?' })}
              />
            </div>
            <div className="portfolio-contact__field">
              <label htmlFor="contact-email">Email</label>
              <input id="contact-email" name="email" type="email" autoComplete="email" required maxLength={120} placeholder="you@company.com" />
            </div>
          </div>
          <div className="portfolio-contact__field">
            <label htmlFor="contact-message">{t({ vi: 'Bạn muốn trao đổi điều gì?', en: 'What would you like to discuss?' })}</label>
            <textarea
              id="contact-message"
              name="message"
              rows={5}
              required
              maxLength={4000}
              placeholder={t({ vi: 'Kể mình nghe về dự án hoặc cơ hội làm việc…', en: 'Tell me about your project or opportunity…' })}
            />
          </div>
          <div className="portfolio-contact__send">
            <p>
              {t({
                vi: 'Tin nhắn được gửi thẳng tới email của mình, hoặc nhắn Zalo (tự sao chép nội dung).',
                en: 'Your message goes straight to my inbox, or chat on Zalo (copies your message).',
              })}
            </p>
            <div className="portfolio-contact__send-actions">
              <button className="btn btn-outline-navy" type="button" onClick={openZalo}>
                {t({ vi: 'Nhắn Zalo', en: 'Chat on Zalo' })} <ButtonArrow />
              </button>
              <button className="btn btn-navy" type="submit" disabled={sending} aria-busy={sending}>
                {sending ? t({ vi: 'Đang gửi…', en: 'Sending…' }) : t({ vi: 'Gửi mail', en: 'Send email' })} <ButtonArrow />
              </button>
            </div>
          </div>
          <p className="portfolio-contact__status" role="status">
            {status}
          </p>
        </form>
      </div>
    </section>
  );
}
