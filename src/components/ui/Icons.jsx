/** Small inline SVG icons shared across the site. */

/** Arrow pointing up-right, drawn with the "Icon-module" stroke style. */
export function ArrowIcon({ size = 14, className = '' }) {
  return (
    <svg
      className={`Icon-module__toK0Pq__icon ${className}`.trim()}
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <path className="Icon-module__toK0Pq__stroke" d="M7 17 17 7M9 7h8v8" />
    </svg>
  );
}

/** Plain stroked up-right arrow (footer, cards). */
export function ExternalIcon({ size = 16, className = '' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M7 17 17 7M9 7h8v8" />
    </svg>
  );
}

/** Thin arrow used on the outline buttons ("btn" classes). */
export function ButtonArrow() {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" aria-hidden="true">
      <path d="M7 17 17 7M7 7h10v10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** Short accent bar placed before small section labels (kickers, category chips). */
export function AccentMark({ size = 16, className = '' }) {
  return (
    <svg className={`accent-mark ${className}`.trim()} viewBox="0 0 24 12" width={size * 1.5} height={size * 0.75} aria-hidden="true">
      <rect x="0" y="4.5" width="24" height="3" rx="1.5" fill="currentColor" />
    </svg>
  );
}

/** Check inside a soft circle, used for highlight lists. */
export function CheckBadge({ size = 18 }) {
  return (
    <svg className="check-badge" viewBox="0 0 24 24" width={size} height={size} fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="11" fill="currentColor" opacity="0.16" />
      <path d="m7.5 12.3 3 3 6-6.6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function CopyIcon({ size = 14 }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="9" y="9" width="13" height="13" rx="2" />
      <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
    </svg>
  );
}

export function CheckIcon({ size = 14 }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M20 6 9 17l-5-5" />
    </svg>
  );
}
