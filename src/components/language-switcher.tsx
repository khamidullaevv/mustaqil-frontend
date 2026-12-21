'use client';

import { useState, useRef, useEffect } from 'react';
import { useLocale } from 'next-intl';
import { usePathname, useRouter } from 'next/navigation';
import { Globe, Check, ChevronDown } from 'lucide-react';

const locales = [
  { code: 'uz', label: "O'zbekcha", short: 'UZ' },
  { code: 'ru', label: 'Русский', short: 'RU' },
  { code: 'en', label: 'English', short: 'EN' },
];

export default function LanguageSwitcher() {
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('mousedown', onClick);
    return () => document.removeEventListener('mousedown', onClick);
  }, []);

  const switchTo = (code: string) => {
    const segments = pathname.split('/');
    segments[1] = code;
    router.push(segments.join('/'));
    setOpen(false);
  };

  const current = locales.find((l) => l.code === locale) ?? locales[0];

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen((v) => !v)}
        className="flex items-center gap-1.5 h-9 px-2.5 rounded-full text-sm font-medium
          bg-white/50 dark:bg-white/10 border border-white/60 dark:border-white/20
          backdrop-blur text-slate-700 dark:text-slate-200
          hover:bg-white/80 dark:hover:bg-white/15 hover:scale-105
          transition-all duration-300"
        aria-label="Change language"
      >
        <Globe className="w-4 h-4" />
        <span>{current.short}</span>
        <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-300 ${open ? 'rotate-180' : ''}`} />
      </button>

      <div
        className={`absolute right-0 mt-2 w-40 origin-top-right rounded-xl
          bg-white/90 dark:bg-slate-900/90 backdrop-blur-xl
          border border-white/60 dark:border-white/10 shadow-xl
          transition-all duration-200
          ${open ? 'opacity-100 scale-100 translate-y-0 pointer-events-auto' : 'opacity-0 scale-95 -translate-y-2 pointer-events-none'}`}
      >
        <div className="p-1.5">
          {locales.map((l) => (
            <button
              key={l.code}
              onClick={() => switchTo(l.code)}
              className="w-full flex items-center justify-between px-3 py-2 rounded-lg text-sm
                text-slate-700 dark:text-slate-200
                hover:bg-brand-50 dark:hover:bg-white/10 transition-colors"
            >
              <span>{l.label}</span>
              {l.code === locale && <Check className="w-4 h-4 text-brand-600 dark:text-accent-400" />}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}