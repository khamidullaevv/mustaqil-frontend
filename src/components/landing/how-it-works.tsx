import { getTranslations } from 'next-intl/server';
import { Reveal } from '@/components/ui/reveal';

export async function HowItWorks() {
  const t = await getTranslations('landing.how');
  const steps = [
    { n: '01', title: t('step1Title'), desc: t('step1Desc') },
    { n: '02', title: t('step2Title'), desc: t('step2Desc') },
    { n: '03', title: t('step3Title'), desc: t('step3Desc') },
  ];

  return (
    <section id="how" className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
      <Reveal>
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold text-white">{t('title')}</h2>
          <p className="mt-3 text-slate-300">{t('subtitle')}</p>
        </div>
      </Reveal>

      <div className="mt-12 relative grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="hidden md:block absolute top-7 left-[16%] right-[16%] h-px bg-gradient-to-r from-transparent via-white/15 to-transparent" />
        {steps.map((s, i) => (
          <Reveal key={s.n} delay={i * 120}>
            <div className="relative flex md:flex-col items-start md:items-center gap-4 md:text-center group">
              <div className="relative w-14 h-14 rounded-full bg-[#08061f] border border-white/15 flex items-center justify-center text-white font-bold shadow-[0_0_30px_-10px_rgba(99,102,241,0.8)] transition-all duration-300 group-hover:scale-110 group-hover:shadow-[0_0_40px_-8px_rgba(168,85,247,0.9)]">
                <span className="bg-gradient-to-r from-brand-300 to-fuchsia-300 bg-clip-text text-transparent">{s.n}</span>
              </div>
              <div>
                <h3 className="font-semibold text-white">{s.title}</h3>
                <p className="mt-1 text-sm text-slate-300">{s.desc}</p>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}