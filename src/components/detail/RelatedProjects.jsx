import { Link } from 'react-router-dom';
import { useLanguage } from '../../i18n/LanguageContext.jsx';
import { categoryLabels } from '../../data/projects/index.js';
import { ExternalIcon } from '../ui/Icons.jsx';

/** Up to three other projects from the same category. */
export default function RelatedProjects({ project, related }) {
  const { t } = useLanguage();
  if (!related.length) return null;
  return (
    <div style={{ marginTop: '1rem' }}>
      <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.35rem', marginBottom: '1.2rem' }}>
        {t({ vi: 'Cùng danh mục', en: 'More in' })} {t(categoryLabels[project.category])}
      </h2>
      <div className="vault-grid">
        {related.map((item) => (
          <Link key={item.id} to={`/projects/${item.slug}`} className="vault-card">
            <div>
              <span className="chip chip-on-cream">{item.status}</span>
              <h3 className="vault-card-title">{t(item.title)}</h3>
              <p className="vault-card-summary">{t(item.summary)}</p>
            </div>
            <div className="vault-card-foot">
              <span>{item.year}</span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.3rem' }}>
                {t({ vi: 'Xem', en: 'Open' })} <ExternalIcon size={14} />
              </span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
