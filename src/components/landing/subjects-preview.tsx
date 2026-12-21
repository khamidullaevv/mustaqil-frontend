import Link from 'next/link';
import { getTranslations } from 'next-intl/server';
import { Reveal } from '@/components/ui/reveal';

export async function SubjectsPreview({ locale }: { locale: string }) {
  const t = await getTranslations('landing.subjects');

  const subjects = [
    { name: t('math'), desc: t('mathDesc'), topics: 12, color: 'from-blue-500 to-cyan-500' },
    { name: t('physics'), desc: t('physicsDesc'), topics: 10, color: 'from-violet-500 to-purple-500' },
    { name: t('english'), desc: t('englishDesc'), topics: 14, color: 'from-amber-500 to-orange-500' },
    { name: t('chemistry'), desc: t('chemistryDesc'), topics: 9, color: 'from-emerald-500 to-green-500' },
    { name: t('biology'), desc: t('biologyDesc'), topics: 11, color: 'from-rose-500 to-pink-500' },
    { name: t('history'), desc: t('historyDesc'), topics: 8, color: 'from-sky-500 to-indigo-500' },
  ];

  return (
    <section id="subjects" className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
      <Reveal>
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white transition-colors duration-300">{t('title')}</h2>
          <p className="mt-3 text-slate-600 dark:text-slate-300 transition-colors duration-300">{t('subtitle')}</p>
        </div>
      </Reveal>
      <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {subjects.map((s, i) => (
          <Reveal key={s.name} delay={i * 80}>
            <div className="group relative bg-white/70 dark:bg-white/[0.06] backdrop-blur-lg rounded-2xl border border-white/60 dark:border-white/10 shadow-sm p-6 overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
              <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${s.color}`} />
              <div className="flex items-center justify-between">
                <h3 className="font-semibold text-slate-900 dark:text-white transition-colors duration-300">{s.name}</h3>
                <span className="text-xs bg-slate-100 dark:bg-white/10 text-slate-600 dark:text-slate-300 px-2.5 py-1 rounded-full transition-colors duration-300">
                  {s.topics} {t('topics')}
                </span>
              </div>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 transition-colors duration-300">{s.desc}</p>
            </div>
          </Reveal>
        ))}
      </div>
      <div className="mt-10 text-center">
        <Link
          href={`/${locale}/subjects`}
          className="inline-block border border-slate-300 dark:border-white/15 rounded-full px-6 py-3 text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-white dark:hover:bg-white/5 hover:border-brand-300 transition-all duration-300"
        >
          {t('all')}
        </Link>
      </div>
    </section>
  );
}