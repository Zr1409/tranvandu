import { useLanguage } from '../i18n/LanguageContext.jsx';
import usePageMeta from '../hooks/usePageMeta.js';
import ContactSection from '../sections/ContactSection.jsx';

export default function ContactPage() {
  const { t } = useLanguage();
  usePageMeta(t({ vi: 'Liên hệ — Trần Văn Đủ', en: 'Contact — Tran Van Du' }));
  return (
    <main id="main-content" className="contact-page">
      <ContactSection id="contact" />
    </main>
  );
}
