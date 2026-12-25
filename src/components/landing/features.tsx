import { getTranslations } from 'next-intl/server';
import { CalendarCheck, Flame, Trophy, BarChart3 } from 'lucide-react';

export async function Features({ locale }: { locale: string }) {
  const t = await getTranslations({ locale, namespace: 'landing.features' });

  const items = [
    { title: t('dailyTitle'), desc: t('dailyDesc'), Icon: CalendarCheck, color: 'text-ion-700 dark:text-ion-300' },
    { title: t('streakTitle'), desc: t('streakDesc'), Icon: Flame, color: 'text-flare-600 dark:text-flare-400' },
    { title: t('leaderboardTitle'), desc: t('leaderboardDesc'), Icon: Trophy, color: 'text-solar-700 dark:text-accent-300' },
    { title: t('analyticsTitle'), desc: t('analyticsDesc'), Icon: BarChart3, color: 'text-ion-600 dark:text-ion-200' },
  ];

  return (
    <section id="features" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <div className="font-mono text-[11px] tracking-[0.25em] text-ion-700/70 dark:text-ion-300/60">// 01</div>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">{t('title')}</h2>
          <p className="mt-3 text-sm text-muted-foreground sm:text-base">{t('subtitle')}</p>
        </div>

        <div className="relative mt-14">
          <svg className="pointer-events-none absolute inset-0 hidden h-full w-full lg:block" viewBox="0 0 1000 560" fill="none" preserveAspectRatio="xMidYMid slice">
            <ellipse cx="500" cy="280" rx="430" ry="250" stroke="currentColor" className="text-foreground/[0.06]" />
            <ellipse cx="500" cy="280" rx="330" ry="190" transform="rotate(-18 500 280)" stroke="currentColor" className="text-ion-600/20 dark:text-ion-300/10" strokeDasharray="4 10" />
            <ellipse cx="500" cy="280" rx="240" ry="130" transform="rotate(14 500 280)" stroke="currentColor" className="text-solar-600/20 dark:text-accent-300/10" />
            <circle cx="500" cy="280" r="3.5" className="fill-solar-500" />
            <circle cx="500" cy="280" r="11" stroke="currentColor" className="text-solar-500/30" />
          </svg>

          <div className="relative grid gap-5 sm:grid-cols-2 lg:gap-6">
            {items.map((item, i) => {
              const Icon = item.Icon;
              return (
                <article
                  key={item.title}
                  className="card-glow hud-bracket-tl hud-bracket-br group relative rounded-2xl border border-border bg-card/90 p-6 shadow-sm transition-[transform,box-shadow,border-color] duration-300 hover:-translate-y-0.5 hover:border-ion-500/35 hover:shadow-lg dark:bg-[#07070f]/80 dark:hover:border-white/15"
                >
                  <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                    <span>0{i + 1}</span>
                    <span className="h-1.5 w-1.5 rounded-full bg-solar-500 shadow-[0_0_12px_2px_rgba(245,158,11,0.55)] transition-transform duration-700 group-hover:rotate-[360deg]" />
                  </div>

                  <div className="mt-5 inline-flex h-11 w-11 items-center justify-center rounded-xl border border-border bg-gradient-to-br from-solar-500/10 to-ion-500/10 dark:from-white/[0.08] dark:to-transparent">
                    <Icon className={`h-5 w-5 ${item.color} hover-spin-360`} />
                  </div>

                  <h3 className="mt-5 text-lg font-semibold text-foreground">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.desc}</p>

                  <div className="mt-5 h-px w-full bg-gradient-to-r from-border via-border/50 to-transparent transition-colors duration-500 group-hover:from-ion-500/50" />
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}