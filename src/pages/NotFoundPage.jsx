import { useLanguage } from '../i18n/LanguageContext.jsx';
import usePageMeta from '../hooks/usePageMeta.js';
import Button from '../components/ui/Button.jsx';

export default function NotFoundPage() {
  const { t } = useLanguage();
  usePageMeta(t({ vi: 'Không tìm thấy trang — Trần Văn Đủ', en: 'Page not found — Tran Van Du' }));
  return (
    <main id="main-content">
      <section className="subpage-hero" data-surface="ink">
        <div className="container">
          <h1 className="section-title">404</h1>
          <p>{t({ vi: 'Trang này không tồn tại hoặc đã được chuyển đi.', en: 'This page does not exist or has moved.' })}</p>
          <Button to="/">{t({ vi: 'Về trang chủ', en: 'Back to home' })}</Button>
        </div>
      </section>
    </main>
  );
}
