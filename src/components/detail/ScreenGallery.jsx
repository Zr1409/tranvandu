import { useLanguage } from '../../i18n/LanguageContext.jsx';
import Kicker from './Kicker.jsx';

/** Grid of UI screenshots; click one to open it in the lightbox. */
export default function ScreenGallery({ project, onZoom }) {
  const { t } = useLanguage();
  const { gallery, category, id } = project;
  const isPhone = id === 'uxui-aeris-drone-app';
  const isCompact = id === 'uxui-forma-living';
  const total = String(gallery.length).padStart(2, '0');

  const gridClass = [
    'ui-gallery-grid',
    category === 'fullstack' && 'ui-gallery-grid--fullstack',
    isCompact && 'ui-gallery-grid--compact',
    isPhone && 'ui-phone-grid',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div className="ui-gallery-section">
      <Kicker>
        {t({
          vi: `Trình bày giao diện (${gallery.length} ảnh, bấm để phóng to)`,
          en: `UI Screens Showcase (${gallery.length} images, click to zoom)`,
        })}
      </Kicker>
      <div className={gridClass}>
        {gallery.map((shot, index) => {
          const cardClass = isPhone ? 'ui-phone-card' : index === 0 && !isCompact ? 'ui-gallery-card--featured' : '';
          return (
            <button
              key={shot.src}
              type="button"
              className={`ui-gallery-card ${cardClass}`.trim()}
              onClick={() => onZoom({ src: shot.src, caption: t(shot.caption) })}
            >
              <div className="ui-gallery-chrome" aria-hidden="true">
                <span className="ui-gallery-dots">
                  <i />
                  <i />
                  <i />
                </span>
                <span className="ui-gallery-index">
                  {String(index + 1).padStart(2, '0')} / {total}
                </span>
              </div>
              <div className="ui-gallery-media">
                <img src={shot.src} alt={t(shot.caption)} loading={index < 3 ? 'eager' : 'lazy'} decoding="async" />
              </div>
              <div className="ui-gallery-caption">{t(shot.caption)}</div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
