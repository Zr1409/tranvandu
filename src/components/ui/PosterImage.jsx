/**
 * Still image of the hero monolith (desktop / mobile posters).
 * Used in the Process panel; the original animated frame sequence is replaced by these posters.
 */
export default function PosterImage({ className = '', sequence, mobileAvif, mobileWebp, desktopAvif, desktopWebp }) {
  return (
    <div
      className={`FrameSequence-module__eyGprW__root ${className}`.trim()}
      style={{ '--fs-ratio-desktop': '1.7777777777777777', '--fs-ratio-mobile': '1' }}
      data-fit="contain"
      data-sequence={sequence}
      data-ready="true"
    >
      <div className="FrameSequence-module__eyGprW__frame">
        <picture className="FrameSequence-module__eyGprW__picture">
          <source media="(max-width: 767.98px)" type="image/avif" srcSet={mobileAvif} />
          <source media="(max-width: 767.98px)" srcSet={mobileWebp} />
          <source type="image/avif" srcSet={desktopAvif} />
          <img className="FrameSequence-module__eyGprW__poster" src={desktopWebp} alt="" decoding="async" loading="lazy" draggable="false" />
        </picture>
      </div>
    </div>
  );
}
