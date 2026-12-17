/**
 * Hero illustration: three stacked rings seen from slightly above.
 *   - Frontend: a teal glass ring with a floating, glowing </> hologram.
 *   - Backend: a silver server ring with spinning fans, blinking LEDs and rotating tiles.
 *   - Database: a dark circuit disc with a glowing chip, a light beam and data pulses.
 * Pipes carry data between the rings. Everything moves with CSS animations (see app.css,
 * "Hero: ring stack"), which stop for people who prefer reduced motion.
 *
 * Scrolling still spreads the layers apart: the hero sets --explode on the wrapper, each ring
 * is an `.hl-layer`, and the pipes stretch so they stay connected (see .hs-pipes--*).
 */

const CX = 180;
const PI = Math.PI;
const MONO = "'JetBrains Mono', ui-monospace, monospace";

/** Ellipse outline as a path (used for fills and clip paths). */
const ellipse = (cy, rx, ry) => `M${CX - rx} ${cy}a${rx} ${ry} 0 1 0 ${2 * rx} 0a${rx} ${ry} 0 1 0 ${-2 * rx} 0Z`;
/** Near half of an ellipse, from the left point to the right point through the bottom. */
const frontArc = (cy, rx, ry) => `M${CX - rx} ${cy}A${rx} ${ry} 0 0 0 ${CX + rx} ${cy}`;
/** Far half of an ellipse, from the left point to the right point through the top. */
const backArc = (cy, rx, ry) => `M${CX - rx} ${cy}A${rx} ${ry} 0 0 1 ${CX + rx} ${cy}`;
/** The visible outer side of a ring: its near half, extruded down by h. */
const band = (cy, rx, ry, h) => `${frontArc(cy, rx, ry)}V${cy + h}A${rx} ${ry} 0 0 1 ${CX - rx} ${cy + h}Z`;
/** The far inner wall seen through the hole: the hole's back half, extruded down by h. */
const innerWall = (cy, rx, ry, h) => `${backArc(cy, rx, ry)}V${cy + h}A${rx} ${ry} 0 0 0 ${CX - rx} ${cy + h}Z`;
/** Point on an ellipse; t = 0 is the right end, t = π/2 the nearest point. */
const at = (cy, rx, ry, t) => [CX + rx * Math.cos(t), cy + ry * Math.sin(t)];

/** Metal name plate fixed to the side of a ring. */
function Plate({ x, y, label, width = 86 }) {
  return (
    <g className="hs-plate" transform={`translate(${x} ${y})`}>
      <rect width={width} height="21" rx="3" fill="url(#hs-plate)" stroke="#a9bcb8" strokeWidth="1" />
      <rect x="2.5" y="2.5" width={width - 5} height="16" rx="2" stroke="#0c1312" strokeOpacity="0.55" />
      <text x={width / 2} y="14.5" textAnchor="middle" fontFamily={MONO} fontSize="9.5" fontWeight="700" letterSpacing="1.5" fill="#eef4f2">
        {label}
      </text>
    </g>
  );
}

/** Small cooling fan on the backend band. */
function Fan({ x, y, r = 7.5, delay = 0 }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle r={r + 1.6} fill="#0d1514" stroke="#5b6d6a" strokeWidth="1" />
      <g className="hs-fan" style={{ animationDelay: `${delay}s` }}>
        {[0, 90, 180, 270].map((a) => (
          <path key={a} d={`M0 0C${r * 0.2} ${-r * 0.5} ${r * 0.75} ${-r * 0.75} ${r * 0.9} ${-r * 0.25}Z`} fill="#8fa5a1" transform={`rotate(${a})`} />
        ))}
      </g>
      <circle r="1.8" fill="#c9d8d5" />
    </g>
  );
}

/* ---------- geometry of the three rings ---------- */
const F = { cy: 78, rx: 150, ry: 40, irx: 116, iry: 30, h: 20 }; // frontend
const B = { cy: 206, rx: 150, ry: 40, irx: 110, iry: 29, h: 30 }; // backend
const D = { cy: 322, rx: 158, ry: 44, h: 32 }; // database (a solid disc)

