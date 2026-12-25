'use client';

import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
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
  Target,
  Layers,
  ShieldCheck,
  Compass,
} from 'lucide-react';

const COPY = {
  uz: {
    hint: 'Singulyarlikka bosing',
    eyebrow: 'MUSTAQIL // TIZIM HAQIDA',
    title: 'Har kuni Milliy sertifikatga tayyorgarlik',
    lead:
      'Mustaqil — O‘zbekistondagi Milliy sertifikat imtihoniga muntazam tayyorgarlik ko‘rish uchun yaratilgan kosmik o‘quv tizimi. Bizning yondashuv: kuniga bitta kichik topshiriq, seriya, reyting va zaif mavzular tahlili. Maqsad — imtihon oldidan panikaga tushmaslik, balki har kuni barqaror rivojlanish.',
    sections: [
      {
        title: 'Mustaqil nima qiladi?',
        text:
          'Platforma 6 asosiy fanni (matematika, fizika, ingliz tili, kimyo, biologiya, tarix) qamrab oladi va 500 dan ortiq savol bazasidan har kunga mos topshiriq tanlab beradi. Siz faqat bir necha daqiqa vaqt sarflaysiz — tizim esa bilim xaritasini, seriyani va zaif nuqtalarni kuzatib boradi.',
      },
      {
        title: 'Uch qadamli tizim',
        steps: [
          'Fanni tanlang — o‘zingizga kerakli yo‘nalish va mavzularni belgilang.',
          'Har kuni bitta topshiriqni yeching — seriya saqlanadi va ball oshadi.',
          'Natijani tahlil qiling — qaysi mavzular kuchli, qayerda o‘sish kerakligini ko‘ring.',
        ],
      },
      {
        title: 'Nega bu ishlaydi?',
        text:
          'Katta imtihonga bir kechada tayyorlanib bo‘lmaydi. Mustaqil kichik kunlik odatni shakllantiradi: takrorlash, tezkor fikr-mulohaza, reytingdagi raqobat va vizual taraqqiyot. Bu miyaga bilimni uzoq muddatli xotiraga mustahkamlashga yordam beradi.',
      },
    ],
    bullets: [
      'Kuniga bitta qisqa topshiriq — ortiqcha yuklamasdan ritm',
      'Seriya va reyting — motivatsiya va sog‘lom raqobat',
      '6 fan va 3 til — interfeys o‘zbek, rus va ingliz tillarida',
      'Zaif mavzular tahlili — aniq qayerda ishlash kerakligi',
      'Milliy sertifikat 2026 formatiga mos savollar',
      'Telefonda ham, kompyuterda ham qulay kosmik interfeys',
    ],
    stats: [
      { label: 'Savollar bazasi', value: '500+' },
      { label: 'Fanlar', value: '6' },
      { label: 'Tillar', value: '3' },
      { label: 'Kunlik ritm', value: '1 vazifa' },
    ],
    cta: 'Bepul boshlash',
    login: 'Kirish',
    close: 'Yopish',
  },
  ru: {
    hint: 'Нажми на сингулярность',
    eyebrow: 'MUSTAQIL // О СИСТЕМЕ',
    title: 'Ежедневная подготовка к Milliy sertifikat',
    lead:
      'Mustaqil — это образовательная космическая система для регулярной подготовки к экзамену Milliy sertifikat в Узбекистане. Наш подход: одно короткое задание в день, стрик, рейтинг и аналитика слабых тем. Цель — не паниковать перед экзаменом, а стабильно расти каждый день.',
    sections: [
      {
        title: 'Что делает Mustaqil?',
        text:
          'Платформа охватывает 6 ключевых предметов (математика, физика, английский, химия, биология, история) и из базы 500+ вопросов подбирает задание на каждый день. Вы тратите всего несколько минут, а система ведёт карту знаний, стрик и слабые места.',
      },
      {
        title: 'Три шага системы',
        steps: [
          'Выберите предмет — направление и темы, которые нужны именно вам.',
          'Решайте по одной задаче в день — стрик сохраняется, баллы растут.',
          'Анализируйте результат — видно сильные темы и где ещё нужно подтянуть.',
        ],
      },
      {
        title: 'Почему это работает?',
        text:
          'К большому экзамену нельзя подготовиться за одну ночь. Mustaqil формирует маленькую ежедневную привычку: повторение, быстрая обратная связь, соревнование в рейтинге и визуальный прогресс. Это помогает мозгу закреплять знания в долговременной памяти.',
      },
    ],
    bullets: [
      'Одно короткое задание в день — ритм без перегрузки',
      'Стрики и рейтинг — мотивация и здоровая конкуренция',
      '6 предметов и 3 языка — интерфейс на узбекском, русском и английском',
      'Аналитика слабых тем — точно видно, где работать',
      'Вопросы под формат Milliy sertifikat 2026',
      'Удобный космический интерфейс на телефоне и компьютере',
    ],
    stats: [
      { label: 'База вопросов', value: '500+' },
      { label: 'Предметов', value: '6' },
      { label: 'Языка', value: '3' },
      { label: 'Дневной ритм', value: '1 задача' },
    ],
    cta: 'Начать бесплатно',
    login: 'Войти',
    close: 'Закрыть',
  },
  en: {
    hint: 'Click the singularity',
    eyebrow: 'MUSTAQIL // ABOUT THE SYSTEM',
    title: 'Daily preparation for Milliy sertifikat',
    lead:
      'Mustaqil is a cosmic learning system built for consistent preparation for the Milliy sertifikat exam in Uzbekistan. Our approach: one short task a day, streaks, leaderboard, and weak-topic analytics. The goal is to grow steadily every day instead of panicking before the exam.',
    sections: [
      {
        title: 'What does Mustaqil do?',
        text:
          'The platform covers 6 core subjects (mathematics, physics, English, chemistry, biology, history) and picks a daily task from a 500+ question base. You spend just a few minutes a day while the system tracks your knowledge map, streak, and weak spots.',
      },
      {
        title: 'Three-step system',
        steps: [
          'Choose a subject — set the direction and topics you actually need.',
          'Solve one task a day — keep your streak alive and earn points.',
          'Review analytics — see strong topics and where to improve.',
        ],
      },
      {
        title: 'Why does it work?',
        text:
          'You cannot cram for a major exam overnight. Mustaqil builds a small daily habit: spaced repetition, fast feedback, leaderboard competition, and visual progress. This helps your brain lock knowledge into long-term memory.',
      },
    ],
    bullets: [
      'One short task a day — rhythm without overload',
      'Streaks and leaderboard — motivation and healthy competition',
      '6 subjects and 3 languages — Uzbek, Russian, and English UI',
      'Weak-topic analytics — know exactly where to work',
      'Questions aligned with the Milliy sertifikat 2026 format',
      'Cosmic, responsive UI on both mobile and desktop',
    ],
    stats: [
      { label: 'Question base', value: '500+' },
      { label: 'Subjects', value: '6' },
      { label: 'Languages', value: '3' },
      { label: 'Daily rhythm', value: '1 task' },
    ],
    cta: 'Start free',
    login: 'Login',
    close: 'Close',
  },
} as const;

