/** Which group each tool belongs to on the Tools Hub, and which tools are not ready yet. */
export const toolGroupOf = {
  'auto-privacy-blur': 'image',
  'sale-frame-batch': 'image',
  'watermark-studio': 'image',
  'palette-extractor': 'image',
  'pixel-art-studio': 'image',
  'batch-image-resizer': 'image',
  'image-converter': 'image',
  'photobooth-frames': 'image',
  'image-to-svg': 'image',
  'tiktok-studio': 'video',
  'cut-optimizer': 'utility',
  'random-wheel': 'utility',
  'qr-barcode-studio': 'utility',
  'batch-file-renamer': 'utility',
  webvault: 'utility',
};

export const comingSoon = new Set(['webvault']);

export const groupLabels = {
  all: { vi: 'Tất cả nhóm', en: 'All categories' },
  image: { vi: 'Hình ảnh', en: 'Image' },
  video: { vi: 'Video', en: 'Video' },
  utility: { vi: 'Tiện ích', en: 'Utilities' },
};

export const availabilityLabels = {
  all: { vi: 'Tất cả trạng thái', en: 'All statuses' },
  ready: { vi: 'Dùng ngay trên web', en: 'Web ready' },
  soon: { vi: 'Sắp ra mắt', en: 'Coming soon' },
};

export const groupOf = (slug) => toolGroupOf[slug] ?? 'utility';
