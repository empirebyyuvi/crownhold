import { useId } from 'react';
import type { GameState } from '../types';
import { getEra } from '../data/eras';

/**
 * Original SVG kingdom panorama. Every tree, roof, sail, mountain, cloud and
 * crystal is drawn from geometric primitives — zero external art or emoji.
 * The castle and countryside visibly evolve as you grow through the eras,
 * add holdings, and enact Royal Decrees.
 */

interface Props {
  state: GameState;
}

function countOf(state: GameState, id: string): number {
  return state.buildings[id] ?? 0;
}

export function KingdomScene({ state }: Props) {
  const uid = useId().replace(/:/g, '');
  const era = getEra(state.era);
  const decreeId = state.activeDecree?.id ?? null;

  const skyTop = era.skyTop;
  const skyBottom = era.skyBottom;
  const isMythic = state.era === 4;
  const isEmpire = state.era === 3;
  const isKingdomOrAbove = state.era >= 2;

  // Palette of countryside by era
  const farHill = isMythic ? '#3b4274' : isEmpire ? '#6b7c5c' : '#6e9a6a';
  const midHill = isMythic ? '#333d63' : isEmpire ? '#586f4b' : '#568250';
  const nearGround = isMythic ? '#273552' : isEmpire ? '#7a7c4e' : '#6c9448';
  const waterFill = isMythic ? '#3c548e' : isEmpire ? '#4d809e' : '#5a9ec2';
  const wallStone = isMythic ? '#f5efe4' : isEmpire ? '#f0dfc2' : '#d7cbb8';
  const wallShadow = isMythic ? '#c5bce0' : isEmpire ? '#d2bc96' : '#ad9e86';
  const roofMain = isMythic ? '#e5b945' : isEmpire ? '#b32b34' : isKingdomOrAbove ? '#2c4f88' : '#b88a3e';
  const roofDark = isMythic ? '#a67b1e' : isEmpire ? '#7d1a23' : isKingdomOrAbove ? '#1b335d' : '#8a6327';

  const starCoords = [
    [80, 34], [155, 58], [240, 26], [318, 48], [420, 22], [510, 52], [598, 30],
    [680, 60], [745, 26], [205, 78], [560, 82], [390, 72], [720, 90],
  ];

  const lanterns = [
    [60, 240], [140, 265], [255, 250], [365, 270], [480, 258], [590, 245], [700, 260], [185, 215], [540, 222],
  ];

  return (
    <svg
      viewBox="0 0 800 310"
      className="block h-auto w-full select-none"
      role="img"
      aria-label={`Illustration of your ${era.title} realm, ${era.realmName}, with your castle and holdings.`}
      style={{ background: skyTop }}
    >
      <defs>
        <linearGradient id={`sky-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={skyTop} />
          <stop offset="100%" stopColor={skyBottom} />
        </linearGradient>
        <linearGradient id={`gold-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fbe38a" />
          <stop offset="100%" stopColor="#c58c1d" />
        </linearGradient>
        <radialGradient id={`glow-${uid}`} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0%" stopColor="#fff3b0" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#ffd45e" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Sky */}
      <rect x="0" y="0" width="800" height="310" fill={`url(#sky-${uid})`} />

      {/* Sun / Star */}
      {isMythic ? (
        <g className="twinkle">
          <circle cx="665" cy="62" r="36" fill="#d8b4ff" opacity="0.16" />
          <circle cx="665" cy="62" r="20" fill="#f6e5ff" opacity="0.85" />
          <path d="M665 32 L669 58 L695 62 L669 66 L665 92 L661 66 L635 62 L661 58 Z" fill="#ffffff" />
        </g>
      ) : (
        <g>
          <circle cx={isEmpire ? 630 : 675} cy={isEmpire ? 118 : 68} r="44" fill="#ffe9a6" opacity="0.25" />
          <circle
            cx={isEmpire ? 630 : 675}
            cy={isEmpire ? 118 : 68}
            r="26"
            fill={isEmpire ? '#ffb85c' : '#fff2bc'}
            opacity="0.9"
          />
        </g>
      )}

      {/* Stars & Aurora in Legendary Realm */}
      {(isMythic || isEmpire) &&
        starCoords.map(([x, y], i) => (
          <path
            key={`st-${i}`}
            d={`M${x} ${y - 4} L${x + 1.3} ${y - 1.3} L${x + 4} ${y} L${x + 1.3} ${y + 1.3} L${x} ${y + 4} L${x - 1.3} ${y + 1.3} L${x - 4} ${y} L${x - 1.3} ${y - 1.3} Z`}
            fill="#fff6cf"
            className={isMythic ? 'twinkle' : undefined}
            opacity={isMythic ? 0.9 : 0.35}
            style={{ animationDelay: `${(i % 5) * 0.6}s` }}
          />
        ))}
      {isMythic && (
        <g opacity="0.24">
          <path d="M0 55 C140 10 260 95 420 40 C560 -5 680 65 800 30 L800 70 C670 105 560 40 420 85 C260 135 140 50 0 95 Z" fill="#6ef2d0" />
          <path d="M0 80 C160 40 300 115 460 62 C600 20 700 88 800 58 L800 90 C690 120 590 62 460 98 C300 150 160 78 0 116 Z" fill="#b98cff" />
        </g>
      )}

      {/* Clouds */}
      <g className="cloud-drift" fill="#ffffff" opacity={isMythic ? 0.18 : 0.7}>
        <g transform="translate(95 56)">
          <ellipse cx="0" cy="8" rx="36" ry="12" />
          <circle cx="-12" cy="2" r="14" />
          <circle cx="10" cy="-3" r="18" />
          <circle cx="26" cy="5" r="12" />
        </g>
        <g transform="translate(520 38)">
          <ellipse cx="0" cy="8" rx="42" ry="13" />
          <circle cx="-16" cy="0" r="15" />
          <circle cx="8" cy="-5" r="20" />
          <circle cx="30" cy="5" r="12" />
        </g>
      </g>
      <g className="cloud-drift-slow" fill="#ffffff" opacity={isMythic ? 0.14 : 0.55}>
        <g transform="translate(310 92)">
          <ellipse cx="0" cy="6" rx="30" ry="9" />
          <circle cx="-8" cy="0" r="11" />
          <circle cx="10" cy="-2" r="13" />
        </g>
      </g>

      {/* Distant mountains or floating isles */}
      {isMythic ? (
        <g className="hover-crystal">
          <g transform="translate(110 135)" opacity="0.75">
            <ellipse cx="0" cy="0" rx="46" ry="10" fill="#4c5588" />
            <path d="M-36 2 L-18 34 L4 44 L22 28 L34 2 Z" fill="#2d335d" />
            <polygon points="0,-46 10,-12 0,0 -10,-12" fill="#8c7be8" opacity="0.8" />
            <path d="M-18 0 V-26 L-10 -38 L-2 -26 V0" fill="#d8d0ff" opacity="0.65" />
          </g>
          <g transform="translate(720 128)" opacity="0.7">
            <ellipse cx="0" cy="0" rx="42" ry="9" fill="#4c5588" />
            <path d="M-30 2 L-12 30 L8 38 L28 2 Z" fill="#2d335d" />
            <polygon points="-8,-42 4,-10 -8,0 -18,-10" fill="#b595ff" opacity="0.8" />
          </g>
        </g>
      ) : (
        <path
          d="M0 170 L70 118 L135 152 L210 96 L295 156 L370 112 L455 160 L545 104 L630 150 L710 108 L800 158 L800 220 L0 220 Z"
          fill={farHill}
          opacity="0.55"
        />
      )}

      {/* Rolling hills */}
      <path
        d="M0 192 C120 142 230 155 340 176 C470 198 560 138 690 154 C745 160 775 172 800 178 L800 310 L0 310 Z"
        fill={midHill}
      />

      {/* Harbor bay / river */}
      <path
        d="M590 186 C650 186 740 182 800 190 L800 310 L520 310 C548 268 566 220 590 186 Z"
        fill={waterFill}
      />
      <path
        d="M355 186 C342 206 310 222 266 244 C225 265 198 290 186 310 L254 310 C268 288 302 266 340 248 C382 226 392 206 384 186 Z"
        fill={waterFill}
      />
      <path
        d="M362 198 C348 214 320 228 286 246"
        fill="none"
        stroke="#bfe4f5"
        strokeWidth="3"
        strokeLinecap="round"
        opacity="0.55"
      />
      <path
        d="M650 236 H706 M628 256 H688 M690 218 H750"
        stroke="#bfe4f5"
        strokeWidth="2.5"
        strokeLinecap="round"
        opacity="0.45"
      />

      {/* Foreground meadows */}
      <path
        d="M0 214 C110 196 210 208 300 232 C380 252 470 236 560 244 C630 252 680 282 720 310 L0 310 Z"
        fill={nearGround}
      />
      {/* Stone road leading to castle */}
      <path
        d="M392 218 C380 242 348 272 318 310 L352 310 C378 276 404 248 410 218 Z"
        fill={isMythic ? '#5c5888' : '#c9b38a'}
        opacity="0.9"
      />

      {/* Bridge over river */}
      <g>
        <path d="M246 246 Q284 226 324 242 L326 251 Q284 236 244 255 Z" fill="#c7b395" stroke="#7d6848" strokeWidth="1.5" />
        <path d="M252 248 Q262 238 272 245 M282 242 Q292 234 304 241" fill="none" stroke="#7d6848" strokeWidth="2" />
      </g>

      {/* Trees (simple geometric conifers & rounded trees) */}
      {[
        [36, 192, 1], [66, 182, 0.85], [128, 176, 0.8], [156, 186, 1], [492, 174, 0.85],
        [520, 168, 0.7], [458, 204, 1], [735, 182, 0.85], [768, 192, 1],
      ].map(([x, y, s], i) =>
        isMythic ? (
          <g key={`tr-${i}`} transform={`translate(${x} ${y}) scale(${s})`}>
            <path d="M0 -34 L14 -6 L-14 -6 Z" fill="#2e8b87" />
            <path d="M0 -26 L11 -2 L-11 -2 Z" fill="#3fb0a0" opacity="0.7" />
            <rect x="-2" y="-2" width="4" height="10" fill="#4d3b6e" />
          </g>
        ) : (
          <g key={`tr-${i}`} transform={`translate(${x} ${y}) scale(${s})`}>
            <path d="M0 -36 L15 -10 L-15 -10 Z" fill={isEmpire ? '#355636' : '#2f6338'} />
            <path d="M0 -25 L18 2 L-18 2 Z" fill={isEmpire ? '#3f683e' : '#38753f'} />
            <rect x="-2.5" y="0" width="5" height="10" fill="#5b4028" />
          </g>
        )
      )}

      {/* Windmills on the ridge (more farms = more turning sails) */}
      {Array.from({ length: Math.min(3, Math.floor((countOf(state, 'farm') || 0) / 6) + (countOf(state, 'farm') > 0 ? 1 : 0)) }).map((_, i) => {
        const pos = [[102, 158], [44, 166], [158, 152]][i];
        return (
          <g key={`wm-${i}`} transform={`translate(${pos[0]} ${pos[1]})`}>
            <polygon points="-7,26 -4,4 4,4 7,26" fill="#f3e6c8" stroke="#7d643d" strokeWidth="1.2" />
            <polygon points="-5,4 0,-2 5,4" fill="#8b5a2e" />
            <g transform="translate(0 7)">
              <g className="windmill-blades">
                <line x1="0" y1="-15" x2="0" y2="15" stroke="#6b4c26" strokeWidth="2" />
                <line x1="-15" y1="0" x2="15" y2="0" stroke="#6b4c26" strokeWidth="2" />
                <rect x="-3" y="-15" width="5" height="12" fill="#fff7e2" opacity="0.9" />
                <rect x="-3" y="3" width="5" height="12" fill="#fff7e2" opacity="0.9" />
                <rect x="-15" y="-3" width="12" height="5" fill="#fff7e2" opacity="0.9" />
                <rect x="3" y="-3" width="12" height="5" fill="#fff7e2" opacity="0.9" />
                <circle cx="0" cy="0" r="2.5" fill="#6b4c26" />
              </g>
            </g>
          </g>
        );
      })}

      {/* HARVEST: Wheat farms */}
      {Array.from({ length: Math.min(8, countOf(state, 'farm')) }).map((_, i) => {
        const spots = [
          [26, 236], [88, 246], [142, 232], [54, 268], [120, 272], [184, 212], [208, 198], [12, 202],
        ];
        const [x, y] = spots[i];
        return (
          <g key={`farm-${i}`} transform={`translate(${x} ${y})`}>
            <path d="M0 14 L34 10 L40 26 L4 30 Z" fill="#d9ae3f" stroke="#a97c1e" strokeWidth="1" />
            <path d="M7 16 L11 27 M14 15 L18 26 M21 14 L25 25 M28 13 L32 24" stroke="#f6d878" strokeWidth="1.6" />
            <rect x="4" y="0" width="16" height="12" fill="#a84032" stroke="#6e241c" strokeWidth="1" />
            <polygon points="1,1 12,-7 23,1" fill="#6e241c" />
            <rect x="9" y="5" width="5" height="7" fill="#3e1d16" />
          </g>
        );
      })}

      {/* HARVEST: Granaries (tall silos) */}
      {Array.from({ length: Math.min(5, countOf(state, 'granary')) }).map((_, i) => {
        const spots = [
          [156, 198], [18, 218], [96, 206], [182, 258], [140, 252],
        ];
        const [x, y] = spots[i];
        return (
          <g key={`gran-${i}`} transform={`translate(${x} ${y})`}>
            <path d="M0 26 V8 C0 -2 22 -2 22 8 V26 Z" fill="#d9b36c" stroke="#8b6730" strokeWidth="1.4" />
            <path d="M0 13 H22 M0 20 H22" stroke="#a8823e" strokeWidth="1.2" />
            <path d="M-2 8 L11 -3 L24 8 Z" fill="#8b5230" />
          </g>
        );
      })}

      {/* HARVEST: Imperial Grain Fleet ships on the harbor */}
      {Array.from({ length: Math.min(6, countOf(state, 'fleet')) }).map((_, i) => {
        const spots = [
          [640, 224], [712, 244], [668, 272], [748, 210], [610, 278], [575, 238],
        ];
        const [x, y] = spots[i];
        return (
          <g key={`ship-${i}`} transform={`translate(${x} ${y})`}>
          <g className="ship-bob">
            <path d="M-20 0 L-13 10 H12 L20 0 Z" fill="#6e4228" stroke="#3d2314" strokeWidth="1.4" />
            <line x1="-2" y1="0" x2="-2" y2="-28" stroke="#4b2f1c" strokeWidth="2" />
            <path d="M-1 -26 C12 -22 14 -8 0 -4 Z" fill="#fff5dc" stroke="#b99b6b" strokeWidth="1" />
            <path d="M-4 -23 C-15 -19 -15 -8 -4 -5 Z" fill="#e8d5ac" stroke="#b99b6b" strokeWidth="1" />
            <polygon points="-2,-30 8,-26 -2,-23" fill="#b32432" />
          </g>
          </g>
        );
      })}

      {/* CRAFT: Tinker's Forges */}
      {Array.from({ length: Math.min(6, countOf(state, 'forge')) }).map((_, i) => {
        const spots = [
          [446, 224], [478, 234], [432, 252], [494, 258], [415, 206], [500, 202],
        ];
        const [x, y] = spots[i];
        return (
          <g key={`forge-${i}`} transform={`translate(${x} ${y})`}>
            <rect x="0" y="8" width="28" height="18" fill="#9c8c78" stroke="#594e40" strokeWidth="1.2" />
            <polygon points="-3,9 14,-4 31,9" fill="#5d4636" />
            <rect x="20" y="-10" width="6" height="14" fill="#736253" stroke="#44392e" strokeWidth="1" />
            <rect x="6" y="15" width="7" height="7" fill="#ff9c3b" />
            <rect x="16" y="17" width="6" height="9" fill="#3d3024" />
            <g className="smoke-puff">
              <circle cx="23" cy="-14" r="5" fill="#efe9df" />
            </g>
            <g className="smoke-puff smoke-delay-1">
              <circle cx="24" cy="-16" r="4.5" fill="#efe9df" />
            </g>
          </g>
        );
      })}

      {/* CRAFT: Imperial Foundries */}
      {Array.from({ length: Math.min(5, countOf(state, 'foundry')) }).map((_, i) => {
        const spots = [
          [468, 184], [500, 172], [64, 178], [118, 170], [532, 192],
        ];
        const [x, y] = spots[i];
        return (
          <g key={`found-${i}`} transform={`translate(${x} ${y})`}>
            <path d="M0 26 V12 L12 6 V12 L24 6 V12 L36 6 V26 Z" fill="#8b4234" stroke="#4f231b" strokeWidth="1.2" />
            <rect x="27" y="-12" width="7" height="20" fill="#6b3026" />
            <rect x="33" y="-18" width="6" height="26" fill="#78372b" />
            <rect x="5" y="17" width="6" height="6" fill="#ffae42" />
            <rect x="15" y="17" width="6" height="6" fill="#ffae42" />
            <g className="smoke-puff">
              <circle cx="36" cy="-22" r="6" fill="#d8cfc2" />
            </g>
            <g className="smoke-puff smoke-delay-2">
              <circle cx="30" cy="-16" r="5" fill="#d8cfc2" />
            </g>
          </g>
        );
      })}

      {/* CRAFT: Phoenix Crucibles */}
      {Array.from({ length: Math.min(4, countOf(state, 'crucible')) }).map((_, i) => {
        const spots = [
          [232, 176], [572, 168], [202, 188], [612, 176],
        ];
        const [x, y] = spots[i];
        return (
          <g key={`cruc-${i}`} transform={`translate(${x} ${y})`}>
            <ellipse cx="14" cy="4" rx="24" ry="16" fill={`url(#glow-${uid})`} />
            <path d="M2 16 H26 L22 30 H6 Z" fill="#2c2740" stroke="#e5b945" strokeWidth="1.5" />
            <path d="M14 14 C6 11 8 1 12 -4 C12 3 15 2 16 -3 C18 -9 23 -8 22 -13 C28 -3 25 12 14 14 Z" fill="#ff9c2e" />
            <path d="M14 12 C10 10 12 4 14 2 C15 5 18 4 18 1 C20 6 19 11 14 12 Z" fill="#ffe66d" />
          </g>
        );
      })}

      {/* COMMERCE: Tollbridge Markets */}
      {Array.from({ length: Math.min(6, countOf(state, 'market')) }).map((_, i) => {
        const spots = [
          [358, 262], [396, 272], [326, 278], [428, 278], [372, 236], [228, 256],
        ];
        const [x, y] = spots[i];
        const awning = i % 2 === 0 ? '#c4353f' : '#2a7b73';
        return (
          <g key={`mkt-${i}`} transform={`translate(${x} ${y})`}>
            <rect x="0" y="10" width="26" height="14" fill="#d5b98c" stroke="#7b5f3b" strokeWidth="1" />
            <path d="M-3 10 L2 0 H24 L29 10 Z" fill={awning} stroke="#5d2326" strokeWidth="1" />
            <path d="M7 0 L5 10 M14 0 V10 M21 0 L23 10" stroke="#fff4e0" strokeWidth="2.4" />
            <rect x="4" y="16" width="6" height="5" fill="#8a5a2b" />
            <circle cx="19" cy="19" r="3" fill="#d9a62e" />
          </g>
        );
      })}

      {/* COMMERCE: Sovereign Mints */}
      {Array.from({ length: Math.min(4, countOf(state, 'mint')) }).map((_, i) => {
        const spots = [
          [536, 232], [574, 240], [512, 268], [562, 278],
        ];
        const [x, y] = spots[i];
        return (
          <g key={`mint-${i}`} transform={`translate(${x} ${y})`}>
            <path d="M4 12 C4 0 30 0 30 12 Z" fill={`url(#gold-${uid})`} stroke="#8b6214" strokeWidth="1.2" />
            <rect x="0" y="12" width="34" height="20" fill="#f4ead2" stroke="#a38e62" strokeWidth="1" />
            <path d="M-2 12 H36" stroke="#c59b36" strokeWidth="3" />
            <path d="M8 15 V30 M17 15 V30 M26 15 V30" stroke="#b6a27a" strokeWidth="3" />
            <circle cx="17" cy="6" r="3" fill="#fff3b0" />
          </g>
        );
      })}

      {/* COMMERCE: Spiceway Exchanges */}
      {Array.from({ length: Math.min(5, countOf(state, 'exchange')) }).map((_, i) => {
        const spots = [
          [528, 214], [570, 198], [624, 212], [684, 202], [480, 198],
        ];
        const [x, y] = spots[i];
        return (
          <g key={`exch-${i}`} transform={`translate(${x} ${y})`}>
            <rect x="2" y="16" width="34" height="18" fill="#efe4ff" stroke="#6d4fc4" strokeWidth="1.2" />
            <path d="M5 16 C2 4 16 2 19 -6 C22 2 36 4 33 16 Z" fill="#36a79c" stroke="#1f6b64" strokeWidth="1.2" />
            <circle cx="19" cy="-8" r="2" fill="#f4cf5d" />
            <path d="M36 -10 V34 M33 -10 L36 -18 L39 -10" stroke="#f4cf5d" strokeWidth="2" fill="#f4cf5d" />
            <path d="M10 34 V24 A4 4 0 0 1 18 24 V34" fill="#6d4fc4" opacity="0.6" />
          </g>
        );
      })}

      {/* ARCANA: Crown Scriptoria */}
      {Array.from({ length: Math.min(4, countOf(state, 'scriptorium')) }).map((_, i) => {
        const spots = [
          [212, 206], [252, 198], [186, 188], [278, 212],
        ];
        const [x, y] = spots[i];
        return (
          <g key={`scrip-${i}`} transform={`translate(${x} ${y})`}>
            <path d="M0 28 V12 L18 -2 L36 12 V28 Z" fill="#efe7d5" stroke="#7d6f56" strokeWidth="1.2" />
            <path d="M-3 12 L18 -5 L39 12 Z" fill="#3b66a5" />
            <circle cx="18" cy="11" r="4.5" fill="#79b4f2" stroke="#7d6f56" strokeWidth="1" />
            <path d="M12 28 V20 A6 6 0 0 1 24 20 V28" fill="#5b4632" />
            <path d="M18 -5 V-13 L25 -11 L18 -8" fill="#d9a62e" stroke="#d9a62e" strokeWidth="1" />
          </g>
        );
      })}

      {/* ARCANA: Astral Observatories */}
      {Array.from({ length: Math.min(4, countOf(state, 'observatory')) }).map((_, i) => {
        const spots = [
          [276, 166], [518, 148], [176, 168], [560, 156],
        ];
        const [x, y] = spots[i];
        return (
          <g key={`obs-${i}`} transform={`translate(${x} ${y})`}>
            <rect x="4" y="10" width="22" height="24" fill="#dcd2ea" stroke="#66577f" strokeWidth="1.2" />
            <path d="M3 11 C3 -6 27 -6 27 11 Z" fill="#d1a246" stroke="#7d5d1b" strokeWidth="1.2" />
            <rect x="16" y="-9" width="5" height="18" rx="1" transform="rotate(40 18 0)" fill="#49396b" stroke="#d1a246" strokeWidth="1.5" />
            <rect x="12" y="20" width="6" height="14" fill="#66577f" />
          </g>
        );
      })}

      {/* ARCANA: Starfall Sanctums */}
      {Array.from({ length: Math.min(6, countOf(state, 'sanctum')) }).map((_, i) => {
        const spots = [
          [224, 242], [262, 264], [192, 274], [282, 230], [154, 222], [606, 240],
        ];
        const [x, y] = spots[i];
        return (
          <g key={`sanct-${i}`} transform={`translate(${x} ${y})`}>
          <g className="hover-crystal">
            <ellipse cx="14" cy="28" rx="16" ry="4" fill="#b78cff" opacity="0.35" />
            <ellipse cx="14" cy="14" rx="24" ry="7" fill="none" stroke="#caa6ff" strokeWidth="1.6" strokeDasharray="4 3" />
            <polygon points="14,-14 26,10 14,26 2,10" fill="#8b5cf6" stroke="#e9d5ff" strokeWidth="1.4" />
            <polygon points="14,-14 26,10 14,26" fill="#b79cff" opacity="0.6" />
          </g>
          </g>
        );
      })}

      {/* THE ROYAL CASTLE — four distinct era designs */}
      {state.era === 1 && (
        <g transform="translate(334 140)">
          {/* Palisade */}
          {[-46, -36, -26, -16, -6, 4, 54, 64].map((px) => (
            <path key={px} d={`M${px} 76 V46 L${px + 5} 40 L${px + 10} 46 V76 Z`} fill="#8a613b" stroke="#593c20" strokeWidth="1.2" />
          ))}
          {/* Watchtower */}
          <rect x="-24" y="22" width="32" height="56" fill="#a3764b" stroke="#5c3e22" strokeWidth="1.6" />
          <polygon points="-30,24 -8,2 14,24" fill="#c49a52" stroke="#6d4c22" strokeWidth="1.6" />
          {/* Timber great hall */}
          <rect x="8" y="44" width="52" height="34" fill="#b58653" stroke="#5c3e22" strokeWidth="1.6" />
          <polygon points="2,46 34,20 66,46" fill="#d2a959" stroke="#6d4c22" strokeWidth="1.8" />
          <rect x="28" y="58" width="12" height="20" fill="#4a2f18" />
          <rect x="15" y="52" width="8" height="7" fill="#ffe18a" />
          <path d="M-8 2 V-14 L6 -10 L-8 -6" fill="#b32432" stroke="#6d171f" strokeWidth="1" />
          <line x1="-8" y1="2" x2="-8" y2="-14" stroke="#4a2f18" strokeWidth="2" />
        </g>
      )}

      {state.era === 2 && (
        <g transform="translate(320 118)">
          {/* Curtain wall */}
          <path d="M-20 96 V58 H92 V96 Z" fill={wallStone} stroke="#7d6e58" strokeWidth="1.6" />
          {[-20, -6, 8, 56, 70, 84].map((x) => (
            <rect key={x} x={x} y="52" width="10" height="8" fill={wallStone} stroke="#7d6e58" strokeWidth="1.2" />
          ))}
          {/* Four towers */}
          {[
            [-26, 34, 32, 66],
            [72, 34, 32, 66],
            [-2, 18, 32, 80],
            [48, 18, 32, 80],
          ].map(([tx, ty, tw, th], idx) => (
            <g key={`tw-${idx}`}>
              <rect x={tx} y={ty} width={tw} height={th} fill={wallStone} stroke="#7d6e58" strokeWidth="1.5" />
              <rect x={tx + tw - 8} y={ty} width="8" height={th} fill={wallShadow} opacity="0.6" />
              <polygon points={`${tx - 5},${ty + 2} ${tx + tw / 2},${ty - 30} ${tx + tw + 5},${ty + 2}`} fill={roofMain} stroke={roofDark} strokeWidth="1.6" />
              <path d={`M${tx + tw / 2} ${ty - 30} V${ty - 42} L${tx + tw / 2 + 12} ${ty - 38} L${tx + tw / 2} ${ty - 34}`} fill="#c02636" stroke="#7d1520" strokeWidth="1" />
              <rect x={tx + tw / 2 - 3} y={ty + 12} width="6" height="12" rx="3" fill="#4b4236" />
            </g>
          ))}
          {/* Keep */}
          <rect x="16" y="40" width="46" height="56" fill="#ebe2d0" stroke="#7d6e58" strokeWidth="1.5" />
          <polygon points="10,42 39,8 68,42" fill={roofMain} stroke={roofDark} strokeWidth="1.8" />
          {/* Royal banner */}
          <path d="M31 48 H47 V74 L39 68 L31 74 Z" fill="#b32432" stroke="#f2c14e" strokeWidth="1.2" />
          <path d="M27 96 V76 A12 12 0 0 1 51 76 V96 Z" fill="#3c2b1c" />
        </g>
      )}

      {state.era === 3 && (
        <g transform="translate(306 96)">
          {/* Imperial outer wall */}
          <path d="M-28 120 V78 H140 V120 Z" fill={wallStone} stroke="#a88d5e" strokeWidth="1.6" />
          {Array.from({ length: 12 }).map((_, k) => (
            <rect key={k} x={-26 + k * 14} y="70" width="9" height="9" fill={wallStone} stroke="#a88d5e" strokeWidth="1" />
          ))}
          {/* Side citadel towers */}
          {[
            [-34, 36, 30, 86],
            [114, 36, 30, 86],
            [6, 14, 28, 108],
            [76, 14, 28, 108],
          ].map(([tx, ty, tw, th], idx) => (
            <g key={`itw-${idx}`}>
              <rect x={tx} y={ty} width={tw} height={th} fill={wallStone} stroke="#a88d5e" strokeWidth="1.5" />
              <polygon points={`${tx - 5},${ty + 2} ${tx + tw / 2},${ty - 34} ${tx + tw + 5},${ty + 2}`} fill={roofMain} stroke={roofDark} strokeWidth="1.6" />
              <circle cx={tx + tw / 2} cy={ty - 36} r="3.5" fill="#f4cf5d" />
              <path d={`M${tx + tw / 2 - 4} ${ty + 20} H${tx + tw / 2 + 4} V${ty + 44} L${tx + tw / 2} ${ty + 39} L${tx + tw / 2 - 4} ${ty + 44} Z`} fill="#b32432" />
              <rect x={tx + tw / 2 - 3} y={ty + 6} width="6" height="10" rx="2" fill="#4b3427" />
            </g>
          ))}
          {/* Grand central hall with golden dome */}
          <rect x="26" y="52" width="58" height="70" fill="#fbf3e3" stroke="#b89b65" strokeWidth="1.6" />
          <path d="M22 52 C22 12 88 12 88 52 Z" fill={`url(#gold-${uid})`} stroke="#8b6214" strokeWidth="1.6" />
          <circle cx="55" cy="14" r="4" fill="#fbe38a" stroke="#8b6214" />
          <path d="M39 122 V88 A16 16 0 0 1 71 88 V122 Z" fill="#4b2e1d" stroke="#d9a62e" strokeWidth="2" />
          <path d="M30 60 H80" stroke="#d9a62e" strokeWidth="3" />
        </g>
      )}

      {state.era === 4 && (
        <g transform="translate(300 78)">
        <g className="hover-crystal">
          {/* Orbital halo rings */}
          <g className="seal-spin">
            <circle cx="56" cy="68" r="112" fill="none" stroke="#f4cf5d" strokeWidth="2" strokeDasharray="8 14" opacity="0.55" />
          </g>
          <g className="seal-spin-rev">
            <circle cx="56" cy="68" r="98" fill="none" stroke="#caa6ff" strokeWidth="1.5" strokeDasharray="3 10" opacity="0.6" />
          </g>
          {/* Floating island base */}
          <path d="M-26 128 L86 128 L68 156 L50 174 L26 168 L-8 150 Z" fill="#3b3563" stroke="#8b5cf6" strokeWidth="1.5" />
          <polygon points="50,174 40,148 60,146" fill="#b78cff" />
          {/* Crystal pylons */}
          <polygon points="-28,132 -36,94 -20,132" fill="#caa6ff" />
          <polygon points="90,132 102,90 106,132" fill="#caa6ff" />
          {/* Towers */}
          {[
            [-16, 48, 24, 84],
            [104, 48, 24, 84],
            [12, 22, 26, 108],
            [76, 22, 26, 108],
          ].map(([tx, ty, tw, th], idx) => (
            <g key={`mtw-${idx}`}>
              <rect x={tx} y={ty} width={tw} height={th} fill="#f7f2ff" stroke="#8b76c4" strokeWidth="1.4" />
              <path d={`M${tx - 3} ${ty + 2} L${tx + tw / 2} ${ty - 40} L${tx + tw + 3} ${ty + 2} Z`} fill="#e5b945" stroke="#9c6f15" strokeWidth="1.4" />
              <circle cx={tx + tw / 2} cy={ty - 42} r="3" fill="#f7e29b" />
              <rect x={tx + tw / 2 - 2.5} y={ty + 12} width="5" height="14" fill="#7c5cd6" />
            </g>
          ))}
          <rect x="24" y="66" width="64" height="62" fill="#ffffff" stroke="#8b76c4" strokeWidth="1.5" />
          <path d="M20 66 C20 24 92 24 92 66 Z" fill={`url(#gold-${uid})`} stroke="#9c6f15" strokeWidth="1.6" />
          <path d="M56 16 L58 23 L65 25 L58 27 L56 34 L54 27 L47 25 L54 23 Z" fill="#fff6cc" />
          <path d="M40 128 V96 A16 16 0 0 1 72 96 V128 Z" fill="#5b3fa8" stroke="#e5b945" strokeWidth="2.5" />
        </g>
        </g>
      )}

      {/* Warm festival lantern atmosphere */}
      {(decreeId === 'lantern_feast' || decreeId === 'eternal_jubilee') &&
        lanterns.map(([lx, ly], i) => (
          <g key={`lnt-${i}`} transform={`translate(${lx} ${ly})`}>
            <g
              className="lantern-rise"
              style={{ animationDelay: `${i * 0.9}s`, ['--sway' as string]: `${i % 2 === 0 ? 24 : -24}px` }}
            >
              <circle cx="0" cy="0" r="18" fill={`url(#glow-${uid})`} />
              <path d="M-6 -8 H6 L8 2 L4 8 H-4 L-8 2 Z" fill="#ffbe3d" stroke="#c26d14" strokeWidth="1.2" />
              <rect x="-4" y="-10" width="8" height="2.5" fill="#6b3410" />
              <rect x="-3" y="8" width="6" height="2.5" fill="#6b3410" />
            </g>
          </g>
        ))}

      {/* Subtle golden motes for tithe / scholar decrees */}
      {(decreeId === 'golden_tithe' || decreeId === 'scholar_patronage' || decreeId === 'coinage_reform') &&
        starCoords.slice(0, 8).map(([sx, sy], i) => (
          <circle
            key={`mote-${i}`}
            cx={sx + 90}
            cy={sy + 120}
            r="3"
            fill={decreeId === 'scholar_patronage' ? '#c8a8ff' : '#ffe082'}
            className="twinkle"
            style={{ animationDelay: `${i * 0.45}s` }}
          />
        ))}
    </svg>
  );
}
