/**
 * Process panel visual: the six steps (Brief → Handover) sit on a ring like a
 * clock. Each step is a glossy glass node with a two-tone icon; while the reader
 * scrolls, a glowing arc fills from step to step, the current node lights up and
 * its icon appears large in the layered centre disc.
 *
 * Each step is one <g data-flow="layer">: useProcessFlow sets data-state on it
 * (todo / active / done) and CSS in app.css (".process-visual") does the rest.
 * Motion stops under prefers-reduced-motion.
 */
const C = { x: 260, y: 222 }; // ring centre
const R = 124; // ring radius
const NODE_R = 29;

const angleOf = (i) => ((-90 + i * 60) * Math.PI) / 180;
const pos = (i, offset = 0) => ({
  x: C.x + R * Math.cos(angleOf(i) + offset),
  y: C.y + R * Math.sin(angleOf(i) + offset),
});

/**
 * Two-tone 32 × 32 icons. Classes (styled in app.css):
 * pv-i-wash = pale mint body, pv-i-acc = teal accent, pv-i-paper = white body,
 * pv-i-line = teal outline only, pv-i-on = white detail drawn on an accent.
 */
const ICONS = [
  // 01 Brief: a requirements sheet and a chat bubble.
  <g key="brief">
    <rect className="pv-i-wash" x="13" y="3" width="15" height="19" rx="2.5" />
    <path className="pv-i-line" d="M17 8h7M17 11.5h7M17 15h4" />
    <path className="pv-i-acc" d="M6 12h10a3 3 0 0 1 3 3v6a3 3 0 0 1-3 3h-5l-5 4v-4a3 3 0 0 1-3-3v-6a3 3 0 0 1 3-3Z" />
    <path className="pv-i-on" d="M7.5 17h7M7.5 20.5h4" />
  </g>,
  // 02 Plan: a calendar checklist with a deadline clock.
  <g key="plan">
    <rect className="pv-i-wash" x="3" y="6" width="20" height="21" rx="3" />
    <path className="pv-i-acc" d="M6 6h14a3 3 0 0 1 3 3v3H3V9a3 3 0 0 1 3-3Z" />
    <path className="pv-i-line" d="M8 3.5v5M18 3.5v5M6.5 17l1.6 1.6L11 15.8M13.5 17h5M6.5 22.5l1.6 1.6 2.9-2.8M13.5 22.5h3" />
    <circle className="pv-i-paper" cx="24.5" cy="24.5" r="5.5" />
    <path className="pv-i-line" d="M24.5 21.5v3l2 1.5" />
  </g>,
  // 03 Design: a pen tool over a set square.
  <g key="design">
    <path className="pv-i-wash" d="M4 28V9l19 19Z" />
    <path className="pv-i-line" d="M8.5 24v-5.5l5.5 5.5ZM4 14h2.5M4 19h2.5M4 24h2" />
    <path className="pv-i-acc" d="m22.5 3 6.5 6.5-8.5 8.5-6 1.2 1.2-6Z" />
    <path className="pv-i-on" d="m15.8 18.6 4.3-4.3" />
    <circle className="pv-i-dot" cx="20.6" cy="13.4" r="1.5" />
  </g>,
  // 04 Development: code in a browser window, plus a gear.
  <g key="dev">
    <rect className="pv-i-wash" x="3" y="5" width="24" height="19" rx="3" />
    <path className="pv-i-acc" d="M6 5h18a3 3 0 0 1 3 3v2.5H3V8a3 3 0 0 1 3-3Z" />
    <path className="pv-i-line" d="m9.5 14-2.6 2.6 2.6 2.6M15.5 14l2.6 2.6-2.6 2.6M13.6 13.2l-1.8 6.8" />
    <circle className="pv-i-teeth" cx="24.5" cy="24.5" r="5.6" />
    <circle className="pv-i-acc" cx="24.5" cy="24.5" r="4" />
    <circle className="pv-i-dot" cx="24.5" cy="24.5" r="1.5" />
  </g>,
  // 05 Testing: a magnifier confirming a fix, with a security shield.
  <g key="test">
    <path className="pv-i-acc" d="m22.5 3 6 2.4v5c0 4.1-2.5 6.8-6 8-3.5-1.2-6-3.9-6-8v-5Z" />
    <path className="pv-i-on" d="m19.8 10.6 1.9 1.9 3.5-3.8" />
    <path className="pv-i-handle" d="m18.5 21.5 8 7" />
    <circle className="pv-i-paper" cx="12" cy="15.5" r="8.5" />
    <path className="pv-i-check" d="m8.3 15.6 2.6 2.6 4.8-5.2" />
  </g>,
  // 06 Handover: a delivered package with a completion badge.
  <g key="launch">
    <path className="pv-i-wash" d="m3 11 11-5 11 5v12l-11 5-11-5Z" />
    <path className="pv-i-line" d="m3 11 11 5 11-5M14 16v12M8.5 8.5l11 5v4" />
    <path className="pv-i-line" d="M22 7.5 27.5 2M24 2h3.5v3.5M26.5 10.5 30 7" />
    <circle className="pv-i-acc" cx="24.5" cy="24.5" r="5.5" />
    <path className="pv-i-on" d="m22.2 24.6 1.6 1.6 3-3.2" />
  </g>,
];

