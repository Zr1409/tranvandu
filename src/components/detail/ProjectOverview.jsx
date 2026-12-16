import { useLanguage } from '../../i18n/LanguageContext.jsx';
import { CheckBadge } from '../ui/Icons.jsx';
import Kicker from './Kicker.jsx';

/**
 * Overview card (description, detail sections such as role, problem & solution,
 * features, architecture, contributions, results; then the tech tags), the
 * "Key highlights" card and the architecture / pipeline steps.
 */
export default function ProjectOverview({ project }) {
  const { t } = useLanguage();
  const { metrics = [], pipeline = [], details = [] } = project;

  return (
    <>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))', gap: '1.5rem', alignItems: 'start' }}>
        <div className="skill-group-card">
          <Kicker>{t({ vi: 'Tổng quan dự án', en: 'Project overview' })}</Kicker>
          <p style={{ color: 'var(--navy)', lineHeight: 1.75 }}>{t(project.description)}</p>
          {details.map((section) => (
            <div key={section.heading.en} className="project-detail-block">
              <h3 className="project-detail-block__title">{t(section.heading)}</h3>
              {section.body && <p>{t(section.body)}</p>}
              {section.points && (
                <ul role="list">
                  {section.points.map((point) => (
                    <li key={point.en}>{t(point)}</li>
                  ))}
                </ul>
              )}
            </div>
          ))}
          <div className="tag-row" style={{ marginTop: '1.25rem' }}>
            {project.tags.map((tag) => (
              <span key={tag} className="tag-pill-cream">
                {tag}
              </span>
            ))}
          </div>
        </div>

        {metrics.length > 0 && (
          <div style={{ padding: '1.8rem', borderRadius: 'var(--radius-lg)', background: 'var(--navy)', color: 'var(--cream)' }}>
            <Kicker style={{ color: 'var(--starlight)' }}>{t({ vi: 'Điểm nổi bật', en: 'Key Highlights' })}</Kicker>
            <ul role="list" style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem', marginTop: '0.75rem' }}>
              {metrics.map((metric) => (
                <li
                  key={metric.en}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.6rem',
                    paddingBottom: '0.75rem',
                    borderBottom: '1px solid var(--cream-line)',
                    fontWeight: 500,
                  }}
                >
                  <CheckBadge size={18} />
                  <span>{t(metric)}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      {pipeline.length > 0 && (
        <div className="skill-group-card">
          <Kicker>{t({ vi: 'Kiến trúc / Luồng xử lý', en: 'Architecture / Pipeline' })}</Kicker>
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '0.7rem', marginTop: '0.6rem' }}>
            {pipeline.map((step, index) => (
              <span key={step} style={{ display: 'inline-flex', alignItems: 'center', gap: '0.7rem' }}>
                <span
                  style={{
                    padding: '0.5rem 0.95rem',
                    borderRadius: 'var(--radius-sm)',
                    background: 'var(--navy)',
                    color: 'var(--cream)',
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.82rem',
                  }}
                >
                  {String(index + 1).padStart(2, '0')}. {step}
                </span>
                {index < pipeline.length - 1 && <span style={{ fontWeight: 700, color: 'var(--navy)' }}>→</span>}
              </span>
            ))}
          </div>
        </div>
      )}
    </>
  );
}
