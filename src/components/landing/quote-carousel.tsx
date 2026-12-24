'use client';

import { useEffect, useState } from 'react';
import type { LucideIcon } from 'lucide-react';
import { ChevronLeft, ChevronRight, Orbit } from 'lucide-react';

export interface Quote {
  icon: LucideIcon;
  title: string;
  text: string;
}

function Motif({ index }: { index: number }) {
  const v = index % 4;

  if (v === 0) {
    // Streak / Аккреционный диск
    return (
      <svg viewBox="0 0 220 220" className="h-full w-full" fill="none">
        <circle cx="110" cy="110" r="96" stroke="rgba(255,255,255,0.06)" />
        <g>
          <animateTransform attributeName="transform" type="rotate" from="0 110 110" to="360 110 110" dur="16s" repeatCount="indefinite" />
          <ellipse cx="110" cy="110" rx="78" ry="26" stroke="#fbbf24" strokeOpacity="0.55" strokeWidth="1.4" transform="rotate(-18 110 110)" />
          <circle cx="188" cy="110" r="3.5" fill="#fde68a" />
        </g>
        <g>
          <animateTransform attributeName="transform" type="rotate" from="360 110 110" to="0 110 110" dur="24s" repeatCount="indefinite" />
          <ellipse cx="110" cy="110" rx="54" ry="18" stroke="#fb923c" strokeOpacity="0.5" strokeWidth="1.2" transform="rotate(26 110 110)" />
          <circle cx="164" cy="110" r="2.6" fill="#fb923c" />
        </g>
        <circle cx="110" cy="110" r="16" fill="#000" stroke="#fde68a" strokeOpacity="0.5" />
        <circle cx="110" cy="110" r="26" stroke="#fbbf24" strokeOpacity="0.25">
          <animate attributeName="r" values="22;34;22" dur="3.2s" repeatCount="indefinite" />
          <animate attributeName="stroke-opacity" values="0.3;0.05;0.3" dur="3.2s" repeatCount="indefinite" />
        </circle>
        {[0, 1, 2].map((i) => (
          <circle key={i} cx="110" cy="110" r="2" fill="#fde68a">
            <animate attributeName="cy" values="130;62" dur={`${2.6 + i * 0.8}s`} begin={`${i * 0.7}s`} repeatCount="indefinite" />
            <animate attributeName="cx" values={`${96 + i * 14};${104 + i * 6}`} dur={`${2.6 + i * 0.8}s`} begin={`${i * 0.7}s`} repeatCount="indefinite" />
            <animate attributeName="opacity" values="0;0.9;0" dur={`${2.6 + i * 0.8}s`} begin={`${i * 0.7}s`} repeatCount="indefinite" />
          </circle>
        ))}
      </svg>
    );
  }

  if (v === 1) {
    // Leaderboard / Орбитальный рейтинг
    return (
      <svg viewBox="0 0 220 220" className="h-full w-full" fill="none">
        <circle cx="110" cy="110" r="96" stroke="rgba(255,255,255,0.06)" />
        <g>
          <animateTransform attributeName="transform" type="rotate" from="0 110 110" to="360 110 110" dur="18s" repeatCount="indefinite" />
          <circle cx="110" cy="110" r="74" stroke="#67e8f9" strokeOpacity="0.35" strokeDasharray="4 8" />
          <circle cx="184" cy="110" r="4" fill="#67e8f9" />
          <text x="174" y="98" fill="#67e8f9" fontSize="8" fontFamily="monospace">#1</text>
        </g>
        <g>
          <animateTransform attributeName="transform" type="rotate" from="360 110 110" to="0 110 110" dur="26s" repeatCount="indefinite" />
          <circle cx="110" cy="110" r="52" stroke="#fbbf24" strokeOpacity="0.35" strokeDasharray="3 6" />
          <circle cx="162" cy="110" r="3.2" fill="#fbbf24" />
          <text x="150" y="100" fill="#fbbf24" fontSize="8" fontFamily="monospace">#2</text>
        </g>
        <g>
          <animateTransform attributeName="transform" type="rotate" from="0 110 110" to="360 110 110" dur="34s" repeatCount="indefinite" />
          <circle cx="110" cy="110" r="34" stroke="#a78bfa" strokeOpacity="0.3" strokeDasharray="2 5" />
          <circle cx="144" cy="110" r="2.6" fill="#a78bfa" />
        </g>
        <polygon points="110,98 120,110 110,122 100,110" fill="#fde68a" fillOpacity="0.9" />
        <circle cx="110" cy="110" r="20" stroke="#fde68a" strokeOpacity="0.2" />
      </svg>
    );
  }

  if (v === 2) {
    // Subjects / Сектора созвездий
    const stars: [number, number][] = [
      [58, 146], [82, 74], [110, 110], [142, 58], [164, 128], [128, 164], [74, 118],
    ];
    const path = 'M 58 146 L 82 74 L 110 110 L 142 58 L 164 128 L 128 164 L 74 118 Z';
    return (
      <svg viewBox="0 0 220 220" className="h-full w-full" fill="none">
        <circle cx="110" cy="110" r="96" stroke="rgba(255,255,255,0.06)" />
        <g>
          <animateTransform attributeName="transform" type="rotate" from="0 110 110" to="360 110 110" dur="42s" repeatCount="indefinite" />
          <circle cx="110" cy="110" r="78" stroke="#67e8f9" strokeOpacity="0.14" strokeDasharray="2 7" />
        </g>
        <polyline points={path} stroke="#67e8f9" strokeOpacity="0.35" strokeWidth="1" strokeDasharray="2 5" />
        {stars.map(([cx, cy], i) => (
          <circle key={i} cx={cx} cy={cy} r={i === 2 ? 3.6 : 2.3} fill={i % 2 === 0 ? '#67e8f9' : '#fbbf24'}>
            <animate attributeName="opacity" values="0.35;1;0.35" dur={`${2.8 + (i % 3) * 0.7}s`} repeatCount="indefinite" />
          </circle>
        ))}
        <circle r="2.6" fill="#fde68a">
          <animateMotion dur="7.5s" repeatCount="indefinite" path={path} />
        </circle>
        <circle r="7" fill="#fde68a" fillOpacity="0.18">
          <animateMotion dur="7.5s" repeatCount="indefinite" path={path} />
        </circle>
      </svg>
    );
  }

  // Progress / Гравитационная линза + телеметрия
  return (
    <svg viewBox="0 0 220 220" className="h-full w-full" fill="none">
      <circle cx="110" cy="110" r="96" stroke="rgba(255,255,255,0.06)" />
      {[26, 44, 62].map((r, i) => (
        <circle key={r} cx="110" cy="110" r={r} stroke={i === 1 ? '#67e8f9' : '#fbbf24'} strokeOpacity="0.3" strokeDasharray="5 9">
          <animateTransform attributeName="transform" type="rotate" from={i % 2 === 0 ? '0 110 110' : '360 110 110'} to={i % 2 === 0 ? '360 110 110' : '0 110 110'} dur={`${18 + i * 8}s`} repeatCount="indefinite" />
        </circle>
      ))}
      <circle cx="110" cy="110" r="12" fill="#000" stroke="#67e8f9" strokeOpacity="0.7" />
      <path d="M 58 110 A 52 24 0 1 1 162 110" stroke="#fde68a" strokeOpacity="0.6" strokeWidth="1.2" />
      <circle r="2.8" fill="#67e8f9">
        <animateMotion dur="5s" repeatCount="indefinite" path="M 58 110 A 52 24 0 1 1 162 110" />
      </circle>
      {[
        { x: 146, y: 76, w: 34, h: 5, c: '#67e8f9' },
        { x: 152, y: 90, w: 28, h: 5, c: '#fbbf24' },
        { x: 142, y: 104, w: 38, h: 5, c: '#fb923c' },
      ].map((bar, i) => (
        <g key={i}>
          <rect x={bar.x} y={bar.y} width="40" height="5" rx="2.5" fill="rgba(255,255,255,0.06)" />
          <rect x={bar.x} y={bar.y} width={bar.w} height="5" rx="2.5" fill={bar.c} fillOpacity="0.85">
            <animate attributeName="width" values={`${bar.w * 0.4};${bar.w};${bar.w * 0.7}`} dur={`${3 + i}s`} repeatCount="indefinite" />
          </rect>
        </g>
      ))}
    </svg>
  );
}

