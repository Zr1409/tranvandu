import { Link } from 'react-router-dom';
import { useLanguage } from '../../i18n/LanguageContext.jsx';
import { categoryLabels } from '../../data/projects/index.js';
import Chip from '../ui/Chip.jsx';
import ProjectVisual from './ProjectVisual.jsx';

function CornerIcon() {
  return (
    <svg className="Icon-module__toK0Pq__icon Corner-module__0B88sG__icon" viewBox="0 0 24 24" width="18" height="18" fill="none" aria-hidden="true" focusable="false">
      <path className="Icon-module__toK0Pq__stroke" d="M7 17 17 7M9 7h8v8" />
    </svg>
  );
}

/**
 * One project in the list. `feature` cards are wide and dark, the others are light and sit in pairs;
 * `flip` puts the picture on the other side.
 */
export default function ProjectCard({ project, feature, flip }) {
  const { t } = useLanguage();
  return (
    <li className="Projects-module__itPZia__item" data-project="" data-kind={project.category} data-layout={feature ? 'feature' : 'pair'}>
      <article id={project.slug} className="Projects-module__itPZia__cell" aria-labelledby={`project-${project.id}`}>
        <div
          className="Projects-module__itPZia__plate"
          data-surface="stage"
          data-shape="wide"
          data-staging="window"
          data-flip={flip ? '' : undefined}
          style={{
            '--stage-bg': feature ? 'var(--page-panel)' : 'var(--page-bg)',
            '--stage-ink': 'var(--page-text)',
          }}
        >
          <div className="Projects-module__itPZia__text">
            <div className="Projects-module__itPZia__tags">
              <Chip>{t(categoryLabels[project.category])}</Chip>
              <Chip>{project.status}</Chip>
              <Chip>{project.year}</Chip>
            </div>
            <div className="Projects-module__itPZia__words">
              <h2 id={`project-${project.id}`} className="Projects-module__itPZia__name">
                {t(project.title)}
              </h2>
              <p className="Projects-module__itPZia__line">{t(project.summary)}</p>
            </div>
          </div>
          <div className="Projects-module__itPZia__picture">
            <ProjectVisual project={project} />
          </div>
          <Link
            className="Corner-module__0B88sG__corner"
            aria-label={`${t({ vi: 'Xem dự án', en: 'View project' })}: ${t(project.title)}`}
            to={`/projects/${project.slug}`}
          >
            <span className="Corner-module__0B88sG__paint" aria-hidden="true" />
            <span className="Corner-module__0B88sG__body">
              <CornerIcon />
              <span className="Corner-module__0B88sG__text">{t({ vi: 'Xem dự án', en: 'View project' })}</span>
            </span>
          </Link>
        </div>
      </article>
    </li>
  );
}