function Step({ index, label }) {
  const node = pos(index);
  const number = String(index + 1).padStart(2, '0');
  // The last arc passes behind Handover and closes at the edge of Brief.
  const edge = 2 * Math.asin(NODE_R / (2 * R));
  const from = pos(index - 1, edge);
  const to = index === ICONS.length - 1 ? pos(0, -edge) : node;
  const arc = index > 0 ? `M ${from.x} ${from.y} A ${R} ${R} 0 0 1 ${to.x} ${to.y}` : null;
  // Label sits outside the ring: above the top node, below the bottom one, beside the others.
  const side = index === 1 || index === 2 ? 1 : index === 4 || index === 5 ? -1 : 0;
  const labelX = side === 0 ? node.x : node.x + side * (NODE_R + 11);
  const labelY = index === 0 ? node.y - NODE_R - 13 : index === 3 ? node.y + NODE_R + 22 : node.y + 4;
  const anchor = side === 1 ? 'start' : side === -1 ? 'end' : 'middle';

  return (
    <g className="pv-step" data-flow="layer" data-state="todo">
      {arc && (
        <>
          <path className="pv-seg pv-seg--glow" d={arc} pathLength="1" />
          <path className="pv-seg" d={arc} pathLength="1" />
        </>
      )}

      <circle className="pv-aura" cx={node.x} cy={node.y} r={NODE_R + 16} />
      <circle className="pv-halo" cx={node.x} cy={node.y} r={NODE_R + 6} />
      <circle className="pv-node" cx={node.x} cy={node.y} r={NODE_R} />
      <circle className="pv-node-rim" cx={node.x} cy={node.y} r={NODE_R - 3} />
      <g transform={`translate(${node.x - 19.5} ${node.y - 19.5}) scale(1.22)`}>
        <g className="pv-icon">{ICONS[index]}</g>
      </g>
      <text className="pv-label" x={labelX} y={labelY} textAnchor={anchor}>
        <tspan className="pv-label__num">{number}</tspan> {label}
      </text>

      {/* large icon shown in the centre while this step is active */}
      <g className="pv-center">
        <g transform={`translate(${C.x - 22} ${C.y - 44}) scale(1.375)`}>
          <g className="pv-icon">{ICONS[index]}</g>
        </g>
        <text className="pv-center-num" x={C.x} y={C.y + 34} textAnchor="middle">
          {number} / 06
        </text>
      </g>
    </g>
  );
}

export default function ProcessVisual({ labels }) {
  return (
    <svg className="process-visual" viewBox="0 0 520 444" role="img" aria-label="Six project steps on a ring">
      <defs>
        <radialGradient id="pv-node-fill" cx="0.35" cy="0.28" r="0.85">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="0.7" stopColor="#f2faf7" />
          <stop offset="1" stopColor="#dcf1ea" />
        </radialGradient>
        <radialGradient id="pv-node-on" cx="0.35" cy="0.28" r="0.85">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="0.65" stopColor="#e3f8f1" />
          <stop offset="1" stopColor="#b5eedd" />
        </radialGradient>
        <radialGradient id="pv-core" cx="0.4" cy="0.3" r="0.8">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="0.75" stopColor="#f1faf7" />
          <stop offset="1" stopColor="#d9f1e9" />
        </radialGradient>
        <radialGradient id="pv-glass" cx="0.5" cy="0.35" r="0.65">
          <stop offset="0" stopColor="#ffffff" stopOpacity="0.85" />
          <stop offset="1" stopColor="#c9efe3" stopOpacity="0.55" />
        </radialGradient>
        <radialGradient id="pv-glow" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#4fd8b6" stopOpacity="0.4" />
          <stop offset="1" stopColor="#4fd8b6" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="pv-tile" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="1" stopColor="#d4f3e9" />
        </linearGradient>
        <filter id="pv-blur" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="3.5" />
        </filter>
      </defs>

      {/* soft mint glow behind everything */}
      <circle cx={C.x} cy={C.y} r="210" fill="url(#pv-glow)" opacity="0.3" />

      {/* faint outer dotted orbit and the dotted track the steps sit on */}
      <circle className="pv-orbit" cx={C.x} cy={C.y} r={R + 44} />
      <circle className="pv-track" cx={C.x} cy={C.y} r={R} />

      {/* layered centre disc */}
      <circle className="pv-disc pv-disc--outer" cx={C.x} cy={C.y} r="98" />
      <circle className="pv-disc pv-disc--glass" cx={C.x} cy={C.y} r="82" />
      <circle className="pv-disc-pulse" cx={C.x} cy={C.y} r="74" />
      <circle className="pv-disc pv-disc--core" cx={C.x} cy={C.y} r="66" />
      <rect className="pv-tile" x={C.x - 30} y={C.y - 52} width="60" height="60" rx="15" />

      {labels.map((label, index) => (
        <Step key={label} index={index} label={label} />
      ))}
    </svg>
  );
}
