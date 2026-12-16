import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { useLanguage } from '../i18n/LanguageContext.jsx';
import { categories, categoryLabels, projects } from '../data/projects/index.js';
import { scrollToElement } from '../lib/scroll.js';
import ProjectCard from '../components/projects/ProjectCard.jsx';

const CATEGORY_IDS = new Set(categories.map((c) => c.id));

function matches(project, query) {
  if (!query) return true;
  const label = categoryLabels[project.category];
  return [project.title.vi, project.title.en, project.summary.vi, project.summary.en, label.vi, label.en, ...project.tags].some((text) =>
    String(text).toLowerCase().includes(query),
  );
}

/** Card layout pattern: every third card is a wide "feature" card; every other feature card is mirrored. */
function cardLayout(index, count) {
  const feature = index % 3 === 0 || (index === count - 1 && index % 3 === 1);
  return { feature, flip: feature && index % 6 === 3 };
}

/** Personal projects grouped by category (Logo, Full-stack, UX/UI), with filter chips and search. */
export default function ProjectsSection() {
  const { t } = useLanguage();
  const ref = useRef(null);
  const [searchParams, setSearchParams] = useSearchParams();
  const fromUrl = searchParams.get('category');
  const initial = fromUrl && CATEGORY_IDS.has(fromUrl) ? fromUrl : categories[0].id;
  const [active, setActive] = useState(initial);
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => projects.filter((p) => matches(p, query.trim().toLowerCase())), [query]);
  const groups = useMemo(
    () => categories.map((c) => ({ ...c, projects: filtered.filter((p) => p.category === c.id) })).filter((g) => g.projects.length > 0),
    [filtered],
  );

  const scrollToGroup = useCallback((id) => {
    scrollToElement(ref.current?.querySelector(`[data-project-group="${id}"]`));
  }, []);

  // The highlighted chip follows the group currently at the top of the screen.
  useEffect(() => {
    let frame = 0;
    const measure = () => {
      frame = 0;
      const list = Array.from(ref.current?.querySelectorAll('[data-project-group]') ?? []);
      let current = list[0];
      if (!current) return;
      const offset = (Number.parseFloat(window.getComputedStyle(current).scrollMarginTop) || 0) + 24;
      for (const group of list) if (group.getBoundingClientRect().top <= offset) current = group;
      setActive(current.dataset.projectGroup);
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(measure);
    };
    measure();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, [groups]);

  // /?category=ux-ui#projects jumps straight to that group.
  useEffect(() => {
    if (!fromUrl || !CATEGORY_IDS.has(fromUrl)) return undefined;
    const timer = setTimeout(() => scrollToGroup(fromUrl), 180);
    return () => clearTimeout(timer);
  }, [fromUrl, scrollToGroup]);

  const selectCategory = (id) => {
    const next = new URLSearchParams(searchParams);
    next.set('category', id);
    setSearchParams(next, { replace: true, preventScrollReset: true });
    scrollToGroup(id);
  };

  return (
    <section ref={ref} id="projects" className="Projects-module__itPZia__projects" data-surface="ink" aria-labelledby="projects-title">
      <div className="Projects-module__itPZia__head">
        <h2 id="projects-title" className="Projects-module__itPZia__title">
          {t({ vi: 'Dự án cá nhân', en: 'Personal projects' })}
        </h2>
        <Link to="/tools" className="projects-tools-link">
          <span>{t({ vi: 'Mở Thư viện Tool', en: 'Open Tools Hub' })}</span>
          <span className="hover-arrow" aria-hidden="true">↗</span>
        </Link>
      </div>
      <p className="portfolio-projects-intro">
        {t({
          vi: 'Đây là những dự án mình đã làm, gồm ứng dụng web, bộ nhận diện thương hiệu và thiết kế UX/UI.',
          en: 'A collection of my projects: web apps, brand identities, and UX/UI design.',
        })}
      </p>

      <div className="projects-filter-bar projects-category-nav">
        <div className="Projects-module__itPZia__filter" role="group" aria-label={t({ vi: 'Chuyển đến lĩnh vực', en: 'Jump to kind of work' })}>
          {categories.map((category) => {
            const count = filtered.filter((p) => p.category === category.id).length;
            return (
              <button
                key={category.id}
                type="button"
                aria-pressed={active === category.id}
                aria-controls={`projects-${category.id}`}
                disabled={count === 0}
                className="Chip-module__wX9HSa__chip Chip-module__wX9HSa__filter"
                onClick={() => selectCategory(category.id)}
              >
                <span className="Chip-module__wX9HSa__body">
                  <span className="Chip-module__wX9HSa__text">
                    {t(category.shortLabel)}
                    <span className="Projects-module__itPZia__filterCount">{count}</span>
                  </span>
                </span>
              </button>
            );
          })}
          <Link to="/tools" className="Chip-module__wX9HSa__chip Chip-module__wX9HSa__filter">
            <span className="Chip-module__wX9HSa__body">
              <span className="Chip-module__wX9HSa__text">Tools</span>
            </span>
          </Link>
        </div>
        <input
          type="search"
          className="projects-search-input"
          placeholder={t({ vi: 'Tìm dự án, logo, UX/UI...', en: 'Search projects, logos, UX/UI...' })}
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          aria-label={t({ vi: 'Tìm kiếm dự án', en: 'Search projects' })}
        />
      </div>

      {filtered.length === 0 ? (
        <div className="projects-empty-state">
          <p>{t({ vi: `Không tìm thấy dự án nào khớp với "${query}".`, en: `No projects found matching "${query}".` })}</p>
          <button
            type="button"
            className="Button-module__ByLyja__button Button-module__ByLyja__primary Button-module__ByLyja__sm"
            onClick={() => {
              setQuery('');
              selectCategory(categories[0].id);
            }}
          >
            <span className="Button-module__ByLyja__label">{t({ vi: 'Đặt lại bộ lọc', en: 'Reset filters' })}</span>
          </button>
        </div>
      ) : (
        <div className="projects-groups">
          {groups.map((group) => (
            <div
              key={group.id}
              id={`projects-${group.id}`}
              className="projects-category-group"
              data-project-group={group.id}
              role="region"
              aria-labelledby={`projects-${group.id}-title`}
            >
              <h3 id={`projects-${group.id}-title`} className="projects-category-title">
                {t(group.label)} <span>{group.projects.length}</span>
              </h3>
              <ul className="Projects-module__itPZia__list" role="list">
                {group.projects.map((project, index) => (
                  <ProjectCard key={project.id} project={project} {...cardLayout(index, group.projects.length)} />
                ))}
              </ul>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
