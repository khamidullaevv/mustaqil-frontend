import { Reveal } from '@/components/ui/reveal';

const faqs = [
  { q: 'Что такое Milliy sertifikat?', a: 'Национальный сертификат, который даёт преимущества при поступлении в вузы Узбекистана.' },
  { q: 'Это бесплатно?', a: 'Начать можно бесплатно. Платные тарифы дают больше заданий и аналитики.' },
  { q: 'На каких языках доступен сайт?', a: 'Узбекский, русский и английский — переключатель в шапке.' },
  { q: 'По каким предметам можно готовиться?', a: 'Математика, физика, английский, химия, биология, история и другие.' },
  { q: 'Как работают стрики?', a: 'Стрик растёт, если заходишь и решаешь задание каждый день. Пропустил день — сбрасывается.' },
];

export function Faq() {
  return (
    <section id="faq" className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
      <Reveal>
        <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 text-center">Частые вопросы</h2>
      </Reveal>
      <Reveal delay={100}>
        <div className="mt-10 bg-white/70 backdrop-blur-lg rounded-2xl border border-white/60 divide-y divide-slate-100">
          {faqs.map((f) => (
            <details key={f.q} className="group">
              <summary className="cursor-pointer list-none font-medium text-slate-900 py-4 px-5 hover:bg-slate-50/70 transition-colors flex justify-between items-center">
                {f.q}
                <span className="text-slate-400 group-open:rotate-45 transition-transform text-xl">+</span>
              </summary>
              <p className="px-5 pb-4 text-sm text-slate-600">{f.a}</p>
            </details>
          ))}
        </div>
      </Reveal>
    </section>
  );
}