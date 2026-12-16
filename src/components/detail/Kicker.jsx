import { AccentMark } from '../ui/Icons.jsx';

/** Small uppercase heading with an accent bar, used above each block of the detail page. */
export default function Kicker({ children, style }) {
  return (
    <div className="section-kicker" style={style}>
      <AccentMark size={11} />
      <span>{children}</span>
    </div>
  );
}
