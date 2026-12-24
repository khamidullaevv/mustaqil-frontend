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
    const codes = locales.map((l) => l.code);
    if (codes.includes(segments[1])) {
      segments[1] = code;
      router.push(segments.join('/') || `/${code}`);
    } else {
      router.push(`/${code}${pathname === '/' ? '' : pathname}`);
    }
    setOpen(false);
  };

  const current = locales.find((l) => l.code === locale) ?? locales[0];

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen((v) => !v)}
        className="flex h-9 items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-2.5 text-sm font-medium text-slate-200 transition-colors duration-300 hover:border-white/20 hover:bg-white/[0.08]"
        aria-label="Change language"
      >
        <Globe className="h-4 w-4" />
        <span>{current.short}</span>
        <ChevronDown className={`h-3.5 w-3.5 transition-transform duration-300 ${open ? 'rotate-180' : ''}`} />
      </button>

      <div className={`absolute right-0 mt-2 w-40 origin-top-right rounded-xl border border-white/10 bg-[#080812]/98 shadow-[0_20px_60px_-20px_rgba(0,0,0,0.9)] transition-all duration-200 ${open ? 'pointer-events-auto translate-y-0 scale-100 opacity-100' : 'pointer-events-none -translate-y-2 scale-95 opacity-0'}`}>
        <div className="p-1.5">
          {locales.map((l) => (
            <button key={l.code} onClick={() => switchTo(l.code)} className="flex w-full items-center justify-between rounded-lg px-3 py-2 text-sm text-slate-300 transition-colors hover:bg-white/[0.06] hover:text-white">
              <span>{l.label}</span>
              {l.code === locale && <Check className="h-4 w-4 text-accent-300" />}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}