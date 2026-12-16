import BrowserFrame from './BrowserFrame.jsx';
import FormaMock from './FormaMock.jsx';

const UI_SHOT_IDS = ['uxui-nearfield', 'uxui-tandempay', 'uxui-oven-hours'];

/** Picks the right preview for a project card (screenshot, brand cover, phone trio, browser mock...). */
export default function ProjectVisual({ project }) {
  const { id, category, image, gallery = [], brandIdentity, title, slug } = project;

  // Full-stack apps and tools: plain screenshot.
  if ((category === 'fullstack' || category === 'tool') && image) {
    return (
      <div className="stage-visual stage-visual--tool-shot">
        <img src={image} alt={title.en} loading="lazy" decoding="async" draggable="false" />
      </div>
    );
  }

  if (id === 'brand-bobapaw-milktea') {
    return (
      <div className="stage-visual stage-visual--bobapaw-ui">
        <BrowserFrame title="BOBAPAW / Website UX/UI" theme="light">
          <div className="bobapaw-ui-preview">
            <img src={image} alt={title.en} loading="eager" decoding="async" />
          </div>
        </BrowserFrame>
      </div>
    );
  }

  // Logo & brand work: the brand applied on a mockup.
  if (image && brandIdentity?.applicationImage) {
    return (
      <div className="stage-visual stage-visual--identity-cover">
        <div className="identity-cover" data-brand={id}>
          <img className="identity-cover__application" src={brandIdentity.applicationImage} alt={title.en} loading="lazy" decoding="async" draggable="false" />
        </div>
      </div>
    );
  }

  if (id === 'uxui-aeris-drone-app' && gallery.length >= 3) {
    return (
      <div className="stage-visual">
        <div className="stage-phones-trio">
          {gallery.slice(0, 3).map((shot, index) => (
            <div key={shot.src} className={`stage-phone-bezel ${index === 1 ? 'is-center' : ''}`}>
              <span className="stage-phone-notch" aria-hidden="true" />
              <img src={shot.src} alt={shot.caption.en} loading="eager" decoding="async" draggable="false" />
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (id === 'uxui-forma-living') {
    return (
      <div className="stage-visual stage-visual--wide">
        <BrowserFrame title="forma.design / kinnari-lounge-chair" theme="light">
          <FormaMock />
        </BrowserFrame>
      </div>
    );
  }

  if (UI_SHOT_IDS.includes(id) && image) {
    return (
      <div className="stage-visual stage-visual--ui-shot">
        <BrowserFrame title={`${title.en} / UI Design`} theme="light">
          <div className="ui-shot-preview">
            <img src={image} alt={title.en} loading="lazy" decoding="async" width="1024" height="1536" />
          </div>
        </BrowserFrame>
      </div>
    );
  }

  // Anything with a gallery: main screen in a browser + a second screen floating in front.
  if (gallery.length > 0) {
    const [main, second] = gallery;
    const eager = id === 'uxui-saas-dashboards';
    return (
      <div className="stage-visual stage-visual--showcase">
        <div className="stage-mockup-stack">
          <div className="stage-mockup-main">
            <BrowserFrame title={`${slug.split('-')[0]}.app`} theme="light">
              <div className="stage-mockup-screen">
                <img src={main.src} alt={main.caption.en} loading={eager ? 'eager' : 'lazy'} decoding="async" draggable="false" />
              </div>
            </BrowserFrame>
          </div>
          {second && (
            <div className="stage-mockup-float" aria-hidden="true">
              <img src={second.src} alt="" loading={eager ? 'eager' : 'lazy'} decoding="async" draggable="false" />
            </div>
          )}
        </div>
      </div>
    );
  }

  if (image) {
    return (
      <div className="stage-visual stage-visual--tool-shot">
        <img src={image} alt={title.en} loading="lazy" decoding="async" draggable="false" />
      </div>
    );
  }

  return (
    <div className="stage-visual">
      <span className="tool-card-fallback">{title.en.split(' ')[0]}</span>
    </div>
  );
}
