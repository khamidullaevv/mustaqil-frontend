import { getTranslations } from 'next-intl/server';

const TRAJECTORY = 'M 40 90 Q 120 40 200 75 T 600 75 T 1000 75 T 1160 60';

export async function HowItWorks({ locale }: { locale: string }) {
  const t = await getTranslations({ locale, namespace: 'landing.how' });

  const steps = [
    { title: t('step1Title'), desc: t('step1Desc') },
    { title: t('step2Title'), desc: t('step2Desc') },
    { title: t('step3Title'), desc: t('step3Desc') },
  ];

  return (
    <section id="how" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <div className="font-mono text-[11px] tracking-[0.25em] text-ion-700/70 dark:text-ion-300/60">// 02</div>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">{t('title')}</h2>
          <p className="mt-3 text-sm text-muted-foreground sm:text-base">{t('subtitle')}</p>
        </div>

        <div className="relative mt-12 hidden md:block">
          <svg viewBox="0 0 1200 160" className="h-40 w-full" fill="none" preserveAspectRatio="none">
            <defs>
              <filter id="probe-glow" x="-200%" y="-200%" width="500%" height="500%">
                <feGaussianBlur stdDeviation="4" result="b" />
                <feMerge>
                  <feMergeNode in="b" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            <path d={TRAJECTORY} stroke="currentColor" className="text-ion-600/35 dark:text-ion-300/25" strokeWidth="1.4" strokeDasharray="5 10" vectorEffect="non-scaling-stroke" />

            {[200, 600, 1000].map((cx, i) => (
              <g key={cx}>
                <circle cx={cx} cy={75} r={16} stroke="currentColor" className="text-ion-600/30 dark:text-ion-300/25" />
                <circle cx={cx} cy={75} r={10} stroke="currentColor" className="text-solar-600/45 dark:text-accent-300/40" />
                <circle cx={cx} cy={75} r={4} className="fill-solar-500" />
                <text x={cx + 22} y={46} fill="currentColor" className="text-muted-foreground" fontSize="10" fontFamily="var(--font-geist-mono), monospace" letterSpacing="2">
                  0{i + 1}
                </text>
              </g>
            ))}

            <g filter="url(#probe-glow)">
              <circle r="8" className="fill-solar-500/30" />
              <circle r="3" className="fill-solar-400" />
              <animateMotion dur="9s" repeatCount="indefinite" path={TRAJECTORY} />
            </g>
          </svg>
        </div>

        <div className="mt-6 grid gap-8 md:mt-2 md:grid-cols-3">
          {steps.map((step, i) => (
            <div key={step.title} className="relative">
              <div className="flex items-center gap-3">
                <span className="inline-flex h-7 items-center rounded-full border border-ion-600/30 bg-ion-500/10 px-2.5 font-mono text-[10px] tracking-widest text-ion-700 dark:border-ion-300/25 dark:bg-ion-300/[0.06] dark:text-ion-200">
                  0{i + 1}
                </span>
                <span className="h-px flex-1 bg-gradient-to-r from-border to-transparent" />
              </div>
              <h3 className="mt-5 text-lg font-semibold text-foreground">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{step.desc}</p>
              <div className="mt-4 font-mono text-[10px] tracking-[0.2em] text-muted-foreground/70">T+0{i + 1}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}