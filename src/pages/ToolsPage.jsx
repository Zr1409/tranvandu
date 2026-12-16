import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../i18n/LanguageContext.jsx';
import usePageMeta from '../hooks/usePageMeta.js';
import profile from '../data/profile.js';
import { tools } from '../data/projects/index.js';
import { availabilityLabels, comingSoon, groupLabels, groupOf } from '../data/toolGroups.js';
import ToolCard from '../components/tools/ToolCard.jsx';

const statIcon = {
  width: 22,
  height: 22,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.8,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
};

function StatCard({ icon, value, label }) {
  return (
    <div className="tools-stat-card">
      <span className="tools-stat-card__icon" aria-hidden="true">
        <svg {...statIcon}>{icon}</svg>
      </span>
      <div>
        <strong>{value}</strong>
        <span>{label}</span>
      </div>
    </div>
  );
}

function matches(tool, query) {
  if (!query) return true;
  const group = groupLabels[groupOf(tool.slug)];
  return [tool.title.vi, tool.title.en, tool.summary.vi, tool.summary.en, tool.description.vi, tool.description.en, group.vi, group.en, ...tool.tags].some(
    (text) => String(text).toLowerCase().includes(query),
  );
}

/** /tools — list of all browser tools with search and filters. */
export default function ToolsPage() {
  const { t } = useLanguage();
  const [query, setQuery] = useState('');
  const [group, setGroup] = useState('all');
  const [availability, setAvailability] = useState('all');

  usePageMeta(
    `${t({ vi: 'Thư viện công cụ', en: 'Developer Tools Hub' })} — ${profile.brandName}`,
    t({
      vi: 'Các công cụ web độc lập giúp xử lý nhanh hình ảnh, video và sơ đồ kỹ thuật ngay trên trình duyệt.',
      en: 'Standalone browser tools for fast image, video, and material planning workflows.',
    }),
  );

  const readyCount = tools.filter((tool) => !comingSoon.has(tool.slug)).length;
  const groupCount = new Set(tools.map((tool) => groupOf(tool.slug))).size;

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return tools.filter((tool) => {
      const soon = comingSoon.has(tool.slug);
      if (group !== 'all' && groupOf(tool.slug) !== group) return false;
      if ((availability === 'ready' && soon) || (availability === 'soon' && !soon)) return false;
      return matches(tool, q);
    });
  }, [query, group, availability]);

  const filtered = query.trim() !== '' || group !== 'all' || availability !== 'all';
  const reset = () => {
    setQuery('');
    setGroup('all');
    setAvailability('all');
  };

  return (
    <main id="main-content" className="tools-hub" data-surface="paper">
      <div className="tools-hub__wrap">
        <nav className="tools-hub__topbar" aria-label={t({ vi: 'Điều hướng trang', en: 'Page navigation' })}>
          <Link to="/" className="tools-hub__back">
            <span aria-hidden="true">←</span> {t({ vi: 'Về Portfolio', en: 'Back to Portfolio' })}
          </Link>
          <span className="tools-hub__brand-note">{profile.brandName} Tools</span>
        </nav>

        <header className="tools-hub__hero">
          <h1 className="tools-hub__title">
            <span className="tools-hub__title-icon" aria-hidden="true">
              {'</>'}
            </span>
            <span>{t({ vi: 'Thư viện công cụ', en: 'Developer Tools Hub' })}</span>
          </h1>
        </header>

        <section className="tools-hub__stats" aria-label={t({ vi: 'Thống kê công cụ', en: 'Tools summary' })}>
          <StatCard icon={<path d="M13 2 4 14h7l-1 8 10-12h-7l0-8Z" />} value={tools.length} label={t({ vi: 'Tổng công cụ', en: 'Total Tools' })} />
          <StatCard
            icon={
              <>
                <circle cx="12" cy="12" r="9" />
                <path d="m8.5 12.5 2.5 2.5 4.8-5.2" />
              </>
            }
            value={readyCount}
            label={t({ vi: 'Dùng ngay trên web', en: 'Web Ready' })}
          />
          <StatCard
            icon={<path d="M4 4h6.5v6.5H4zM13.5 4H20v6.5h-6.5zM4 13.5h6.5V20H4zM13.5 13.5H20V20h-6.5z" />}
            value={groupCount}
            label={t({ vi: 'Nhóm chức năng', en: 'Categories' })}
          />
        </section>

        <section className="tools-hub__filter-card" aria-label={t({ vi: 'Tìm kiếm và lọc công cụ', en: 'Filters and search' })}>
          <div className="tools-hub__filter-heading">
            <svg viewBox="0 0 20 20" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M3 4.5h14l-5.5 6.2v4.8l-3-1.5v-3.3L3 4.5Z" />
            </svg>
            <span>{t({ vi: 'Tìm kiếm & Bộ lọc', en: 'Filters & Search' })}</span>
          </div>
          <div className="tools-hub__search-wrap">
            <svg className="tools-hub__search-icon" viewBox="0 0 20 20" width="17" height="17" fill="none" aria-hidden="true">
              <circle cx="9" cy="9" r="5.75" stroke="currentColor" strokeWidth="1.6" />
              <path d="m13.5 13.5 3.25 3.25" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            </svg>
            <input
              type="search"
              className="tools-hub__search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder={t({ vi: 'Tìm theo tên, mô tả hoặc tính năng...', en: 'Search by name, description, or features...' })}
              aria-label={t({ vi: 'Tìm kiếm công cụ', en: 'Search tools' })}
            />
          </div>
          <div className="tools-hub__filter-row">
            <label className="tools-hub__select-field">
              <span>{t({ vi: 'Nhóm công cụ', en: 'Category' })}</span>
              <select value={group} onChange={(event) => setGroup(event.target.value)}>
                {Object.keys(groupLabels).map((key) => (
                  <option key={key} value={key}>
                    {t(groupLabels[key])}
                  </option>
                ))}
              </select>
            </label>
            <label className="tools-hub__select-field">
              <span>{t({ vi: 'Trạng thái', en: 'Availability' })}</span>
              <select value={availability} onChange={(event) => setAvailability(event.target.value)}>
                {Object.keys(availabilityLabels).map((key) => (
                  <option key={key} value={key}>
                    {t(availabilityLabels[key])}
                  </option>
                ))}
              </select>
            </label>
            <p className="tools-hub__count">
              {visible.length} / {tools.length} {t({ vi: 'công cụ', en: 'tools' })}
            </p>
            <button type="button" className="tools-hub__reset" onClick={reset} disabled={!filtered}>
              {t({ vi: 'Đặt lại bộ lọc', en: 'Reset Filters' })}
            </button>
          </div>
        </section>

        {visible.length === 0 ? (
          <div className="tools-hub__empty">
            <p>
              {t({
                vi: `Không tìm thấy công cụ nào khớp với "${query.trim() || t(groupLabels[group])}".`,
                en: 'No tools matched your current filter.',
              })}
            </p>
            <button type="button" className="tools-hub__reset" onClick={reset}>
              {t({ vi: 'Xem tất cả công cụ', en: 'Show all tools' })}
            </button>
          </div>
        ) : (
          <ul className="tools-hub__grid" role="list">
            {visible.map((tool) => (
              <ToolCard key={tool.id} tool={tool} />
            ))}
          </ul>
        )}
      </div>
    </main>
  );
}
