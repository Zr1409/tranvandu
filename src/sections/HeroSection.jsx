import { useRef } from 'react';
import { useLanguage } from '../i18n/LanguageContext.jsx';
import useHeroScroll from '../hooks/useHeroScroll.js';
import profile from '../data/profile.js';
import { heroLayers } from '../data/home.js';
import StackIllustration from '../components/hero/StackIllustration.jsx';
import Button from '../components/ui/Button.jsx';
import { ArrowIcon } from '../components/ui/Icons.jsx';

/** Ratios used by the hero CSS to size the poster lettering and the computer. */
const SCENE_VARS = {
  '--line1-em': '3.156',
  '--line2-em': '2.751',
  '--line-em': '3.156',
  '--word-em': '6.083',
  '--frame-ratio': '1.7777777777777777',
  '--frame-ratio-phone': '1',
  '--rest-left': '0.336',
  '--rest-right': '0.668',
  '--rest-top': '0.16',
  '--rest-base': '0.84',
  '--rest-phone-left': '0.209',
  '--rest-phone-right': '0.8',
  '--rest-phone-top': '0.271',
  '--rest-phone-base': '0.74',
  '--floor-rest': '0.7',
  '--mirror-band': '0.3',
};

/** Opening scene: "PORTFOLIO." poster with the Frontend / Backend / Database stack, animated while scrolling. */
export default function HeroSection() {
  const { t, lang } = useLanguage();
  const ref = useRef(null);
  useHeroScroll(ref, [lang]);

  return (
    <section ref={ref} id="hero" className="Hero-module__23tpTW__hero" data-surface="ink" aria-labelledby="hero-title">
      <a aria-label="Skip the intro scene" className="SkipLink-module__p4ZfUq__skip Hero-module__23tpTW__skip" href="#skills">
        Skip
      </a>
      <div className="Hero-module__23tpTW__track" data-hero-part="track">
        <div className="Hero-module__23tpTW__scene" style={SCENE_VARS} data-hero-part="scene">
          <div className="Hero-module__23tpTW__field" aria-hidden="true" />
          <div className="Hero-module__23tpTW__screen">
            {/* Text layer kept for screen readers and search engines; the poster below is what is shown. */}
            <div className="Hero-module__23tpTW__ui" data-hero-part="ui" style={{ display: 'none' }}>
              <div className="Hero-module__23tpTW__lead" data-hero-part="lead">
                <h1 id="hero-title" className="Hero-module__23tpTW__title">
                  <span className="Hero-module__23tpTW__studio">
                    {t({ vi: 'Trần Văn Đủ, Fullstack Developer', en: 'Tran Van Du, Fullstack Developer' })}
                  </span>
                </h1>
                <p className="Hero-module__23tpTW__sub">
                  {t({
                    vi: 'Sinh viên Phát triển Phần mềm tại HCMUTE (GPA 3.63) — Java Spring Boot, React, MySQL & SQL Server.',
                    en: 'Software Development student at HCMUTE (GPA 3.63) — building with Java Spring Boot, React, MySQL & SQL Server.',
                  })}
                </p>
              </div>
              <div className="Hero-module__23tpTW__actions" data-hero-part="actions">
                <Button href="#projects" variant="ghost" className="Hero-module__23tpTW__secondary">
                  {t({ vi: 'Xem dự án', en: 'View projects' })}
                </Button>
              </div>
            </div>

            <div className="Hero-module__23tpTW__stage" data-hero-part="stage">
              <div className="Hero-module__23tpTW__near">
                <div className="Hero-module__23tpTW__object" data-hero-part="object" aria-hidden="true">
                  <div className="Hero-module__23tpTW__glow" />
                  <StackIllustration />
                </div>
              </div>

              <div className="Hero-module__23tpTW__word hero-pf-poster" data-hero-part="word">
                <div className="hero-pf-meta hero-pf-meta--top" data-hero-part="pf-meta">
                  <span>TRẦN VĂN ĐỦ</span>
                  <i className="hero-pf-rule" aria-hidden="true" />
                  <span>2026</span>
                </div>
                <div className="hero-pf-contact" data-hero-part="pf-meta">
                  <a href={`mailto:${profile.email}`}>{profile.email}</a>
                  <a href="tel:84358768117">{profile.phone}</a>
                </div>
                <div className="hero-pf-title" data-hero-part="word-full" aria-hidden="true">
                  <span className="hero-pf-letter-p">P</span>
                  <span className="hero-pf-shared-o" />
                  <span className="hero-pf-letter-rt">RT</span>
                  <span className="hero-pf-letter-f">F</span>
                  <span className="hero-pf-letter-lio">
                    LIO<span className="hero-pf-period">.</span>
                  </span>
                </div>
                <div className="hero-cta" data-hero-part="pf-meta">
                  <Button href="#contact" size="sm">
                    {t({ vi: 'Liên hệ ngay', en: 'Get in touch' })}
                  </Button>
                  <a className="portfolio-about__link" href={profile.githubUrl} target="_blank" rel="noreferrer">
                    GitHub <ArrowIcon className="Button-module__ByLyja__icon" />
                  </a>
                  <a className="portfolio-about__link" href={profile.linkedinUrl} target="_blank" rel="noreferrer">
                    LinkedIn <ArrowIcon className="Button-module__ByLyja__icon" />
                  </a>
                  <a className="portfolio-about__link hero-cta__cv" href={profile.cvUrl} download>
                    {t({ vi: 'Tải CV', en: 'Download CV' })} <ArrowIcon className="Button-module__ByLyja__icon" />
                  </a>
                </div>
                <div className="hero-pf-meta hero-pf-meta--bot" data-hero-part="pf-meta">
                  <span>DESIGN &amp; CODE</span>
                  <i className="hero-pf-rule" aria-hidden="true" />
                  <span>{t({ vi: 'CUỘN ĐỂ KHÁM PHÁ ↓', en: 'SCROLL TO EXPLORE ↓' })}</span>
                </div>
              </div>

              <ul className="Hero-module__23tpTW__layers" role="list" aria-label={t({ vi: 'Mình làm gì', en: 'What I do' })}>
                {heroLayers.map((layer) => (
                  <li key={t(layer.name)} className="Hero-module__23tpTW__layer" data-hero-part="layer">
                    <span className="Hero-module__23tpTW__layerName">{t(layer.name)}</span>
                    <span className="Hero-module__23tpTW__layerShort" aria-hidden="true">
                      {t(layer.short)}
                    </span>
                  </li>
                ))}
              </ul>

            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
