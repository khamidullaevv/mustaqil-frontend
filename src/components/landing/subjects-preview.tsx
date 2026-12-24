import Link from 'next/link';
import { getTranslations } from 'next-intl/server';
import { Sigma, Atom, Languages, FlaskConical, Dna, History, ArrowRight } from 'lucide-react';

type GlyphVariant = 'orbit' | 'pulsar' | 'wave' | 'hex' | 'helix' | 'constellation';

function SubjectGlyph({ variant, color }: { variant: GlyphVariant; color: string }) {
  if (variant === 'orbit') {
    return (
      <svg viewBox="0 0 200 112" className="h-full w-full" fill="none">
        <g>
          <animateTransform attributeName="transform" type="rotate" from="0 100 56" to="360 100 56" dur="18s" repeatCount="indefinite" />
          <ellipse cx="100" cy="56" rx="70" ry="20" stroke={color} strokeOpacity="0.35" strokeWidth="1.2" transform="rotate(-18 100 56)" />
          <circle cx="170" cy="56" r="3" fill={color} />
        </g>
        <g>
          <animateTransform attributeName="transform" type="rotate" from="360 100 56" to="0 100 56" dur="26s" repeatCount="indefinite" />
          <ellipse cx="100" cy="56" rx="50" ry="14" stroke={color} strokeOpacity="0.5" strokeWidth="1.2" transform="rotate(24 100 56)" />
          <circle cx="150" cy="56" r="2.4" fill={color} fillOpacity="0.9" />
        </g>
        <circle cx="100" cy="56" r="9" fill={color} fillOpacity="0.9">
          <animate attributeName="r" values="8;11;8" dur="3s" repeatCount="indefinite" />
        </circle>
        <circle cx="100" cy="56" r="18" stroke={color} strokeOpacity="0.25">
          <animate attributeName="r" values="16;22;16" dur="3s" repeatCount="indefinite" />
          <animate attributeName="stroke-opacity" values="0.25;0.05;0.25" dur="3s" repeatCount="indefinite" />
        </circle>
      </svg>
    );
  }

  if (variant === 'pulsar') {
    return (
      <svg viewBox="0 0 200 112" className="h-full w-full" fill="none">
        <g>
          <animateTransform attributeName="transform" type="rotate" from="0 100 56" to="360 100 56" dur="8s" repeatCount="indefinite" />
          <line x1="100" y1="20" x2="100" y2="92" stroke={color} strokeOpacity="0.25" strokeDasharray="2 5" />
          <line x1="64" y1="56" x2="136" y2="56" stroke={color} strokeOpacity="0.15" />
        </g>
        <circle cx="100" cy="56" r="5" fill={color}>
          <animate attributeName="r" values="4.5;6;4.5" dur="1.4s" repeatCount="indefinite" />
        </circle>
        {[0, 1.2, 2.4].map((begin) => (
          <circle key={begin} cx="100" cy="56" r="8" stroke={color} strokeWidth="1">
            <animate attributeName="r" values="8;46" dur="3.6s" begin={`${begin}s`} repeatCount="indefinite" />
            <animate attributeName="opacity" values="0.8;0" dur="3.6s" begin={`${begin}s`} repeatCount="indefinite" />
          </circle>
        ))}
        <g>
          <animateTransform attributeName="transform" type="rotate" from="0 100 56" to="-360 100 56" dur="3s" repeatCount="indefinite" />
          <circle cx="130" cy="56" r="2.2" fill={color} />
        </g>
      </svg>
    );
  }

  if (variant === 'wave') {
    const bars = [20, 34, 24, 42, 28, 36, 22];
    return (
      <svg viewBox="0 0 200 112" className="h-full w-full" fill="none">
        <path d="M 36 56 H 164" stroke={color} strokeOpacity="0.15" strokeDasharray="2 4" />
        {bars.map((h, i) => {
          const x = 61 + i * 12;
          const y = 88 - h;
          const dur = `${1.2 + (i % 3) * 0.3}s`;
          const begin = `${i * 0.12}s`;
          return (
            <rect key={i} x={x} width="6" rx="3" fill={color} fillOpacity="0.8" y={y} height={h}>
              <animate attributeName="height" values={`${h};${h * 0.4};${h * 0.9};${h}`} dur={dur} begin={begin} repeatCount="indefinite" />
              <animate attributeName="y" values={`${88 - h};${88 - h * 0.4};${88 - h * 0.9};${88 - h}`} dur={dur} begin={begin} repeatCount="indefinite" />
            </rect>
          );
        })}
        <circle cx="100" cy="24" r="2.5" fill={color}>
          <animate attributeName="opacity" values="1;0.2;1" dur="1.4s" repeatCount="indefinite" />
        </circle>
      </svg>
    );
  }

  if (variant === 'hex') {
    const verts: [number, number][] = [
      [100, 24], [128, 40], [128, 72], [100, 88], [72, 72], [72, 40],
    ];
    return (
      <svg viewBox="0 0 200 112" className="h-full w-full" fill="none">
        <g>
          <animateTransform attributeName="transform" type="rotate" from="0 100 56" to="360 100 56" dur="24s" repeatCount="indefinite" />
          <polygon points="100,24 128,40 128,72 100,88 72,72 72,40" stroke={color} strokeOpacity="0.6" strokeWidth="1.2" />
          {verts.map(([cx, cy], i) => (
            <circle key={i} cx={cx} cy={cy} r="2.2" fill={color}>
              <animate attributeName="opacity" values="0.3;1;0.3" dur={`${2 + (i % 3) * 0.5}s`} repeatCount="indefinite" />
            </circle>
          ))}
        </g>
        <g>
          <animateTransform attributeName="transform" type="rotate" from="360 100 56" to="0 100 56" dur="16s" repeatCount="indefinite" />
          <polygon points="100,40 114,48 114,64 100,72 86,64 86,48" stroke={color} strokeOpacity="0.35" strokeWidth="1" />
        </g>
        <circle cx="100" cy="56" r="3.5" fill={color}>
          <animate attributeName="r" values="3;4.5;3" dur="2.4s" repeatCount="indefinite" />
        </circle>
        {[0, 1, 2].map((i) => (
          <circle key={i} cx={70 + i * 30} cy="90" r={2 + i * 0.6} fill={color} fillOpacity="0.6">
            <animate attributeName="cy" values="92;20" dur={`${4 + i * 1.2}s`} begin={`${i * 1.3}s`} repeatCount="indefinite" />
            <animate attributeName="opacity" values="0;0.7;0" dur={`${4 + i * 1.2}s`} begin={`${i * 1.3}s`} repeatCount="indefinite" />
          </circle>
        ))}
      </svg>
    );
  }

  if (variant === 'helix') {
    return (
      <svg viewBox="0 0 200 112" className="h-full w-full" fill="none">
        <path d="M 24 56 C 54 18, 78 18, 100 56 S 146 94, 176 56" stroke={color} strokeWidth="1.4" fill="none" strokeLinecap="round" strokeDasharray="6 8">
          <animate attributeName="stroke-dashoffset" values="0;-28" dur="1.8s" repeatCount="indefinite" />
        </path>
        <path d="M 24 56 C 54 94, 78 94, 100 56 S 146 18, 176 56" stroke={color} strokeOpacity="0.6" strokeWidth="1.4" fill="none" strokeLinecap="round" strokeDasharray="6 8">
          <animate attributeName="stroke-dashoffset" values="0;-28" dur="1.8s" repeatCount="indefinite" />
        </path>
        {[44, 68, 132, 156].map((x, i) => (
          <line key={x} x1={x} y1={44} x2={x} y2={68} stroke={color} strokeOpacity="0.25">
            <animate attributeName="stroke-opacity" values="0.1;0.5;0.1" dur="2.4s" begin={`${i * 0.3}s`} repeatCount="indefinite" />
          </line>
        ))}
        {[44, 68, 132, 156].map((x, i) => (
          <circle key={`c-${x}`} cx={x} cy={i % 2 === 0 ? 44 : 68} r="2" fill={color}>
            <animate attributeName="opacity" values="0.4;1;0.4" dur="2.8s" begin={`${i * 0.25}s`} repeatCount="indefinite" />
          </circle>
        ))}
      </svg>
    );
  }

  const pts: [number, number][] = [
    [26, 82], [64, 30], [108, 62], [148, 24], [176, 74], [126, 92],
  ];
  const path = 'M 26 82 L 64 30 L 108 62 L 148 24 L 176 74 L 126 92';

  return (
    <svg viewBox="0 0 200 112" className="h-full w-full" fill="none">
      <g>
        <animateTransform attributeName="transform" type="rotate" from="0 100 56" to="360 100 56" dur="40s" repeatCount="indefinite" />
        <circle cx="100" cy="56" r="40" stroke={color} strokeOpacity="0.12" strokeDasharray="2 6" />
        <line x1="100" y1="12" x2="100" y2="20" stroke={color} strokeOpacity="0.3" />
      </g>
      <polyline points="26,82 64,30 108,62 148,24 176,74" stroke={color} strokeOpacity="0.35" strokeWidth="1" strokeDasharray="2 5" />
      <line x1="108" y1="62" x2="126" y2="92" stroke={color} strokeOpacity="0.3" />
      {pts.map(([cx, cy], i) => (
        <circle key={i} cx={cx} cy={cy} r={i === 2 ? 3.5 : 2.2} fill={color}>
          <animate attributeName="opacity" values="0.4;1;0.4" dur={`${3 + (i % 3)}s`} repeatCount="indefinite" />
        </circle>
      ))}
      <circle r="2.2" fill={color}>
        <animateMotion dur="7s" repeatCount="indefinite" path={path} />
      </circle>
      <circle r="6" fill={color} fillOpacity="0.2">
        <animateMotion dur="7s" repeatCount="indefinite" path={path} />
      </circle>
    </svg>
  );
}