export function QuoteCarousel({ quotes }: { quotes: Quote[] }) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || quotes.length <= 1) return;
    const id = window.setInterval(() => {
      setActive((i) => (i + 1) % quotes.length);
    }, 5200);
    return () => window.clearInterval(id);
  }, [paused, quotes.length]);

  if (!quotes.length) return null;
  const q = quotes[active % quotes.length];
  const Icon = q.icon;

  return (
    <div
      className="card-glow relative overflow-hidden rounded-3xl border border-white/[0.08] bg-[#05050b]/90 p-6 sm:p-8"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <span className="pointer-events-none absolute left-0 top-0 h-4 w-4 border-l border-t border-ion-300/45" />
      <span className="pointer-events-none absolute bottom-0 right-0 h-4 w-4 border-b border-r border-accent-300/45" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/25 to-transparent" />

      <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.22em] text-slate-500">
        <span className="inline-flex items-center gap-2">
          <Orbit className="h-3.5 w-3.5 text-ion-300 animate-[spin_10s_linear_infinite]" />
          MOTIVATION.SYS
        </span>
        <span>
          {String(active + 1).padStart(2, '0')} / {String(quotes.length).padStart(2, '0')}
        </span>
      </div>

      <div className="relative mt-6 h-52 w-full sm:h-60">
        <div className="pointer-events-none absolute inset-0 opacity-90">
          <Motif index={active} />
        </div>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="inline-flex h-14 w-14 items-center justify-center rounded-2xl border border-white/10 bg-[#07070f]/90 transition-transform duration-700 hover:rotate-[360deg]">
            <Icon className="h-6 w-6 text-accent-300" />
          </span>
        </div>
      </div>

      <div key={active} className="animate-in fade-in slide-in-from-bottom-2 duration-500">
        <h3 className="mt-5 text-xl font-semibold tracking-tight text-white sm:text-2xl">
          {q.title}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-slate-400 sm:text-base">
          {q.text}
        </p>
      </div>

      <div className="mt-7 flex items-center justify-between border-t border-white/[0.07] pt-4">
        <div className="flex items-center gap-1.5">
          {quotes.map((_, i) => {
            const isActive = i === active;
            return (
              <button
                key={i}
                type="button"
                aria-label={`Quote ${i + 1}`}
                onClick={() => setActive(i)}
                className={`group relative h-2 overflow-hidden rounded-full border transition-all duration-500 ${
                  isActive
                    ? 'w-10 border-accent-300/50 bg-accent-300/15'
                    : 'w-2 border-white/15 bg-white/[0.04] hover:border-ion-300/40 hover:bg-ion-300/10'
                }`}
              >
                {isActive && !paused && (
                  <span
                    key={`bar-${active}`}
                    className="absolute inset-y-0 left-0 bg-gradient-to-r from-accent-300 to-flare-400"
                    style={{ animation: 'quote-progress 5.2s linear forwards' }}
                  />
                )}
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            aria-label="Previous quote"
            onClick={() => setActive((i) => (i - 1 + quotes.length) % quotes.length)}
            className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-slate-300 transition-colors hover:border-ion-300/40 hover:text-white"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            aria-label="Next quote"
            onClick={() => setActive((i) => (i + 1) % quotes.length)}
            className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-slate-300 transition-colors hover:border-accent-300/40 hover:text-white"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}