/**
 * Process panel visual: the six steps (Brief → Handover) sit on a ring like a
 * clock, drawn as dark metal buttons with glass faces around a glowing glass core.
 * While the reader scrolls, a teal arc fills from step to step, the current button
 * lights up and its icon appears large in the centre disc. Ambient motion: the
 * outer orbit and tick ring turn slowly, light pulses run along the spokes and
 * the core breathes.
 *
 * Each step is one <g data-flow="layer">: useProcessFlow sets data-state on it
 * (todo / active / done) and CSS in app.css (".process-visual") does the rest.
 * Motion stops under prefers-reduced-motion.
 */
const C = { x: 260, y: 222 }; // ring centre
const R = 132; // ring radius
const NODE_R = 29;
const CORE_R = 100; // bright ring around the centre disc

const angleOf = (i) => ((-90 + i * 60) * Math.PI) / 180;
const pos = (i, offset = 0, r = R) => ({
  x: C.x + r * Math.cos(angleOf(i) + offset),
  y: C.y + r * Math.sin(angleOf(i) + offset),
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
  // Spoke from the core ring out to the button.
  const s0 = pos(index, 0, CORE_R + 4);
  const s1 = pos(index, 0, R - NODE_R - 4);
  // Label sits outside the ring: above the top node, below the bottom one, beside the others.
  const side = index === 1 || index === 2 ? 1 : index === 4 || index === 5 ? -1 : 0;
  const labelX = side === 0 ? node.x : node.x + side * (NODE_R + 14);
  const labelY = index === 0 ? node.y - NODE_R - 16 : index === 3 ? node.y + NODE_R + 26 : node.y + 5;
  const anchor = side === 1 ? 'start' : side === -1 ? 'end' : 'middle';

  return (
    <g className="pv-step" data-flow="layer" data-state="todo">
      <line className="pv-spoke" x1={s0.x} y1={s0.y} x2={s1.x} y2={s1.y} />
      <line className="pv-spoke-run" x1={s0.x} y1={s0.y} x2={s1.x} y2={s1.y} pathLength="1" style={{ animationDelay: `${index * -0.45}s` }} />
      <circle className="pv-joint" cx={s0.x} cy={s0.y} r="3" />

      {arc && (
        <>
          <path className="pv-seg pv-seg--glow" d={arc} pathLength="1" />
          <path className="pv-seg" d={arc} pathLength="1" />
        </>
      )}

      <circle className="pv-aura" cx={node.x} cy={node.y} r={NODE_R + 22} />
      <circle className="pv-halo" cx={node.x} cy={node.y} r={NODE_R + 6} />
      <g className="pv-btn">
        <circle className="pv-node-shadow" cx={node.x} cy={node.y + 5} r={NODE_R + 2} />
        <circle className="pv-node-metal" cx={node.x} cy={node.y} r={NODE_R + 3} />
        <circle className="pv-node" cx={node.x} cy={node.y} r={NODE_R - 2} />
        <circle className="pv-node-ring" cx={node.x} cy={node.y} r={NODE_R - 2} />
        <ellipse className="pv-node-shine" cx={node.x} cy={node.y - NODE_R * 0.45} rx={NODE_R * 0.62} ry={NODE_R * 0.3} />
        <g transform={`translate(${node.x - 19.5} ${node.y - 19.5}) scale(1.22)`}>
          <g className="pv-icon">{ICONS[index]}</g>
        </g>
      </g>
      <text className="pv-label" x={labelX} y={labelY} textAnchor={anchor}>
        <tspan className="pv-label__num">{number}</tspan> {label}
      </text>

      {/* large icon shown in the centre while this step is active */}
      <g className="pv-center">
        <g transform={`translate(${C.x - 22} ${C.y - 48}) scale(1.375)`}>
          <g className="pv-icon">{ICONS[index]}</g>
        </g>
        <text className="pv-center-num" x={C.x} y={C.y + 38} textAnchor="middle">
          {number} / 06
        </text>
      </g>
    </g>
  );
}

export default function ProcessVisual({ labels }) {
  // Six small lights on the outer orbit, half-way between the buttons.
  const sparks = Array.from({ length: 6 }, (_, i) => pos(i, Math.PI / 6, R + 44));
  return (
    <svg className="process-visual" viewBox="-12 -6 572 456" role="img" aria-label="Six project steps on a ring">
      <defs>
        <radialGradient id="pv-glow" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#4fd8b6" stopOpacity="0.45" />
          <stop offset="1" stopColor="#4fd8b6" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="pv-metal" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#c3cfcc" />
          <stop offset="0.35" stopColor="#5d6b68" />
          <stop offset="0.7" stopColor="#2a3432" />
          <stop offset="1" stopColor="#7d8b88" />
        </linearGradient>
        <radialGradient id="pv-node-glass" cx="0.4" cy="0.3" r="0.85">
          <stop offset="0" stopColor="#4b625e" />
          <stop offset="0.6" stopColor="#25322f" />
          <stop offset="1" stopColor="#151d1c" />
        </radialGradient>
        <radialGradient id="pv-node-on" cx="0.45" cy="0.35" r="0.85">
          <stop offset="0" stopColor="#5fe3c3" stopOpacity="0.55" />
          <stop offset="0.6" stopColor="#1d5a51" />
          <stop offset="1" stopColor="#10302c" />
        </radialGradient>
        <radialGradient id="pv-core" cx="0.5" cy="0.4" r="0.7">
          <stop offset="0" stopColor="#8ff3dc" stopOpacity="0.55" />
          <stop offset="0.55" stopColor="#2c7c70" stopOpacity="0.55" />
          <stop offset="1" stopColor="#0c2724" stopOpacity="0.95" />
        </radialGradient>
        <linearGradient id="pv-band" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#3f5450" />
          <stop offset="1" stopColor="#141c1b" />
        </linearGradient>
        <filter id="pv-blur" x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="3.5" />
        </filter>
        <filter id="pv-blur-lg" x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation="8" />
        </filter>
      </defs>

      {/* soft teal light behind everything */}
      <circle className="pv-ambient" cx={C.x} cy={C.y} r="215" fill="url(#pv-glow)" />

      {/* outer dashed orbit with its small lights, and the track the steps sit on */}
      <g className="pv-orbit-g">
        <circle className="pv-orbit" cx={C.x} cy={C.y} r={R + 44} />
        {sparks.map((p, i) => (
          <circle key={i} className="pv-spark" cx={p.x} cy={p.y} r="2.6" style={{ animationDelay: `${i * 0.5}s` }} />
        ))}
      </g>
      <circle className="pv-track" cx={C.x} cy={C.y} r={R} />

      {/* glass core: tick ring, glowing ring, dark band, glass disc and a slow light sweep */}
      <circle className="pv-ticks" cx={C.x} cy={C.y} r={CORE_R + 12} pathLength="360" />
      <circle className="pv-core-glow" cx={C.x} cy={C.y} r={CORE_R} />
      <circle className="pv-core-ring" cx={C.x} cy={C.y} r={CORE_R} />
      <circle className="pv-band" cx={C.x} cy={C.y} r={CORE_R - 4} />
      <circle className="pv-band-line" cx={C.x} cy={C.y} r={CORE_R - 14} />
      <circle className="pv-sweep" cx={C.x} cy={C.y} r={CORE_R - 9} pathLength="360" />
      <circle className="pv-disc" cx={C.x} cy={C.y} r={CORE_R - 20} />
      <circle className="pv-disc-pulse" cx={C.x} cy={C.y} r={CORE_R - 20} />
      <ellipse className="pv-disc-shine" cx={C.x} cy={C.y - 44} rx="52" ry="20" />
      <rect className="pv-tile" x={C.x - 32} y={C.y - 58} width="64" height="64" rx="16" />

      {labels.map((label, index) => (
        <Step key={label} index={index} label={label} />
      ))}
    </svg>
  );
}
