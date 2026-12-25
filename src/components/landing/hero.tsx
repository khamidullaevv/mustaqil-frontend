import Link from 'next/link';
import { getTranslations } from 'next-intl/server';
import { ArrowRight, Flame, Orbit, Languages, BookOpen, GraduationCap } from 'lucide-react';
import { HeroBlackHole } from './hero-black-hole';

export async function Hero({ locale }: { locale: string }) {
  const t = await getTranslations({ locale, namespace: 'landing.hero' });
  const nav = await getTranslations({ locale, namespace: 'landing.nav' });

  const title = t('title');
  const accent = t('titleAccent');
  const idx = title.toLowerCase().indexOf(accent.toLowerCase());
  const hasAccent = idx !== -1;
  const before = hasAccent ? title.slice(0, idx) : title;
  const match = hasAccent ? title.slice(idx, idx + accent.length) : '';
  const after = hasAccent ? title.slice(idx + accent.length) : '';
  const accentAtEnd = hasAccent && idx + accent.length === title.length;

  const accentClass =
    'bg-gradient-to-r from-solar-600 via-solar-500 to-flare-500 dark:from-accent-200 dark:via-accent-400 dark:to-flare-400 bg-clip-text text-transparent';

  return (
    <section className="relative overflow-hidden pb-16 pt-28 sm:pt-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-6">
          <div className="relative z-10">
            <div className="inline-flex items-center gap-2 rounded-full border border-solar-600/30 bg-solar-500/10 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.2em] text-solar-700 dark:border-accent-400/25 dark:bg-accent-400/[0.06] dark:text-accent-200">
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-solar-500 opacity-70" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-solar-500" />
              </span>
              {t('badge')}
            </div>

            <h1 className="mt-6 text-balance font-semibold leading-[1.02] tracking-[-0.04em] text-foreground [font-size:clamp(2.25rem,5vw+1rem,4.5rem)]">
              {hasAccent && accentAtEnd ? (
                <>
                  <span>{before.trim()}</span>
                  <span className={`block ${accentClass}`}>{match}</span>
                </>
              ) : hasAccent ? (
                <>
                  {before}
                  <span className={accentClass}>{match}</span>
                  {after}
                </>
              ) : (
                title
              )}
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              {t('subtitle')}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                href="/register"
                className="group inline-flex h-12 items-center gap-2 rounded-full bg-gradient-to-r from-solar-400 via-solar-500 to-flare-500 px-6 text-sm font-semibold text-black shadow-[0_0_40px_-10px_rgba(245,158,11,0.85)] transition-[transform,filter] duration-300 hover:-translate-y-0.5 hover:brightness-105"
              >
                {t('cta')}
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
              </Link>
              <a
                href="#how"
                className="group inline-flex h-12 items-center gap-2 rounded-full border border-border bg-card/70 px-6 text-sm font-medium text-foreground transition-colors duration-300 hover:border-ion-500/50"
              >
                <Orbit className="h-4 w-4 text-ion-700 dark:text-ion-300 transition-transform duration-500 group-hover:rotate-90" />
                {nav('how')}
              </a>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
              <span className="inline-flex items-center gap-2">
                <Languages className="h-3.5 w-3.5 text-ion-700 dark:text-ion-300" />
                {t('chips.languages')}
              </span>
              <span className="inline-flex items-center gap-2">
                <BookOpen className="h-3.5 w-3.5 text-solar-700 dark:text-accent-300" />
                {t('chips.subjects')}
              </span>
              <span className="inline-flex items-center gap-2">
                <GraduationCap className="h-3.5 w-3.5 text-flare-600 dark:text-flare-400" />
                {t('chips.exam')}
              </span>
            </div>
          </div>

          {/* Правая колонка: дыра + HUD-спутники */}
          <div className="relative mx-auto w-full max-w-[560px]">
            <div className="absolute inset-x-8 top-1/2 h-px -translate-y-1/2 bg-gradient-to-r from-transparent via-border to-transparent" />

            <div className="relative z-10 mx-auto w-[86%] sm:w-[88%]">
              <HeroBlackHole locale={locale} />
            </div>

            {/* Спутник 1: База вопросов */}
            <div className="hud-panel pointer-events-none absolute left-0 top-2 z-20 hidden rounded-2xl px-3.5 py-2.5 md:block">
              <div className="font-mono text-[8px] uppercase tracking-[0.2em] text-muted-foreground">
                {t('questionsInBase')}
              </div>
              <div className="mt-0.5 font-mono text-base font-bold text-foreground">
                500+
              </div>
            </div>

            {/* Спутник 2: Стрик */}
            <div className="hud-panel absolute right-0 top-0 z-20 hidden w-[190px] rounded-2xl p-4 md:block">
              <div className="flex items-center justify-between font-mono text-[9px] uppercase tracking-[0.2em] text-muted-foreground">
                <span className="inline-flex items-center gap-1.5">
                  <Flame className="h-3.5 w-3.5 text-flare-600 dark:text-flare-400" />
                  {t('streakLabel')}
                </span>
                <span>01</span>
              </div>
              <div className="mt-2.5 flex items-end gap-1.5">
                <span className="text-3xl font-bold leading-none text-foreground">12</span>
                <span className="pb-0.5 text-xs text-muted-foreground">{t('days')}</span>
              </div>
              <div className="mt-2.5 h-px bg-gradient-to-r from-solar-500/60 via-solar-500/20 to-transparent" />
              <div className="mt-1.5 font-mono text-[10px] text-solar-700 dark:text-accent-300/80">
                {t('todayBadge')}
              </div>
            </div>

            {/* Спутник 3: Вопрос дня */}
            <div className="hud-panel pointer-events-none absolute bottom-6 left-0 z-20 hidden w-[220px] rounded-2xl p-4 md:block">
              <div className="font-mono text-[9px] uppercase tracking-[0.2em] text-ion-700 dark:text-ion-300/80">
                {t('questionLabel')}
              </div>
              <p className="mt-1.5 text-sm font-medium text-foreground">{t('questionText')}</p>
              <div className="mt-2.5 flex gap-1.5 font-mono text-[10px] text-muted-foreground">
                <span className="rounded border border-border px-1.5 py-0.5">{t('tagAlgebra')}</span>
                <span className="rounded border border-border px-1.5 py-0.5">{t('tagGeometry')}</span>
              </div>
            </div>

            {/* Мобильная компактная телеметрия вместо абсолютных карточек */}
            <div className="mt-4 grid grid-cols-2 gap-2 md:hidden">
              <div className="hud-panel rounded-xl px-3 py-2">
                <div className="font-mono text-[8px] uppercase tracking-[0.16em] text-muted-foreground">
                  {t('streakLabel')}
                </div>
                <div className="mt-0.5 flex items-baseline gap-1">
                  <span className="text-xl font-bold text-foreground">12</span>
                  <span className="text-[11px] text-muted-foreground">{t('days')}</span>
                </div>
              </div>
              <div className="hud-panel rounded-xl px-3 py-2">
                <div className="font-mono text-[8px] uppercase tracking-[0.16em] text-muted-foreground">
                  {t('questionsInBase')}
                </div>
                <div className="mt-0.5 text-xl font-bold text-foreground">500+</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}