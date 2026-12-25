'use client';

import { useState } from 'react';
import { Menu, X, LogIn, UserPlus, Orbit, Radio } from 'lucide-react';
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
    <header className="fixed left-1/2 top-3 z-50 w-[calc(100%-1.5rem)] max-w-6xl -translate-x-1/2">
      {/* Внешняя телеметрия над доком */}
      <div className="pointer-events-none mb-1 hidden items-center justify-between px-4 font-mono text-[9px] uppercase tracking-[0.22em] text-muted-foreground/80 md:flex">
        <span className="inline-flex items-center gap-2">
          <Radio className="h-3 w-3 text-ion-600 dark:text-ion-300" />
          ORBIT.SYS // 41.31°N 69.27°E
        </span>
        <span className="inline-flex items-center gap-2">
          SECTOR 01–06
          <span className="h-1 w-1 rounded-full bg-solar-500 shadow-[0_0_8px_2px_rgba(245,158,11,0.6)]" />
        </span>
      </div>

      {/* Корпус дока — БЕЗ overflow-hidden, чтобы не резать дропдаун */}
      <div className="relative">
        {/* Декоративная сквозная орбитальная дуга позади */}
        <svg
          aria-hidden
          viewBox="0 0 1000 80"
          className="pointer-events-none absolute -inset-x-4 -top-3 h-16 w-[calc(100%+2rem)] opacity-70"
          fill="none"
          preserveAspectRatio="none"
        >
          <path
            d="M 20 60 Q 250 6 500 42 T 980 54"
            stroke="var(--lc-bracket-ion)"
            strokeWidth="0.8"
            strokeDasharray="4 8"
          />
          <circle cx="500" cy="42" r="2.5" fill="var(--lc-bracket-gold)" />
        </svg>

        <div className="hud-panel hud-bracket-tl hud-bracket-br relative flex h-14 items-center justify-between rounded-2xl px-3 sm:px-4">
          {/* Сканирующий луч */}
          <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-2xl">
            <div className="nav-scan absolute inset-y-0 w-24 bg-gradient-to-r from-transparent via-ion-500/15 to-transparent dark:via-ion-300/15" />
            <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-ion-600/50 to-transparent dark:via-ion-300/50" />
          </div>

          {/* Логотип-затмение */}
          <Link href={homeHref} className="group relative flex items-center gap-2.5">
            <span className="relative flex h-8 w-8 items-center justify-center">
              <span className="absolute inset-0 rounded-full border border-border" />
              <span className="absolute h-5 w-5 rounded-full border border-solar-600/70 dark:border-accent-300/70 [transform:rotate(-25deg)_scaleX(1.65)] transition-transform duration-700 group-hover:rotate-[335deg]" />
              <span className="relative h-2.5 w-2.5 rounded-full bg-[#070a14] ring-1 ring-solar-500/60" />
              <span className="absolute right-0.5 top-0.5 h-1 w-1 rounded-full bg-solar-500 shadow-[0_0_10px_2px_rgba(245,158,11,0.85)] transition-transform duration-500 group-hover:scale-125" />
            </span>
            <span className="flex flex-col leading-none">
              <span className="text-base font-bold tracking-tight text-foreground">
                Mustaqil<span className="text-solar-600 dark:text-accent-300">.</span>
              </span>
              <span className="mt-0.5 font-mono text-[7px] uppercase tracking-[0.24em] text-muted-foreground">
                SYS // ORBIT
              </span>
            </span>
          </Link>

          {/* Десктоп-центр: навигация */}
          {!isLoading && (
            <div className="hidden items-center gap-1 md:flex">
              {isAuthenticated ? (
                <>
                  {navLinks.map((link, idx) => (
                    <Link
                      key={link.key}
                      href={link.href}
                      className="group relative flex items-center gap-1.5 rounded-full px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
                    >
                      <span className="font-mono text-[9px] text-muted-foreground/60 group-hover:text-ion-600 dark:group-hover:text-ion-300">
                        0{idx + 1}
                      </span>
                      {nav[link.key]}
                      <span className="h-1 w-1 rounded-full bg-solar-500/0 transition-all duration-500 group-hover:rotate-[360deg] group-hover:bg-solar-500 group-hover:shadow-[0_0_8px_2px_rgba(245,158,11,0.65)]" />
                      <span className="absolute inset-x-3 -bottom-0.5 h-px origin-left scale-x-0 bg-gradient-to-r from-ion-600 via-solar-500 to-transparent transition-transform duration-300 group-hover:scale-x-100" />
                    </Link>
                  ))}
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={logout}
                    className="ml-2 h-9 rounded-full border-border bg-background/50 px-4 text-sm text-foreground hover:border-ion-500/50"
                  >
                    {nav.logout}
                  </Button>
                </>
              ) : (
                <>
                  <Link
                    href="/login"
                    className="group relative flex items-center gap-1.5 rounded-full px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
                  >
                    <span className="relative flex h-5 w-5 items-center justify-center">
                      <span className="absolute inset-0 rounded-full border border-border transition-transform duration-700 group-hover:rotate-[360deg] group-hover:border-ion-500/60" />
                      <LogIn className="h-3 w-3 text-ion-700 dark:text-ion-300" />
                    </span>
                    {nav.login}
                    <span className="absolute inset-x-3 -bottom-0.5 h-px origin-left scale-x-0 bg-gradient-to-r from-ion-600 via-solar-500 to-transparent transition-transform duration-300 group-hover:scale-x-100" />
                  </Link>

                  <Link href="/register" className="ml-2">
                    <Button
                      size="sm"
                      className="group relative h-9 overflow-hidden rounded-full border border-solar-600/40 bg-gradient-to-r from-solar-400 via-solar-500 to-flare-500 px-4 text-sm font-semibold text-black shadow-[0_0_30px_-10px_rgba(245,158,11,0.9)] transition-[transform,filter] duration-300 hover:-translate-y-0.5 hover:brightness-105"
                    >
                      <span className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                        <span className="absolute -inset-8 animate-[spin_2.4s_linear_infinite] bg-[conic-gradient(from_0deg,transparent_0deg,rgba(255,255,255,0.55)_40deg,transparent_90deg)]" />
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

              {/* Телеметрический кластер */}
              <div className="ml-3 flex items-center gap-1.5 border-l border-border pl-3">
                <ThemeToggle />
                <LanguageSwitcher />
              </div>
            </div>
          )}

          {/* Мобильные кнопки */}
          <div className="flex items-center gap-1.5 md:hidden">
            <ThemeToggle />
            <button
              className="relative inline-flex h-9 w-9 items-center justify-center rounded-full border border-border bg-background/50 text-foreground transition-colors hover:border-ion-500/50"
              aria-label="Open menu"
              onClick={() => setIsMenuOpen((prev) => !prev)}
            >
              {isMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </div>

      {/* Мобильное меню — Звёздная карта */}
      <div
        className={`overflow-hidden transition-all duration-300 ease-out md:hidden ${
          isMenuOpen ? 'mt-2 max-h-[28rem] opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="hud-panel hud-bracket-tl hud-bracket-br relative overflow-hidden rounded-2xl px-4 py-4">
          <div
            className="pointer-events-none absolute inset-0 opacity-25"
            style={{
              backgroundImage:
                'radial-gradient(rgba(8,145,178,0.35) 1px, transparent 1px), radial-gradient(rgba(217,119,6,0.28) 1px, transparent 1px)',
              backgroundSize: '22px 22px, 34px 34px',
              backgroundPosition: '0 0, 11px 11px',
            }}
          />

          <div className="relative flex flex-col gap-1.5">
            <div className="mb-1 flex items-center justify-between font-mono text-[9px] uppercase tracking-[0.22em] text-muted-foreground">
              <span>NAV.SYS</span>
              <span className="inline-flex items-center gap-1.5 text-ion-700 dark:text-ion-300">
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
                    className="group flex items-center justify-between rounded-xl border border-transparent px-3 py-2.5 text-sm font-medium text-muted-foreground transition-colors hover:border-border hover:bg-background/60 hover:text-foreground"
                  >
                    <span className="inline-flex items-center gap-2">
                      <span className="font-mono text-[10px] text-muted-foreground/60 group-hover:text-ion-600 dark:group-hover:text-ion-300">
                        0{idx + 1}
                      </span>
                      {nav[link.key]}
                    </span>
                    <span className="h-1.5 w-1.5 rounded-full bg-solar-500/40 transition-transform duration-500 group-hover:rotate-180 group-hover:bg-solar-500" />
                  </Link>
                ))}
                <Button
                  variant="outline"
                  size="sm"
                  onClick={logout}
                  className="mt-1 w-full rounded-full border-border bg-background/50 text-sm text-foreground"
                >
                  {nav.logout}
                </Button>
              </>
            ) : (
              <>
                <Link
                  href="/login"
                  onClick={() => setIsMenuOpen(false)}
                  className="group flex items-center justify-between rounded-xl border border-transparent px-3 py-2.5 text-sm font-medium text-muted-foreground transition-colors hover:border-border hover:bg-background/60 hover:text-foreground"
                >
                  <span className="inline-flex items-center gap-2">
                    <LogIn className="h-4 w-4 text-ion-700 dark:text-ion-300" />
                    {nav.login}
                  </span>
                  <span className="font-mono text-[10px] text-muted-foreground/60">→</span>
                </Link>

                <Link href="/register" onClick={() => setIsMenuOpen(false)} className="mt-1">
                  <Button
                    size="sm"
                    className="relative h-10 w-full overflow-hidden rounded-full border border-solar-600/40 bg-gradient-to-r from-solar-400 via-solar-500 to-flare-500 text-sm font-semibold text-black shadow-[0_0_30px_-10px_rgba(245,158,11,0.9)]"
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