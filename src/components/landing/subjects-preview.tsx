import Link from 'next/link';
import { getTranslations } from 'next-intl/server';
import { Sigma, Atom, Languages, FlaskConical, Dna, History, ArrowRight } from 'lucide-react';

type GlyphVariant = 'orbit' | 'pulsar' | 'wave' | 'hex' | 'helix' | 'constellation';

function SubjectGlyph({ variant }: { variant: GlyphVariant }) {
  const g = 'var(--glyph)';
  if (variant === 'orbit') {
    return (
      <svg viewBox="0 0 200 112" className="h-full w-full" fill="none">
        <g>
          <animateTransform attributeName="transform" type="rotate" from="0 100 56" to="360 100 56" dur="18s" repeatCount="indefinite" />
          <ellipse cx="100" cy="56" rx="70" ry="20" stroke={g} strokeOpacity="0.45" strokeWidth="1.6" transform="rotate(-18 100 56)" />
          <circle cx="170" cy="56" r="3.5" fill={g} />
        </g>
        <g>
          <animateTransform attributeName="transform" type="rotate" from="360 100 56" to="0 100 56" dur="26s" repeatCount="indefinite" />
          <ellipse cx="100" cy="56" rx="50" ry="14" stroke={g} strokeOpacity="0.65" strokeWidth="1.4" transform="rotate(24 100 56)" />
          <circle cx="150" cy="56" r="2.6" fill={g} />
        </g>
        <circle cx="100" cy="56" r="9" fill={g} />
        <circle cx="100" cy="56" r="18" stroke={g} strokeOpacity="0.3" />
      </svg>
    );
  }
  if (variant === 'pulsar') {
    return (
      <svg viewBox="0 0 200 112" className="h-full w-full" fill="none">
        <g>
          <animateTransform attributeName="transform" type="rotate" from="0 100 56" to="360 100 56" dur="8s" repeatCount="indefinite" />
          <line x1="100" y1="20" x2="100" y2="92" stroke={g} strokeOpacity="0.35" strokeDasharray="2 5" />
          <line x1="64" y1="56" x2="136" y2="56" stroke={g} strokeOpacity="0.2" />
        </g>
        <circle cx="100" cy="56" r="5.5" fill={g} />
        {[0, 1.2, 2.4].map((begin) => (
          <circle key={begin} cx="100" cy="56" r="8" stroke={g} strokeWidth="1.4">
            <animate attributeName="r" values="8;46" dur="3.6s" begin={`${begin}s`} repeatCount="indefinite" />
            <animate attributeName="opacity" values="0.85;0" dur="3.6s" begin={`${begin}s`} repeatCount="indefinite" />
          </circle>
        ))}
      </svg>
    );
  }
  if (variant === 'wave') {
    const bars = [20, 34, 24, 42, 28, 36, 22];
    return (
      <svg viewBox="0 0 200 112" className="h-full w-full" fill="none">
        {bars.map((h, i) => {
          const x = 61 + i * 12;
          const y = 88 - h;
          const dur = `${1.2 + (i % 3) * 0.3}s`;
          return (
            <rect key={i} x={x} width="6" rx="3" fill={g} fillOpacity="0.85" y={y} height={h}>
              <animate attributeName="height" values={`${h};${h * 0.4};${h * 0.9};${h}`} dur={dur} begin={`${i * 0.12}s`} repeatCount="indefinite" />
              <animate attributeName="y" values={`${88 - h};${88 - h * 0.4};${88 - h * 0.9};${88 - h}`} dur={dur} begin={`${i * 0.12}s`} repeatCount="indefinite" />
            </rect>
          );
        })}
      </svg>
    );
  }
  if (variant === 'hex') {
    return (
      <svg viewBox="0 0 200 112" className="h-full w-full" fill="none">
        <g>
          <animateTransform attributeName="transform" type="rotate" from="0 100 56" to="360 100 56" dur="24s" repeatCount="indefinite" />
          <polygon points="100,24 128,40 128,72 100,88 72,72 72,40" stroke={g} strokeOpacity="0.75" strokeWidth="1.6" />
        </g>
        <g>
          <animateTransform attributeName="transform" type="rotate" from="360 100 56" to="0 100 56" dur="16s" repeatCount="indefinite" />
          <polygon points="100,40 114,48 114,64 100,72 86,64 86,48" stroke={g} strokeOpacity="0.45" strokeWidth="1.3" />
        </g>
        <circle cx="100" cy="56" r="4" fill={g} />
      </svg>
    );
  }
  if (variant === 'helix') {
    return (
      <svg viewBox="0 0 200 112" className="h-full w-full" fill="none">
        <path d="M 24 56 C 54 18, 78 18, 100 56 S 146 94, 176 56" stroke={g} strokeWidth="1.8" strokeLinecap="round" strokeDasharray="6 8">
          <animate attributeName="stroke-dashoffset" values="0;-28" dur="1.8s" repeatCount="indefinite" />
        </path>
        <path d="M 24 56 C 54 94, 78 94, 100 56 S 146 18, 176 56" stroke={g} strokeOpacity="0.7" strokeWidth="1.8" strokeLinecap="round" strokeDasharray="6 8">
          <animate attributeName="stroke-dashoffset" values="0;-28" dur="1.8s" repeatCount="indefinite" />
        </path>
      </svg>
    );
  }
  const path = 'M 26 82 L 64 30 L 108 62 L 148 24 L 176 74 L 126 92';
  return (
    <svg viewBox="0 0 200 112" className="h-full w-full" fill="none">
      <polyline points="26,82 64,30 108,62 148,24 176,74" stroke={g} strokeOpacity="0.5" strokeWidth="1.4" strokeDasharray="2 5" />
      <circle r="2.8" fill={g}>
        <animateMotion dur="7s" repeatCount="indefinite" path={path} />
      </circle>
    </svg>
  );
}

