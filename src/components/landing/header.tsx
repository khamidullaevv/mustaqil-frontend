'use client';

import { useState } from 'react';
import Link from 'next/link';
import { BookOpen, Menu, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import LanguageSwitcher from '@/components/language-switcher';

export interface LandingNav {
  features: string;
  how: string;
  subjects: string;
  faq: string;
  login: string;
  getStarted: string;
}

const sectionLinks = [
  { key: 'features', hash: '#features' },
  { key: 'how', hash: '#how' },
  { key: 'subjects', hash: '#subjects' },
  { key: 'faq', hash: '#faq' },
] as const;

export default function LandingHeader({
  locale,
  nav,
}: {
  locale: string;
  nav: LandingNav;
}) {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-white/80 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <Link
          href={`/${locale}`}
          className="flex items-center gap-2 text-brand-700"
          onClick={() => setOpen(false)}
        >
          <BookOpen className="h-5 w-5" />
          <span className="text-lg font-bold tracking-tight">Mustaqil</span>
        </Link>

        {/* Center nav — desktop only */}
        <nav className="hidden items-center gap-8 md:flex" aria-label="Main">
          {sectionLinks.map((link) => (
            <a
              key={link.key}
              href={link.hash}
              className="text-sm font-medium text-zinc-600 transition-colors hover:text-brand-700"
            >
              {nav[link.key]}
            </a>
          ))}
        </nav>

        {/* Right side — desktop only */}
        <div className="hidden items-center gap-3 md:flex">
          <LanguageSwitcher />
          <Button asChild variant="ghost" size="sm" className="h-9 px-4 text-sm">
            <Link href={`/${locale}/login`}>{nav.login}</Link>
          </Button>
          <Button
            asChild
            size="sm"
            className="h-9 rounded-full bg-brand-600 px-5 text-sm text-white hover:bg-brand-700"
          >
            <Link href={`/${locale}/register`}>{nav.getStarted}</Link>
          </Button>
        </div>

        {/* Hamburger — mobile only */}
        <button
          type="button"
          className="inline-flex items-center justify-center rounded-md p-2 text-zinc-700 transition-colors hover:bg-zinc-100 md:hidden"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile dropdown panel */}
      <div
        className={cn(
          'w-full border-t border-border bg-white/95 backdrop-blur md:hidden',
          open ? 'block' : 'hidden'
        )}
      >
        <nav
          className="mx-auto flex max-w-6xl flex-col gap-1 px-4 py-4 sm:px-6"
          aria-label="Mobile"
        >
          {sectionLinks.map((link) => (
            <a
              key={link.key}
              href={link.hash}
              onClick={() => setOpen(false)}
              className="rounded-md px-2 py-2 text-sm font-medium text-zinc-700 transition-colors hover:bg-zinc-100"
            >
              {nav[link.key]}
            </a>
          ))}
          <div className="mt-3 flex flex-col gap-2 border-t border-border pt-3">
            <LanguageSwitcher />
            <Button asChild variant="ghost" size="sm" className="w-full h-9 text-sm">
              <Link href={`/${locale}/login`} onClick={() => setOpen(false)}>
                {nav.login}
              </Link>
            </Button>
            <Button
              asChild
              size="sm"
              className="w-full h-9 rounded-full bg-brand-600 px-5 text-sm text-white hover:bg-brand-700"
            >
              <Link href={`/${locale}/register`} onClick={() => setOpen(false)}>
                {nav.getStarted}
              </Link>
            </Button>
          </div>
        </nav>
      </div>
    </header>
  );
}