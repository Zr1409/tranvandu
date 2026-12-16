import { useLanguage } from '../../i18n/LanguageContext.jsx';
import { CheckBadge } from '../ui/Icons.jsx';
import Kicker from './Kicker.jsx';

const twoColumns = { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))', gap: '1.25rem' };

/** Logo & brand projects: logo, story, concept, colours, typography and applications. */
export default function BrandBoard({ project, onZoom }) {
  const { t } = useLanguage();
  const brand = project.brandIdentity;
  const title = t(project.title);

  return (
    <>
      <div className="brand-board">
        <div className="brand-hero-sheet">
          <button
            type="button"
            className="brand-image-preview"
            aria-label={t({ vi: 'Phóng to logo', en: 'Enlarge logo' })}
            onClick={() => onZoom({ src: brand.logoImage, caption: title })}
          >
            <img src={brand.logoImage} alt={title} />
          </button>
        </div>

        <div style={twoColumns}>
          <div className="skill-group-card">
            <Kicker>{t({ vi: 'Câu chuyện thương hiệu', en: 'Brand Story & Context' })}</Kicker>
            <p style={{ fontWeight: 700, marginBottom: '0.5rem', color: 'var(--navy)' }}>
              {t(brand.industry)} — “{brand.tagline}”
            </p>
            <p style={{ color: 'var(--navy-muted)', fontSize: '0.94rem' }}>{t(brand.story)}</p>
          </div>
          <div className="skill-group-card">
            <Kicker>{t({ vi: 'Ý tưởng tạo hình Logo', en: 'Logo Concept & Construction' })}</Kicker>
            <p style={{ color: 'var(--navy-muted)', fontSize: '0.94rem' }}>{t(brand.concept)}</p>
          </div>
        </div>

        <div>
          <Kicker>{t({ vi: 'Hệ màu nhận diện (Color System)', en: 'Brand Color System' })}</Kicker>
          <div className="swatch-grid">
            {brand.swatches.map((swatch) => (
              <div key={swatch.hex} className="swatch-card">
                <div className="swatch-color" style={{ backgroundColor: swatch.hex }} />
                <div className="swatch-info">
                  <div className="swatch-name">{swatch.name}</div>
                  <div className="swatch-hex">{swatch.hex}</div>
                  <div className="swatch-role">{t(swatch.role)}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div style={twoColumns}>
          <div className="skill-group-card">
            <Kicker>Typography System</Kicker>
            <p style={{ fontWeight: 700, fontSize: '0.96rem' }}>Primary: {brand.typography.primary}</p>
            <p style={{ fontSize: '0.9rem', color: 'var(--navy-muted)', marginTop: '0.25rem' }}>Secondary: {brand.typography.secondary}</p>
            <p style={{ fontSize: '0.9rem', color: 'var(--navy-muted)', marginTop: '0.6rem' }}>{t(brand.typography.note)}</p>
          </div>
          <div className="skill-group-card">
            <Kicker>{t({ vi: 'Ứng dụng nhận diện', en: 'Brand Applications' })}</Kicker>
            <ul role="list" style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
              {brand.applications.map((item) => (
                <li key={item.en} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.55rem', fontSize: '0.92rem', color: 'var(--navy-muted)' }}>
                  <CheckBadge size={18} />
                  <span>{t(item)}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {brand.applicationImage && (
        <div className="brand-applications-sheet">
          <Kicker>{t({ vi: 'Bộ nhận diện (bấm ảnh để phóng to)', en: 'Identity applications (click to enlarge' })}</Kicker>
          <button
            type="button"
            className="brand-image-preview"
            aria-label={t({ vi: 'Phóng to bộ nhận diện', en: 'Enlarge identity applications' })}
            onClick={() => onZoom({ src: brand.applicationImage, caption: title })}
          >
            <img
              src={brand.applicationImage}
              alt={t({ vi: `Bộ nhận diện và ứng dụng ${title}`, en: `Identity and applications for ${title}` })}
              loading="lazy"
              decoding="async"
            />
          </button>
        </div>
      )}
    </>
  );
}
