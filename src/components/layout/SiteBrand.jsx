import { useLanguage } from '../../i18n/LanguageContext.jsx';

/**
 * VanDu brand: round VD monogram + name and role.
 * The monogram has two versions: teal for light backgrounds, light mint for dark backgrounds;
 * CSS shows the right one for the current colour mode / section, and colours the text to match.
 * Files: public/assets/images/vandu-logo-light.webp and vandu-logo-dark.webp.
 */
export default function SiteBrand({ withText = true }) {
  const { t } = useLanguage();
  return (
    <span className={`site-brand ${withText ? 'site-brand--text' : ''}`.trim()} aria-hidden="true">
      <span className="site-brand-logo">
        <img className="site-brand-logo__light" src="/assets/images/vandu-logo-light.webp" width="233" height="231" alt="" />
        <img className="site-brand-logo__dark" src="/assets/images/vandu-logo-dark.webp" width="233" height="231" alt="" />
      </span>
      {withText && (
        <span className="site-brand__text">
          <span className="site-brand__name">Trần Văn Đủ</span>
          <span className="site-brand__role">{t({ vi: 'Fullstack Developer', en: 'Fullstack Developer' })}</span>
        </span>
      )}
    </span>
  );
}
