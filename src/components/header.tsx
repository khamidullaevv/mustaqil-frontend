'use client';

import { useState } from 'react';
import { Menu, X, LogIn, UserPlus, Sparkles } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import LanguageSwitcher from './language-switcher';
import { ThemeToggle } from './theme-toggle';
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

  return (
    <header className="fixed top-4 left-1/2 -translate-x-1/2 z-50 w-[calc(100%-2rem)] max-w-6xl">
      <div
        className="relative flex h-14 items-center justify-between rounded-2xl px-4 transition-all duration-500
        bg-white/70 border border-white/60 shadow-lg shadow-slate-900/5 backdrop-blur-xl
        dark:bg-white/[0.06] dark:border-white/[0.12] dark:shadow-black/40 dark:backdrop-blur-2xl
        before:absolute before:inset-0 before:rounded-2xl before:bg-gradient-to-r before:from-white/40 before:via-transparent before:to-white/20 before:opacity-60 dark:before:from-white/10 dark:before:via-transparent dark:before:to-white/5 before:pointer-events-none"
      >
        <Link href="/" className="group relative flex items-center gap-2">
          <span className="relative flex h-2.5 w-2.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent-500 opacity-60" />
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-accent-500" />
          </span>
          <Sparkles className="h-4 w-4 text-accent-500 transition-transform duration-500 group-hover:rotate-12" />
          <span className="text-lg font-bold tracking-tight bg-gradient-to-r from-brand-700 to-brand-500 dark:from-brand-300 dark:to-accent-300 bg-clip-text text-transparent">
            Mustaqil
          </span>
        </Link>

        {!isLoading && (
          <div className="hidden md:flex items-center gap-1">
            {isAuthenticated ? (
              <>
                {navLinks.map((link) => (
                  <Link
                    key={link.key}
                    href={link.href}
                    className="group relative px-3 py-2 text-sm font-medium text-slate-600 dark:text-slate-300 transition-colors hover:text-brand-700 dark:hover:text-white"
                  >
                    {nav[link.key]}
                    <span className="absolute inset-x-3 -bottom-0.5 h-0.5 origin-left scale-x-0 rounded-full bg-gradient-to-r from-brand-500 to-accent-500 transition-transform duration-300 group-hover:scale-x-100" />
                  </Link>
                ))}
                <Button
                  variant="outline"
                  size="sm"
                  onClick={logout}
                  className="ml-2 h-9 rounded-full border-slate-200 dark:border-white/15 bg-white/50 dark:bg-white/5 px-4 text-sm backdrop-blur transition-all hover:border-brand-200 hover:bg-brand-50 dark:hover:bg-white/10 dark:hover:text-white"
                >
                  {nav.logout}
                </Button>
              </>
            ) : (
              <>
                <Link
                  href="/login"
                  className="group relative px-3 py-2 text-sm font-medium text-slate-600 dark:text-slate-300 transition-colors hover:text-brand-700 dark:hover:text-white"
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
                    className="group h-9 rounded-full bg-gradient-to-r from-brand-600 to-brand-500 dark:from-brand-500 dark:to-accent-500 px-4 text-sm font-semibold text-white shadow-lg shadow-brand-600/25 transition-all hover:-translate-y-0.5 hover:shadow-xl"
                  >
                    <UserPlus className="mr-1.5 h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                    {nav.register}
                  </Button>
                </Link>
              </>
            )}
            <div className="ml-2 flex items-center gap-1">
              <ThemeToggle />
              <LanguageSwitcher />
            </div>
          </div>
        )}

        <div className="md:hidden flex items-center gap-1">
          <ThemeToggle />
          <button
            className="inline-flex items-center justify-center rounded-full p-2 text-slate-700 dark:text-slate-200 transition-colors hover:bg-brand-50 dark:hover:bg-white/10"
            aria-label="Open menu"
            onClick={() => setIsMenuOpen((prev) => !prev)}
          >
            {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ease-out ${
          isMenuOpen ? 'max-h-96 opacity-100 mt-2' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="rounded-2xl border border-white/60 dark:border-white/10 bg-white/80 dark:bg-slate-900/80 px-4 py-4 backdrop-blur-xl shadow-lg">
          <div className="flex flex-col gap-2">
            {isAuthenticated ? (
              <>
                {navLinks.map((link) => (
                  <Link
                    key={link.key}
                    href={link.href}
                    onClick={() => setIsMenuOpen(false)}
                    className="rounded-xl px-3 py-2 text-sm font-medium text-slate-600 dark:text-slate-300 transition-colors hover:bg-brand-50 dark:hover:bg-white/10 hover:text-brand-700 dark:hover:text-white"
                  >
                    {nav[link.key]}
                  </Link>
                ))}
                <Button variant="outline" size="sm" onClick={logout} className="mt-1 w-full rounded-full text-sm">
                  {nav.logout}
                </Button>
              </>
            ) : (
              <>
                <Link
                  href="/login"
                  onClick={() => setIsMenuOpen(false)}
                  className="rounded-xl px-3 py-2 text-sm font-medium text-slate-600 dark:text-slate-300 transition-colors hover:bg-brand-50 dark:hover:bg-white/10 hover:text-brand-700 dark:hover:text-white"
                >
                  {nav.login}
                </Link>
                <Link href="/register" onClick={() => setIsMenuOpen(false)} className="mt-1">
                  <Button
                    size="sm"
                    className="w-full rounded-full bg-gradient-to-r from-brand-600 to-brand-500 text-sm font-semibold text-white"
                  >
                    {nav.register}
                  </Button>
                </Link>
              </>
            )}
            <div className="mt-2 pt-2 border-t border-slate-100 dark:border-white/10">
              <LanguageSwitcher />
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}