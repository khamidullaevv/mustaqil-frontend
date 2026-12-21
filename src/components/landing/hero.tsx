import Link from 'next/link';
import { Flame, Sparkles, ArrowRight } from 'lucide-react';
import { Reveal } from '@/components/ui/reveal';
import { CountUp } from '@/components/ui/count-up';

export function Hero({ locale }: { locale: string }) {
  return (
    <section className="relative overflow-hidden pt-28 pb-16 sm:pt-36 sm:pb-24">
      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 gap-12 items-center">
        <Reveal>
          <div>
            <span className="inline-flex items-center gap-1.5 text-sm font-medium bg-accent-100 text-accent-700 dark:bg-accent-500/15 dark:text-accent-300 px-3 py-1.5 rounded-full">
              <Sparkles className="w-4 h-4" />
              Milliy sertifikat 2026
            </span>
            <h1 className="mt-5 text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-slate-900 dark:text-white leading-[1.08]">
              Готовься к Milliy sertifikat{' '}
              <span className="bg-gradient-to-r from-brand-600 to-accent-500 bg-clip-text text-transparent">
                каждый день
              </span>
            </h1>
            <p className="mt-5 text-lg text-slate-600 dark:text-slate-300 max-w-lg">
              Ежедневные задания, стрики и рейтинг — всё, чтобы держать ритм подготовки и уверенно подойти к экзамену.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-3">
              <Link
                href={`/${locale}/register`}
                className="group inline-flex items-center justify-center gap-2 bg-gradient-to-r from-brand-600 to-brand-500 text-white rounded-full px-7 py-3.5 text-base font-semibold hover:-translate-y-0.5 transition-all shadow-lg shadow-brand-600/25 hover:shadow-xl hover:shadow-brand-600/30"
              >
                Начать бесплатно
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
              <a
                href="#how"
                className="inline-flex items-center justify-center border border-slate-300 dark:border-white/15 rounded-full px-7 py-3.5 text-base font-medium text-slate-700 dark:text-slate-200 hover:bg-white dark:hover:bg-white/5 hover:border-brand-300 transition-all"
              >
                Как это работает
              </a>
            </div>
          </div>
        </Reveal>

        <Reveal delay={150}>
          <div className="relative">
            <div className="bg-white/80 dark:bg-white/[0.06] backdrop-blur-xl rounded-3xl shadow-2xl shadow-slate-900/10 dark:shadow-black/40 border border-white/60 dark:border-white/10 p-6 sm:p-8 hover:-translate-y-1 transition-transform">
              <div className="flex items-center gap-2 text-sm font-medium text-slate-500 dark:text-slate-400">
                <Flame className="w-5 h-5 text-accent-500 animate-pulse" />
                Текущий стрик
              </div>
              <div className="mt-3 flex items-baseline gap-2">
                <span className="text-5xl font-bold text-slate-900 dark:text-white">
                  <CountUp to={12} />
                </span>
                <span className="text-sm text-slate-500 dark:text-slate-400">дней подряд</span>
              </div>
              <div className="mt-5 h-2 bg-slate-100 dark:bg-white/10 rounded-full overflow-hidden">
                <div className="h-full w-3/4 bg-gradient-to-r from-brand-500 to-accent-500 rounded-full" />
              </div>
              <div className="mt-5 flex gap-2">
                <span className="text-xs bg-slate-100 dark:bg-white/10 text-slate-600 dark:text-slate-300 px-3 py-1 rounded-full">Algebra</span>
                <span className="text-xs bg-slate-100 dark:bg-white/10 text-slate-600 dark:text-slate-300 px-3 py-1 rounded-full">Geometry</span>
              </div>
            </div>

            <div className="absolute -bottom-6 -left-6 bg-white dark:bg-white/[0.06] rounded-2xl shadow-xl border border-slate-100 dark:border-white/10 p-3 hidden sm:block">
              <div className="flex items-center gap-2 text-xs font-medium text-slate-600 dark:text-slate-300">
                <span className="w-2 h-2 rounded-full bg-green-500" />
                +1 день к стрику
              </div>
            </div>

            <div className="absolute -bottom-10 -right-4 bg-white/80 dark:bg-white/[0.06] backdrop-blur-xl rounded-2xl shadow-xl border border-white/60 dark:border-white/10 p-4 w-56 hidden sm:block">
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Вопрос дня</p>
              <p className="mt-1 text-sm font-semibold text-slate-900 dark:text-white">Чему равно 2² + 3²?</p>
              <div className="mt-2 flex gap-1">
                <span className="h-1.5 flex-1 rounded-full bg-brand-500" />
                <span className="h-1.5 flex-1 rounded-full bg-slate-200 dark:bg-white/10" />
                <span className="h-1.5 flex-1 rounded-full bg-slate-200 dark:bg-white/10" />
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}