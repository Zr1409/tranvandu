/**
 * Retro computer illustration in the hero (monitor, keyboard, mouse) with a few tech chips around it.
 * Its layers spread apart while scrolling: the hero sets the CSS variable --explode on the wrapper.
 */

/** One keyboard key. */
function Key({ x, y, width, label, tone = 'ivory', height = 8 }) {
  const ivory = tone === 'ivory';
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect y="1.5" width={width} height={height} rx="1.6" fill={ivory ? '#92c3bb' : '#1b7475'} />
      <rect width={width} height={height} rx="1.6" fill={`url(#retro-key-${tone})`} stroke={ivory ? '#9cc7c1' : '#369a97'} strokeWidth="0.4" />
      <path d={`M2 1.2H${width - 2}`} stroke="#fff" strokeOpacity="0.65" strokeWidth="0.5" strokeLinecap="round" />
      <text x={width / 2} y={height * 0.68} textAnchor="middle" fontFamily="Arial,sans-serif" fontSize="3.1" fill={ivory ? '#2c756c' : '#e7fefe'}>
        {label}
      </text>
    </g>
  );
}

/** A row of keys laid out left to right. */
function KeyRow({ keys, y, widths = [] }) {
  let x = 9;
  return keys.map((label, i) => {
    const width = widths[i] ?? 10;
    const key = <Key key={`${y}-${i}`} x={x} y={y} width={width} label={label} tone={label === 'Esc' || label === 'Enter' ? 'blue' : 'ivory'} />;
    x += width + 2;
    return key;
  });
}

function Keyboard() {
  return (
    <>
      <KeyRow keys={['Esc', 'F1', 'F2', 'F3', 'F4', 'F5', 'F6', 'F7', 'F8', 'F9', 'F10']} y={9} widths={Array(11).fill(12)} />
      <KeyRow keys={['~', '1', '2', '3', '4', '5', '6', '7', '8', '9', '0', '−', '=']} y={22} />
      <KeyRow keys={['Tab', 'Q', 'W', 'E', 'R', 'T', 'Y', 'U', 'I', 'O', 'P', '[']} y={33} widths={[22]} />
      <KeyRow keys={['Caps', 'A', 'S', 'D', 'F', 'G', 'H', 'J', 'K', 'L', 'Enter']} y={44} widths={[22, 10, 10, 10, 10, 10, 10, 10, 10, 10, 22]} />
      <KeyRow keys={['Shift', 'Z', 'X', 'C', 'V', 'B', 'N', 'M', ',', '.', 'Shift']} y={55} widths={[22, 10, 10, 10, 10, 10, 10, 10, 10, 10, 22]} />
      <KeyRow keys={['Ctrl', 'Alt', '', 'Alt', 'Ctrl']} y={66} widths={[19, 16, 70, 16, 25]} />
      {['7 8 9', '4 5 6', '1 2 3', '0 . +'].map((row, r) =>
        row.split(' ').map((label, c) => <Key key={`num-${r}-${c}`} x={178 + c * 12} y={33 + r * 11} width={10} label={label} />),
      )}
      <Key x={178} y={9} width={34} label="NUM LOCK" />
      <Key x={178} y={22} width={10} label="←" />
      <Key x={190} y={22} width={10} label="↑" />
      <Key x={202} y={22} width={10} label="→" />
    </>
  );
}

/** Faint CRT scan lines on the screen. */
function ScanLines() {
  return Array.from({ length: 23 }, (_, i) => (
    <path key={i} d={`M12 ${15 + i * 2.8}H128`} stroke="#b9fdf6" strokeOpacity="0.045" strokeWidth="0.5" />
  ));
}

