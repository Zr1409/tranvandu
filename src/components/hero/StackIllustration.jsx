/**
 * Hero illustration: three isometric slabs (Frontend, Backend, Database) stacked on top of each other.
 * Like the retro computer it replaced, the slabs spread apart while scrolling: the hero sets the CSS
 * variable --explode on the wrapper, and each slab is an `.hl-layer` so the skill labels line up with it.
 *
 * Geometry: every slab is a rounded square of SIZE × SIZE drawn in "flat" coordinates and projected
 * with an isometric matrix. Side faces get their own matrices so vents and LEDs sit flat on them.
 */

const CX = 180; // horizontal centre of the stack
const SIZE = 170; // slab side in flat units
const K = 0.72; // projection scale
const RADIUS = 16;

/** Isometric projection of the top face; flat (0,0) lands on the slab's back corner at (CX, top). */
const topMatrix = (top) => `matrix(${K} ${K / 2} ${-K} ${K / 2} ${CX} ${top})`;
/** Front-left face: u runs along the bottom-left edge, v runs straight down. */
const leftMatrix = (top) => `matrix(${K} ${K / 2} 0 1 ${CX - SIZE * K} ${top + (SIZE * K) / 2})`;
/** Front-right face: u runs along the bottom-right edge, v runs straight down. */
const rightMatrix = (top) => `matrix(${K} ${-K / 2} 0 1 ${CX} ${top + SIZE * K})`;

/** Extruded rounded slab: side colour stacked under a top face. */
function Slab({ top, depth, side, sideDark, face, rim, children, faces }) {
  const steps = Math.ceil(depth / 1.5);
  return (
    <>
      {Array.from({ length: steps }, (_, i) => {
        const dy = depth - (i * depth) / steps;
        return (
          <rect
            key={i}
            transform={`translate(0 ${dy}) ${topMatrix(top)}`}
            width={SIZE}
            height={SIZE}
            rx={RADIUS}
            fill={i === 0 ? sideDark : side}
          />
        );
      })}
      {faces}
      <g transform={topMatrix(top)}>
        <rect width={SIZE} height={SIZE} rx={RADIUS} fill={face} />
        <rect x="1.2" y="1.2" width={SIZE - 2.4} height={SIZE - 2.4} rx={RADIUS - 1} fill="none" stroke={rim} strokeWidth="2.4" />
        {children}
      </g>
    </>
  );
}

/** Three small status LEDs on a side face. */
function Leds({ x, y, glow = '#4fe3bd' }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect width="46" height="12" rx="6" fill="#0b2b27" />
      {[10, 23, 36].map((cx) => (
        <circle key={cx} cx={cx} cy="6" r="3" fill={glow} />
      ))}
    </g>
  );
}

/** Row of vent slots on a side face. */
function Vents({ x, y, count, color, height = 9 }) {
  return (
    <g transform={`translate(${x} ${y})`} fill={color}>
      {Array.from({ length: count }, (_, i) => (
        <rect key={i} x={i * 5} width="2.4" height={height} rx="1.2" />
      ))}
    </g>
  );
}

/** A callout line ending in a dot, with a small mono label. */
function Callout({ label, from, to, end, anchor }) {
  return (
    <g className="hs-callout">
      <path d={`M${end[0]} ${end[1]}H${to[0]}L${from[0]} ${from[1]}`} stroke="#0f766e" strokeWidth="1" fill="none" />
      <circle cx={from[0]} cy={from[1]} r="3.2" fill="#0f766e" stroke="#e9f7f3" strokeWidth="1.4" />
      <text
        x={anchor === 'end' ? end[0] : end[0]}
        y={end[1] - 7}
        textAnchor={anchor}
        fontFamily="'JetBrains Mono', ui-monospace, monospace"
        fontSize="9.5"
        fontWeight="700"
        letterSpacing="1.4"
        fill="#0f5f58"
      >
        {label}
      </text>
    </g>
  );
}

const FRONT_TOP = 34;
const BACK_TOP = 146;
const DATA_TOP = 252;

