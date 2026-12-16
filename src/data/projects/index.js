/**
 * All projects in one place.
 *  - logo.js       Logo & brand identity work (8)
 *  - fullstack.js  Full-stack web apps: DuLand, TalentHub, BookNest
 *  - uxui.js       UX/UI design work (7)
 *  - tools.js      Tools (listed on the Tools Hub page)
 * Text fields are bilingual: { vi, en }.
 */
import logoProjects from './logo.js';
import fullstackProjects from './fullstack.js';
import uxuiProjects from './uxui.js';
import tools from './tools.js';

/** Category order on the home page. Tools are left out here (they have their own page). */
export const categories = [
  { id: 'logo', label: { vi: 'Logo & Brand', en: 'Logo & Brand' }, shortLabel: { vi: 'Logo', en: 'Logo' } },
  { id: 'fullstack', label: { vi: 'Web Full-stack', en: 'Full-stack Web' }, shortLabel: { vi: 'Full-stack', en: 'Full-stack' } },
  { id: 'ux-ui', label: { vi: 'UX / UI Design', en: 'UX / UI Design' }, shortLabel: { vi: 'UX / UI', en: 'UX / UI' } },
];

export const categoryLabels = {
  logo: { vi: 'Logo & Brand', en: 'Logo & Brand' },
  fullstack: { vi: 'Web Full-stack', en: 'Full-stack Web' },
  'ux-ui': { vi: 'UX / UI Design', en: 'UX / UI Design' },
  tool: { vi: 'Tool', en: 'Tools' },
};

/** Projects shown on the home page (no tools). */
export const projects = [...logoProjects, ...fullstackProjects, ...uxuiProjects];

/** Everything that has a detail page (/projects/:slug). */
export const allProjects = [...projects, ...tools];

export const findProject = (slug) => allProjects.find((p) => p.slug === slug);

export { logoProjects, fullstackProjects, uxuiProjects, tools };
