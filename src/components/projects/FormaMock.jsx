/** Small product-page mock for the FORMA furniture UX/UI project (no screenshot exists for it). */
export default function FormaMock() {
  return (
    <div className="mock-forma">
      <div className="mock-forma__head">
        <strong className="mock-forma__logo">FORMA</strong>
        <div className="mock-forma__nav">
          <span>Furniture</span>
          <span>Rooms</span>
          <span>Collections</span>
        </div>
        <span className="mock-forma__cart">Cart (2)</span>
      </div>
      <div className="mock-forma__body">
        <div className="mock-forma__hero">
          <span className="mock-forma__kicker">EDITION 2026</span>
          <svg viewBox="0 0 220 180" className="mock-forma__svg" aria-hidden="true">
            <ellipse cx="110" cy="162" rx="64" ry="8" fill="#1E1B18" opacity="0.1" />
            <rect x="64" y="36" width="92" height="62" rx="14" fill="#F2ECE1" stroke="#1E1B18" strokeOpacity="0.14" strokeWidth="1.5" />
            <rect x="56" y="92" width="108" height="28" rx="9" fill="#F2ECE1" stroke="#1E1B18" strokeOpacity="0.14" strokeWidth="1.5" />
            <path
              d="M52 78 L58 156 M168 78 L162 156 M68 120 L64 154 M152 120 L156 154 M58 120 L162 120"
              fill="none"
              stroke="#C5AE8D"
              strokeWidth="7"
              strokeLinecap="round"
            />
          </svg>
        </div>
        <div className="mock-forma__copy">
          <span className="mock-forma__tag">THE STUDIO COLLECTION</span>
          <h4>Kinnari Lounge Chair</h4>
          <div className="mock-forma__price">
            $1,850 <span>USD</span>
          </div>
          <div className="mock-forma__swatches" aria-hidden="true">
            {['#D8C7AE', '#6E5A47', '#F2ECE1', '#8F4E2A'].map((c) => (
              <i key={c} style={{ background: c }} />
            ))}
          </div>
          <span className="mock-forma__cta">ADD TO CART — $1,850</span>
        </div>
      </div>
    </div>
  );
}
