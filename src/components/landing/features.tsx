import { getTranslations } from 'next-intl/server';
import { CalendarCheck, Flame, Trophy, BarChart3 } from 'lucide-react';

export async function Features() {
  const t = await getTranslations('landing.features');

  const items = [
    {
      title: t('dailyTitle'),
      desc: t('dailyDesc'),
      Icon: CalendarCheck,
      color: 'text-ion-300',
    },
    {
      title: t('streakTitle'),
      desc: t('streakDesc'),
      Icon: Flame,
      color: 'text-flare-400',
    },
    {
      title: t('leaderboardTitle'),
      desc: t('leaderboardDesc'),
      Icon: Trophy,
      color: 'text-accent-300',
    },
    {
      title: t('analyticsTitle'),
      desc: t('analyticsDesc'),
      Icon: BarChart3,
      color: 'text-ion-200',
    },
  ];

  return (
    <section id="features" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <div className="font-mono text-[11px] tracking-[0.25em] text-ion-300/60">
            // 01
          </div>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            {t('title')}
          </h2>
          <p className="mt-3 text-sm text-slate-400 sm:text-base">
            {t('subtitle')}
          </p>
        </div>

        <div className="relative mt-14">
          <svg
            className="pointer-events-none absolute inset-0 hidden h-full w-full lg:block"
            viewBox="0 0 1000 560"
            fill="none"
            preserveAspectRatio="xMidYMid slice"
          >
            <ellipse
              cx="500"
              cy="280"
              rx="430"
              ry="250"
              stroke="rgba(255,255,255,0.045)"
            />
            <ellipse
              cx="500"
              cy="280"
              rx="330"
              ry="190"
              transform="rotate(-18 500 280)"
              stroke="rgba(103,232,249,0.09)"
              strokeDasharray="4 10"
            />
            <ellipse
              cx="500"
              cy="280"
              rx="240"
              ry="130"
              transform="rotate(14 500 280)"
              stroke="rgba(251,191,36,0.08)"
            />
            <circle cx="500" cy="280" r="3" fill="#fbbf24" />
            <circle cx="500" cy="280" r="10" stroke="rgba(251,191,36,0.25)" />
          </svg>

          <div className="relative grid gap-5 sm:grid-cols-2 lg:gap-6">
            {items.map((item, i) => {
              const Icon = item.Icon;
              return (
                <article
                  key={item.title}
                  className="corner-frame group relative rounded-2xl border border-white/[0.07] bg-[#07070f]/60 p-6 backdrop-blur-sm transition duration-500 hover:border-white/15 hover:bg-[#0a0a16]/80"
                >
                  <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em] text-slate-500">
                    <span>0{i + 1}</span>
                    <span className="h-1.5 w-1.5 rounded-full bg-accent-400/80 shadow-[0_0_12px_2px_rgba(251,191,36,0.6)]" />
                  </div>

                  <div className="mt-5 inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-gradient-to-br from-white/[0.08] to-transparent">
                    <Icon className={`h-5 w-5 ${item.color}`} />
                  </div>

                  <h3 className="mt-5 text-lg font-semibold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-400">
                    {item.desc}
                  </p>

                  <div className="mt-5 h-px w-full bg-gradient-to-r from-white/10 via-white/5 to-transparent transition duration-500 group-hover:from-ion-300/50" />
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}