/**
 * Band under the hero: the stack as a slowly scrolling row of simple icons with their names (pauses on hover).
 * The icons are simplified drawings (not official logos) so they share one stroke style and colour.
 */

const stroke = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.6, strokeLinecap: 'round', strokeLinejoin: 'round' };

const icons = {
  java: (
    <g {...stroke}>
      <path d="M6 13h11v2.5A4.5 4.5 0 0 1 12.5 20h-2A4.5 4.5 0 0 1 6 15.5z" />
      <path d="M17 14h1.2a2 2 0 0 1 0 4H16.6" />
      <path d="M4.5 22h14" />
      <path d="M10 10.5c-1.2-1.4 1.6-2.4.4-4.2M13 10.5c-1.2-1.4 1.6-2.4.4-4.2M11.6 5c-.9-1 .9-1.8.2-3" />
    </g>
  ),
  spring: (
    <g>
      <path d="M12 1.8 21 7v10l-9 5.2L3 17V7z" fill="currentColor" />
      <path d="M12 7v5" stroke="var(--tech-band-bg)" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M8.6 9.4a4.8 4.8 0 1 0 6.8 0" fill="none" stroke="var(--tech-band-bg)" strokeWidth="1.8" strokeLinecap="round" />
    </g>
  ),
  react: (
    <g {...stroke} strokeWidth="1.3">
      <ellipse cx="12" cy="12" rx="10" ry="3.9" />
      <ellipse cx="12" cy="12" rx="10" ry="3.9" transform="rotate(60 12 12)" />
      <ellipse cx="12" cy="12" rx="10" ry="3.9" transform="rotate(120 12 12)" />
      <circle cx="12" cy="12" r="1.9" fill="currentColor" stroke="none" />
    </g>
  ),
  typescript: (
    <g>
      <rect x="2" y="2" width="20" height="20" rx="1.5" fill="currentColor" />
      <text x="20" y="19.5" textAnchor="end" fontFamily="Arial, sans-serif" fontWeight="700" fontSize="10.5" fill="var(--tech-band-bg)">
        TS
      </text>
    </g>
  ),
  mysql: (
    <g {...stroke}>
      <ellipse cx="12" cy="5.5" rx="7.5" ry="2.8" />
      <path d="M4.5 5.5v13c0 1.5 3.4 2.8 7.5 2.8s7.5-1.3 7.5-2.8v-13" />
      <path d="M4.5 12c0 1.5 3.4 2.8 7.5 2.8s7.5-1.3 7.5-2.8" />
    </g>
  ),
  docker: (
    <g>
      <path
        d="M1.8 12.4h17.4c.9-1.6 2.3-1.9 3.2-1.4-.4 1.2-1.4 1.9-2.6 2-1.4 4.2-5.2 6.6-10.4 6.6-4.6 0-7-2.6-7.6-7.2z"
        fill="currentColor"
      />
      <g fill="currentColor">
        {[
          [4, 9.2],
          [7, 9.2],
          [10, 9.2],
          [13, 9.2],
          [7, 6.2],
          [10, 6.2],
          [13, 6.2],
          [10, 3.2],
        ].map(([x, y]) => (
          <rect key={`${x}-${y}`} x={x} y={y} width="2.6" height="2.6" rx="0.3" />
        ))}
      </g>
    </g>
  ),
  git: (
    <g>
      <rect x="4.2" y="4.2" width="15.6" height="15.6" rx="2" transform="rotate(45 12 12)" fill="currentColor" />
      <g stroke="var(--tech-band-bg)" strokeWidth="1.6" strokeLinecap="round" fill="none">
        <path d="M9 6.5 12.2 9.7v6M12.2 10l3 3" />
      </g>
      <g fill="var(--tech-band-bg)">
        <circle cx="12.2" cy="9.7" r="1.5" />
        <circle cx="12.2" cy="16" r="1.5" />
        <circle cx="15.4" cy="13.2" r="1.5" />
      </g>
    </g>
  ),
  javascript: (
    <g>
      <rect x="2" y="2" width="20" height="20" rx="1.5" fill="currentColor" />
      <text x="20" y="19.5" textAnchor="end" fontFamily="Arial, sans-serif" fontWeight="700" fontSize="10.5" fill="var(--tech-band-bg)">
        JS
      </text>
    </g>
  ),
  tailwind: (
    <g {...stroke} strokeWidth="1.8">
      <path d="M2.5 10.5c1.3-3 3.3-4.4 6-4.2 2.6.2 3.4 2.6 5.6 3.1 2.2.4 4.3-.5 6.4-2.9" />
      <path d="M2.5 16.8c1.3-3 3.3-4.4 6-4.2 2.6.2 3.4 2.6 5.6 3.1 2.2.4 4.3-.5 6.4-2.9" />
    </g>
  ),
  python: (
    <g>
      <path
        d="M11.9 2.2c-3.2 0-4.6 1.3-4.6 3.4v2.3h4.9v.9H5.4c-2 0-3.3 1.6-3.3 4.1s1.2 4 3.1 4h1.6v-2.4c0-2 1.6-3.4 3.4-3.4h4.6c1.6 0 2.8-1.3 2.8-2.9V5.6c0-2-1.8-3.4-5.7-3.4z"
        fill="currentColor"
      />
      <path
        d="M12.1 21.8c3.2 0 4.6-1.3 4.6-3.4v-2.3h-4.9v-.9h6.8c2 0 3.3-1.6 3.3-4.1s-1.2-4-3.1-4h-1.6v2.4c0 2-1.6 3.4-3.4 3.4H9.2c-1.6 0-2.8 1.3-2.8 2.9v2.6c0 2 1.8 3.4 5.7 3.4z"
        fill="currentColor"
        opacity="0.72"
      />
      <circle cx="9.4" cy="4.6" r="0.95" fill="var(--tech-band-bg)" />
      <circle cx="14.6" cy="19.4" r="0.95" fill="var(--tech-band-bg)" />
    </g>
  ),
  sqlserver: (
    <g {...stroke}>
      <rect x="3.5" y="3.5" width="17" height="7" rx="2" />
      <rect x="3.5" y="13.5" width="17" height="7" rx="2" />
      <path d="M7 7h.01M7 17h.01M11 7h6M11 17h6" strokeWidth="2" />
    </g>
  ),
  mongodb: (
    <g>
      <path d="M12 1.8c-3.3 4.3-5.4 8-5.4 11.6 0 3.5 2.4 6.1 5.4 7.4 3-1.3 5.4-3.9 5.4-7.4 0-3.6-2.1-7.3-5.4-11.6z" fill="currentColor" />
      <path d="M12 6.5v15.7" stroke="var(--tech-band-bg)" strokeWidth="1.3" strokeLinecap="round" />
    </g>
  ),
  postman: (
    <g {...stroke}>
      <circle cx="12" cy="12" r="9.5" />
      <path d="M8.5 15.5 15 9M11 8.6h4.4V13" />
    </g>
  ),
  figma: (
    <g fill="currentColor">
      <path d="M8.5 2h3.5v6.5H8.5a3.25 3.25 0 0 1 0-6.5z" />
      <path d="M12 2h3.5a3.25 3.25 0 0 1 0 6.5H12z" opacity="0.72" />
      <path d="M8.5 8.5H12V15H8.5a3.25 3.25 0 0 1 0-6.5z" opacity="0.85" />
      <circle cx="15.5" cy="11.75" r="3.25" opacity="0.72" />
      <path d="M8.5 15H12v3.25A3.25 3.25 0 1 1 8.5 15z" />
    </g>
  ),
};

