import { CalendarCheck, Flame, Trophy, BarChart3 } from 'lucide-react';
import { getTranslations } from 'next-intl/server';
import { Reveal } from '@/components/ui/reveal';

export async function Features() {
  const t = await getTranslations('landing.features');

  const features = [
    { icon: CalendarCheck, title: t('dailyTitle'), desc: t('dailyDesc'), glow: 'from-brand-500/30 to-brand-500/5 text-brand-300', border: 'hover:border-brand-400/40' },
    { icon: Flame, title: t('streakTitle'), desc: t('streakDesc'), glow: 'from-accent-500/30 to-accent-500/5 text-accent-300', border: 'hover:border-accent-400/40' },
    { icon: Trophy, title: t('leaderboardTitle'), desc: t('leaderboardDesc'), glow: 'from-fuchsia-500/30 to-fuchsia-500/5 text-fuchsia-300', border: 'hover:border-fuchsia-400/40' },
    { icon: BarChart3, title: t('analyticsTitle'), desc: t('analyticsDesc'), glow: 'from-purple-500/30 to-purple-500/5 text-purple-300', border: 'hover:border-purple-400/40' },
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
            <div className={`group relative bg-white/[0.04] backdrop-blur-xl rounded-2xl border border-white/10 p-6 transition-all duration-300 hover:-translate-y-2 hover:bg-white/[0.07] ${f.border}`}>
              {/* свечение при ховере */}
              <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${f.glow} opacity-0 group-hover:opacity-100 blur-xl transition-opacity duration-500 pointer-events-none`} />
              <div className={`relative w-11 h-11 rounded-xl bg-gradient-to-br ${f.glow} flex items-center justify-center`}>
                <f.icon className="w-5 h-5" />
              </div>
              <h3 className="relative mt-4 font-semibold text-white">{f.title}</h3>
              <p className="relative mt-2 text-sm text-slate-300">{f.desc}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}