export async function SubjectsPreview({ locale }: { locale: string }) {
  const t = await getTranslations({ locale, namespace: 'landing.subjects' });

  const subjects = [
    { title: t('math'), desc: t('mathDesc'), topics: 12, color: '#67e8f9', Icon: Sigma, variant: 'orbit' as GlyphVariant },
    { title: t('physics'), desc: t('physicsDesc'), topics: 10, color: '#fbbf24', Icon: Atom, variant: 'pulsar' as GlyphVariant },
    { title: t('english'), desc: t('englishDesc'), topics: 14, color: '#a78bfa', Icon: Languages, variant: 'wave' as GlyphVariant },
    { title: t('chemistry'), desc: t('chemistryDesc'), topics: 9, color: '#fb923c', Icon: FlaskConical, variant: 'hex' as GlyphVariant },
    { title: t('biology'), desc: t('biologyDesc'), topics: 11, color: '#34d399', Icon: Dna, variant: 'helix' as GlyphVariant },
    { title: t('history'), desc: t('historyDesc'), topics: 8, color: '#fb7185', Icon: History, variant: 'constellation' as GlyphVariant },
  ];

  return (
    <section id="subjects" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <div className="font-mono text-[11px] tracking-[0.25em] text-ion-300/60">// 03</div>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl">{t('title')}</h2>
          <p className="mt-3 text-sm text-slate-400 sm:text-base">{t('subtitle')}</p>
        </div>

        <div className="mt-14 grid items-start gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {subjects.map((s, i) => {
            const Icon = s.Icon;
            return (
              <article
                key={s.title}
                className={`card-glow group relative overflow-hidden rounded-2xl border border-white/[0.07] bg-[#07070f]/80 p-5 transition-[transform,border-color,background-color] duration-300 hover:-translate-y-1 hover:border-white/15 hover:bg-[#0a0a16]/90 ${
                  i % 3 === 1 ? 'lg:mt-8' : ''
                }`}
              >
                <span className="pointer-events-none absolute left-0 top-0 z-20 h-3.5 w-3.5 border-l border-t border-ion-300/40" />
                <span className="pointer-events-none absolute bottom-0 right-0 z-20 h-3.5 w-3.5 border-b border-r border-ion-300/40" />

                <div
                  className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100"
                  style={{ background: `radial-gradient(circle, ${s.color}33, transparent 70%)` }}
                />

                <div className="relative h-28 overflow-hidden rounded-xl border border-white/[0.05] bg-black/40 transition-transform duration-500 group-hover:scale-[1.02]">
                  <SubjectGlyph variant={s.variant} color={s.color} />
                  <div className="absolute left-3 top-2.5 font-mono text-[9px] uppercase tracking-[0.2em] text-white/35">
                    SEC-0{i + 1}
                  </div>
                  <div className="absolute right-3 top-2.5 rounded-full border border-white/10 bg-black/50 px-2 py-0.5 font-mono text-[10px] text-slate-300">
                    {s.topics} {t('topics')}
                  </div>
                </div>

                <div className="relative mt-4 flex items-start justify-between gap-3">
                  <div>
                    <h3 className="text-base font-semibold text-white">{s.title}</h3>
                    <p className="mt-1 text-sm text-slate-400">{s.desc}</p>
                  </div>
                  <span className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03]" style={{ color: s.color }}>
                    <Icon className="h-4 w-4 hover-spin-360" />
                  </span>
                </div>
              </article>
            );
          })}
        </div>

        <div className="mt-14 flex justify-center align-center lg:mt-20">
          <Link
            href={`/${locale}/subjects`}
            className="group inline-flex h-11 items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-5 text-sm font-medium text-slate-200 transition-[border-color,background-color,color] duration-300 hover:border-ion-300/40 hover:bg-ion-300/[0.06] hover:text-white"
          >
            {t('all')}
            <ArrowRight className="h-4 w-4 text-ion-300 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>
      </div>
    </section>
  );
}