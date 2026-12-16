/** Line icons for the tools (24×24, drawn with the current text colour). */

const SHAPES = {
  'cut-optimizer': (
    <>
      <rect x="3" y="3" width="18" height="18" rx="2" />
      <path d="M3 10h18M11 10v11M11 16h10" />
    </>
  ),
  'auto-privacy-blur': (
    <>
      <path d="M12 3 4 7v6c0 4.5 3.4 7.7 8 9 4.6-1.3 8-4.5 8-9V7l-8-4Z" />
      <circle cx="12" cy="11.5" r="2.5" />
    </>
  ),
  'sale-frame-batch': (
    <>
      <rect x="4" y="4" width="16" height="16" rx="2.5" />
      <rect x="8" y="8" width="8" height="8" rx="1" />
      <path d="M4 9h4M16 9h4M9 4v4M15 16v4" />
    </>
  ),
  'watermark-studio': (
    <>
      <path d="M12 3 6.5 11.2a6.5 6.5 0 1 0 11 0L12 3Z" />
      <path d="M9.5 15.5a3 3 0 0 0 3 2.2" />
    </>
  ),
  'tiktok-studio': (
    <>
      <rect x="6" y="2.5" width="12" height="19" rx="2.5" />
      <path d="m10.5 9.5 4.5 2.5-4.5 2.5v-5Z" />
    </>
  ),
  'random-wheel': (
    <>
      <circle cx="12" cy="12" r="9" />
      <circle cx="12" cy="12" r="2.2" />
      <path d="M12 3v6.8M12 14.2V21M3 12h6.8M14.2 12H21M5.6 5.6l4.8 4.8M13.6 13.6l4.8 4.8" />
    </>
  ),
  'palette-extractor': (
    <>
      <path d="M12 3a9 9 0 1 0 0 18h1.5a2.5 2.5 0 0 0 0-5H12a2 2 0 0 1-2-2 2 2 0 0 1 2-2h5a4 4 0 0 0 4-4 5 5 0 0 0-9-5Z" />
      <circle cx="7.5" cy="10.5" r="1" fill="currentColor" />
      <circle cx="10.5" cy="7.5" r="1" fill="currentColor" />
      <circle cx="15" cy="7.5" r="1" fill="currentColor" />
    </>
  ),
  'pixel-art-studio': (
    <>
      <rect x="4" y="4" width="6" height="6" />
      <rect x="14" y="4" width="6" height="6" />
      <rect x="9" y="9" width="6" height="6" />
      <rect x="4" y="14" width="6" height="6" />
      <rect x="14" y="14" width="6" height="6" />
    </>
  ),
  'qr-barcode-studio': (
    <>
      <rect x="3" y="3" width="7" height="7" rx="1" />
      <rect x="14" y="3" width="7" height="7" rx="1" />
      <rect x="3" y="14" width="7" height="7" rx="1" />
      <path d="M14 14h3v3h-3zM19 14v3M14 19h7" />
    </>
  ),
  'batch-image-resizer': (
    <>
      <rect x="3" y="3" width="18" height="18" rx="2.5" />
      <path d="M9 15H6v-3M15 9h3v3M6 15l4-4M18 9l-4 4" />
    </>
  ),
  'image-converter': (
    <>
      <path d="M4 9V6a2 2 0 0 1 2-2h6l3 3h3a2 2 0 0 1 2 2v1" />
      <path d="M20 15v3a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-3" />
      <path d="m7 12 2.5-2.5L12 12M17 12l-2.5 2.5L12 12" />
    </>
  ),
  'photobooth-frames': (
    <>
      <path d="M4 7.5A2.5 2.5 0 0 1 6.5 5H8l1.4-2h5.2L16 5h1.5A2.5 2.5 0 0 1 20 7.5v9A2.5 2.5 0 0 1 17.5 19h-11A2.5 2.5 0 0 1 4 16.5v-9Z" />
      <circle cx="12" cy="12" r="3.2" />
    </>
  ),
  'batch-file-renamer': (
    <>
      <path d="M4 7h10M4 12h7M4 17h10" />
      <path d="m16.5 9.5 3.5 3.5-5.5 5.5H11v-3.5l5.5-5.5Z" />
    </>
  ),
  'image-to-svg': (
    <>
      <circle cx="6" cy="18" r="2" />
      <circle cx="18" cy="6" r="2" />
      <circle cx="18" cy="18" r="2" />
      <path d="M7.5 16.5C10 11 12 9 16.2 6.8M8 18h8" />
    </>
  ),
  default: (
    <>
      <path d="M4 7a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V7Z" />
      <path d="M12 9v6m0 0-2.5-2.5M12 15l2.5-2.5" />
    </>
  ),
};

export default function ToolIcon({ slug, size = 22 }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {SHAPES[slug] ?? SHAPES.default}
    </svg>
  );
}
