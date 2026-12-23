import Link from 'next/link';
import { getTranslations } from 'next-intl/server';
import { Reveal } from '@/components/ui/reveal';

export async function SubjectsPreview({ locale }: { locale: string }) {
  const t = await getTranslations('landing.subjects');

  const subjects = [
    { name: t('math'), desc: t('mathDesc'), topics: 12, color: 'from-blue-500 to-cyan-400', glow: 'shadow-blue-500/40' },
    { name: t('physics'), desc: t('physicsDesc'), topics: 10, color: 'from-violet-500 to-fuchsia-400', glow: 'shadow-violet-500/40' },
    { name: t('english'), desc: t('englishDesc'), topics: 14, color: 'from-amber-500 to-orange-400', glow: 'shadow-amber-500/40' },
    { name: t('chemistry'), desc: t('chemistryDesc'), topics: 9, color: 'from-emerald-500 to-teal-400', glow: 'shadow-emerald-500/40' },
    { name: t('biology'), desc: t('biologyDesc'), topics: 11, color: 'from-rose-500 to-pink-400', glow: 'shadow-rose-500/40' },
    { name: t('history'), desc: t('historyDesc'), topics: 8, color: 'from-sky-500 to-indigo-400', glow: 'shadow-sky-500/40' },
  ];

  return (
    <section id="subjects" className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
      <Reveal>
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold text-white">{t('title')}</h2>
          <p className="mt-3 text-slate-300">{t('subtitle')}</p>
        </div>
      </Reveal>

      <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {subjects.map((s, i) => (
          <Reveal key={s.name} delay={i * 80}>
            <div className={`group relative bg-white/[0.04] backdrop-blur-xl rounded-2xl border border-white/10 p-6 overflow-hidden hover:border-white/25 hover:-translate-y-2 transition-all duration-300 hover:shadow-[0_0_50px_-15px] ${s.glow}`}>
              <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${s.color}`} />
              <div className={`absolute -top-20 -right-20 w-48 h-48 rounded-full bg-gradient-to-br ${s.color} opacity-10 blur-2xl group-hover:opacity-25 transition-opacity duration-500`} />
              <div className="relative flex items-center justify-between">
                <h3 className="font-semibold text-white">{s.name}</h3>
                <span className="text-xs bg-white/10 text-slate-200 px-2.5 py-1 rounded-full">
                  {s.topics} {t('topics')}
                </span>
              </div>
              <p className="relative mt-2 text-sm text-slate-300">{s.desc}</p>
            </div>
          </Reveal>
        ))}
      </div>

      <div className="mt-10 text-center">
        <Link
          href={`/${locale}/subjects`}
          className="inline-block border border-white/15 rounded-full px-6 py-3 text-sm font-medium text-slate-200 hover:bg-white/5 hover:border-white/30 transition-all duration-300"
        >
          {t('all')}
        </Link>
      </div>
    </section>
  );
}