import Link from "next/link";
import { getTranslations } from "next-intl/server";
import {
  ArrowRight,
  Flame,
  Orbit,
  Languages,
  BookOpen,
  GraduationCap,
} from "lucide-react";
import { BlackHole } from "./black-hole";
import { HeroBlackHole } from "./hero-black-hole";

export async function Hero({ locale }: { locale: string }) {
  const t = await getTranslations({ locale, namespace: "landing.hero" });
  const nav = await getTranslations({ locale, namespace: "landing.nav" });

  const title = t("title");
  const accent = t("titleAccent");
  const idx = title.toLowerCase().indexOf(accent.toLowerCase());
  const hasAccent = idx !== -1;
  const before = hasAccent ? title.slice(0, idx) : title;
  const match = hasAccent ? title.slice(idx, idx + accent.length) : "";
  const after = hasAccent ? title.slice(idx + accent.length) : "";
  const accentAtEnd = hasAccent && idx + accent.length === title.length;

  const accentClass =
    "bg-gradient-to-r from-accent-200 via-accent-400 to-flare-400 bg-clip-text text-transparent";

  return (
    <section className="relative overflow-hidden pb-16 pt-28 sm:pt-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-6">
          <div className="relative z-10">
            <div className="inline-flex items-center gap-2 rounded-full border border-accent-400/25 bg-accent-400/[0.06] px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.2em] text-accent-200">
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent-300 opacity-70" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-accent-300" />
              </span>
              {t("badge")}
            </div>

            <h1 className="mt-6 text-balance text-4xl font-semibold leading-[1.02] tracking-[-0.04em] text-white sm:text-5xl lg:text-6xl xl:text-7xl">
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

            <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-300/80 sm:text-lg">
              {t("subtitle")}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                href={`/${locale}/register`}
                className="group inline-flex h-12 items-center gap-2 rounded-full bg-gradient-to-r from-accent-300 via-accent-400 to-flare-400 px-6 text-sm font-semibold text-black shadow-[0_0_40px_-10px_rgba(251,191,36,0.8)] transition-[transform,filter] duration-300 hover:-translate-y-0.5 hover:brightness-110"
              >
                {t("cta")}
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
              </Link>
              <a
                href="#how"
                className="group inline-flex h-12 items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-6 text-sm font-medium text-slate-200 transition-[border-color,background-color,color] duration-300 hover:border-ion-300/40 hover:bg-ion-300/[0.06] hover:text-white"
              >
                <Orbit className="h-4 w-4 text-ion-300 transition-transform duration-500 group-hover:rotate-90" />
                {nav("how")}
              </a>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 font-mono text-[10px] uppercase tracking-[0.2em] text-slate-400">
              <span className="inline-flex items-center gap-2">
                <Languages className="h-3.5 w-3.5 text-ion-300" />
                {t("chips.languages")}
              </span>
              <span className="inline-flex items-center gap-2">
                <BookOpen className="h-3.5 w-3.5 text-accent-300" />
                {t("chips.subjects")}
              </span>
              <span className="inline-flex items-center gap-2">
                <GraduationCap className="h-3.5 w-3.5 text-flare-400" />
                {t("chips.exam")}
              </span>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-[560px]">
            <div className="absolute inset-x-8 top-1/2 h-px -translate-y-1/2 bg-gradient-to-r from-transparent via-white/10 to-transparent" />

            <div className="relative z-10">
              <HeroBlackHole locale={locale} />
            </div>
            <svg
              className="pointer-events-none absolute inset-0 z-20 hidden h-full w-full md:block"
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
              fill="none"
            >
              <defs>
                <linearGradient id="hero-beam" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#67e8f9" stopOpacity="0.5" />
                  <stop offset="100%" stopColor="#fbbf24" stopOpacity="0.15" />
                </linearGradient>
              </defs>
              <path
                d="M 80 16 Q 66 30 52 48"
                stroke="url(#hero-beam)"
                strokeWidth="1"
                strokeDasharray="3 6"
                vectorEffect="non-scaling-stroke"
                className="animate-dash"
              />
              <path
                d="M 20 16 Q 36 32 48 48"
                stroke="url(#hero-beam)"
                strokeWidth="1"
                strokeDasharray="3 6"
                vectorEffect="non-scaling-stroke"
                className="animate-dash"
              />
              <path
                d="M 26 84 Q 40 68 49 52"
                stroke="url(#hero-beam)"
                strokeWidth="1"
                strokeDasharray="3 6"
                vectorEffect="non-scaling-stroke"
                className="animate-dash"
              />
            </svg>

            <div className="animate-float-y absolute left-2 top-2 z-30 hidden md:block">
              <div className="font-mono text-[9px] uppercase tracking-[0.2em] text-slate-500">
                {t("questionsInBase")}
              </div>
              <div className="mt-1 font-mono text-sm text-white">500+</div>
            </div>

            <div className="absolute right-0 top-2 z-30 hidden w-[190px] rounded-2xl border border-white/10 bg-[#07070f]/95 p-4 shadow-[0_20px_60px_-20px_rgba(0,0,0,0.9)] md:block">
              <div className="flex items-center justify-between font-mono text-[9px] uppercase tracking-[0.2em] text-slate-400">
                <span className="inline-flex items-center gap-1.5">
                  <Flame className="h-3.5 w-3.5 text-flare-400" />
                  {t("streakLabel")}
                </span>
                <span>01</span>
              </div>
              <div className="mt-3 flex items-end gap-1.5">
                <span className="text-4xl font-semibold leading-none text-white">
                  12
                </span>
                <span className="pb-1 text-xs text-slate-400">{t("days")}</span>
              </div>
              <div className="mt-3 h-px bg-gradient-to-r from-accent-400/60 via-accent-400/20 to-transparent" />
              <div className="mt-2 font-mono text-[10px] text-accent-300/80">
                {t("todayBadge")}
              </div>
            </div>

            <div className="absolute bottom-4 left-0 z-30 hidden w-[220px] rounded-2xl border border-white/10 bg-[#07070f]/95 p-4 shadow-[0_20px_60px_-20px_rgba(0,0,0,0.9)] md:block">
              <div className="font-mono text-[9px] uppercase tracking-[0.2em] text-ion-300/70">
                {t("questionLabel")}
              </div>
              <p className="mt-2 text-sm text-white">{t("questionText")}</p>
              <div className="mt-3 flex gap-1.5 font-mono text-[10px] text-slate-400">
                <span className="rounded border border-white/10 px-1.5 py-0.5">
                  {t("tagAlgebra")}
                </span>
                <span className="rounded border border-white/10 px-1.5 py-0.5">
                  {t("tagGeometry")}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
