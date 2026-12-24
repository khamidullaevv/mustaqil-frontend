import { getTranslations } from 'next-intl/server';

const TRAJECTORY =
  'M 40 90 Q 120 40 200 75 T 600 75 T 1000 75 T 1160 60';

export async function HowItWorks() {
  const t = await getTranslations('landing.how');

  const steps = [
    { title: t('step1Title'), desc: t('step1Desc') },
    { title: t('step2Title'), desc: t('step2Desc') },
    { title: t('step3Title'), desc: t('step3Desc') },
  ];

  return (
    <section id="how" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <div className="font-mono text-[11px] tracking-[0.25em] text-ion-300/60">
            // 02
          </div>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            {t('title')}
          </h2>
          <p className="mt-3 text-sm text-slate-400 sm:text-base">
            {t('subtitle')}
          </p>
        </div>

        <div className="relative mt-12 hidden md:block">
          <svg
            viewBox="0 0 1200 160"
            className="h-40 w-full"
            fill="none"
            preserveAspectRatio="none"
          >
            <defs>
              <filter id="probe-glow" x="-200%" y="-200%" width="500%" height="500%">
                <feGaussianBlur stdDeviation="4" result="b" />
                <feMerge>
                  <feMergeNode in="b" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            <path
              d={TRAJECTORY}
              stroke="rgba(103,232,249,0.22)"
              strokeWidth="1.2"
              strokeDasharray="5 10"
              className="animate-dash"
              vectorEffect="non-scaling-stroke"
            />

            {[200, 600, 1000].map((cx, i) => (
              <g key={cx}>
                <circle
                  cx={cx}
                  cy={75}
                  r={15}
                  stroke="rgba(103,232,249,0.22)"
                />
                <circle
                  cx={cx}
                  cy={75}
                  r={9}
                  stroke="rgba(251,191,36,0.35)"
                />
                <circle cx={cx} cy={75} r={3.5} fill="#fde68a" />
                <text
                  x={cx + 22}
                  y={46}
                  fill="rgba(148,163,184,0.6)"
                  fontSize="10"
                  fontFamily="var(--font-geist-mono), monospace"
                  letterSpacing="2"
                >
                  0{i + 1}
                </text>
              </g>
            ))}

            <g filter="url(#probe-glow)">
              <circle r="8" fill="rgba(251,191,36,0.22)" />
              <circle r="3" fill="#fef3c7" />
              <animateMotion
                dur="9s"
                repeatCount="indefinite"
                path={TRAJECTORY}
              />
            </g>
          </svg>
        </div>

        <div className="mt-6 grid gap-8 md:mt-2 md:grid-cols-3">
          {steps.map((step, i) => (
            <div key={step.title} className="relative">
              <div className="flex items-center gap-3">
                <span className="inline-flex h-7 items-center rounded-full border border-ion-300/25 bg-ion-300/[0.06] px-2.5 font-mono text-[10px] tracking-widest text-ion-200">
                  0{i + 1}
                </span>
                <span className="h-px flex-1 bg-gradient-to-r from-white/15 to-transparent" />
              </div>

              <h3 className="mt-5 text-lg font-semibold text-white">
                {step.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">
                {step.desc}
              </p>

              <div className="mt-4 font-mono text-[10px] tracking-[0.2em] text-slate-600">
                T+0{i + 1}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}