export function getIntroCopy(locale: string) {
  return COPY[locale as keyof typeof COPY] ?? COPY.en;
}

const BULLET_ICONS = [Flame, Trophy, Languages, BarChart3, Target, Layers];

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
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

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

  if (!open || !mounted) return null;

  return createPortal(
    <div
      className="intro-backdrop fixed inset-0 z-[200] flex items-center justify-center p-3 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={copy.title}
      onClick={onClose}
    >
      <div className="absolute inset-0 bg-slate-950/55 dark:bg-black/80 backdrop-blur-[3px]" />

      {/* Горизонт событий */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[72vmin] w-[72vmin] -translate-x-1/2 -translate-y-1/2">
        <div className="intro-horizon absolute inset-0 rounded-full border-2 border-solar-500/60 dark:border-accent-300/60" />
        <div
          className="intro-horizon absolute inset-0 rounded-full border border-ion-500/50 dark:border-ion-300/40"
          style={{ animationDelay: '0.22s' }}
        />
        <div className="intro-ring absolute inset-[14%] rounded-full border border-dashed border-slate-900/15 dark:border-white/15" />
        <div className="intro-ring-rev absolute inset-[26%] rounded-full border border-solar-600/25 dark:border-accent-300/20" />
      </div>

      <div
        className="intro-panel hud-panel hud-bracket-tl hud-bracket-br relative flex max-h-[88vh] w-full max-w-4xl flex-col overflow-hidden rounded-3xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Верхняя световая линия */}
        <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-ion-500/60 to-transparent dark:via-ion-300/60" />

        {/* Шапка */}
        <div className="relative flex shrink-0 items-start justify-between gap-4 border-b border-border px-5 py-4 sm:px-8 sm:py-5">
          <div className="intro-line" style={{ animationDelay: '0.04s' }}>
            <div className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.22em] text-ion-700 dark:text-ion-300">
              <Sparkles className="h-3.5 w-3.5 text-solar-600 dark:text-accent-300" />
              {copy.eyebrow}
            </div>
            <h2 className="mt-2 text-xl font-bold tracking-tight text-foreground sm:text-2xl lg:text-3xl">
              {copy.title}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={copy.close}
            className="group inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-border bg-background/60 text-muted-foreground transition-colors hover:border-solar-500/60 hover:text-foreground"
          >
            <X className="h-4 w-4 transition-transform duration-500 group-hover:rotate-[360deg]" />
          </button>
        </div>

        {/* Контент со скроллом */}
        <div className="relative flex-1 overflow-y-auto px-5 py-5 sm:px-8 sm:py-6">
          <p
            className="intro-line max-w-3xl text-sm leading-relaxed text-muted-foreground sm:text-base"
            style={{ animationDelay: '0.1s' }}
          >
            {copy.lead}
          </p>

          {/* Статистика */}
          <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {copy.stats.map((s, i) => (
              <div
                key={s.label}
                className="intro-line rounded-2xl border border-border bg-background/50 px-4 py-3"
                style={{ animationDelay: `${0.15 + i * 0.06}s` }}
              >
                <div className="font-mono text-[9px] uppercase tracking-[0.18em] text-muted-foreground">
                  {s.label}
                </div>
                <div className="mt-1 text-xl font-bold text-foreground sm:text-2xl">
                  {s.value}
                </div>
              </div>
            ))}
          </div>

          {/* Секции */}
          <div className="mt-7 grid gap-5 lg:grid-cols-3">
            {copy.sections.map((sec, idx) => (
              <div
                key={sec.title}
                className="intro-line rounded-2xl border border-border bg-background/45 p-4 sm:p-5"
                style={{ animationDelay: `${0.28 + idx * 0.08}s` }}
              >
                <div className="inline-flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.2em] text-solar-700 dark:text-accent-300">
                  {idx === 0 ? <Compass className="h-3.5 w-3.5" /> : idx === 1 ? <ShieldCheck className="h-3.5 w-3.5" /> : <Target className="h-3.5 w-3.5" />}
                  0{idx + 1}
                </div>
                <h3 className="mt-2 text-base font-semibold text-foreground">
                  {sec.title}
                </h3>

                {'text' in sec && sec.text && (
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {sec.text}
                  </p>
                )}

                {'steps' in sec && sec.steps && (
                  <ol className="mt-3 space-y-2.5">
                    {sec.steps.map((st, i) => (
                      <li key={st} className="flex gap-2.5 text-sm leading-snug text-foreground/90">
                        <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-border bg-card font-mono text-[10px] text-ion-700 dark:text-ion-300">
                          {i + 1}
                        </span>
                        <span>{st}</span>
                      </li>
                    ))}
                  </ol>
                )}
              </div>
            ))}
          </div>

          {/* Буллеты */}
          <div className="mt-7">
            <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted-foreground">
              // SYSTEM CAPABILITIES
            </div>
            <ul className="mt-3 grid gap-2.5 sm:grid-cols-2">
              {copy.bullets.map((b, i) => {
                const Icon = BULLET_ICONS[i % BULLET_ICONS.length];
                return (
                  <li
                    key={b}
                    className="intro-line flex items-start gap-3 rounded-xl border border-border bg-card/70 px-3.5 py-3"
                    style={{ animationDelay: `${0.5 + i * 0.05}s` }}
                  >
                    <span className="mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-border bg-background text-solar-700 dark:text-accent-300">
                      <Icon className="h-3.5 w-3.5" />
                    </span>
                    <span className="text-sm leading-snug text-foreground/90">{b}</span>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        {/* Футер модалки */}
        <div className="relative flex shrink-0 flex-wrap items-center justify-between gap-3 border-t border-border px-5 py-4 sm:px-8">
          <div className="intro-line flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.2em] text-muted-foreground" style={{ animationDelay: '0.75s' }}>
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 shadow-[0_0_8px_2px_rgba(16,185,129,0.5)]" />
            SYSTEM READY
          </div>

          <div className="intro-line flex items-center gap-2.5" style={{ animationDelay: '0.8s' }}>
            <Link
              href="/login"
              className="inline-flex h-10 items-center rounded-full border border-border bg-background/60 px-4 text-sm font-medium text-foreground transition-colors hover:border-ion-500/50"
            >
              {copy.login}
            </Link>
            <Link
              href="/register"
              className="group inline-flex h-10 items-center gap-2 rounded-full border border-solar-600/40 bg-gradient-to-r from-solar-400 via-solar-500 to-flare-500 px-5 text-sm font-semibold text-black shadow-[0_0_28px_-10px_rgba(245,158,11,0.9)] transition-[transform,filter] hover:-translate-y-0.5 hover:brightness-105"
            >
              {copy.cta}
              <ArrowRight className="h-4 w-4 transition-transform duration-700 group-hover:rotate-[360deg]" />
            </Link>
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
}