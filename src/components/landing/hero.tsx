import Link from 'next/link';
import { Flame, Sparkles, ArrowRight, Orbit, Star, Rocket, Globe2 } from 'lucide-react';
import { getTranslations } from 'next-intl/server';
import { Reveal } from '@/components/ui/reveal';
import { CountUp } from '@/components/ui/count-up';

export async function Hero({ locale }: { locale: string }) {
  const t = await getTranslations('landing.hero');

  return (
    <section className="relative overflow-hidden pt-32 pb-20 sm:pt-40 sm:pb-28">
      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-14 items-center">
        {/* Левая колонка */}
        <Reveal>
          <div>
            <span className="inline-flex items-center gap-1.5 text-sm font-medium bg-white/5 text-accent-300 border border-white/10 px-3 py-1.5 rounded-full backdrop-blur">
              <Sparkles className="w-4 h-4" />
              {t('badge')}
            </span>

            <h1 className="mt-5 text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-[1.05]">
              {t('title')}{' '}
              <span className="bg-gradient-to-r from-brand-400 via-fuchsia-400 to-accent-300 bg-clip-text text-transparent">
                {t('titleAccent')}
              </span>
            </h1>

            <p className="mt-5 text-lg text-slate-300 max-w-lg">
              {t('subtitle')}
            </p>

            {/* Инфо-чипы о сайте */}
            <div className="mt-7 flex flex-wrap gap-2.5">
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-200 bg-white/[0.06] border border-white/10 rounded-full px-3 py-1.5 backdrop-blur">
                <Globe2 className="w-3.5 h-3.5 text-brand-300" />
                3 языка
              </span>
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-200 bg-white/[0.06] border border-white/10 rounded-full px-3 py-1.5 backdrop-blur">
                <Star className="w-3.5 h-3.5 text-accent-300" />
                6 предметов
              </span>
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-200 bg-white/[0.06] border border-white/10 rounded-full px-3 py-1.5 backdrop-blur">
                <Rocket className="w-3.5 h-3.5 text-fuchsia-300" />
                Milliy sertifikat 2026
              </span>
            </div>

            <div className="mt-8 flex flex-col sm:flex-row gap-3">
              <Link
                href={`/${locale}/register`}
                className="group inline-flex items-center justify-center gap-2 bg-gradient-to-r from-brand-500 to-fuchsia-500 text-white rounded-full px-7 py-3.5 text-base font-semibold hover:-translate-y-0.5 transition-all duration-300 shadow-[0_0_50px_-10px_rgba(99,102,241,0.9)]"
              >
                {t('cta')}
                <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
              <a
                href="#how"
                className="inline-flex items-center justify-center border border-white/15 rounded-full px-7 py-3.5 text-base font-medium text-slate-200 hover:bg-white/5 hover:border-white/30 transition-all duration-300"
              >
                {t('how')}
              </a>
            </div>
          </div>
        </Reveal>

        {/* Правая колонка — орбитальная композиция */}
        <Reveal delay={150}>
          <div className="relative">
            {/* центральная карточка стрика */}
            <div className="relative z-10 bg-white/[0.05] backdrop-blur-2xl rounded-3xl border border-white/10 shadow-[0_0_90px_-25px_rgba(99,102,241,0.7)] p-6 sm:p-8 hover:-translate-y-1 transition-transform duration-500">
              <div className="flex items-center gap-2 text-sm font-medium text-slate-300">
                <Flame className="w-5 h-5 text-accent-400 animate-pulse" />
                {t('streakLabel')}
              </div>
              <div className="mt-3 flex items-baseline gap-2">
                <span className="text-5xl font-bold text-white">
                  <CountUp to={12} />
                </span>
                <span className="text-sm text-slate-400">{t('days')}</span>
              </div>
              <div className="mt-5 h-2 bg-white/10 rounded-full overflow-hidden">
                <div className="h-full w-3/4 bg-gradient-to-r from-brand-400 via-fuchsia-400 to-accent-400 rounded-full" />
              </div>
              <div className="mt-5 flex gap-2">
                <span className="text-xs bg-white/10 text-slate-200 px-3 py-1 rounded-full">{t('tagAlgebra')}</span>
                <span className="text-xs bg-white/10 text-slate-200 px-3 py-1 rounded-full">{t('tagGeometry')}</span>
              </div>
            </div>

            {/* орбитальное кольцо вокруг карточки */}
            <div className="absolute inset-0 -m-10 rounded-full border border-white/10 animate-spin-slow pointer-events-none" />
            <div className="absolute inset-0 -m-20 rounded-full border border-white/5 animate-spin-slow-reverse pointer-events-none" />

            {/* спутник — число вопросов */}
            <div className="absolute -top-8 -right-6 z-20 bg-white/[0.06] backdrop-blur-xl rounded-2xl border border-white/10 px-4 py-3 hidden sm:flex items-center gap-2 animate-float">
              <Orbit className="w-4 h-4 text-brand-300" />
              <div>
                <div className="text-xs text-slate-400">Вопросов в базе</div>
                <div className="text-sm font-bold text-white">500+</div>
              </div>
            </div>

            {/* карточка вопроса */}
            <div className="absolute -bottom-10 -left-6 z-20 bg-white/[0.06] backdrop-blur-xl rounded-2xl border border-white/10 p-4 w-56 hidden sm:block animate-float-slow">
              <p className="text-xs font-medium text-slate-400">{t('questionLabel')}</p>
              <p className="mt-1 text-sm font-semibold text-white">{t('questionText')}</p>
              <div className="mt-2 flex gap-1">
                <span className="h-1.5 flex-1 rounded-full bg-brand-400" />
                <span className="h-1.5 flex-1 rounded-full bg-white/10" />
                <span className="h-1.5 flex-1 rounded-full bg-white/10" />
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}