import { useLanguage } from '../i18n/LanguageContext.jsx';
import profile from '../data/profile.js';
import { aboutFacts, timeline } from '../data/home.js';
import Button from '../components/ui/Button.jsx';
import { ArrowIcon } from '../components/ui/Icons.jsx';

/** About me: portrait, short bio, key facts and the education / experience timeline. */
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
          <figcaption className="portfolio-about__portrait-meta">
            <strong>{vi ? profile.fullName : profile.fullNameEn}</strong>
            <span>{profile.roleTitle}</span>
            <small>{t(profile.location)}</small>
          </figcaption>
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
          <div className="portfolio-about__actions">
            <Button href="#contact" size="sm">
              {t({ vi: 'Liên hệ ngay', en: 'Get in touch' })}
            </Button>
            <a className="portfolio-about__link" href={profile.githubUrl} target="_blank" rel="noreferrer">
              GitHub <ArrowIcon className="Button-module__ByLyja__icon" />
            </a>
            <a className="portfolio-about__link" href={profile.linkedinUrl} target="_blank" rel="noreferrer">
              LinkedIn <ArrowIcon className="Button-module__ByLyja__icon" />
            </a>
          </div>
        </div>
      </div>

    </section>

    {/* Education & experience: its own section so the side dial lists it */}
    <section id="education" className="Includes-module__UPumZq__includes portfolio-about portfolio-education" data-surface="paper" aria-labelledby="education-title">
      <div className="portfolio-about__timeline">
        <h2 id="education-title" className="portfolio-about__subhead">{t({ vi: 'Học vấn & Kinh nghiệm', en: 'Education & Experience' })}</h2>
        <ul className="Includes-module__UPumZq__list" role="list">
          {timeline.map((item) => (
            <li key={t(item.title)} className="Includes-module__UPumZq__item">
              <h4 className="Includes-module__UPumZq__name">{t(item.title)}</h4>
              <div className="Includes-module__UPumZq__linked Rows-module__ckAR2a__body">
                <p className="Includes-module__UPumZq__text timeline-period">
                  <strong>{t(item.period)}</strong>
                </p>
                {item.role && <p className="Includes-module__UPumZq__text timeline-role">{t(item.role)}</p>}
                <p className="Includes-module__UPumZq__text timeline-scope">{t(item.text)}</p>
                {item.points && (
                  <ul className="timeline-points Includes-module__UPumZq__text" role="list">
                    {item.points.map((point) => (
                      <li key={point.en}>{t(point)}</li>
                    ))}
                  </ul>
                )}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
    </>
  );
}
