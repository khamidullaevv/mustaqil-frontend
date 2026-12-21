import { getTranslations } from 'next-intl/server';
import { Reveal } from '@/components/ui/reveal';

export async function HowItWorks() {
  const t = await getTranslations('landing.how');
  const steps = [
    { n: '1', title: t('step1Title'), desc: t('step1Desc') },
    { n: '2', title: t('step2Title'), desc: t('step2Desc') },
    { n: '3', title: t('step3Title'), desc: t('step3Desc') },
  ];

  return (
    <section id="how" className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
      <Reveal>
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white transition-colors duration-300">{t('title')}</h2>
          <p className="mt-3 text-slate-600 dark:text-slate-300 transition-colors duration-300">{t('subtitle')}</p>
        </div>
      </Reveal>
      <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
        {steps.map((s, i) => (
          <Reveal key={s.n} delay={i * 120}>
            <div className="flex md:flex-col items-start md:items-center gap-4 md:text-center">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-brand-600 to-brand-500 text-white font-bold flex items-center justify-center shrink-0 shadow-lg shadow-brand-600/25 transition-transform duration-300 hover:scale-110">
                {s.n}
              </div>
              <div>
                <h3 className="font-semibold text-slate-900 dark:text-white transition-colors duration-300">{s.title}</h3>
                <p className="mt-1 text-sm text-slate-600 dark:text-slate-300 transition-colors duration-300">{s.desc}</p>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}