import { useEffect } from 'react';

/** Full-screen image preview. Closes on the ✕ button, a click outside or Escape. */
export default function Lightbox({ image, onClose }) {
  useEffect(() => {
    if (!image) return undefined;
    const onKey = (event) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [image, onClose]);

  if (!image) return null;
  return (
    <div className="ui-lightbox" role="dialog" aria-modal="true" aria-label={image.caption} data-lenis-prevent="" onClick={onClose}>
      <div className="ui-lightbox__box" data-lenis-prevent="" onClick={(event) => event.stopPropagation()}>
        <button type="button" className="ui-lightbox__close" onClick={onClose} aria-label="Close preview">
          ✕
        </button>
        <img src={image.src} alt={image.caption} />
        <p className="ui-lightbox__caption">{image.caption}</p>
      </div>
    </div>
  );
}