export async function SubjectsPreview({ locale }: { locale: string }) {
  const t = await getTranslations({ locale, namespace: 'landing.subjects' });

  const subjects = [
    { title: t('math'), desc: t('mathDesc'), topics: 12, cls: 'glyph-math', Icon: Sigma, variant: 'orbit' as GlyphVariant },
    { title: t('physics'), desc: t('physicsDesc'), topics: 10, cls: 'glyph-physics', Icon: Atom, variant: 'pulsar' as GlyphVariant },
    { title: t('english'), desc: t('englishDesc'), topics: 14, cls: 'glyph-english', Icon: Languages, variant: 'wave' as GlyphVariant },
    { title: t('chemistry'), desc: t('chemistryDesc'), topics: 9, cls: 'glyph-chemistry', Icon: FlaskConical, variant: 'hex' as GlyphVariant },
    { title: t('biology'), desc: t('biologyDesc'), topics: 11, cls: 'glyph-biology', Icon: Dna, variant: 'helix' as GlyphVariant },
    { title: t('history'), desc: t('historyDesc'), topics: 8, cls: 'glyph-history', Icon: History, variant: 'constellation' as GlyphVariant },
  ];

  return (
    <section id="subjects" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <div className="font-mono text-[11px] tracking-[0.25em] text-ion-700/70 dark:text-ion-300/60">// 03</div>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">{t('title')}</h2>
          <p className="mt-3 text-sm text-muted-foreground sm:text-base">{t('subtitle')}</p>
        </div>

        <div className="mt-14 grid items-start gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {subjects.map((s, i) => {
            const Icon = s.Icon;
            return (
              <article
                key={s.title}
                className={`card-glow hud-bracket-tl hud-bracket-br ${s.cls} group relative overflow-hidden rounded-2xl border border-border bg-card/95 p-5 shadow-sm transition-[transform,box-shadow,border-color] duration-300 hover:-translate-y-1 hover:shadow-lg dark:bg-[#07070f]/80 dark:hover:border-white/15 ${
                  i % 3 === 1 ? 'lg:mt-8' : ''
                }`}
              >
                <div className="relative h-28 overflow-hidden rounded-xl border border-border bg-background/60">
                  <SubjectGlyph variant={s.variant} />
                  <div className="absolute left-3 top-2.5 font-mono text-[9px] uppercase tracking-[0.2em] text-muted-foreground">
                    SEC-0{i + 1}
                  </div>
                  <div className="absolute right-3 top-2.5 rounded-full border border-border bg-card/80 px-2 py-0.5 font-mono text-[10px] font-medium text-foreground">
                    {s.topics} {t('topics')}
                  </div>
                </div>

                <div className="relative mt-4 flex items-start justify-between gap-3">
                  <div>
                    <h3 className="text-base font-semibold text-foreground">{s.title}</h3>
                    <p className="mt-1 text-sm text-muted-foreground">{s.desc}</p>
                  </div>
                  <span className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-border" style={{ background: 'var(--glyph-soft)', color: 'var(--glyph)' }}>
                    <Icon className="h-4 w-4 hover-spin-360" />
                  </span>
                </div>
              </article>
            );
          })}
        </div>

        <div className="mt-14 flex justify-center lg:mt-20">
          <Link
            href="/subjects"
            className="group inline-flex h-11 items-center gap-2 rounded-full border border-border bg-card/80 px-5 text-sm font-medium text-foreground transition-colors hover:border-ion-500/50"
          >
            {t('all')}
            <ArrowRight className="h-4 w-4 text-ion-700 dark:text-ion-300 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>
      </div>
    </section>
  );
}