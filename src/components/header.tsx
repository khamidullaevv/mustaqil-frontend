'use client';

import { useState } from 'react';
import { Menu, X, LogIn, UserPlus, Orbit } from 'lucide-react';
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

export default function Header({
  nav,
  locale,
}: {
  nav: NavTranslations;
  locale?: string;
}) {
  const { logout, isAuthenticated, isLoading } = useAuth();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const homeHref = locale ? `/${locale}` : '/';

  return (
    <header className="fixed left-1/2 top-4 z-50 w-[calc(100%-2rem)] max-w-6xl -translate-x-1/2">
      <div className="pointer-events-none absolute -inset-x-6 -top-3 bottom-0 -z-10 opacity-70">
        <div className="absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-ion-300/40 to-transparent" />
        <div className="absolute left-6 top-1/2 h-1 w-1 -translate-y-1/2 rounded-full bg-ion-300/70 shadow-[0_0_12px_3px_rgba(103,232,249,0.45)]" />
        <div className="absolute right-6 top-1/2 h-1 w-1 -translate-y-1/2 rounded-full bg-accent-300/70 shadow-[0_0_12px_3px_rgba(251,191,36,0.45)]" />
      </div>

      {/* ВАЖНО: без overflow-hidden, иначе обрезается дропдаун языков */}
      <div className="relative flex h-14 items-center justify-between rounded-2xl border border-border bg-card/90 px-4 shadow-[0_12px_40px_-14px_rgba(0,0,0,0.55)]">
        {/* Слой, который клипует только декоративные линии по скруглению */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-2xl">
          <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-ion-300/50 to-transparent" />
          <div className="absolute inset-x-8 bottom-0 h-px bg-gradient-to-r from-transparent via-accent-300/30 to-transparent" />
        </div>

        <span className="pointer-events-none absolute left-0 top-0 h-3 w-3 border-l border-t border-ion-300/45" />
        <span className="pointer-events-none absolute bottom-0 right-0 h-3 w-3 border-b border-r border-accent-300/45" />

        <Link href={homeHref} className="group relative flex items-center gap-2.5">
          <span className="relative flex h-7 w-7 items-center justify-center">
            <span className="absolute inset-0 rounded-full border border-border" />
            <span className="absolute h-5 w-5 rounded-full border border-accent-300/70 [transform:rotate(-25deg)_scaleX(1.6)] transition-transform duration-700 group-hover:rotate-[335deg]" />
            <span className="relative h-2.5 w-2.5 rounded-full bg-black ring-1 ring-border" />
            <span className="absolute right-1 top-1 h-1 w-1 rounded-full bg-accent-300 shadow-[0_0_10px_2px_rgba(251,191,36,0.85)] transition-transform duration-500 group-hover:scale-125" />
          </span>
          <span className="flex flex-col leading-none">
            <span className="text-base font-semibold tracking-tight text-foreground">
              Mustaqil<span className="text-accent-300">.</span>
            </span>
            <span className="mt-0.5 font-mono text-[8px] uppercase tracking-[0.22em] text-muted-foreground transition-colors group-hover:text-ion-300">
              SYS // ORBIT
            </span>
          </span>
        </Link>

        {!isLoading && (
          <div className="hidden items-center gap-1 md:flex">
            {isAuthenticated ? (
              <>
                {navLinks.map((link, idx) => (
                  <Link
                    key={link.key}
                    href={link.href}
                    className="group relative flex items-center gap-1.5 px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
                  >
                    <span className="font-mono text-[9px] text-muted-foreground/60 transition-colors group-hover:text-ion-300">
                      0{idx + 1}
                    </span>
                    {nav[link.key]}
                    <span className="h-1 w-1 rounded-full bg-accent-300/0 transition-all duration-500 group-hover:rotate-[360deg] group-hover:bg-accent-300 group-hover:shadow-[0_0_8px_2px_rgba(251,191,36,0.7)]" />
                    <span className="absolute inset-x-3 -bottom-0.5 h-px origin-left scale-x-0 bg-gradient-to-r from-ion-300 via-accent-300 to-transparent transition-transform duration-300 group-hover:scale-x-100" />
                  </Link>
                ))}
                <Button
                  variant="outline"
                  size="sm"
                  onClick={logout}
                  className="ml-2 h-9 rounded-full border-border bg-card/60 px-4 text-sm text-foreground transition-colors hover:border-ion-300/40 hover:bg-accent"
                >
                  {nav.logout}
                </Button>
              </>
            ) : (
              <>
                <Link
                  href="/login"
                  className="group relative flex items-center gap-1.5 px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
                >
                  <span className="relative flex h-4 w-4 items-center justify-center">
                    <span className="absolute inset-0 rounded-full border border-border transition-transform duration-700 group-hover:rotate-[360deg] group-hover:border-ion-300/60" />
                    <LogIn className="h-3 w-3 text-ion-300" />
                  </span>
                  {nav.login}
                  <span className="absolute inset-x-3 -bottom-0.5 h-px origin-left scale-x-0 bg-gradient-to-r from-ion-300 via-accent-300 to-transparent transition-transform duration-300 group-hover:scale-x-100" />
                </Link>

                <Link href="/register" className="ml-2">
                  <Button
                    size="sm"
                    className="group relative h-9 overflow-hidden rounded-full border border-accent-300/40 bg-gradient-to-r from-accent-300 via-accent-400 to-flare-400 px-4 text-sm font-semibold text-black shadow-[0_0_30px_-10px_rgba(251,191,36,0.85)] transition-[transform,filter] duration-300 hover:-translate-y-0.5 hover:brightness-110"
                  >
                    <span className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                      <span className="absolute -inset-8 animate-[spin_2.4s_linear_infinite] bg-[conic-gradient(from_0deg,transparent_0deg,rgba(255,255,255,0.45)_40deg,transparent_90deg)]" />
                    </span>
                    <span className="relative z-10 inline-flex items-center">
                      <span className="mr-1.5 inline-flex h-4 w-4 items-center justify-center rounded-full border border-black/25 transition-transform duration-700 group-hover:rotate-[360deg]">
                        <UserPlus className="h-2.5 w-2.5" />
                      </span>
                      {nav.register}
                    </span>
                  </Button>
                </Link>
              </>
            )}

            <div className="ml-3 flex items-center gap-1 border-l border-border pl-3">
              <ThemeToggle />
              <LanguageSwitcher />
            </div>
          </div>
        )}

        <div className="flex items-center gap-1 md:hidden">
          <ThemeToggle />
          <button
            className="relative inline-flex h-9 w-9 items-center justify-center rounded-full border border-border bg-card/60 text-foreground transition-colors hover:border-ion-300/40"
            aria-label="Open menu"
            onClick={() => setIsMenuOpen((prev) => !prev)}
          >
            {isMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      <div
        className={`overflow-hidden transition-all duration-300 ease-out md:hidden ${
          isMenuOpen ? 'mt-2 max-h-[26rem] opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="relative overflow-hidden rounded-2xl border border-border bg-card/95 px-4 py-4 text-foreground shadow-[0_20px_60px_-20px_rgba(0,0,0,0.6)]">
          <div
            className="pointer-events-none absolute inset-0 opacity-30"
            style={{
              backgroundImage:
                'radial-gradient(rgba(103,232,249,0.22) 1px, transparent 1px), radial-gradient(rgba(251,191,36,0.18) 1px, transparent 1px)',
              backgroundSize: '22px 22px, 34px 34px',
              backgroundPosition: '0 0, 11px 11px',
            }}
          />
          <span className="pointer-events-none absolute left-0 top-0 h-3 w-3 border-l border-t border-ion-300/50" />
          <span className="pointer-events-none absolute bottom-0 right-0 h-3 w-3 border-b border-r border-accent-300/50" />

          <div className="relative flex flex-col gap-1.5">
            <div className="mb-1 flex items-center justify-between font-mono text-[9px] uppercase tracking-[0.22em] text-muted-foreground">
              <span>NAV.SYS</span>
              <span className="inline-flex items-center gap-1.5 text-ion-300">
                <Orbit className="h-3 w-3 animate-[spin_8s_linear_infinite]" />
                ONLINE
              </span>
            </div>

            {isAuthenticated ? (
              <>
                {navLinks.map((link, idx) => (
                  <Link
                    key={link.key}
                    href={link.href}
                    onClick={() => setIsMenuOpen(false)}
                    className="group flex items-center justify-between rounded-xl border border-transparent px-3 py-2.5 text-sm font-medium text-muted-foreground transition-colors hover:border-border hover:bg-accent hover:text-foreground"
                  >
                    <span className="inline-flex items-center gap-2">
                      <span className="font-mono text-[10px] text-muted-foreground/60 group-hover:text-ion-300">
                        0{idx + 1}
                      </span>
                      {nav[link.key]}
                    </span>
                    <span className="h-1.5 w-1.5 rounded-full bg-accent-300/40 transition-transform duration-500 group-hover:rotate-180 group-hover:bg-accent-300" />
                  </Link>
                ))}
                <Button
                  variant="outline"
                  size="sm"
                  onClick={logout}
                  className="mt-1 w-full rounded-full border-border bg-card/60 text-sm text-foreground hover:border-ion-300/40"
                >
                  {nav.logout}
                </Button>
              </>
            ) : (
              <>
                <Link
                  href="/login"
                  onClick={() => setIsMenuOpen(false)}
                  className="group flex items-center justify-between rounded-xl border border-transparent px-3 py-2.5 text-sm font-medium text-muted-foreground transition-colors hover:border-border hover:bg-accent hover:text-foreground"
                >
                  <span className="inline-flex items-center gap-2">
                    <LogIn className="h-4 w-4 text-ion-300" />
                    {nav.login}
                  </span>
                  <span className="font-mono text-[10px] text-muted-foreground/60">→</span>
                </Link>

                <Link href="/register" onClick={() => setIsMenuOpen(false)} className="mt-1">
                  <Button
                    size="sm"
                    className="relative h-10 w-full overflow-hidden rounded-full border border-accent-300/40 bg-gradient-to-r from-accent-300 via-accent-400 to-flare-400 text-sm font-semibold text-black shadow-[0_0_30px_-10px_rgba(251,191,36,0.85)]"
                  >
                    <UserPlus className="mr-1.5 h-4 w-4" />
                    {nav.register}
                  </Button>
                </Link>
              </>
            )}

            <div className="mt-2 flex items-center justify-between border-t border-border pt-3">
              <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-muted-foreground">
                SECTOR // LANG
              </span>
              <LanguageSwitcher />
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}