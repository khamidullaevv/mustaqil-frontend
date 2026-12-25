'use client';

import { useState } from 'react';
import { MousePointerClick } from 'lucide-react';
import { BlackHole } from './black-hole';
import { SiteIntroModal, getIntroCopy } from './site-intro-modal';

export function HeroBlackHole({ locale }: { locale: string }) {
  const [open, setOpen] = useState(false);
  const copy = getIntroCopy(locale);

  return (
    <>
      <div className="relative">
        <BlackHole
          className="relative z-10"
          onClick={() => setOpen(true)}
          ariaLabel={copy.hint}
        />
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="absolute bottom-2 left-1/2 z-30 inline-flex -translate-x-1/2 items-center gap-1.5 rounded-full border border-border bg-card/90 px-3 py-1.5 font-mono text-[9px] uppercase tracking-[0.2em] text-muted-foreground shadow-sm transition-colors hover:border-solar-500/60 hover:text-foreground"
        >
          <MousePointerClick className="h-3 w-3 text-solar-600 dark:text-accent-300" />
          {copy.hint}
        </button>
      </div>
      <SiteIntroModal open={open} onClose={() => setOpen(false)} locale={locale} />
    </>
  );
}