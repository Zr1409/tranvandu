import { useCallback, useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useLanguage } from '../i18n/LanguageContext.jsx';
import usePageMeta from '../hooks/usePageMeta.js';
import { allProjects, categoryLabels, findProject } from '../data/projects/index.js';
import profile from '../data/profile.js';
import { AccentMark, ExternalIcon } from '../components/ui/Icons.jsx';
import Kicker from '../components/detail/Kicker.jsx';
import Lightbox from '../components/detail/Lightbox.jsx';
import BrandBoard from '../components/detail/BrandBoard.jsx';
import ScreenGallery from '../components/detail/ScreenGallery.jsx';
import ProjectOverview from '../components/detail/ProjectOverview.jsx';
import RelatedProjects from '../components/detail/RelatedProjects.jsx';
import FormaDemo from '../components/detail/FormaDemo.jsx';

function NotFound() {
  const { t } = useLanguage();
  return (
    <main id="main-content" className="subpage-hero" data-surface="ink">
      <div className="container" style={{ minHeight: '55vh' }}>
        <h1 className="section-title">{t({ vi: 'Không tìm thấy dự án này', en: 'Project not found' })}</h1>
        <Link to="/#projects" className="btn btn-cream" style={{ marginTop: '1.5rem' }}>
          {t({ vi: 'Quay lại danh sách dự án', en: 'Back to projects' })}
        </Link>
      </div>
    </main>
  );
}

/** /projects/:slug — one project in detail. Tools open their own workspace page instead. */
export default function ProjectDetailPage() {
  const { slug } = useParams();
  const { t } = useLanguage();
  const project = findProject(slug);
  const [zoomed, setZoomed] = useState(null);
  const closeZoom = useCallback(() => setZoomed(null), []);

  usePageMeta(
    project ? `${t(project.title)} — ${profile.brandName}` : `${t({ vi: 'Không tìm thấy dự án', en: 'Project not found' })} — ${profile.brandName}`,
    t(project ? project.summary : profile.heroSubline),
  );

  // Tools live in their own standalone pages (/tools/<slug>).
  useEffect(() => {
    if (project?.category === 'tool') window.location.replace(`/tools/${project.slug}`);
  }, [project]);

  if (!project) return <NotFound />;
  if (project.category === 'tool') return <main id="main-content" />;

  const related = allProjects.filter((p) => p.category === project.category && p.id !== project.id).slice(0, 3);
  const backTo = `/?category=${project.category}#projects`;

  return (
    <main id="main-content" className="project-detail">
      <section className="subpage-hero" data-surface="ink">
        <div className="container">
          <Link to={backTo} className="detail-back-pill">
            <span className="detail-back-pill__icon" aria-hidden="true">
              ←
            </span>
            <span>{t({ vi: 'Quay lại danh sách dự án', en: 'Back to Projects' })}</span>
          </Link>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem', marginBottom: '1rem' }}>
            <span className="chip chip-on-navy">
              <AccentMark size={9} />
              <span>{t(categoryLabels[project.category])}</span>
            </span>
            <span className="chip chip-on-navy">{project.status}</span>
            <span className="chip chip-on-navy">{project.year}</span>
          </div>
          <h1 className="section-title" style={{ maxWidth: '24ch' }}>
            {t(project.title)}
          </h1>
          <p style={{ marginTop: '1rem', color: 'var(--cream-muted)', maxWidth: '64ch', fontSize: '1.04rem' }}>{t(project.summary)}</p>
          <div className="project-detail__actions" style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap', marginTop: '1.6rem' }}>
            {project.liveUrl && (
              <a href={project.liveUrl} target="_blank" rel="noreferrer" className="btn btn-cream">
                <span>{t({ vi: 'Xem Live Demo', en: 'View Live Demo' })}</span>
                <ExternalIcon size={16} />
              </a>
            )}
            {project.repoUrl && (
              <a href={project.repoUrl} target="_blank" rel="noreferrer" className="btn btn-outline-cream">
                <span>GitHub Repo</span>
                <ExternalIcon size={16} />
              </a>
            )}
            <Link to="/contact" className="btn btn-outline-cream">
              <span>{t({ vi: 'Liên hệ trao đổi dự án', en: 'Discuss a similar project' })}</span>
            </Link>
          </div>
        </div>
      </section>

      <section className="section-block" data-surface="paper" style={{ paddingTop: '3.5rem' }}>
        <div className="container" style={{ display: 'grid', gap: '2.2rem' }}>
          {project.brandIdentity && <BrandBoard project={project} onZoom={setZoomed} />}

          {project.id === 'uxui-forma-living' && (
            <div style={{ display: 'grid', gap: '1rem' }}>
              <Kicker>
                {t({
                  vi: 'Trải nghiệm bản Demo tương tác trực tiếp (chọn chất liệu gỗ/vải, xem danh mục & thêm vào giỏ hàng)',
                  en: 'Live Interactive Demo (configure timber/upholstery swatches, browse catalog & test cart)',
                })}
              </Kicker>
              <FormaDemo />
            </div>
          )}

          {project.gallery?.length > 0 && <ScreenGallery project={project} onZoom={setZoomed} />}

          <ProjectOverview project={project} />
          <RelatedProjects project={project} related={related} />
        </div>
      </section>

      <Lightbox image={zoomed} onClose={closeZoom} />
    </main>
  );
}
