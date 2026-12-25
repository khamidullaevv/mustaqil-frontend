'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import {
  X,
  ArrowRight,
  Flame,
  Trophy,
  BookOpen,
  BarChart3,
  Languages,
  Sparkles,
} from 'lucide-react';

const COPY = {
  uz: {
    hint: 'Singulyarlikka bosing',
    eyebrow: 'MUSTAQIL // TIZIM HAQIDA',
    title: 'Har kuni Milliy sertifikatga tayyorgarlik',
    lead: 'Mustaqil — kuniga bitta topshiriq, seriya, reyting va zaif mavzular tahlili orqali Milliy sertifikatga muntazam tayyorlanish platformasi.',
    bullets: [
      'Kuniga bitta qisqa topshiriq — ritmni ushlab turadi',
      'Seriya va reyting — motivatsiya va raqobat',
      '6 fan va 3 til — o‘zingizga kerakli yo‘nalish',
      'Zaif mavzular tahlili — qayerda o‘sish kerakligi',
    ],
    cta: 'Bepul boshlash',
    login: 'Kirish',
    close: 'Yopish',
  },
  ru: {
    hint: 'Нажми на сингулярность',
    eyebrow: 'MUSTAQIL // О СИСТЕМЕ',
    title: 'Ежедневная подготовка к Milliy sertifikat',
    lead: 'Mustaqil — это платформа для регулярной подготовки к Milliy sertifikat: одно задание в день, стрики, рейтинг и аналитика слабых тем.',
    bullets: [
      'Одно короткое задание в день — держит ритм',
      'Стрики и рейтинг — мотивация и соревнование',
      '6 предметов и 3 языка — выбирай своё направление',
      'Аналитика слабых тем — видно, где расти',
    ],
    cta: 'Начать бесплатно',
    login: 'Войти',
    close: 'Закрыть',
  },
  en: {
    hint: 'Click the singularity',
    eyebrow: 'MUSTAQIL // ABOUT THE SYSTEM',
    title: 'Daily preparation for Milliy sertifikat',
    lead: 'Mustaqil is a platform for regular preparation for Milliy sertifikat: one task a day, streaks, leaderboard, and weak-topic analytics.',
    bullets: [
      'One short task a day — keeps the rhythm',
      'Streaks and leaderboard — motivation and competition',
      '6 subjects and 3 languages — pick your direction',
      'Weak-topic analytics — see where to grow',
    ],
    cta: 'Start free',
    login: 'Login',
    close: 'Close',
  },
} as const;

export function getIntroCopy(locale: string) {
  return COPY[locale as keyof typeof COPY] ?? COPY.en;
}

const ICONS = [Flame, Trophy, Languages, BarChart3];

export function SiteIntroModal({
  open,
  onClose,
  locale,
}: {
  open: boolean;
  onClose: () => void;
  locale: string;
}) {
  const copy = getIntroCopy(locale);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="intro-backdrop fixed inset-0 z-[100] flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label={copy.title}
      onClick={onClose}
    >
      <div className="absolute inset-0 bg-black/60 dark:bg-black/80" />

      {/* Горизонт событий: расходящееся кольцо */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[60vmin] w-[60vmin] -translate-x-1/2 -translate-y-1/2">
        <div className="intro-horizon absolute inset-0 rounded-full border border-accent-300/60" />
        <div
          className="intro-horizon absolute inset-0 rounded-full border border-ion-300/40"
          style={{ animationDelay: '0.25s' }}
        />
        <div className="intro-ring absolute inset-[12%] rounded-full border border-dashed border-white/15" />
        <div className="intro-ring-rev absolute inset-[24%] rounded-full border border-accent-300/20" />
      </div>

      <div
        className="intro-panel relative w-full max-w-2xl overflow-hidden rounded-3xl border border-border bg-card/95 p-6 text-card-foreground shadow-[0_30px_120px_-30px_rgba(0,0,0,0.8)] sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <span className="pointer-events-none absolute left-0 top-0 h-4 w-4 border-l border-t border-ion-300/50" />
        <span className="pointer-events-none absolute bottom-0 right-0 h-4 w-4 border-b border-r border-accent-300/50" />
        <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-ion-300/50 to-transparent" />

        <div className="flex items-start justify-between gap-4">
          <div className="intro-line" style={{ animationDelay: '0.05s' }}>
            <div className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.22em] text-ion-300">
              <Sparkles className="h-3.5 w-3.5 text-accent-300" />
              {copy.eyebrow}
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={copy.close}
            className="group inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-border bg-background/40 text-muted-foreground transition-colors hover:border-accent-300/50 hover:text-foreground"
          >
            <X className="h-4 w-4 transition-transform duration-500 group-hover:rotate-[360deg]" />
          </button>
        </div>

        <h2
          className="intro-line mt-4 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl"
          style={{ animationDelay: '0.12s' }}
        >
          {copy.title}
        </h2>

        <p
          className="intro-line mt-3 max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base"
          style={{ animationDelay: '0.2s' }}
        >
          {copy.lead}
        </p>

        <ul className="mt-6 grid gap-3 sm:grid-cols-2">
          {copy.bullets.map((b, i) => {
            const Icon = ICONS[i % ICONS.length];
            return (
              <li
                key={b}
                className="intro-line flex items-start gap-3 rounded-xl border border-border bg-background/40 p-3"
                style={{ animationDelay: `${0.28 + i * 0.08}s` }}
              >
                <span className="mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-border bg-card">
                  <Icon className="h-3.5 w-3.5 text-accent-300" />
                </span>
                <span className="text-sm leading-snug text-foreground/90">{b}</span>
              </li>
            );
          })}
        </ul>

        <div
          className="intro-line mt-7 flex flex-wrap items-center gap-3"
          style={{ animationDelay: '0.65s' }}
        >
          <Link
            href="/register"
            className="group inline-flex h-11 items-center gap-2 rounded-full border border-accent-300/40 bg-gradient-to-r from-accent-300 via-accent-400 to-flare-400 px-5 text-sm font-semibold text-black shadow-[0_0_30px_-10px_rgba(251,191,36,0.9)] transition-[transform,filter] duration-300 hover:-translate-y-0.5 hover:brightness-110"
          >
            {copy.cta}
            <ArrowRight className="h-4 w-4 transition-transform duration-700 group-hover:rotate-[360deg]" />
          </Link>
          <Link
            href="/login"
            className="inline-flex h-11 items-center gap-2 rounded-full border border-border bg-background/40 px-5 text-sm font-medium text-foreground transition-colors hover:border-ion-300/40"
          >
            {copy.login}
          </Link>
        </div>

        <div className="mt-6 flex items-center justify-between border-t border-border pt-4 font-mono text-[9px] uppercase tracking-[0.2em] text-muted-foreground">
          <span className="inline-flex items-center gap-2">
            <BookOpen className="h-3 w-3 text-ion-300" />
            SECTOR 01–06
          </span>
          <span className="inline-flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_2px_rgba(52,211,153,0.6)]" />
            SYSTEM READY
          </span>
        </div>
      </div>
    </div>
  );
}