import { CalendarCheck, Flame, Trophy, BarChart3 } from 'lucide-react';
import { getTranslations } from 'next-intl/server';
import { Reveal } from '@/components/ui/reveal';

export async function Features() {
  const t = await getTranslations('landing.features');

  const features = [
    { icon: CalendarCheck, title: t('dailyTitle'), desc: t('dailyDesc'), color: 'bg-brand-50 text-brand-600 dark:bg-brand-500/15 dark:text-brand-300' },
    { icon: Flame, title: t('streakTitle'), desc: t('streakDesc'), color: 'bg-accent-100 text-accent-600 dark:bg-accent-500/15 dark:text-accent-300' },
    { icon: Trophy, title: t('leaderboardTitle'), desc: t('leaderboardDesc'), color: 'bg-brand-50 text-brand-600 dark:bg-brand-500/15 dark:text-brand-300' },
    { icon: BarChart3, title: t('analyticsTitle'), desc: t('analyticsDesc'), color: 'bg-accent-100 text-accent-600 dark:bg-accent-500/15 dark:text-accent-300' },
  ];

  return (
    <section id="features" className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
      <Reveal>
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white transition-colors duration-300">{t('title')}</h2>
          <p className="mt-3 text-slate-600 dark:text-slate-300 transition-colors duration-300">{t('subtitle')}</p>
        </div>
      </Reveal>
      <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {features.map((f, i) => (
          <Reveal key={f.title} delay={i * 100}>
            <div className="bg-white/70 dark:bg-white/[0.06] backdrop-blur-lg rounded-2xl border border-white/60 dark:border-white/10 shadow-sm p-6 hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
              <div className={`w-11 h-11 rounded-xl flex items-center justify-center transition-colors duration-300 ${f.color}`}>
                <f.icon className="w-5 h-5" />
              </div>
              <h3 className="mt-4 font-semibold text-slate-900 dark:text-white transition-colors duration-300">{f.title}</h3>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 transition-colors duration-300">{f.desc}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}