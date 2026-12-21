import { Reveal } from '@/components/ui/reveal';

const steps = [
  { n: '1', title: 'Выбери предмет', desc: 'Математика, физика, английский — готовься к тому, что нужно.' },
  { n: '2', title: 'Решай каждый день', desc: 'Одно задание в день — маленький шаг, который держит стрик.' },
  { n: '3', title: 'Следи за прогрессом', desc: 'Стрик, рейтинг и аналитика слабых тем — всё в одном месте.' },
];

export function HowItWorks() {
  return (
    <section id="how" className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
      <Reveal>
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white">Как это работает</h2>
          <p className="mt-3 text-slate-600 dark:text-slate-300">Три шага — и подготовка становится регулярной.</p>
        </div>
      </Reveal>
      <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
        {steps.map((s, i) => (
          <Reveal key={s.n} delay={i * 120}>
            <div className="flex md:flex-col items-start md:items-center gap-4 md:text-center">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-brand-600 to-brand-500 text-white font-bold flex items-center justify-center shrink-0 shadow-lg shadow-brand-600/25">
                {s.n}
              </div>
              <div>
                <h3 className="font-semibold text-slate-900 dark:text-white">{s.title}</h3>
                <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">{s.desc}</p>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}