'use client';

import Link from 'next/link';
import { useState } from 'react';
import { Menu, X, Sparkles, LogIn, UserPlus } from 'lucide-react';
import { useTranslations } from 'next-intl';
import LanguageSwitcher from '@/components/language-switcher';
import { useAuth } from '@/context/auth-context';

export function LandingHeader({ locale }: { locale: string }) {
  const [open, setOpen] = useState(false);
  const { isAuthenticated } = useAuth();
  const t = useTranslations('landing.nav');

  const links = [
    { href: '#features', label: t('features') },
    { href: '#how', label: t('how') },
    { href: '#subjects', label: t('subjects') },
    { href: '#faq', label: t('faq') },
  ];

  return (
    <header className="fixed top-5 left-1/2 -translate-x-1/2 z-50 w-[calc(100%-2rem)] max-w-5xl">
      <div className="flex h-14 items-center justify-between rounded-full px-5 bg-[#0e0e0e]/90 border border-white/[0.06] shadow-[0_10px_40px_-15px_rgba(0,0,0,1)]">
        <Link href={`/${locale}`} className="group flex items-center gap-2">
          <Sparkles className="h-4 w-4 text-[#f5c518] transition-transform duration-700 group-hover:rotate-12" />
          <span className="text-lg font-bold tracking-tight text-white">Mustaqil</span>
        </Link>

        <nav className="hidden md:flex items-center gap-1">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="group relative px-3 py-2 text-sm font-medium text-slate-400 transition-colors duration-500 hover:text-white"
            >
              {l.label}
              <span className="absolute inset-x-3 -bottom-0.5 h-px origin-center scale-x-0 bg-[#f5c518] transition-transform duration-500 group-hover:scale-x-100" />
            </a>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-2">
          <LanguageSwitcher />
          {isAuthenticated ? (
            <Link
              href={`/${locale}/dashboard`}
              className="h-9 inline-flex items-center rounded-full bg-[#f5c518] text-black px-4 text-sm font-semibold hover:bg-[#d4a80a] transition-colors duration-500"
            >
              {t('dashboard')}
            </Link>
          ) : (
            <>
              <Link
                href={`/${locale}/login`}
                className="inline-flex items-center gap-1.5 px-3 py-2 text-sm font-medium text-slate-400 hover:text-white transition-colors duration-500"
              >
                <LogIn className="w-4 h-4" />
                {t('login')}
              </Link>
              <Link
                href={`/${locale}/register`}
                className="inline-flex items-center gap-1.5 h-9 rounded-full bg-[#f5c518] text-black px-4 text-sm font-semibold hover:bg-[#d4a80a] transition-colors duration-500"
              >
                <UserPlus className="w-4 h-4" />
                {t('start')}
              </Link>
            </>
          )}
        </div>

        <button
          className="md:hidden p-2 text-slate-300 hover:text-[#f5c518] transition-colors duration-500"
          onClick={() => setOpen(!open)}
          aria-label="Menu"
        >
          {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      <div
        className={`md:hidden overflow-hidden transition-all duration-500 ease-out ${
          open ? 'max-h-96 opacity-100 mt-2' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="rounded-2xl border border-white/[0.06] bg-[#0e0e0e]/95 px-4 py-4 space-y-2">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="block rounded-xl px-3 py-2 text-sm font-medium text-slate-300 hover:bg-white/[0.04] hover:text-[#f5c518] transition-colors duration-300"
            >
              {l.label}
            </a>
          ))}
          <div className="pt-2 border-t border-white/[0.06] space-y-2">
            <Link
              href={`/${locale}/login`}
              className="block text-center text-sm font-medium text-slate-300 py-2.5 border border-white/[0.08] rounded-full"
            >
              {t('login')}
            </Link>
            <Link
              href={`/${locale}/register`}
              className="block text-center text-sm font-semibold bg-[#f5c518] text-black rounded-full py-2.5"
            >
              {t('start')}
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}