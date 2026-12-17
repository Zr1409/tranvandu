import { useLanguage } from '../i18n/LanguageContext.jsx';
import profile from '../data/profile.js';
import { aboutFacts, timeline } from '../data/home.js';

/** The two groups of the education & experience section, in display order. */
const timelineGroups = [
  {
    kind: 'education',
    label: { vi: 'Học vấn', en: 'Education' },
    icon: (
      <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="m2 9 10-5 10 5-10 5z" />
        <path d="M6 11v5c0 1.5 2.7 3 6 3s6-1.5 6-3v-5M22 9v6" />
      </svg>
    ),
  },
  {
    kind: 'experience',
    label: { vi: 'Kinh nghiệm', en: 'Experience' },
    icon: (
      <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="7" width="18" height="13" rx="2" />
        <path d="M9 7V5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2M3 13h18" />
      </svg>
    ),
  },
];

/** About me: portrait, short bio, key facts and the education / experience cards. */
export default function AboutSection() {
  const { t, lang } = useLanguage();
  const vi = lang === 'vi';

  return (
    <>
    <section id="about" className="Includes-module__UPumZq__includes portfolio-about" data-surface="paper" aria-labelledby="about-title">
      <div className="portfolio-about__hero">
        <figure className="portfolio-about__portrait-card">
          <div className="portfolio-about__portrait-frame">
            <img src={profile.portrait} alt={vi ? 'Ảnh chân dung Trần Văn Đủ' : 'Portrait of Tran Van Du'} loading="eager" decoding="async" />
          </div>
        </figure>

        <div className="portfolio-about__intro">
          <h2 id="about-title" className="Includes-module__UPumZq__title">
            {t({ vi: 'Backend vững, giao diện gọn', en: 'Solid back ends, clean front ends' })}
          </h2>
          <div className="portfolio-about__bio">
            {vi ? (
              <>
                <p>
                  Mình là <strong>Trần Văn Đủ</strong> — Fullstack Developer tập trung vào Java Spring Boot và React, đang học ngành
                  Phát triển Phần mềm tại HCMUTE (GPA 3.63).
                </p>
                <p>
                  Qua hai kỳ thực tập và các dự án nhóm, mình xây REST API bảo mật với Spring Security, JPA/Hibernate và MySQL/SQL
                  Server, đồng thời dẫn dắt nhóm hai người thiết kế cơ sở dữ liệu và giao diện.
                </p>
              </>
            ) : (
              <>
                <p>
                  I am <strong>Tran Van Du</strong> — a Fullstack Developer focused on Java Spring Boot and React, studying Software
                  Development at HCMUTE (GPA 3.63).
                </p>
                <p>
                  Through two internships and team projects I built secured REST APIs with Spring Security, JPA/Hibernate and
                  MySQL/SQL Server, leading two-person teams on database and UI design.
                </p>
              </>
            )}
          </div>
          <dl className="portfolio-about__facts">
            {aboutFacts.map((fact) => (
              <div key={t(fact.term)}>
                <dt>{t(fact.term)}</dt>
                <dd>{t(fact.value)}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

    </section>

    {/* Education & experience: its own section so the side dial lists it */}
    <section id="education" className="Includes-module__UPumZq__includes portfolio-about portfolio-education" data-surface="paper" aria-labelledby="education-title">
      <div className="portfolio-about__timeline">
        <h2 id="education-title" className="portfolio-about__subhead">{t({ vi: 'Học vấn & Kinh nghiệm', en: 'Education & Experience' })}</h2>
        <div className="edu-groups">
          {timelineGroups.map((group) => {
            const items = timeline.filter((item) => item.kind === group.kind);
            return (
              <div key={group.kind} className={`edu-group edu-group--${group.kind}`}>
                <h3 className="edu-group__label">
                  <span className="edu-group__icon" aria-hidden="true">{group.icon}</span>
                  {t(group.label)}
                  <span className="edu-group__count" aria-hidden="true">{String(items.length).padStart(2, '0')}</span>
                </h3>
                <ol className="edu-cards" role="list">
                  {items.map((item) => (
                    <li key={t(item.title) + t(item.period)} className="edu-card">
                      <p className="edu-card__period">{t(item.period)}</p>
                      <h4 className="edu-card__title">{t(item.title)}</h4>
                      {item.role && <p className="edu-card__role">{t(item.role)}</p>}
                      <p className="edu-card__text">{t(item.text)}</p>
                      {item.points && (
                        <ul className="edu-card__points" role="list">
                          {item.points.map((point) => (
                            <li key={point.en}>{t(point)}</li>
                          ))}
                        </ul>
                      )}
                    </li>
                  ))}
                </ol>
              </div>
            );
          })}
        </div>
      </div>
    </section>
    </>
  );
}
