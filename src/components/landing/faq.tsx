import { getTranslations } from 'next-intl/server';
import { Reveal } from '@/components/ui/reveal';

export async function Faq() {
  const t = await getTranslations('landing.faq');
  const faqs = [
    { q: t('q1'), a: t('a1') },
    { q: t('q2'), a: t('a2') },
    { q: t('q3'), a: t('a3') },
    { q: t('q4'), a: t('a4') },
    { q: t('q5'), a: t('a5') },
  ];

  return (
    <section id="faq" className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
      <Reveal>
        <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white text-center transition-colors duration-300">{t('title')}</h2>
      </Reveal>
      <Reveal delay={100}>
        <div className="mt-10 bg-white/70 dark:bg-white/[0.06] backdrop-blur-lg rounded-2xl border border-white/60 dark:border-white/10 divide-y divide-slate-100 dark:divide-white/10 transition-colors duration-300">
          {faqs.map((f) => (
            <details key={f.q} className="group">
              <summary className="cursor-pointer list-none font-medium text-slate-900 dark:text-white py-4 px-5 hover:bg-slate-50/70 dark:hover:bg-white/5 transition-colors duration-300 flex justify-between items-center">
                {f.q}
                <span className="text-slate-400 group-open:rotate-45 transition-transform duration-300 text-xl">+</span>
              </summary>
              <p className="px-5 pb-4 text-sm text-slate-600 dark:text-slate-300 transition-colors duration-300">{f.a}</p>
            </details>
          ))}
        </div>
      </Reveal>
    </section>
  );
}