/** Floating "> label" chip around the computer. */
function CodeChip({ x, y, width, label, index, direction }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <g className="hero-code-chip" style={{ '--chip-delay': `${240 + index * 115}ms`, '--chip-from': `${direction * 16}px` }}>
        <rect width={width} height="21" rx="5" fill="#f2fffe" stroke="#70b8ae" strokeWidth="0.8" />
        <text x="7" y="14" fill="#2a9988" fontFamily="monospace" fontSize="10" fontWeight="700">
          &gt;
        </text>
        <text x="18" y="14" fill="#19675e" fontFamily="monospace" fontSize="10" fontWeight="700">
          {label}
        </text>
      </g>
    </g>
  );
}

export default function RetroComputer() {
  return (

    <div className="hero-laptop-stage" data-hero-part="laptop" style={{ "--explode": "0" }}>
      <svg
        viewBox="0 0 360 390"
        className="hero-laptop-svg"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="retro-shell" x1="0" y1="0" x2="1" y2="1">
            <stop stopColor="#f7fffe" />
            <stop offset="0.45" stopColor="#ddf1ee" />
            <stop offset="1" stopColor="#96c6be" />
          </linearGradient>
          <linearGradient id="retro-edge" x1="0" y1="0" x2="0.8" y2="1">
            <stop stopColor="#a5d2c9" />
            <stop offset="0.55" stopColor="#6fb2a8" />
            <stop offset="1" stopColor="#4d928a" />
          </linearGradient>
          <linearGradient id="retro-side" x1="0" y1="0" x2="1" y2="0.8">
            <stop stopColor="#70bcb0" />
            <stop offset="1" stopColor="#36847c" />
          </linearGradient>
          <linearGradient id="retro-face" x1="0" y1="0" x2="0" y2="1">
            <stop stopColor="#e3f7f4" />
            <stop offset="1" stopColor="#aad8d0" />
          </linearGradient>
          <linearGradient id="retro-key-ivory" x1="0" y1="0" x2="0" y2="1">
            <stop stopColor="#fcffff" />
            <stop offset="0.65" stopColor="#eaf8f6" />
            <stop offset="1" stopColor="#cbeae4" />
          </linearGradient>
          <linearGradient id="retro-key-blue" x1="0" y1="0" x2="0.5" y2="1">
            <stop stopColor="#7be7d2" />
            <stop offset="0.5" stopColor="#24a693" />
            <stop offset="1" stopColor="#16746d" />
          </linearGradient>
          <radialGradient id="retro-glass" cx="0.32" cy="0.22" r="0.95">
            <stop stopColor="#175f56" />
            <stop offset="0.6" stopColor="#0b433d" />
            <stop offset="1" stopColor="#062623" />
          </radialGradient>
          <linearGradient id="retro-reflection" x1="0" y1="0" x2="1" y2="1">
            <stop stopColor="#d6fef6" stopOpacity="0.24" />
            <stop offset="0.55" stopColor="#d6fef6" stopOpacity="0.025" />
            <stop offset="1" stopColor="#d6fef6" stopOpacity="0" />
          </linearGradient>
          <filter id="retro-soft-shadow" x="-30%" y="-30%" width="160%" height="180%" colorInterpolationFilters="sRGB">
            <feDropShadow dx="0" dy="3" stdDeviation="3.5" floodColor="#184f4e" floodOpacity="0.14" />
          </filter>
          <filter id="retro-floor-blur" x="-20%" y="-200%" width="140%" height="500%">
            <feGaussianBlur stdDeviation="6" />
          </filter>
          <clipPath id="retro-screen-clip">
            <rect x="12" y="12" width="116" height="65" rx="4" />
          </clipPath>
        </defs>
        <ellipse cx="186" cy="352" rx="138" ry="13" fill="#05332d" opacity="0.16" filter="url(#retro-floor-blur)" />
        <g className="hl-layer hl-layer-3">
          <g filter="url(#retro-soft-shadow)">
            <path
              d="M233 312C254 292 263 289 256 279S246 269 252 260"
              stroke="#6ca59d"
              strokeWidth="1.35"
              strokeLinecap="round"
            />
            <path
              d="M233 312C254 292 263 289 256 279"
              stroke="#ebfefa"
              strokeOpacity="0.65"
              strokeWidth="0.45"
              strokeLinecap="round"
            />
            <g transform="matrix(0.95 0.2 -0.15 1 216 301)">
              <path
                d="M1 16C1 6 6-1 15-1S30 6 30 16V31C30 39 25 43 16 43S1 39 1 31Z"
                fill="url(#retro-edge)"
                stroke="#7e8791"
                strokeWidth="0.65"
              />
              <path
                d="M2 14C2 5 7-2 15-2S29 5 29 14V29C29 37 24 40 16 40S2 36 2 29Z"
                fill="url(#retro-shell)"
                stroke="#77b3aa"
                strokeWidth="0.6"
              />
              <path d="M3 16C11 14 21 14 28 16M15-1V14" stroke="#9eafa8" strokeWidth="0.65" />
              <rect x="12.8" y="6" width="4.6" height="8" rx="2.3" fill="#a3cecb" />
              <rect x="13.7" y="6.6" width="2.8" height="5.8" rx="1.4" fill="url(#retro-key-blue)" />
              <path d="M6 8C4 12 4 24 5 29" stroke="#f8fffd" strokeWidth="1.3" strokeLinecap="round" />
              <path d="M12 33H20" stroke="#87bbb3" strokeWidth="0.7" strokeLinecap="round" />
            </g>
          </g>
        </g>
        <g className="hl-layer hl-layer-2">
          <g filter="url(#retro-soft-shadow)">
            <path
              d="M235 244C255 225 265 222 259 211S246 207 249 194"
              stroke="#639a93"
              strokeWidth="1.35"
              strokeLinecap="round"
            />
            <g transform="matrix(1 -0.055 0.24 0.68 56 241)">
              <rect y="9" width="222" height="81" rx="5" fill="url(#retro-edge)" stroke="#738986" strokeWidth="0.8" />
              <rect y="2" width="222" height="81" rx="5" fill="url(#retro-shell)" stroke="#8da09d" strokeWidth="0.85" />
              <path d="M6 4H216Q220 4 220 8" stroke="#f8fffd" strokeWidth="1.3" strokeLinecap="round" />
              <rect x="5" y="6" width="162" height="71" rx="3" fill="#a8d0ca" stroke="#78b2aa" strokeWidth="0.5" />
              <rect x="174" y="6" width="42" height="71" rx="3" fill="#a8d0ca" stroke="#78b2aa" strokeWidth="0.5" />
              <Keyboard />
              <circle cx="204" cy="79" r="0.9" fill="#79e6e0" />
              <circle cx="208" cy="79" r="0.9" fill="#a6d9d0" />
              <circle cx="212" cy="79" r="0.9" fill="#a6d9d0" />
            </g>
          </g>
        </g>
        <g className="hl-layer hl-layer-1">
          <g filter="url(#retro-soft-shadow)">
            <path
              d="M99 188C96 206 85 213 80 227M111 190C111 207 104 212 106 223"
              stroke="#6ca59d"
              strokeWidth="1.05"
              strokeLinecap="round"
            />
            <path
              d="M96 191L168 151Q170 150 173 151L273 171Q278 172 275 175L204 217Q202 218 199 217L96 194Q92 193 96 191Z"
              fill="url(#retro-shell)"
              stroke="#899b96"
              strokeWidth="0.8"
              strokeLinejoin="round"
            />
            <path d="M97 191L168 152Q170 151 173 152L273 172" stroke="#f5fffd" strokeWidth="1.3" strokeLinecap="round" />
            <path
              d="M202 217L276 174V204Q276 208 272 210L205 249Q202 250 202 246Z"
              fill="url(#retro-side)"
              stroke="#7b908c"
              strokeWidth="0.8"
            />
            <g transform="matrix(1 -0.58 0 1 206 217)" stroke="#51978e" strokeWidth="1.3" strokeLinecap="round">
              <path d="M9 3V22M14 3V22M19 3V22M24 3V22M29 3V22M34 3V22" />
              <path d="M10 3V22M15 3V22M20 3V22M25 3V22M30 3V22M35 3V22" stroke="#acdbd2" strokeWidth="0.45" />
            </g>
            <g transform="matrix(1 0.245 0 1 94 192)">
              <path
                d="M0 0H108V30Q108 34 104 34H4Q0 34 0 30Z"
                fill="url(#retro-face)"
                stroke="#879a95"
                strokeWidth="0.8"
              />
              <path d="M1 1H107" stroke="#f7fffe" strokeWidth="1.2" />
              <rect x="57" y="5" width="43" height="11" rx="1.7" fill="#9fcdc7" stroke="#73aaa4" strokeWidth="0.5" />
              <rect x="59" y="6.4" width="39" height="8" rx="1" fill="#d8f5f0" />
              <path d="M62 10H92" stroke="#597571" strokeWidth="1.3" strokeLinecap="round" />
              <rect x="92" y="12" width="3.4" height="0.8" rx="0.4" fill="#8a9a99" />
              <rect x="59" y="20" width="39" height="7" rx="1.2" fill="#7fb3ab" />
              <rect x="61" y="21" width="35" height="3.4" rx="0.65" fill="#315954" />
              <path d="M8 7H36M8 11H36M8 15H36M8 19H36" stroke="#6ea59d" strokeWidth="1.1" strokeLinecap="round" />
              <path
                d="M8 7.7H36M8 11.7H36M8 15.7H36M8 19.7H36"
                stroke="#f0fffc"
                strokeWidth="0.4"
                strokeLinecap="round"
              />
              <rect x="8" y="25" width="8" height="4" rx="1.1" fill="#4a706b" />
              <path d="M12 25.8V27.5" stroke="#c9f0e7" strokeWidth="0.6" />
              <circle cx="23" cy="27" r="1.3" fill="#78e4ce" />
              <circle cx="29" cy="27" r="1.1" fill="#aad9d0" />
              <text x="57" y="31" fontFamily="Arial,sans-serif" fontSize="2.7" letterSpacing="1" fill="#508981">
                VAN DU 486
              </text>
            </g>
            <g transform="matrix(1 0.2 -1.72 1 168 152)">
              <rect x="56" y="14" width="36" height="11" rx="2" fill="#bedfda" stroke="#edfffb" strokeWidth="0.6" />
              <text
                x="74"
                y="21"
                fontFamily="Arial,sans-serif"
                fontSize="4"
                letterSpacing="0.4"
                textAnchor="middle"
                fill="#568d83"
              >
                VAN DU
              </text>
            </g>
          </g>
        </g>
        <g className="hl-layer hl-layer-0">
          <g filter="url(#retro-soft-shadow)">
            <path
              d="M151 141L185 150V166L208 174Q211 175 208 178L197 185Q195 187 191 186L126 170Q122 169 126 166L151 157Z"
              fill="url(#retro-edge)"
              stroke="#8a9496"
              strokeWidth="0.65"
              strokeLinejoin="round"
            />
            <path d="M129 166L192 181Q196 182 199 180L205 176" stroke="#effffc" strokeWidth="1" strokeLinecap="round" />
            <path
              d="M116 43L139 33Q142 31 146 33L265 70Q271 72 271 78V140Q271 145 267 149L244 171Q241 174 237 172L104 137Z"
              fill="url(#retro-side)"
              stroke="#80938e"
              strokeWidth="0.8"
              strokeLinejoin="round"
            />
            <path d="M117 43L140 34Q142 33 146 34L265 71" stroke="#d9f8f2" strokeWidth="1.2" strokeLinecap="round" />
            <g stroke="#347a72" strokeWidth="1.3" strokeLinecap="round">
              <path d="M255 85L264 88M254 90L263 93M254 95L263 98M253 100L262 103M253 105L262 108M252 110L261 113" />
            </g>
            <g transform="matrix(1 0.26 -0.155 1 114 42)">
              <rect width="140" height="96" rx="7" fill="url(#retro-shell)" stroke="#809a96" strokeWidth="0.85" />
              <path d="M7 1.5H133Q138 1.5 138 7" stroke="#fbfffe" strokeWidth="1.4" strokeLinecap="round" />
              <rect x="7" y="7" width="126" height="76" rx="5.5" fill="#86beb6" stroke="#f6fffd" strokeWidth="0.7" />
              <rect x="10" y="10" width="120" height="70" rx="4.5" fill="#247064" stroke="#749891" strokeWidth="0.8" />
              <rect x="12" y="12" width="116" height="65" rx="4" fill="url(#retro-glass)" />
              <g clipPath="url(#retro-screen-clip)">
                <path d="M12 12H82L46 78H12Z" fill="url(#retro-reflection)" />
                <ScanLines />
                <circle cx="19" cy="19" r="1" fill="#89e4d6" />
                <circle cx="23" cy="19" r="1" fill="#7db0a4" />
                <circle cx="27" cy="19" r="1" fill="#6b9a90" />
                <text
                  x="117"
                  y="20"
                  textAnchor="end"
                  fontFamily="monospace"
                  fontSize="3"
                  letterSpacing="0.5"
                  fill="#87beb1"
                >
                  DEV / 01
                </text>
                <path d="M18 24H122" stroke="#7acabb" strokeOpacity="0.2" strokeWidth="0.4" />
                <g fontFamily="monospace" fontSize="5.5" fill="#d2fef6">
                  <text x="19" y="33">
                    <tspan fill="#89fce9">async</tspan> {"function build() {"}
                  </text>
                  <text x="24" y="42">
                    <tspan fill="#89fce9">await</tspan> api.get('/api/jobs');
                  </text>
                  <text x="24" y="51">
                    <tspan fill="#89fce9">return</tspan> {"<Portfolio />;"}
                  </text>
                  <text x="19" y="60">
                    {"}"}
                  </text>
                </g>
                <path d="M19 70H120M19 60H120" stroke="#62a79e" strokeOpacity="0.18" strokeWidth="0.5" />
                <path
                  d="M20 67L33 67L39 62L46 70L54 59L62 67L75 64L84 66L95 61L107 64L119 60"
                  stroke="#83f1e8"
                  strokeWidth="1.1"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path d="M14 15Q55 10 125 14" stroke="#d7fef7" strokeOpacity="0.22" strokeWidth="0.7" />
              </g>
              <rect
                x="13"
                y="13"
                width="114"
                height="63"
                rx="3.5"
                stroke="#b3ebe6"
                strokeOpacity="0.18"
                strokeWidth="0.5"
              />
              <text x="12" y="90" fontFamily="Arial,sans-serif" fontSize="3.1" letterSpacing="0.8" fill="#4e8e86">
                VAN DU
              </text>
              <path d="M94 88H101M94 90H101" stroke="#77aea5" strokeWidth="0.6" strokeLinecap="round" />
              <circle cx="109" cy="89" r="2.2" fill="#7ab5aa" stroke="#e8fefa" strokeWidth="0.6" />
              <circle cx="109" cy="89" r="1.25" fill="#7ea39d" />
              <circle cx="119" cy="89" r="2.2" fill="#53b5b0" stroke="#d8ebe2" strokeWidth="0.65" />
              <circle cx="119" cy="88.5" r="0.85" fill="#b8fdea" />
            </g>
          </g>
        </g>
        <g className="hero-code-chips">
          <CodeChip x={16} y={56} width={86} label="Spring Boot" index={0} direction={1} />
          <CodeChip x={10} y={128} width={56} label="React" index={1} direction={1} />
          <CodeChip x={18} y={212} width={62} label="MySQL" index={2} direction={1} />
          <CodeChip x={284} y={84} width={52} label="Java" index={3} direction={-1} />
          <CodeChip x={274} y={150} width={73} label="REST API" index={4} direction={-1} />
        </g>
      </svg>
    </div>
  );
}
