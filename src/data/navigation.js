/** Menu entries. `href` is a route, optionally with a #section on the home page. */
export const headerLinks = [
  { label: { vi: 'Về mình', en: 'About' }, href: '/#about' },
  { label: { vi: 'Kỹ năng', en: 'Skills' }, href: '/#expertise' },
  { label: { vi: 'Dự án', en: 'Projects' }, href: '/#projects' },
  { label: { vi: 'Tools', en: 'Tools' }, href: '/tools' },
  { label: { vi: 'Liên hệ', en: 'Contact' }, href: '/#contact' },
];

export const drawerLinks = [
  { label: { vi: 'Trang chủ', en: 'Home' }, href: '/#hero' },
  ...headerLinks.slice(0, 4),
  { label: { vi: 'Chứng chỉ', en: 'Certifications' }, href: '/#research' },
  { label: { vi: 'Quy trình', en: 'Process' }, href: '/#process' },
  { label: { vi: 'Hỏi đáp', en: 'FAQ' }, href: '/#faq' },
  headerLinks[4],
];

/** Quick menu next to the section dial. `id` = home section, `href` = other page. */
export const quickMenu = [
  { label: { vi: 'Trang chủ', en: 'Home' }, id: 'hero' },
  { label: { vi: 'Hồ sơ', en: 'Profile' }, id: 'about' },
  { label: { vi: 'Học vấn & Kinh nghiệm', en: 'Education & Experience' }, id: 'education' },
  { label: { vi: 'Kỹ năng & Công nghệ', en: 'Skills & Stack' }, id: 'expertise' },
  { label: { vi: 'Dự án cá nhân', en: 'Personal projects' }, id: 'projects' },
  { label: { vi: 'Tools', en: 'Tools' }, href: '/tools' },
  { label: { vi: 'Chứng chỉ', en: 'Certifications' }, id: 'research' },
  { label: { vi: 'Quy trình', en: 'Process' }, id: 'process' },
  { label: { vi: 'Hỏi đáp', en: 'FAQ' }, id: 'faq' },
  { label: { vi: 'Liên hệ', en: 'Contact' }, id: 'contact' },
];

/** Label shown on the section dial for each home section id. */
export const sectionLabels = {
  hero: { vi: 'Trang chủ', en: 'Home' },
  about: { vi: 'Hồ sơ', en: 'Profile' },
  education: { vi: 'Học vấn & Kinh nghiệm', en: 'Education & Experience' },
  expertise: { vi: 'Kỹ năng', en: 'Skills' },
  projects: { vi: 'Dự án', en: 'Projects' },
  research: { vi: 'Chứng chỉ', en: 'Certificates' },
  process: { vi: 'Quy trình', en: 'Process' },
  faq: { vi: 'Hỏi đáp', en: 'FAQ' },
  contact: { vi: 'Liên hệ', en: 'Contact' },
  footer: { vi: 'Chân trang', en: 'Footer' },
};