export default function StackIllustration() {
  return (
    <div className="hero-laptop-stage hero-stack-stage" data-hero-part="laptop" style={{ '--explode': '0' }}>
      <svg viewBox="0 0 360 410" className="hero-laptop-svg hero-stack-svg" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <defs>
          <linearGradient id="hs-front" x1="0" y1="0" x2="1" y2="1">
            <stop stopColor="#7cf0d3" />
            <stop offset="0.5" stopColor="#2cc5a8" />
            <stop offset="1" stopColor="#0d9f8a" />
          </linearGradient>
          <linearGradient id="hs-back" x1="0" y1="0" x2="1" y2="1">
            <stop stopColor="#ffffff" />
            <stop offset="0.6" stopColor="#eef6f4" />
            <stop offset="1" stopColor="#d3e4e0" />
          </linearGradient>
          <linearGradient id="hs-data" x1="0" y1="0" x2="1" y2="1">
            <stop stopColor="#2f4f4a" />
            <stop offset="1" stopColor="#142c29" />
          </linearGradient>
          <radialGradient id="hs-shadow" cx="0.5" cy="0.5" r="0.5">
            <stop stopColor="#0b3a35" stopOpacity="0.28" />
            <stop offset="1" stopColor="#0b3a35" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Floor shadow */}
        <ellipse cx={CX} cy="392" rx="150" ry="20" fill="url(#hs-shadow)" />
        {/* Guide lines that tie the layers together */}
        <path d={`M${CX - SIZE * K} 120V340M${CX + SIZE * K} 120V340`} stroke="#0f766e" strokeOpacity="0.28" strokeDasharray="2 4" />

        {/* Database */}
        <g className="hl-layer hl-layer-3">
          <Slab
            top={DATA_TOP}
            depth={30}
            side="#1d3934"
            sideDark="#0f2421"
            face="url(#hs-data)"
            rim="#3f7f74"
            faces={
              <>
                <g transform={leftMatrix(DATA_TOP)}>
                  <Leds x={22} y={12} />
                  <Vents x={74} y={10} count={14} color="#0a1a18" height={12} />
                </g>
                <g transform={rightMatrix(DATA_TOP)}>
                  <Vents x={22} y={10} count={20} color="#0a1a18" height={12} />
                  <rect x={126} y={9} width={26} height={12} rx="3" fill="none" stroke="#46857a" strokeWidth="1.2" />
                </g>
              </>
            }
          >
            {/* Circuit traces on the board */}
            <g stroke="#38c9a6" strokeOpacity="0.75" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" fill="none">
              <path d="M85 60V30M70 60V40L55 25M100 60V40L118 22M60 85H28M60 100H34L22 112M110 85H146M110 100H134L150 116M85 110V148M70 110V136L52 152M100 110V132L122 154" />
            </g>
            <g fill="#38c9a6">
              {[[85, 30], [55, 25], [118, 22], [28, 85], [22, 112], [146, 85], [150, 116], [85, 148], [52, 152], [122, 154]].map(([x, y]) => (
                <circle key={`${x}-${y}`} cx={x} cy={y} r="2.6" />
              ))}
            </g>
            <rect x="58" y="58" width="54" height="54" rx="8" fill="#0d1f1d" stroke="#46d6b2" strokeWidth="1.8" />
            <rect x="30" y="126" width="28" height="12" rx="3" fill="#0d1f1d" stroke="#3f7f74" />
            <rect x="116" y="34" width="28" height="12" rx="3" fill="#0d1f1d" stroke="#3f7f74" />
            {[[20, 20], [150, 20], [20, 150], [150, 150]].map(([x, y]) => (
              <circle key={`s${x}-${y}`} cx={x} cy={y} r="4.5" fill="none" stroke="#5c8f86" strokeWidth="1.4" />
            ))}
          </Slab>
          <Callout label="DATABASE" from={[116, 352]} to={[96, 374]} end={[18, 374]} anchor="start" />
        </g>

        {/* Backend */}
        <g className="hl-layer hl-layer-1">
          <Slab
            top={BACK_TOP}
            depth={26}
            side="#c9dcd8"
            sideDark="#a9c2bd"
            face="url(#hs-back)"
            rim="#ffffff"
            faces={
              <>
                <g transform={leftMatrix(BACK_TOP)}>
                  <Leds x={22} y={7} />
                  <Vents x={86} y={7} count={16} color="#8fa9a4" height={11} />
                </g>
                <g transform={rightMatrix(BACK_TOP)}>
                  <Vents x={30} y={7} count={18} color="#8fa9a4" height={11} />
                  <rect x={132} y={7} width={24} height={10} rx="3" fill="#2c4a45" />
                </g>
              </>
            }
          >
            <rect x="14" y="14" width={SIZE - 28} height={SIZE - 28} rx="10" fill="none" stroke="#c6dbd6" strokeWidth="1.2" />
          </Slab>
          <Callout label="BACKEND" from={[262, 230]} to={[286, 206]} end={[346, 206]} anchor="end" />
        </g>

        {/* Frontend */}
        <g className="hl-layer hl-layer-0">
          <Slab
            top={FRONT_TOP}
            depth={24}
            side="#13a58f"
            sideDark="#0b7d6e"
            face="url(#hs-front)"
            rim="#a9fbe6"
            faces={
              <>
                <g transform={leftMatrix(FRONT_TOP)}>
                  <path d={`M10 9H${SIZE - 10}`} stroke="#7ff0d4" strokeOpacity="0.6" strokeWidth="1.4" strokeLinecap="round" />
                </g>
                <g transform={rightMatrix(FRONT_TOP)}>
                  <path d={`M10 9H${SIZE - 10}`} stroke="#5fe0c2" strokeOpacity="0.5" strokeWidth="1.4" strokeLinecap="round" />
                </g>
              </>
            }
          >
            {/* Soft light band across the glass */}
            <path d={`M0 ${SIZE * 0.42}L${SIZE * 0.42} 0H${SIZE * 0.62}L0 ${SIZE * 0.62}Z`} fill="#ffffff" fillOpacity="0.14" />
            
          </Slab>
          {/* </> mark: sheared so it follows the slab's slope while its strokes stay upright */}
          <g transform={`translate(${CX} ${FRONT_TOP + (SIZE * K) / 2 - 4}) matrix(0.64 0.32 0 0.56 0 0) translate(-86 -85)`}>
            <g stroke="#0b7d6e" strokeOpacity="0.35" strokeWidth="9" strokeLinecap="square" fill="none" transform="translate(0 6)">
              <path d="M62 68 40 85l22 17" />
              <path d="M94 60 78 110" />
              <path d="M110 68l22 17-22 17" />
            </g>
            <g stroke="#ffffff" strokeWidth="9" strokeLinecap="square" fill="none">
              <path d="M62 68 40 85l22 17" />
              <path d="M94 60 78 110" />
              <path d="M110 68l22 17-22 17" />
            </g>
          </g>
          <Callout label="FRONTEND" from={[118, 104]} to={[92, 78]} end={[18, 78]} anchor="start" />
        </g>

      </svg>
    </div>
  );
}
