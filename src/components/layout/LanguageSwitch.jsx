import { useLanguage } from '../../i18n/LanguageContext.jsx';

/** VN / EN toggle buttons. */
export default function LanguageSwitch() {
  const { lang, setLang } = useLanguage();
  return (
    <div className="portfolio-lang-switch" role="group" aria-label="Language">
      {['vi', 'en'].map((code) => (
        <button
          key={code}
          type="button"
          className="portfolio-lang-btn"
          data-active={lang === code ? 'true' : undefined}
          onClick={() => setLang(code)}
        >
          <span>{code === 'vi' ? 'VN' : 'EN'}</span>
        </button>
      ))}
    </div>
  );
}
