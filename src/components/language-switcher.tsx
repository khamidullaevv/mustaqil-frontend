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
const codes = locales.map((l) => l.code);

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
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', onClick);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onClick);
      document.removeEventListener('keydown', onKey);
    };
  }, []);

  const switchTo = (code: string) => {
    if (code === locale) {
      setOpen(false);
      return;
    }

    let path = pathname || '/';
    const parts = path.split('/');
    // Если в начале уже есть локаль — заменяем, иначе добавляем
    if (parts[1] && codes.includes(parts[1])) {
      parts[1] = code;
      path = parts.join('/');
    } else {
      path = `/${code}${path === '/' ? '' : path}`;
    }

    // next/navigation router с полным путём + refresh
    router.push(path);
    router.refresh();
    setOpen(false);
  };

  const current = locales.find((l) => l.code === locale) ?? locales[0];

  return (
    <div ref={ref} className="relative z-[60]">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="flex h-9 items-center gap-1.5 rounded-full border border-border bg-card/70 px-2.5 text-sm font-medium text-foreground transition-colors duration-300 hover:border-ion-300/40 hover:bg-card"
        aria-label="Change language"
        aria-expanded={open}
      >
        <Globe className="h-4 w-4 text-ion-300" />
        <span>{current.short}</span>
        <ChevronDown
          className={`h-3.5 w-3.5 transition-transform duration-300 ${
            open ? 'rotate-180' : ''
          }`}
        />
      </button>

      {open && (
        <div className="absolute right-0 top-full z-[70] mt-2 w-44 origin-top-right rounded-xl border border-border bg-popover p-1.5 text-popover-foreground shadow-[0_20px_60px_-20px_rgba(0,0,0,0.6)]">
          {locales.map((l) => (
            <button
              key={l.code}
              type="button"
              onClick={() => switchTo(l.code)}
              className="flex w-full items-center justify-between rounded-lg px-3 py-2 text-sm text-foreground transition-colors hover:bg-accent"
            >
              <span>{l.label}</span>
              {l.code === locale && <Check className="h-4 w-4 text-accent-300" />}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}