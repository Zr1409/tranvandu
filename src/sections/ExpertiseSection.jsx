import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../i18n/LanguageContext.jsx';
import useReveal from '../hooks/useReveal.js';
import { expertise, skillGroups } from '../data/home.js';
import { ButtonArrow } from '../components/ui/Icons.jsx';

/** Skills: five focus areas plus the full tech stack grouped by area. */
export default function ExpertiseSection() {
  const { t } = useLanguage();
  const ref = useRef(null);
  useReveal(ref);

  return (
    <section ref={ref} id="expertise" className="Facts-module__8U3-yG__facts portfolio-expertise" data-surface="volt" aria-labelledby="expertise-title">
      <div className="Facts-module__8U3-yG__header">
        <h2 id="expertise-title" className="Facts-module__8U3-yG__title">
          {t({ vi: 'Kỹ năng & Công nghệ', en: 'Skills & Stack' })}
        </h2>
        <p className="Facts-module__8U3-yG__lead">
          {t({
            vi: 'Từ thiết kế cơ sở dữ liệu, REST API bảo mật đến giao diện React — mình làm trọn luồng và kiểm thử trước khi bàn giao.',
            en: 'From database design and secured REST APIs to React interfaces — built end to end and tested before release.',
          })}
        </p>
      </div>

      <ul className="Facts-module__8U3-yG__list" role="list">
        {expertise.map((item, index) => (
          <li
            key={item.glyph}
            className="Facts-module__8U3-yG__fact portfolio-reveal"
            data-fact={index === expertise.length - 1 ? 'canada' : `skill-${index}`}
            style={{ '--reveal-delay': `${(index % 3) * 70}ms` }}
          >
            <div className="Facts-module__8U3-yG__figure">
              <span className="portfolio-expertise__glyph" aria-hidden="true">
                {item.glyph}
              </span>
            </div>
            <div className="portfolio-expertise__copy">
              <h3>{t(item.title)}</h3>
              <p>{t(item.text)}</p>
            </div>
            <ul className="portfolio-expertise__tools" role="list" aria-label="Tools">
              {item.tools.map((tool) => (
                <li key={tool}>{tool}</li>
              ))}
            </ul>
          </li>
        ))}
      </ul>

      <div className="portfolio-skills-stack" aria-labelledby="expertise-stack-title">
        <div className="portfolio-skills-stack__head">
          <h3 id="expertise-stack-title">{t({ vi: 'Công nghệ & Công cụ sử dụng', en: 'Tech Stack & Tools' })}</h3>
          <p>
            {t({
              vi: 'Phân nhóm rõ theo từng mảng để bạn dễ đối chiếu với yêu cầu công việc.',
              en: 'Grouped by domain for quick scanning.',
            })}
          </p>
        </div>
        <dl className="portfolio-cv-skills__groups">
          {skillGroups.map((group) => (
            <div key={group.label.en} className="portfolio-cv-skills__group">
              <dt>{t(group.label)}</dt>
              <dd>
                <ul role="list">
                  {group.items.map((skill) => (
                    <li key={skill}>{skill}</li>
                  ))}
                </ul>
              </dd>
            </div>
          ))}
        </dl>
      </div>

      <div className="Facts-module__8U3-yG__check">
        <p className="Facts-module__8U3-yG__checkText">
          {t({
            vi: 'Xem cách mình áp dụng những kỹ năng này vào dự án và công cụ thực tế.',
            en: 'See how these skills come together in real projects and tools.',
          })}
        </p>
        <div className="portfolio-expertise__cta-group">
          <a href="#projects" className="btn btn-cream">
            {t({ vi: 'Xem dự án cá nhân', en: 'View projects' })} <ButtonArrow />
          </a>
          <Link to="/tools" className="btn btn-outline-cream">
            {t({ vi: 'Mở Thư viện Tool', en: 'Open Tools Hub' })} <ButtonArrow />
          </Link>
        </div>
      </div>
    </section>
  );
}
