import Link from 'next/link';
import { Flame, Sparkles, ArrowRight, Orbit, Star, Rocket, Globe2 } from 'lucide-react';
import { getTranslations } from 'next-intl/server';
import { Reveal } from '@/components/ui/reveal';
import { CountUp } from '@/components/ui/count-up';

export async function Hero({ locale }: { locale: string }) {
  const t = await getTranslations('landing.hero');

  return (
    <section className="relative overflow-hidden pt-36 pb-24 sm:pt-44 sm:pb-32">
      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-16 items-center">
        <Reveal>
          <div>
            <span className="inline-flex items-center gap-1.5 text-sm font-medium bg-[#f5c518]/[0.08] text-[#f5c518] border border-[#f5c518]/20 px-3 py-1.5 rounded-full">
              <Sparkles className="w-4 h-4" />
              {t('badge')}
            </span>

            <h1 className="mt-6 text-5xl sm:text-6xl lg:text-7xl font-bold tracking-[-0.03em] text-white leading-[0.95]">
              {t('title')}{' '}
              <span className="text-[#f5c518]">{t('titleAccent')}</span>
            </h1>

            <p className="mt-7 text-lg text-slate-400 max-w-lg leading-relaxed">
              {t('subtitle')}
            </p>

            <div className="mt-8 flex flex-wrap gap-2.5">
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-400 bg-white/[0.02] border border-white/[0.06] rounded-full px-3 py-1.5">
                <Globe2 className="w-3.5 h-3.5 text-[#f5c518]" />
                {t('chips.languages')}
              </span>
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-400 bg-white/[0.02] border border-white/[0.06] rounded-full px-3 py-1.5">
                <Star className="w-3.5 h-3.5 text-[#f5c518]" />
                {t('chips.subjects')}
              </span>
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-400 bg-white/[0.02] border border-white/[0.06] rounded-full px-3 py-1.5">
                <Rocket className="w-3.5 h-3.5 text-[#f5c518]" />
                {t('chips.exam')}
              </span>
            </div>

            <div className="mt-10 flex flex-col sm:flex-row gap-3">
              <Link
                href={`/${locale}/register`}
                className="group inline-flex items-center justify-center gap-2 bg-[#f5c518] text-black rounded-full px-7 py-3.5 text-base font-semibold hover:bg-[#d4a80a] transition-colors duration-500"
              >
                {t('cta')}
                <ArrowRight className="w-4 h-4 transition-transform duration-500 group-hover:translate-x-1" />
              </Link>
              <a
                href="#how"
                className="inline-flex items-center justify-center border border-white/[0.1] rounded-full px-7 py-3.5 text-base font-medium text-slate-300 hover:border-[#f5c518]/50 hover:text-[#f5c518] transition-colors duration-500"
              >
                {t('how')}
              </a>
            </div>
          </div>
        </Reveal>

        <Reveal delay={200}>
          <div className="relative">
            <div className="relative z-10 bg-[#111111] border border-white/[0.06] rounded-3xl p-7 hover:border-[#f5c518]/30 transition-colors duration-700">
              <div className="flex items-center gap-2 text-sm font-medium text-slate-400">
                <Flame className="w-5 h-5 text-[#f5c518] animate-breathe" />
                {t('streakLabel')}
              </div>
              <div className="mt-3 flex items-baseline gap-2">
                <span className="text-6xl font-bold text-white tracking-tight">
                  <CountUp to={12} />
                </span>
                <span className="text-sm text-slate-500">{t('days')}</span>
              </div>
              <div className="mt-6 h-px bg-white/[0.06] overflow-hidden">
                <div className="h-full w-3/4 bg-[#f5c518]" />
              </div>
              <div className="mt-6 flex gap-2">
                <span className="text-xs text-slate-500 border border-white/[0.06] px-3 py-1 rounded-full">{t('tagAlgebra')}</span>
                <span className="text-xs text-slate-500 border border-white/[0.06] px-3 py-1 rounded-full">{t('tagGeometry')}</span>
              </div>
            </div>

            <div className="absolute inset-0 -m-10 rounded-full border border-[#f5c518]/[0.08] orbit-cw pointer-events-none" />
            <div className="absolute inset-0 -m-20 rounded-full border border-white/[0.03] orbit-ccw pointer-events-none" />

            <div className="absolute -top-8 -right-6 z-20 bg-[#0e0e0e] border border-white/[0.06] rounded-2xl px-4 py-3 hidden sm:flex items-center gap-2 animate-float">
              <Orbit className="w-4 h-4 text-[#f5c518]" />
              <div>
                <div className="text-[11px] text-slate-500">{t('questionsInBase')}</div>
                <div className="text-sm font-bold text-white">500+</div>
              </div>
            </div>

            <div className="absolute -bottom-10 -left-6 z-20 bg-[#0e0e0e] border border-white/[0.06] rounded-2xl p-4 w-56 hidden sm:block animate-float-slow">
              <p className="text-[11px] font-medium text-slate-500">{t('questionLabel')}</p>
              <p className="mt-1 text-sm font-semibold text-white">{t('questionText')}</p>
              <div className="mt-3 flex gap-1">
                <span className="h-px flex-1 bg-[#f5c518]" />
                <span className="h-px flex-1 bg-white/[0.08]" />
                <span className="h-px flex-1 bg-white/[0.08]" />
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}