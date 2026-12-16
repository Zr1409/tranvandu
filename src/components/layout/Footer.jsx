import { Link, useLocation } from 'react-router-dom';
import { useLanguage } from '../../i18n/LanguageContext.jsx';
import profile from '../../data/profile.js';
import SiteBrand from './SiteBrand.jsx';
import { ExternalIcon } from '../ui/Icons.jsx';

const exploreLinks = [
  { to: '/#about', label: { vi: 'Về mình & Học vấn', en: 'About & Education' } },
  { to: '/#expertise', label: { vi: 'Kỹ năng & Công nghệ', en: 'Skills & Stack' } },
  { to: '/#projects', label: { vi: 'Dự án cá nhân', en: 'Personal projects' } },
  { to: '/tools', label: { vi: 'Thư viện công cụ', en: 'Tools Library' } },
  { to: '/#contact', label: { vi: 'Liên hệ', en: 'Contact' } },
];

const connectLinks = [
  { href: profile.zaloUrl, label: 'Zalo', external: true },
  { href: profile.githubUrl, label: 'GitHub', external: true },
  { href: profile.linkedinUrl, label: 'LinkedIn', external: true },
  { href: `mailto:${profile.email}`, label: 'Email' },
  { href: profile.phoneHref, label: profile.phone },
];

export default function Footer() {
  const { t } = useLanguage();
  const { pathname } = useLocation();
  const TopLink = pathname === '/' ? 'a' : Link;
  const topTarget = pathname === '/' ? { href: '#hero' } : { to: '/#hero' };
  return (
    <footer id="footer" className="portfolio-footer" data-surface="ink">
      <div className="portfolio-footer__top">
        <div className="portfolio-footer__identity">
          <Link to="/#hero" className="portfolio-footer__brand" aria-label="vandu DEV">
            <SiteBrand />
          </Link>
          <p>
            {t({ vi: 'Lập trình Full-stack', en: 'Full-stack Developer' })}
            <br />
            {t({ vi: 'Thiết kế UX/UI & Công cụ tự động hóa', en: 'UX/UI Designer & Toolmaker' })}
          </p>
          <span className="portfolio-footer__location">{t(profile.location)}</span>
        </div>

        <nav className="portfolio-footer__nav" aria-label={t({ vi: 'Khám phá portfolio', en: 'Explore portfolio' })}>
          <h2>{t({ vi: 'Khám phá', en: 'Explore' })}</h2>
          {exploreLinks.map((link) => (
            <Link key={link.to} to={link.to}>
              {t(link.label)}
            </Link>
          ))}
        </nav>

        <nav className="portfolio-footer__nav" aria-label={t({ vi: 'Kết nối', en: 'Connect' })}>
          <h2>{t({ vi: 'Kết nối', en: 'Connect' })}</h2>
          {connectLinks.map((link) => (
            <a key={link.href} href={link.href} {...(link.external ? { target: '_blank', rel: 'noreferrer' } : {})}>
              {link.label} <ExternalIcon size={14} />
            </a>
          ))}
        </nav>
      </div>

      <TopLink className="portfolio-footer__word" {...topTarget}>
        <span>VAN DU</span>
      </TopLink>

      <div className="portfolio-footer__bottom">
        <p>
          © {new Date().getFullYear()} {profile.fullName}
        </p>
        <span>{t({ vi: 'Thiết kế & lập trình bởi Văn Đủ', en: 'Designed & built by Van Du' })}</span>
        <TopLink className="portfolio-footer__up" {...topTarget} aria-label={t({ vi: 'Về đầu trang', en: 'Back to top' })}>
          <ExternalIcon size={28} />
        </TopLink>
      </div>
    </footer>
  );
}
