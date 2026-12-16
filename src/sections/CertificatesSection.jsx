import { useLanguage } from '../i18n/LanguageContext.jsx';
import { certificates } from '../data/home.js';

/** HackerRank certificates; each image opens the PDF. */
export default function CertificatesSection() {
  const { t } = useLanguage();
  return (
    <section id="research" className="Includes-module__UPumZq__includes portfolio-research" data-surface="paper" aria-labelledby="research-title">
      <div className="Rows-module__ckAR2a__head">
        <h2 id="research-title" className="Includes-module__UPumZq__title">
          {t({ vi: 'Chứng chỉ', en: 'Certifications' })}
        </h2>
        <div className="Rows-module__ckAR2a__lead">
          <p>
            <strong>
              {t({
                vi: `HackerRank — ${certificates.length} chứng chỉ kỹ năng.`,
                en: `HackerRank — ${certificates.length} skill certificates.`,
              })}
            </strong>
          </p>
          <p>{certificates.map((c) => c.name).join(', ')}</p>
        </div>
      </div>
      <div className="about-award-gallery about-cert-gallery">
        {certificates.map((cert) => (
          <a key={cert.file} href={cert.file} target="_blank" rel="noreferrer" title={`HackerRank — ${cert.name}`}>
            <img src={cert.image} alt={`HackerRank ${cert.name} certificate`} loading="lazy" decoding="async" />
          </a>
        ))}
      </div>
    </section>
  );
}
