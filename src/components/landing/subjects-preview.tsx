import Link from 'next/link';
import { getTranslations } from 'next-intl/server';
import {
  Sigma,
  Atom,
  Languages,
  FlaskConical,
  Dna,
  History,
  ArrowRight,
} from 'lucide-react';

type GlyphVariant =
  | 'orbit'
  | 'pulsar'
  | 'wave'
  | 'hex'
  | 'cell'
  | 'constellation';

function SubjectGlyph({
  variant,
  color,
}: {
  variant: GlyphVariant;
  color: string;
}) {
  if (variant === 'orbit') {
    return (
      <svg viewBox="0 0 200 112" className="h-full w-full" fill="none">
        <g>
          <animateTransform
            attributeName="transform"
            type="rotate"
            from="0 100 56"
            to="360 100 56"
            dur="26s"
            repeatCount="indefinite"
          />
          <ellipse
            cx="100"
            cy="56"
            rx="70"
            ry="22"
            stroke={color}
            strokeOpacity="0.35"
            strokeWidth="1.2"
            transform="rotate(-18 100 56)"
          />
          <circle cx="170" cy="56" r="3" fill={color} />
        </g>
        <ellipse
          cx="100"
          cy="56"
          rx="48"
          ry="15"
          stroke={color}
          strokeOpacity="0.5"
          strokeWidth="1.2"
          transform="rotate(24 100 56)"
        />
        <circle cx="100" cy="56" r="9" fill={color} fillOpacity="0.9" />
        <circle cx="100" cy="56" r="18" stroke={color} strokeOpacity="0.25" />
      </svg>
    );
  }

  if (variant === 'pulsar') {
    return (
      <svg viewBox="0 0 200 112" className="h-full w-full" fill="none">
        <line
          x1="100"
          y1="20"
          x2="100"
          y2="92"
          stroke={color}
          strokeOpacity="0.25"
          strokeDasharray="2 5"
        />
        <circle cx="100" cy="56" r="5" fill={color} />
        {[0, 1.2, 2.4].map((begin) => (
          <circle
            key={begin}
            cx="100"
            cy="56"
            r="8"
            stroke={color}
            strokeWidth="1"
          >
            <animate
              attributeName="r"
              values="8;46"
              dur="3.6s"
              begin={`${begin}s`}
              repeatCount="indefinite"
            />
            <animate
              attributeName="opacity"
              values="0.8;0"
              dur="3.6s"
              begin={`${begin}s`}
              repeatCount="indefinite"
            />
          </circle>
        ))}
      </svg>
    );
  }

  if (variant === 'wave') {
    return (
      <svg viewBox="0 0 200 112" className="h-full w-full" fill="none">
        <path
          d="M 0 76 Q 25 32 50 56 T 100 56 T 150 56 T 200 76"
          stroke={color}
          strokeWidth="1.5"
          className="glyph-wave"
        />
        <path
          d="M 0 88 Q 25 50 50 70 T 100 70 T 150 70 T 200 88"
          stroke={color}
          strokeOpacity="0.3"
          strokeWidth="1"
        />
        <circle cx="100" cy="56" r="3" fill={color} />
      </svg>
    );
  }

  if (variant === 'hex') {
    return (
      <svg viewBox="0 0 200 112" className="h-full w-full" fill="none">
        <polygon
          points="100,24 128,40 128,72 100,88 72,72 72,40"
          stroke={color}
          strokeOpacity="0.6"
          strokeWidth="1.2"
        />
        <polygon
          points="100,40 114,48 114,64 100,72 86,64 86,48"
          stroke={color}
          strokeOpacity="0.35"
          strokeWidth="1"
        />
        <circle cx="100" cy="56" r="3.5" fill={color} />
        <line x1="100" y1="24" x2="100" y2="8" stroke={color} strokeOpacity="0.35" />
        <line x1="128" y1="40" x2="144" y2="31" stroke={color} strokeOpacity="0.35" />
        <line x1="128" y1="72" x2="144" y2="81" stroke={color} strokeOpacity="0.35" />
        <circle cx="100" cy="8" r="2" fill={color} />
        <circle cx="144" cy="31" r="2" fill={color} />
        <circle cx="144" cy="81" r="2" fill={color} />
      </svg>
    );
  }

  if (variant === 'cell') {
    return (
      <svg viewBox="0 0 200 112" className="h-full w-full" fill="none">
        <circle cx="82" cy="58" r="26" stroke={color} strokeOpacity="0.4" strokeWidth="1.2" />
        <circle
          cx="118"
          cy="58"
          r="26"
          stroke={color}
          strokeOpacity="0.4"
          strokeWidth="1.2"
          strokeDasharray="3 5"
        />
        <circle cx="100" cy="42" r="20" stroke={color} strokeOpacity="0.6" strokeWidth="1.2" />
        <circle cx="100" cy="56" r="6" fill={color} fillOpacity="0.8" />
        <circle cx="78" cy="70" r="2" fill={color} />
        <circle cx="126" cy="46" r="2" fill={color} />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 200 112" className="h-full w-full" fill="none">
      <polyline
        points="26,82 64,30 108,62 148,24 176,74"
        stroke={color}
        strokeOpacity="0.35"
        strokeWidth="1"
        strokeDasharray="2 5"
      />
      <line x1="108" y1="62" x2="126" y2="92" stroke={color} strokeOpacity="0.3" />
      {[
        [26, 82],
        [64, 30],
        [108, 62],
        [148, 24],
        [176, 74],
        [126, 92],
      ].map(([cx, cy], i) => (
        <circle key={i} cx={cx} cy={cy} r={i === 2 ? 3.5 : 2.2} fill={color}>
          <animate
            attributeName="opacity"
            values="0.4;1;0.4"
            dur={`${3 + (i % 3)}s`}
            repeatCount="indefinite"
          />
        </circle>
      ))}
    </svg>
  );
}

export async function SubjectsPreview({ locale }: { locale: string }) {
  const t = await getTranslations('landing.subjects');

  const subjects = [
    {
      title: t('math'),
      desc: t('mathDesc'),
      topics: 12,
      color: '#67e8f9',
      Icon: Sigma,
      variant: 'orbit' as GlyphVariant,
    },
    {
      title: t('physics'),
      desc: t('physicsDesc'),
      topics: 10,
      color: '#fbbf24',
      Icon: Atom,
      variant: 'pulsar' as GlyphVariant,
    },
    {
      title: t('english'),
      desc: t('englishDesc'),
      topics: 14,
      color: '#a78bfa',
      Icon: Languages,
      variant: 'wave' as GlyphVariant,
    },
    {
      title: t('chemistry'),
      desc: t('chemistryDesc'),
      topics: 9,
      color: '#fb923c',
      Icon: FlaskConical,
      variant: 'hex' as GlyphVariant,
    },
    {
      title: t('biology'),
      desc: t('biologyDesc'),
      topics: 11,
      color: '#34d399',
      Icon: Dna,
      variant: 'cell' as GlyphVariant,
    },
    {
      title: t('history'),
      desc: t('historyDesc'),
      topics: 8,
      color: '#fb7185',
      Icon: History,
      variant: 'constellation' as GlyphVariant,
    },
  ];

  return (
    <section id="subjects" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <div className="font-mono text-[11px] tracking-[0.25em] text-ion-300/60">
            // 03
          </div>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            {t('title')}
          </h2>
          <p className="mt-3 text-sm text-slate-400 sm:text-base">
            {t('subtitle')}
          </p>
        </div>

        <div className="mt-14 grid items-start gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {subjects.map((s, i) => {
            const Icon = s.Icon;
            return (
              <article
                key={s.title}
                className={`corner-frame group relative overflow-hidden rounded-2xl border border-white/[0.07] bg-[#07070f]/60 p-5 backdrop-blur-sm transition duration-500 hover:-translate-y-1 hover:border-white/15 hover:bg-[#0a0a16]/80 ${
                  i % 3 === 1 ? 'lg:mt-8' : ''
                }`}
              >
                <div
                  className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100"
                  style={{
                    background: `radial-gradient(circle, ${s.color}33, transparent 70%)`,
                  }}
                />

                <div className="relative h-28 overflow-hidden rounded-xl border border-white/[0.05] bg-black/40">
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
                    <h3 className="text-base font-semibold text-white">
                      {s.title}
                    </h3>
                    <p className="mt-1 text-sm text-slate-400">{s.desc}</p>
                  </div>
                  <span
                    className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03]"
                    style={{ color: s.color }}
                  >
                    <Icon className="h-4 w-4" />
                  </span>
                </div>
              </article>
            );
          })}
        </div>

        <div className="mt-14 flex justify-center lg:mt-20">
          <Link
            href={`/${locale}/subjects`}
            className="group inline-flex h-11 items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-5 text-sm font-medium text-slate-200 backdrop-blur transition hover:border-ion-300/40 hover:bg-ion-300/[0.06] hover:text-white"
          >
            {t('all')}
            <ArrowRight className="h-4 w-4 text-ion-300 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>
      </div>
    </section>
  );
}