/** Glass divisions of the frontend ring. */
const glassSpokes = Array.from({ length: 12 }, (_, i) => {
  const t = (i * PI) / 6 + PI / 12;
  const [x1, y1] = at(F.cy, F.irx, F.iry, t);
  const [x2, y2] = at(F.cy, F.rx, F.ry, t);
  return `M${x1.toFixed(1)} ${y1.toFixed(1)}L${x2.toFixed(1)} ${y2.toFixed(1)}`;
}).join('');

/** Vertical seams on the frontend band. */
const frontSeams = Array.from({ length: 9 }, (_, i) => {
  const [x, y] = at(F.cy, F.rx, F.ry, PI * (0.1 + i * 0.1));
  return `M${x.toFixed(1)} ${y.toFixed(1)}v${F.h}`;
}).join('');

/** Server modules, LEDs and fans on the backend band (left of the name plate). */
const backendModules = [0.43, 0.5, 0.57, 0.64].map((k) => {
  const t = PI * k;
  const [x, y] = at(B.cy, B.rx, B.ry, t);
  const w = 16 * Math.sin(t) + 3;
  return { x: x - w / 2, y: y + 5, w };
});
const backendLeds = [0.4, 0.47, 0.54, 0.61, 0.68, 0.87].map((k, i) => {
  const [x, y] = at(B.cy, B.rx, B.ry, PI * k);
  return { x, y: y + B.h - 6, i };
});
const fans = [0.73, 0.8].map((k) => {
  const [x, y] = at(B.cy, B.rx, B.ry, PI * k);
  return { x, y: y + B.h / 2 };
});

/** Circuit traces that run from the database chip to the edge of its platform. */
const traces = Array.from({ length: 10 }, (_, i) => {
  const t = (i * 2 * PI) / 10 + 0.2;
  const [x1, y1] = at(D.cy, 30, 9, t);
  const [xm, ym] = at(D.cy, 62, 17, t + 0.12);
  const [x2, y2] = at(D.cy, 98, 27, t + 0.12);
  return { d: `M${x1.toFixed(1)} ${y1.toFixed(1)}L${xm.toFixed(1)} ${ym.toFixed(1)}L${x2.toFixed(1)} ${y2.toFixed(1)}`, end: [x2, y2], i };
});
const dataPanels = [0.48, 0.58, 0.68].map((k) => {
  const t = PI * k;
  const [x, y] = at(D.cy, D.rx, D.ry, t);
  const w = 20 * Math.sin(t) + 3;
  return { x: x - w / 2, y: y + 8, w };
});

/** Two S-shaped pipes from y down by len, bowing outwards, with data flowing through them. */
function Pipes({ className, y, len }) {
  return (
    <g className={className}>
      {[
        [CX - 100, -1],
        [CX + 100, 1],
      ].map(([x, dir]) => {
        const d = `M${x} ${y}C${x + dir * 16} ${y + len * 0.35} ${x - dir * 10} ${y + len * 0.65} ${x} ${y + len}`;
        return (
          <g key={x}>
            <path d={d} stroke="#4d5f5c" strokeWidth="8" strokeLinecap="round" />
            <path d={d} stroke="#b9cbc7" strokeWidth="3" strokeLinecap="round" transform="translate(-1.5 0)" opacity="0.7" />
            <path className="hs-flow" d={d} pathLength="100" stroke="#5ff0cf" strokeWidth="1.8" strokeLinecap="round" strokeDasharray="3 9" />
            <ellipse cx={x} cy={y + len} rx="8" ry="2.6" fill="#9fb2ae" stroke="#4d5f5c" />
          </g>
        );
      })}
    </g>
  );
}

