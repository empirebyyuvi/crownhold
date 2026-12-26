import { useEffect, useId, useRef, useState } from 'react';
import { useGame } from '../state/GameContext';
import { formatNum, formatPct } from '../engine/format';

interface FloatItem {
  id: number;
  x: number;
  y: number;
  text: string;
  sub?: string;
  isCrit: boolean;
}

export function RoyalSeal() {
  const { performClick, mods, state } = useGame();
  const uid = useId().replace(/:/g, '');
  const [floats, setFloats] = useState<FloatItem[]>([]);
  const idRef = useRef(1);
  const timersRef = useRef<number[]>([]);
  const pressTimeoutRef = useRef<number | null>(null);
  const [pulse, setPulse] = useState(false);

  const spawnFloats = (gained: number, isCrit: boolean) => {
    const id = idRef.current++;
    const item: FloatItem = {
      id,
      x: 50 + (Math.random() * 32 - 16), // percent within container
      y: 38 + (Math.random() * 16 - 8),
      text: `+${formatNum(gained)}`,
      sub: isCrit ? `ROYAL WINDFALL ×${Math.round(mods.critMult)}` : undefined,
      isCrit,
    };
    setFloats((prev) => [...prev.slice(-25), item]);
    const t = window.setTimeout(() => {
      setFloats((prev) => prev.filter((f) => f.id !== id));
    }, 1200);
    timersRef.current.push(t);
  };

  useEffect(() => {
    const onKbClick = (e: Event) => {
      const detail = (e as CustomEvent<{ gained: number; isCrit: boolean }>).detail;
      if (!detail) return;
      spawnFloats(detail.gained, detail.isCrit);
      setPulse(true);
      if (pressTimeoutRef.current) window.clearTimeout(pressTimeoutRef.current);
      pressTimeoutRef.current = window.setTimeout(() => setPulse(false), 110);
    };
    window.addEventListener('crownhold:keyboard-click', onKbClick);
    return () => {
      window.removeEventListener('crownhold:keyboard-click', onKbClick);
      timersRef.current.forEach((t) => window.clearTimeout(t));
      if (pressTimeoutRef.current) window.clearTimeout(pressTimeoutRef.current);
    };
  }, []);

  const handleClick = () => {
    const r = performClick();
    spawnFloats(r.gained, r.isCrit);
    setPulse(true);
    if (pressTimeoutRef.current) window.clearTimeout(pressTimeoutRef.current);
    pressTimeoutRef.current = window.setTimeout(() => setPulse(false), 110);
  };

  const accent = getEraAccent(state.era);

  return (
    <div className="relative flex flex-col items-center pt-1 pb-1">
      {/* Floating numbers overlay */}
      <div className="pointer-events-none absolute inset-0 overflow-visible" aria-hidden="true">
        {floats.map((f) => (
          <div
            key={f.id}
            className={`float-text flex flex-col items-center ${
              f.isCrit ? 'text-[#fff2a8]' : 'text-[#ffe28a]'
            }`}
            style={{
              left: `${f.x}%`,
              top: `${f.y}%`,
              fontSize: f.isCrit ? '2rem' : '1.45rem',
              textShadow: f.isCrit
                ? '0 2px 0 #7a2d00, 0 4px 14px rgba(255, 140, 0, 0.85)'
                : '0 2px 0 #4b2604, 0 3px 8px rgba(0, 0, 0, 0.35)',
            }}
          >
            {f.sub && (
              <span className="font-royal text-[11px] tracking-widest text-white drop-shadow">
                {f.sub}
              </span>
            )}
            {f.text}
          </div>
        ))}
      </div>

      <button
        type="button"
        onClick={handleClick}
        aria-label="Collect royal tribute (keyboard shortcut: C)"
        title="Click to collect coins by royal decree — or press C"
        className={`group relative flex h-40 w-40 items-center justify-center rounded-full transition-transform duration-100 select-none sm:h-48 sm:w-48 ${
          pulse ? 'scale-95' : 'scale-100 hover:scale-[1.03] active:scale-95'
        }`}
        style={{ WebkitTapHighlightColor: 'transparent' }}
      >
        <svg viewBox="0 0 240 240" className="h-full w-full overflow-visible" aria-hidden="true">
          <defs>
            <linearGradient id={`sealGold-${uid}`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#fff0ad" />
              <stop offset="35%" stopColor="#e3b341" />
              <stop offset="70%" stopColor="#b9841d" />
              <stop offset="100%" stopColor="#f3cf62" />
            </linearGradient>
            <radialGradient id={`wax-${uid}`} cx="0.38" cy="0.32" r="0.75">
              <stop offset="0%" stopColor="#c53645" />
              <stop offset="70%" stopColor="#8e1d2b" />
              <stop offset="100%" stopColor="#5e101c" />
            </radialGradient>
            <path
              id={`sealPath-${uid}`}
              d="M120,120 m-88,0 a88,88 0 1,1 176,0 a88,88 0 1,1 -176,0"
            />
          </defs>

          {/* Drop shadow disc */}
          <circle cx="120" cy="125" r="112" fill="rgba(20, 12, 4, 0.3)" />

          {/* Scalloped outer gold seal */}
          {Array.from({ length: 36 }).map((_, i) => {
            const ang = (i / 36) * Math.PI * 2;
            return (
              <circle
                key={i}
                cx={120 + Math.cos(ang) * 107}
                cy={120 + Math.sin(ang) * 107}
                r="10"
                fill={`url(#sealGold-${uid})`}
              />
            );
          })}
          <circle cx="120" cy="120" r="112" fill={`url(#sealGold-${uid})`} stroke="#7a4f09" strokeWidth="2" />
          <circle cx="120" cy="120" r="102" fill="#6e141f" stroke="#f9dc82" strokeWidth="2" />

          {/* Rotating engraved ring text */}
          <g className="seal-spin">
            <circle cx="120" cy="120" r="96" fill={`url(#sealGold-${uid})`} />
            <circle cx="120" cy="120" r="74" fill={`url(#wax-${uid})`} stroke="#5c0d18" strokeWidth="2" />
            <text
              fontSize="10.5"
              fontWeight="700"
              letterSpacing="2.5"
              fill="#5e3a06"
              className="font-royal"
            >
              <textPath href={`#sealPath-${uid}`} startOffset="0%" textLength="540" lengthAdjust="spacing">
                CROWNHOLD • BY ROYAL DECREE • CROWNHOLD • BY ROYAL DECREE •
              </textPath>
            </text>
          </g>

          {/* Beaded inner ring */}
          <circle
            cx="120"
            cy="120"
            r="68"
            fill="none"
            stroke="#f3cf62"
            strokeWidth="3"
            strokeDasharray="1.5 6"
            strokeLinecap="round"
          />

          {/* Embossed crown emblem */}
          <g transform="translate(120 118)">
            <path
              d="M-36 22 L-42 -20 L-19 -4 L0 -30 L19 -4 L42 -20 L36 22 Z"
              fill="#4c0b13"
              transform="translate(0 3)"
            />
            <path
              d="M-36 22 L-42 -20 L-19 -4 L0 -30 L19 -4 L42 -20 L36 22 Z"
              fill={`url(#sealGold-${uid})`}
              stroke="#5c3a05"
              strokeWidth="2.4"
              strokeLinejoin="round"
            />
            <rect x="-37" y="24" width="74" height="9" rx="3" fill={`url(#sealGold-${uid})`} stroke="#5c3a05" strokeWidth="2" />
            <circle cx="0" cy="9" r="6" fill={accent} stroke="#5c3a05" strokeWidth="1.5" />
            <circle cx="-42" cy="-23" r="4.5" fill={`url(#sealGold-${uid})`} stroke="#5c3a05" strokeWidth="1.5" />
            <circle cx="0" cy="-33" r="5" fill={`url(#sealGold-${uid})`} stroke="#5c3a05" strokeWidth="1.5" />
            <circle cx="42" cy="-23" r="4.5" fill={`url(#sealGold-${uid})`} stroke="#5c3a05" strokeWidth="1.5" />
          </g>
        </svg>
      </button>

      <div className="mt-2 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-center">
        <span className="chip chip-gold text-xs sm:text-sm">
          Per click: +{formatNum(mods.clickValue)}
        </span>
        <span className="chip chip-neutral text-xs">
          Crit {formatPct(mods.critChance)} · ×{Math.round(mods.critMult)}
        </span>
      </div>
      <p className="mt-2 text-center text-[11px] text-muted-c">
        Click the seal — or press <kbd className="rounded border px-1.5 py-0.5 font-mono text-[10px]" style={{ borderColor: 'var(--border-strong)', background: 'var(--surface-2)' }}>C</kbd> anywhere
      </p>
    </div>
  );
}

function getEraAccent(era: number): string {
  return era === 1 ? '#5d8f4c' : era === 2 ? '#2d5aa6' : era === 3 ? '#d9a62e' : '#b58cff';
}
