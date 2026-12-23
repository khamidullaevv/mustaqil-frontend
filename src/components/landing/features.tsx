import { CalendarCheck, Flame, Trophy, BarChart3 } from 'lucide-react';
import { getTranslations } from 'next-intl/server';
import { Reveal } from '@/components/ui/reveal';

export async function Features() {
  const t = await getTranslations('landing.features');

  const features = [
    { icon: CalendarCheck, title: t('dailyTitle'), desc: t('dailyDesc'), color: 'from-brand-500/20 to-brand-500/5 text-brand-300' },
    { icon: Flame, title: t('streakTitle'), desc: t('streakDesc'), color: 'from-accent-500/20 to-accent-500/5 text-accent-300' },
    { icon: Trophy, title: t('leaderboardTitle'), desc: t('leaderboardDesc'), color: 'from-fuchsia-500/20 to-fuchsia-500/5 text-fuchsia-300' },
    { icon: BarChart3, title: t('analyticsTitle'), desc: t('analyticsDesc'), color: 'from-purple-500/20 to-purple-500/5 text-purple-300' },
  ];

  return (
    <section id="features" className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
      <Reveal>
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold text-white">{t('title')}</h2>
          <p className="mt-3 text-slate-300">{t('subtitle')}</p>
        </div>
      </Reveal>
      <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {features.map((f, i) => (
          <Reveal key={f.title} delay={i * 100}>
            <div className="group bg-white/[0.04] backdrop-blur-xl rounded-2xl border border-white/10 p-6 hover:border-white/20 hover:bg-white/[0.07] hover:-translate-y-1 transition-all duration-300">
              <div className={`w-11 h-11 rounded-xl bg-gradient-to-br ${f.color} flex items-center justify-center`}>
                <f.icon className="w-5 h-5" />
              </div>
              <h3 className="mt-4 font-semibold text-white">{f.title}</h3>
              <p className="mt-2 text-sm text-slate-300">{f.desc}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}