export default function StackIllustration() {
  return (
    <div className="hero-laptop-stage hero-stack-stage" data-hero-part="laptop" style={{ '--explode': '0' }}>
      <svg viewBox="0 0 360 410" className="hero-laptop-svg hero-stack-svg" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <defs>
          <linearGradient id="hs-plate" x1="0" y1="0" x2="0" y2="1">
            <stop stopColor="#46524f" />
            <stop offset="1" stopColor="#1b2322" />
          </linearGradient>
          <linearGradient id="hs-f-band" x1="0" y1="0" x2="0" y2="1">
            <stop stopColor="#35c9ae" />
            <stop offset="1" stopColor="#0c7f70" />
          </linearGradient>
          <linearGradient id="hs-f-top" x1="0" y1="0" x2="1" y2="1">
            <stop stopColor="#d6fbf1" />
            <stop offset="0.5" stopColor="#7fe6cf" />
            <stop offset="1" stopColor="#38bfa4" />
          </linearGradient>
          <radialGradient id="hs-f-hole" cx="0.5" cy="0.55" r="0.55">
            <stop stopColor="#6ff3d6" stopOpacity="0.45" />
            <stop offset="1" stopColor="#6ff3d6" stopOpacity="0.04" />
          </radialGradient>
          <linearGradient id="hs-b-band" x1="0" y1="0" x2="0" y2="1">
            <stop stopColor="#3d4b49" />
            <stop offset="1" stopColor="#192220" />
          </linearGradient>
          <linearGradient id="hs-b-top" x1="0" y1="0" x2="1" y2="1">
            <stop stopColor="#f7faf9" />
            <stop offset="0.55" stopColor="#d2dddb" />
            <stop offset="1" stopColor="#a7b7b4" />
          </linearGradient>
          <linearGradient id="hs-d-band" x1="0" y1="0" x2="0" y2="1">
            <stop stopColor="#26332f" />
            <stop offset="1" stopColor="#0c1312" />
          </linearGradient>
          <radialGradient id="hs-d-top" cx="0.5" cy="0.5" r="0.6">
            <stop stopColor="#1f3a37" />
            <stop offset="1" stopColor="#0d1716" />
          </radialGradient>
          <linearGradient id="hs-beam" x1="0" y1="1" x2="0" y2="0">
            <stop stopColor="#7ff7de" stopOpacity="0.85" />
            <stop offset="1" stopColor="#7ff7de" stopOpacity="0" />
          </linearGradient>
          <radialGradient id="hs-glow" cx="0.5" cy="0.5" r="0.5">
            <stop stopColor="#8ff8e1" stopOpacity="0.9" />
            <stop offset="1" stopColor="#8ff8e1" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="hs-shadow" cx="0.5" cy="0.5" r="0.5">
            <stop stopColor="#0b3a35" stopOpacity="0.3" />
            <stop offset="1" stopColor="#0b3a35" stopOpacity="0" />
          </radialGradient>
          <filter id="hs-blur" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="3" />
          </filter>
          <clipPath id="hs-f-band-clip"><path d={band(F.cy, F.rx, F.ry, F.h)} /></clipPath>
          <clipPath id="hs-f-hole-clip"><path d={ellipse(F.cy, F.irx, F.iry)} /></clipPath>
          <clipPath id="hs-b-band-clip"><path d={band(B.cy, B.rx, B.ry, B.h)} /></clipPath>
          <clipPath id="hs-b-hole-clip"><path d={ellipse(B.cy, B.irx, B.iry)} /></clipPath>
          <clipPath id="hs-d-band-clip"><path d={band(D.cy, D.rx, D.ry, D.h)} /></clipPath>
        </defs>

        {/* Floor shadow */}
        <ellipse cx={CX} cy="394" rx="160" ry="16" fill="url(#hs-shadow)" />

        {/* ================= Database ================= */}
        <g className="hl-layer hl-layer-3">
          <path d={band(D.cy, D.rx, D.ry, D.h)} fill="url(#hs-d-band)" />
          <g clipPath="url(#hs-d-band-clip)">
            {dataPanels.map((p) => (
              <rect key={p.x} x={p.x} y={p.y} width={p.w} height="14" rx="2" fill="#0a100f" stroke="#2f4542" />
            ))}
            <path className="hs-run" d={frontArc(D.cy + 9, D.rx, D.ry)} pathLength="100" stroke="#3ee6c1" strokeWidth="1.6" strokeDasharray="5 5" opacity="0.85" />
            <path className="hs-run hs-run--slow" d={frontArc(D.cy + 24, D.rx, D.ry)} pathLength="100" stroke="#3ee6c1" strokeWidth="1.2" strokeDasharray="2 8" opacity="0.6" />
          </g>
          {/* top face */}
          <path d={ellipse(D.cy, D.rx, D.ry)} fill="url(#hs-d-top)" stroke="#4b6762" strokeWidth="1.4" />
          <ellipse className="hs-spin hs-spin--rev" cx={CX} cy={D.cy} rx="140" ry="38.5" pathLength="360" stroke="#2c4542" strokeWidth="8" strokeDasharray="15 3" />
          <ellipse className="hs-spin" cx={CX} cy={D.cy} rx="124" ry="34" pathLength="360" stroke="#4fe3bd" strokeWidth="2.2" strokeLinecap="round" strokeDasharray="0.1 9.9" />
          <ellipse cx={CX} cy={D.cy} rx="104" ry="28.5" fill="#132523" stroke="#2f5a53" strokeWidth="1.2" />
          {traces.map((tr) => (
            <g key={tr.i}>
              <path d={tr.d} stroke="#2fa88d" strokeOpacity="0.55" strokeWidth="1.3" strokeLinejoin="round" />
              <path className="hs-pulse" style={{ animationDelay: `${(tr.i * 0.37) % 2.2}s` }} d={tr.d} pathLength="100" stroke="#8ff8e1" strokeWidth="1.8" strokeLinecap="round" strokeDasharray="14 86" />
              <circle cx={tr.end[0]} cy={tr.end[1]} r="2.2" fill="#4fe3bd" />
            </g>
          ))}
          {/* chip, glow and light beam */}
          <ellipse className="hs-breathe" cx={CX} cy={D.cy} rx="46" ry="15" fill="url(#hs-glow)" />
          <path d={`M${CX} ${D.cy - 13}L${CX + 28} ${D.cy}L${CX} ${D.cy + 13}L${CX - 28} ${D.cy}Z`} fill="#0b1615" stroke="#7ff7de" strokeWidth="1.6" />
          <path className="hs-breathe" d={`M${CX} ${D.cy - 7}L${CX + 15} ${D.cy}L${CX} ${D.cy + 7}L${CX - 15} ${D.cy}Z`} fill="#7ff7de" />
          <path className="hs-beam" d={`M${CX - 15} ${D.cy}L${CX + 15} ${D.cy}L${CX + 26} ${D.cy - 78}L${CX - 26} ${D.cy - 78}Z`} fill="url(#hs-beam)" />
          <Plate x={244} y={360} label="DATABASE" />
        </g>

        <Pipes className="hs-pipes hs-pipes--low" y={260} len={84} />

        {/* ================= Backend ================= */}
        <g className="hl-layer hl-layer-1">
          <path d={band(B.cy, B.rx, B.ry, B.h)} fill="url(#hs-b-band)" />
          <g clipPath="url(#hs-b-band-clip)">
            <path d={frontArc(B.cy + 3, B.rx, B.ry)} stroke="#c6d4d1" strokeWidth="2" opacity="0.7" />
            <path d={frontArc(B.cy + B.h - 1.5, B.rx, B.ry)} stroke="#8a9c99" strokeWidth="2" />
            {backendModules.map((m) => (
              <g key={m.x}>
                <rect x={m.x} y={m.y} width={m.w} height="17" rx="1.5" fill="#101716" stroke="#56706b" strokeWidth="0.8" />
                <path d={`M${m.x + 3} ${m.y + 5}h${m.w - 6}M${m.x + 3} ${m.y + 9}h${m.w - 6}M${m.x + 3} ${m.y + 13}h${m.w - 8}`} stroke="#4fe3bd" strokeOpacity="0.55" strokeWidth="1" />
              </g>
            ))}
            {fans.map((f, i) => (
              <Fan key={f.x} x={f.x} y={f.y} delay={i * -0.3} />
            ))}
            {backendLeds.map((l) => (
              <circle key={l.x} className="hs-blink" style={{ animationDelay: `${l.i * 0.35}s` }} cx={l.x} cy={l.y} r="1.6" fill="#5ff0cf" />
            ))}
          </g>
          {/* inner wall seen through the hole */}
          <g clipPath="url(#hs-b-hole-clip)">
            <path d={innerWall(B.cy, B.irx, B.iry, B.h)} fill="#1c2725" />
            <path className="hs-run" d={backArc(B.cy + 12, B.irx, B.iry)} pathLength="100" stroke="#3ee6c1" strokeWidth="1.2" strokeDasharray="2 6" opacity="0.7" />
          </g>
          {/* top face */}
          <path d={`${ellipse(B.cy, B.rx, B.ry)}${ellipse(B.cy, B.irx, B.iry)}`} fillRule="evenodd" fill="url(#hs-b-top)" stroke="#ffffff" strokeWidth="1.2" />
          <ellipse className="hs-spin" cx={CX} cy={B.cy} rx="130" ry="34.5" pathLength="360" stroke="#2a3634" strokeWidth="9" strokeDasharray="10 2" />
          <ellipse className="hs-spin hs-spin--rev" cx={CX} cy={B.cy} rx="130" ry="34.5" pathLength="360" stroke="#5ff0cf" strokeWidth="2" strokeLinecap="round" strokeDasharray="0.1 5.9" />
          <path d={ellipse(B.cy, B.irx, B.iry)} stroke="#8a9c99" strokeWidth="1.4" />
          <Plate x={240} y={238} label="BACKEND" />
        </g>

        <Pipes className="hs-pipes hs-pipes--top" y={122} len={105} />

        {/* ================= Frontend ================= */}
        <g className="hl-layer hl-layer-0">
          <path d={band(F.cy, F.rx, F.ry, F.h)} fill="url(#hs-f-band)" />
          <g clipPath="url(#hs-f-band-clip)">
            <path d={frontSeams} stroke="#0a6b5f" strokeOpacity="0.55" strokeWidth="1" />
            <path className="hs-run" d={frontArc(F.cy + F.h * 0.55, F.rx, F.ry)} pathLength="100" stroke="#c8fff2" strokeWidth="1.6" strokeDasharray="8 12" opacity="0.9" />
          </g>
          {/* glass hole with the inner wall behind it */}
          <path d={ellipse(F.cy, F.irx, F.iry)} fill="url(#hs-f-hole)" />
          <g clipPath="url(#hs-f-hole-clip)">
            <path d={innerWall(F.cy, F.irx, F.iry, F.h)} fill="#1aa58e" fillOpacity="0.55" />
          </g>
          {/* top face */}
          <path d={`${ellipse(F.cy, F.rx, F.ry)}${ellipse(F.cy, F.irx, F.iry)}`} fillRule="evenodd" fill="url(#hs-f-top)" fillOpacity="0.92" stroke="#ecfffa" strokeWidth="1.4" />
          <path d={glassSpokes} stroke="#ffffff" strokeOpacity="0.6" strokeWidth="1" />
          <ellipse className="hs-sheen" cx={CX} cy={F.cy} rx="133" ry="35" pathLength="360" stroke="#ffffff" strokeWidth="5" strokeLinecap="round" strokeDasharray="34 326" opacity="0.75" />
          <path d={ellipse(F.cy, F.irx, F.iry)} stroke="#0d8f7c" strokeWidth="1.4" />
          {/* floating </> hologram */}
          <g transform={`translate(${CX} ${F.cy - 6})`}>
            <g className="hs-holo">
              <path d="M-28-11-42 0l14 11M-5 15 5-15M28-11 42 0 28 11" stroke="#5ff0cf" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" filter="url(#hs-blur)" opacity="0.8" />
              <path d="M-28-11-42 0l14 11M-5 15 5-15M28-11 42 0 28 11" stroke="#e9fffa" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" />
            </g>
          </g>
          <Plate x={242} y={106} label="FRONTEND" />
        </g>
      </svg>
    </div>
  );
}
