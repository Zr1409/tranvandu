import useScrollProgress from '../../hooks/useScrollProgress.js';

/** Thin bar at the top of the page that fills as you scroll. */
export default function ProgressLine({ surface }) {
  const progress = useScrollProgress();
  return (
    <div className="ProgressLine-module___fW96a__line" data-field={surface} aria-hidden="true">
      <span className="ProgressLine-module___fW96a__fill" style={{ transform: `scaleX(${progress})` }} />
    </div>
  );
}
