'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { Plus, Minus } from 'lucide-react';

export function Faq() {
  const t = useTranslations('landing.faq');
  const [open, setOpen] = useState<number | null>(0);

  const items = [
    { q: t('q1'), a: t('a1') },
    { q: t('q2'), a: t('a2') },
    { q: t('q3'), a: t('a3') },
    { q: t('q4'), a: t('a4') },
    { q: t('q5'), a: t('a5') },
  ];

  return (
    <section id="faq" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
          <div className="lg:sticky lg:top-28">
            <div className="font-mono text-[11px] tracking-[0.25em] text-ion-700/70 dark:text-ion-300/60">// 04</div>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">{t('title')}</h2>

            {/* Мини-затмение (работает и в светлой, и в тёмной) */}
            <div className="relative mt-10 hidden h-48 w-48 lg:block">
              {[0, 1, 2].map((i) => (
                <span
                  key={i}
                  className="animate-ring-pulse absolute inset-0 rounded-full border border-ion-500/25 dark:border-ion-300/20"
                  style={{ animationDelay: `${i * 1.2}s` }}
                />
              ))}
              <span
                className="absolute left-1/2 top-1/2 h-24 w-40 -translate-x-1/2 -translate-y-1/2 rounded-full border border-solar-500/35 dark:border-accent-300/25"
                style={{ transform: 'translate(-50%, -50%) rotate(-18deg)' }}
              />
              <span
                className="absolute left-1/2 top-1/2 h-20 w-32 -translate-x-1/2 -translate-y-1/2 rounded-full border border-ion-500/25 dark:border-ion-300/20"
                style={{ transform: 'translate(-50%, -50%) rotate(28deg)' }}
              />
              <span className="absolute left-1/2 top-1/2 h-14 w-14 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#070a14] shadow-[0_0_46px_10px_rgba(245,158,11,0.55)] ring-2 ring-solar-500/80 dark:bg-black dark:shadow-[0_0_60px_12px_rgba(251,191,36,0.25)] dark:ring-accent-300/40" />
              <span className="absolute left-[62%] top-[36%] h-2 w-2 rounded-full bg-white shadow-[0_0_12px_4px_rgba(255,255,255,0.9)]" />
            </div>
          </div>

          <div className="divide-y divide-border border-y border-border">
            {items.map((item, i) => {
              const isOpen = open === i;
              return (
                <div key={i} className={`relative ${isOpen ? 'bg-card/60' : ''}`}>
                  {isOpen && (
                    <span className="absolute left-0 top-0 h-full w-px bg-gradient-to-b from-solar-500/80 via-ion-500/50 to-transparent" />
                  )}
                  <button
                    type="button"
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="group flex w-full items-start gap-4 px-1 py-5 text-left sm:px-4"
                    aria-expanded={isOpen}
                  >
                    <span className={`mt-0.5 font-mono text-[11px] tracking-widest ${isOpen ? 'text-solar-700 dark:text-accent-300' : 'text-muted-foreground/60 group-hover:text-ion-700 dark:group-hover:text-ion-300'}`}>
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <span className={`flex-1 text-sm font-medium sm:text-base ${isOpen ? 'text-foreground' : 'text-foreground/80 group-hover:text-foreground'}`}>
                      {item.q}
                    </span>
                    <span className={`relative flex h-7 w-7 shrink-0 items-center justify-center rounded-full border transition ${isOpen ? 'border-solar-500/60 bg-solar-500/10 text-solar-700 dark:text-accent-300' : 'border-border text-muted-foreground group-hover:border-ion-500/40 group-hover:text-ion-700 dark:group-hover:text-ion-200'}`}>
                      {isOpen ? <Minus className="h-3.5 w-3.5" /> : <Plus className="h-3.5 w-3.5" />}
                    </span>
                  </button>

                  <div className={`grid transition-all duration-300 ease-out ${isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}>
                    <div className="overflow-hidden">
                      <p className="pb-5 pl-9 pr-6 text-sm leading-relaxed text-muted-foreground sm:pl-12">{item.a}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}