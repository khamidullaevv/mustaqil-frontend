'use client';

import { useState } from 'react';
import { Menu, X, LogIn, UserPlus, Sparkles } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import LanguageSwitcher from './language-switcher';
import { useAuth } from '@/context/auth-context';

const navLinks = [
  { key: 'dashboard', href: '/' },
  { key: 'subjects', href: '/subjects' },
  { key: 'progress', href: '/progress' },
  { key: 'leaderboard', href: '/leaderboard' },
] as const;

interface NavTranslations {
  dashboard: string;
  subjects: string;
  progress: string;
  leaderboard: string;
  login: string;
  logout: string;
  register: string;
}

export default function Header({ nav }: { nav: NavTranslations }) {
  const { logout, isAuthenticated, isLoading } = useAuth();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Пока идёт гидратация — минимальный хедер с блюром
  if (isLoading) {
    return (
      <header className="fixed top-4 left-1/2 -translate-x-1/2 z-50 w-[calc(100%-2rem)] max-w-6xl">
        <div className="flex h-14 items-center justify-between rounded-2xl border border-white/40 bg-white/60 px-4 backdrop-blur-xl shadow-lg shadow-slate-900/5">
          <div className="flex items-center gap-2">
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent-500 opacity-60" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-accent-500" />
            </span>
            <span className="text-lg font-bold tracking-tight bg-gradient-to-r from-brand-700 to-brand-500 bg-clip-text text-transparent">
              Mustaqil
            </span>
          </div>
          <div className="hidden md:flex items-center gap-8">
            <LanguageSwitcher />
          </div>
        </div>
      </header>
    );
  }

  return (
    <header className="fixed top-4 left-1/2 -translate-x-1/2 z-50 w-[calc(100%-2rem)] max-w-6xl">
      <div className="relative flex h-14 items-center justify-between rounded-2xl border border-white/50 bg-white/70 px-4 backdrop-blur-xl shadow-lg shadow-slate-900/5 transition-all duration-300">
        {/* Логотип с пульсирующей точкой */}
        <Link href="/" className="group flex items-center gap-2">
          <span className="relative flex h-2.5 w-2.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent-500 opacity-60" />
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-accent-500 transition-transform group-hover:scale-125" />
          </span>
          <Sparkles className="h-4 w-4 text-accent-500 transition-transform duration-500 group-hover:rotate-12" />
          <span className="text-lg font-bold tracking-tight bg-gradient-to-r from-brand-700 to-brand-500 bg-clip-text text-transparent">
            Mustaqil
          </span>
        </Link>

        {/* Навигация (десктоп) */}
        <div className="hidden md:flex items-center gap-1">
          {isAuthenticated ? (
            <>
              {navLinks.map((link) => (
                <Link
                  key={link.key}
                  href={link.href}
                  className="group relative px-3 py-2 text-sm font-medium text-slate-600 transition-colors hover:text-brand-700"
                >
                  {nav[link.key]}
                  <span className="absolute inset-x-3 -bottom-0.5 h-0.5 origin-left scale-x-0 rounded-full bg-gradient-to-r from-brand-500 to-accent-500 transition-transform duration-300 group-hover:scale-x-100" />
                </Link>
              ))}
              <Button
                variant="outline"
                size="sm"
                onClick={logout}
                className="ml-2 h-9 rounded-full border-slate-200 bg-white/50 px-4 text-sm backdrop-blur transition-all hover:border-brand-200 hover:bg-brand-50 hover:text-brand-700"
              >
                {nav.logout}
              </Button>
            </>
          ) : (
            <>
              <Link
                href="/login"
                className="group relative px-3 py-2 text-sm font-medium text-slate-600 transition-colors hover:text-brand-700"
              >
                <span className="inline-flex items-center gap-1.5">
                  <LogIn className="h-4 w-4 transition-transform group-hover:-translate-x-0.5" />
                  {nav.login}
                </span>
                <span className="absolute inset-x-3 -bottom-0.5 h-0.5 origin-left scale-x-0 rounded-full bg-gradient-to-r from-brand-500 to-accent-500 transition-transform duration-300 group-hover:scale-x-100" />
              </Link>
              <Link href="/register" className="ml-2">
                <Button
                  size="sm"
                  className="group h-9 rounded-full bg-gradient-to-r from-brand-600 to-brand-500 px-4 text-sm font-semibold text-white shadow-lg shadow-brand-600/25 transition-all hover:-translate-y-0.5 hover:shadow-xl hover:shadow-brand-600/30"
                >
                  <UserPlus className="mr-1.5 h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                  {nav.register}
                </Button>
              </Link>
            </>
          )}
          <div className="ml-2">
            <LanguageSwitcher />
          </div>
        </div>

        {/* Бургер (мобилка) */}
        <button
          className="md:hidden inline-flex items-center justify-center rounded-full p-2 text-slate-700 transition-colors hover:bg-brand-50 hover:text-brand-700"
          aria-label="Open menu"
          onClick={() => setIsMenuOpen((prev) => !prev)}
        >
          {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Мобильное меню с плавным раскрытием */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ease-out ${
          isMenuOpen ? 'max-h-96 opacity-100 mt-2' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="rounded-2xl border border-white/50 bg-white/80 px-4 py-4 backdrop-blur-xl shadow-lg shadow-slate-900/5">
          <div className="flex flex-col gap-2">
            {isAuthenticated ? (
              <>
                {navLinks.map((link) => (
                  <Link
                    key={link.key}
                    href={link.href}
                    onClick={() => setIsMenuOpen(false)}
                    className="rounded-xl px-3 py-2 text-sm font-medium text-slate-600 transition-colors hover:bg-brand-50 hover:text-brand-700"
                  >
                    {nav[link.key]}
                  </Link>
                ))}
                <Button
                  variant="outline"
                  size="sm"
                  onClick={logout}
                  className="mt-1 w-full rounded-full text-sm"
                >
                  {nav.logout}
                </Button>
              </>
            ) : (
              <>
                <Link
                  href="/login"
                  onClick={() => setIsMenuOpen(false)}
                  className="rounded-xl px-3 py-2 text-sm font-medium text-slate-600 transition-colors hover:bg-brand-50 hover:text-brand-700"
                >
                  {nav.login}
                </Link>
                <Link
                  href="/register"
                  onClick={() => setIsMenuOpen(false)}
                  className="mt-1"
                >
                  <Button
                    size="sm"
                    className="w-full rounded-full bg-gradient-to-r from-brand-600 to-brand-500 text-sm font-semibold text-white"
                  >
                    {nav.register}
                  </Button>
                </Link>
              </>
            )}
            <div className="mt-2 pt-2 border-t border-slate-100">
              <LanguageSwitcher />
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}