'use client';

import { useState } from 'react';
import { Menu, X, LogIn, UserPlus } from 'lucide-react';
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
    <header className="fixed left-1/2 top-4 z-50 w-[calc(100%-2rem)] max-w-6xl -translate-x-1/2">
      <div className="relative flex h-14 items-center justify-between overflow-hidden rounded-2xl border border-white/[0.08] bg-[#05050b]/70 px-4 shadow-[0_10px_40px_-12px_rgba(0,0,0,0.8)] backdrop-blur-xl">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/25 to-transparent" />

        <Link href="/" className="group relative flex items-center gap-2.5">
          <span className="relative flex h-6 w-6 items-center justify-center">
            <span className="absolute inset-0 rounded-full border border-white/10" />
            <span
              className="absolute h-4 w-4 rounded-full border border-accent-300/60"
              style={{ transform: 'rotate(-25deg) scaleX(1.6)' }}
            />
            <span className="h-1.5 w-1.5 rounded-full bg-accent-300 shadow-[0_0_10px_2px_rgba(251,191,36,0.8)] transition-transform duration-500 group-hover:scale-125" />
          </span>
          <span className="text-lg font-semibold tracking-tight text-white">
            Mustaqil<span className="text-accent-300">.</span>
          </span>
        </Link>

        {!isLoading && (
          <div className="hidden items-center gap-1 md:flex">
            {isAuthenticated ? (
              <>
                {navLinks.map((link) => (
                  <Link
                    key={link.key}
                    href={link.href}
                    className="group relative px-3 py-2 text-sm font-medium text-slate-300 transition-colors hover:text-white"
                  >
                    {nav[link.key]}
                    <span className="absolute inset-x-3 -bottom-0.5 h-0.5 origin-left scale-x-0 rounded-full bg-gradient-to-r from-accent-300 to-flare-400 transition-transform duration-300 group-hover:scale-x-100" />
                  </Link>
                ))}
                <Button
                  variant="outline"
                  size="sm"
                  onClick={logout}
                  className="ml-2 h-9 rounded-full border-white/10 bg-white/[0.03] px-4 text-sm text-slate-200 backdrop-blur transition-all hover:border-white/20 hover:bg-white/[0.08] hover:text-white"
                >
                  {nav.logout}
                </Button>
              </>
            ) : (
              <>
                <Link
                  href="/login"
                  className="group relative px-3 py-2 text-sm font-medium text-slate-300 transition-colors hover:text-white"
                >
                  <span className="inline-flex items-center gap-1.5">
                    <LogIn className="h-4 w-4 transition-transform group-hover:-translate-x-0.5" />
                    {nav.login}
                  </span>
                  <span className="absolute inset-x-3 -bottom-0.5 h-0.5 origin-left scale-x-0 rounded-full bg-gradient-to-r from-accent-300 to-flare-400 transition-transform duration-300 group-hover:scale-x-100" />
                </Link>
                <Link href="/register" className="ml-2">
                  <Button
                    size="sm"
                    className="group h-9 rounded-full border-0 bg-gradient-to-r from-accent-300 via-accent-400 to-flare-400 px-4 text-sm font-semibold text-black shadow-[0_0_30px_-8px_rgba(251,191,36,0.8)] transition-all hover:-translate-y-0.5 hover:shadow-[0_0_40px_-6px_rgba(251,191,36,0.95)]"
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

        <div className="flex items-center gap-1 md:hidden">
          <ThemeToggle />
          <button
            className="inline-flex items-center justify-center rounded-full p-2 text-slate-200 transition-colors hover:bg-white/[0.08]"
            aria-label="Open menu"
            onClick={() => setIsMenuOpen((prev) => !prev)}
          >
            {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <div
        className={`overflow-hidden transition-all duration-300 ease-out md:hidden ${
          isMenuOpen ? 'mt-2 max-h-96 opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="rounded-2xl border border-white/10 bg-[#05050b]/95 px-4 py-4 shadow-[0_20px_60px_-20px_rgba(0,0,0,0.9)] backdrop-blur-xl">
          <div className="flex flex-col gap-2">
            {isAuthenticated ? (
              <>
                {navLinks.map((link) => (
                  <Link
                    key={link.key}
                    href={link.href}
                    onClick={() => setIsMenuOpen(false)}
                    className="rounded-xl px-3 py-2 text-sm font-medium text-slate-300 transition-colors hover:bg-white/[0.06] hover:text-white"
                  >
                    {nav[link.key]}
                  </Link>
                ))}
                <Button
                  variant="outline"
                  size="sm"
                  onClick={logout}
                  className="mt-1 w-full rounded-full border-white/10 bg-white/[0.03] text-sm text-slate-200"
                >
                  {nav.logout}
                </Button>
              </>
            ) : (
              <>
                <Link
                  href="/login"
                  onClick={() => setIsMenuOpen(false)}
                  className="rounded-xl px-3 py-2 text-sm font-medium text-slate-300 transition-colors hover:bg-white/[0.06] hover:text-white"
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
                    className="w-full rounded-full border-0 bg-gradient-to-r from-accent-300 via-accent-400 to-flare-400 text-sm font-semibold text-black"
                  >
                    {nav.register}
                  </Button>
                </Link>
              </>
            )}
            <div className="mt-2 border-t border-white/10 pt-2">
              <LanguageSwitcher />
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}