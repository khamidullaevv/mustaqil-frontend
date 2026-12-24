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
            <div className="font-mono text-[11px] tracking-[0.25em] text-ion-300/60">
              // 04
            </div>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              {t('title')}
            </h2>

            <div className="relative mt-10 hidden h-48 w-48 lg:block">
              {[0, 1, 2].map((i) => (
                <span
                  key={i}
                  className="animate-ring-pulse absolute inset-0 rounded-full border border-ion-300/20"
                  style={{ animationDelay: `${i * 1.2}s` }}
                />
              ))}
              <span className="absolute left-1/2 top-1/2 h-14 w-14 -translate-x-1/2 -translate-y-1/2 rounded-full bg-black shadow-[0_0_60px_12px_rgba(251,191,36,0.22)] ring-1 ring-accent-300/40" />
              <span
                className="absolute left-1/2 top-1/2 h-24 w-24 rounded-full border border-accent-300/20"
                style={{
                  transform:
                    'translate(-50%, -50%) scaleX(1.9) rotate(-18deg)',
                }}
              />
              <span
                className="absolute left-1/2 top-1/2 h-24 w-24 rounded-full border border-ion-300/15"
                style={{
                  transform:
                    'translate(-50%, -50%) scaleX(1.5) rotate(32deg)',
                }}
              />
            </div>
          </div>

          <div className="divide-y divide-white/[0.07] border-y border-white/[0.07]">
            {items.map((item, i) => {
              const isOpen = open === i;
              return (
                <div
                  key={i}
                  className={`relative ${isOpen ? 'bg-white/[0.015]' : ''}`}
                >
                  {isOpen && (
                    <span className="absolute left-0 top-0 h-full w-px bg-gradient-to-b from-accent-300/70 via-ion-300/40 to-transparent" />
                  )}

                  <button
                    type="button"
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="group flex w-full items-start gap-4 px-1 py-5 text-left sm:px-4"
                    aria-expanded={isOpen}
                  >
                    <span
                      className={`mt-0.5 font-mono text-[11px] tracking-widest ${
                        isOpen
                          ? 'text-accent-300'
                          : 'text-slate-600 group-hover:text-ion-300/70'
                      }`}
                    >
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <span
                      className={`flex-1 text-sm font-medium sm:text-base ${
                        isOpen
                          ? 'text-white'
                          : 'text-slate-300 group-hover:text-white'
                      }`}
                    >
                      {item.q}
                    </span>
                    <span
                      className={`relative flex h-7 w-7 shrink-0 items-center justify-center rounded-full border transition ${
                        isOpen
                          ? 'border-accent-300/50 bg-accent-300/10 text-accent-300'
                          : 'border-white/10 text-slate-500 group-hover:border-ion-300/30 group-hover:text-ion-200'
                      }`}
                    >
                      {isOpen ? (
                        <Minus className="h-3.5 w-3.5" />
                      ) : (
                        <Plus className="h-3.5 w-3.5" />
                      )}
                    </span>
                  </button>

                  <div
                    className={`grid transition-all duration-300 ease-out ${
                      isOpen
                        ? 'grid-rows-[1fr] opacity-100'
                        : 'grid-rows-[0fr] opacity-0'
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="pb-5 pl-9 pr-6 text-sm leading-relaxed text-slate-400 sm:pl-12">
                        {item.a}
                      </p>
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