const stack = [
  { id: 'java', name: 'Java' },
  { id: 'spring', name: 'Spring Boot' },
  { id: 'react', name: 'React' },
  { id: 'typescript', name: 'TypeScript' },
  { id: 'javascript', name: 'JavaScript' },
  { id: 'tailwind', name: 'Tailwind CSS' },
  { id: 'python', name: 'Python' },
  { id: 'mysql', name: 'MySQL' },
  { id: 'sqlserver', name: 'SQL Server' },
  { id: 'mongodb', name: 'MongoDB' },
  { id: 'docker', name: 'Docker' },
  { id: 'git', name: 'Git' },
  { id: 'postman', name: 'Postman' },
  { id: 'figma', name: 'Figma' },
];

function TechList({ hidden = false }) {
  return (
    <ul className="tech-band__list" role="list" aria-hidden={hidden || undefined}>
      {stack.map((tech) => (
        <li key={tech.id} className="tech-band__item">
          <svg className="tech-band__icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
            {icons[tech.id]}
          </svg>
          <span>{tech.name}</span>
        </li>
      ))}
    </ul>
  );
}

/** The list is drawn twice and slides left by one copy, so the loop has no visible seam. */
export default function SkillsBand() {
  return (
    <section id="skills" className="tech-band" data-surface="paper" aria-label="Tech stack">
      <div className="tech-band__viewport">
        <div className="tech-band__track">
          <TechList />
          <TechList hidden />
        </div>
      </div>
    </section>
  );
}
