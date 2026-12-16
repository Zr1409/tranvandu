import { useLanguage } from '../../i18n/LanguageContext.jsx';
import { comingSoon, groupLabels, groupOf } from '../../data/toolGroups.js';
import ToolIcon from './ToolIcon.jsx';

/**
 * One tool on the Tools Hub.
 * Each tool runs as its own standalone page (/tools/<slug>), so links are plain <a> (full page load).
 */
export default function ToolCard({ tool }) {
  const { t } = useLanguage();
  const soon = comingSoon.has(tool.slug);
  const [name, subtitle] = t(tool.title).split(' — ');
  const href = `/tools/${tool.slug}`;

  return (
    <li className="tools-hub__item">
      <article className="hub-card" aria-labelledby={`hub-tool-${tool.slug}`}>
        <div className="hub-card__head">
          <span className="hub-card__icon" aria-hidden="true">
            <ToolIcon slug={tool.slug} />
          </span>
          <div className="hub-card__identity">
            <h2 id={`hub-tool-${tool.slug}`} className="hub-card__name">
              <a href={href}>{name}</a>
            </h2>
            {subtitle && <p className="hub-card__sub">{subtitle}</p>}
          </div>
        </div>
        <p className="hub-card__desc">{t(tool.summary)}</p>
        <div className="hub-card__badges">
          <span className="hub-badge">{t(groupLabels[groupOf(tool.slug)])}</span>
          <span className={`hub-badge ${soon ? 'hub-badge--soon' : 'hub-badge--ready'}`}>
            {t(soon ? { vi: 'Sắp ra mắt', en: 'Coming soon' } : { vi: 'Miễn phí, chạy trên web', en: 'Free, web-based' })}
          </span>
        </div>
        <div className="hub-card__meta-block">
          <span className="hub-card__meta-label">{t({ vi: 'Tính năng chính:', en: 'Key Features:' })}</span>
          <ul className="hub-card__tags" role="list">
            {tool.tags.map((tag) => (
              <li key={tag}>{tag}</li>
            ))}
          </ul>
        </div>
        <div className="hub-card__footer">
          <span className="hub-card__since">{t({ vi: `Từ ${tool.year}`, en: `Since ${tool.year}` })}</span>
          <a href={href} className={`hub-card__cta ${soon ? 'hub-card__cta--muted' : ''}`.trim()}>
            {t(soon ? { vi: 'Sắp ra mắt', en: 'Coming soon' } : { vi: 'Dùng thử', en: 'Open Tool' })} <span className="hover-arrow" aria-hidden="true">↗</span>
          </a>
        </div>
      </article>
    </li>
  );
}
