'use client';

import { useEffect, useState } from 'react';
import type { LucideIcon } from 'lucide-react';

export interface Quote {
  icon: LucideIcon;
  title: string;
  text: string;
}

export function QuoteCarousel({ quotes }: { quotes: Quote[] }) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setIndex((i) => (i + 1) % quotes.length);
    }, 4500);
    return () => clearInterval(id);
  }, [quotes.length]);

  return (
    <div className="relative w-full h-[420px] flex items-center justify-center">
      {quotes.map((q, i) => {
        const Icon = q.icon;
        const isActive = i === index;
        return (
          <div
            key={i}
            aria-hidden={!isActive}
            className={[
              'absolute inset-0 flex items-center justify-center',
              'transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]',
              isActive
                ? 'opacity-100 scale-100 translate-y-0 blur-0 z-10'
                : 'opacity-0 scale-95 translate-y-8 blur-sm pointer-events-none z-0',
            ].join(' ')}
          >
            <div className="w-full max-w-md bg-white/70 dark:bg-white/[0.06] backdrop-blur-xl rounded-3xl border border-white/60 dark:border-white/10 shadow-2xl p-8 transition-colors duration-300">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-brand-600 to-accent-500 flex items-center justify-center text-white shadow-lg mb-5 transition-transform duration-500 hover:scale-110">
                <Icon className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white transition-colors duration-300">
                {q.title}
              </h3>
              <p className="mt-3 text-slate-600 dark:text-slate-300 leading-relaxed transition-colors duration-300">
                {q.text}
              </p>
            </div>
          </div>
        );
      })}

      {/* Индикаторы */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 flex gap-2">
        {quotes.map((_, dot) => (
          <button
            key={dot}
            onClick={() => setIndex(dot)}
            aria-label={`Go to quote ${dot + 1}`}
            className={[
              'h-1.5 rounded-full transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]',
              dot === index
                ? 'w-8 bg-brand-500'
                : 'w-2 bg-slate-300 dark:bg-white/20 hover:bg-brand-300',
            ].join(' ')}
          />
        ))}
      </div>
    </div>
  );
}