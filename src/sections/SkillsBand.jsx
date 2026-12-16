import { useRef } from 'react';
import { skillsBand } from '../data/home.js';
import useMarquee from '../hooks/useMarquee.js';

function Star() {
  return (
    <svg className="Icon-module__toK0Pq__icon SkillsBand-module__MUdYfa__star" viewBox="0 0 24 24" width="0.6em" height="0.6em" fill="none" aria-hidden="true" focusable="false">
      <path className="Icon-module__toK0Pq__fill" d="M12 0c.7 6.9 5.1 11.3 12 12-6.9.7-11.3 5.1-12 12-.7-6.9-5.1-11.3-12-12C6.9 11.3 11.3 6.9 12 0Z" />
    </svg>
  );
}

const COPIES = 3;

/** Scrolling band of key technologies under the hero. */
export default function SkillsBand() {
  const trackRef = useRef(null);
  const groupRef = useRef(null);
  const [paused, togglePaused] = useMarquee(trackRef, groupRef);

  return (
    <section id="skills" className="SkillsBand-module__MUdYfa__band" data-surface="volt" aria-label="Skills">
      <div ref={trackRef} className="SkillsBand-module__MUdYfa__track">
        {Array.from({ length: COPIES }, (_, copy) => (
          <ul
            key={copy}
            ref={copy === 0 ? groupRef : undefined}
            className="SkillsBand-module__MUdYfa__group"
            role="list"
            aria-hidden={copy > 0 ? 'true' : undefined}
          >
            {skillsBand.map((skill) => (
              <li key={skill} className="SkillsBand-module__MUdYfa__item">
                <span>{skill}</span>
                <Star />
              </li>
            ))}
          </ul>
        ))}
      </div>
      <button
        type="button"
        className="SkillsBand-module__MUdYfa__pause"
        aria-label="Pause the moving text"
        aria-pressed={paused}
        onClick={togglePaused}
      >
        <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
          <rect x="6.5" y="5" width="4" height="14" rx="1" />
          <rect x="13.5" y="5" width="4" height="14" rx="1" />
        </svg>
      </button>
    </section>
  );
}
