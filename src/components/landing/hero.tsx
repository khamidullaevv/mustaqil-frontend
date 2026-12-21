import Link from 'next/link';
import { Flame, Sparkles, ArrowRight } from 'lucide-react';
import { Reveal } from '@/components/ui/reveal';

export function Hero({ locale }: { locale: string }) {
  return (
    <section className="relative overflow-hidden pt-28 pb-16 sm:pt-36 sm:pb-24">
      {/* градиентные пятна */}
      <div className="absolute -top-32 -right-32 w-[28rem] h-[28rem] bg-brand-200 rounded-full blur-3xl opacity-40 animate-pulse" />
      <div className="absolute -bottom-32 -left-32 w-[28rem] h-[28rem] bg-accent-200 rounded-full blur-3xl opacity-40 animate-pulse" />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 gap-12 items-center">
        <Reveal>
          <div>
            <span className="inline-flex items-center gap-1.5 text-sm font-medium bg-accent-100 text-accent-700 px-3 py-1.5 rounded-full">
              <Sparkles className="w-4 h-4" />
              Milliy sertifikat 2026
            </span>
            <h1 className="mt-5 text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-slate-900 leading-[1.08]">
              Готовься к Milliy sertifikat{' '}
              <span className="bg-gradient-to-r from-brand-600 to-accent-500 bg-clip-text text-transparent">
                каждый день
              </span>
            </h1>
            <p className="mt-5 text-lg text-slate-600 max-w-lg">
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
                className="inline-flex items-center justify-center border border-slate-300 rounded-full px-7 py-3.5 text-base font-medium text-slate-700 hover:bg-white hover:border-brand-300 transition-all"
              >
                Как это работает
              </a>
            </div>
          </div>
        </Reveal>

        <Reveal delay={150}>
          <div className="relative">
            {/* плавающая карточка стрика */}
            <div className="bg-white/80 backdrop-blur-xl rounded-3xl shadow-2xl shadow-slate-900/10 border border-white/60 p-6 sm:p-8 hover:-translate-y-1 transition-transform">
              <div className="flex items-center gap-2 text-sm font-medium text-slate-500">
                <Flame className="w-5 h-5 text-accent-500 animate-pulse" />
                Текущий стрик
              </div>
              <div className="mt-3 flex items-baseline gap-2">
                <span className="text-5xl font-bold text-slate-900">12</span>
                <span className="text-sm text-slate-500">дней подряд</span>
              </div>
              <div className="mt-5 h-2 bg-slate-100 rounded-full overflow-hidden">
                <div className="h-full w-3/4 bg-gradient-to-r from-brand-500 to-accent-500 rounded-full" />
              </div>
              <div className="mt-5 flex gap-2">
                <span className="text-xs bg-slate-100 text-slate-600 px-3 py-1 rounded-full">Algebra</span>
                <span className="text-xs bg-slate-100 text-slate-600 px-3 py-1 rounded-full">Geometry</span>
              </div>
            </div>
            {/* декоративная мини-карточка */}
            <div className="absolute -bottom-6 -left-6 bg-white rounded-2xl shadow-xl border border-slate-100 p-3 hidden sm:block">
              <div className="flex items-center gap-2 text-xs font-medium text-slate-600">
                <span className="w-2 h-2 rounded-full bg-green-500" />
                +1 день к стрику
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}