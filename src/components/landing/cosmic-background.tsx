import Link from 'next/link';
import type { CSSProperties } from 'react';
import { getTranslations } from 'next-intl/server';
import { ArrowRight, Rocket } from 'lucide-react';

export async function CtaBanner({ locale }: { locale: string }) {
  const t = await getTranslations({ locale, namespace: 'landing.cta' });

  const dots = Array.from({ length: 10 }, (_, i) => {
    const angle = (i / 10) * Math.PI * 2;
    const dist = 170 + (i % 3) * 45;
    return {
      '--sx': `${Math.cos(angle) * dist}px`,
      '--sy': `${Math.sin(angle) * dist}px`,
      '--dur': `${3.2 + (i % 4) * 0.9}s`,
      '--delay': `${(i % 5) * 0.6}s`,
      background: i % 2 === 0 ? '#f59e0b' : '#0284c7',
      boxShadow: i % 2 === 0 ? '0 0 8px 1px rgba(245,158,11,0.75)' : '0 0 8px 1px rgba(2,132,199,0.75)',
    } as CSSProperties;
  });

  return (
    <section className="relative overflow-hidden py-24 sm:py-28">
      <div className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
        <div className="relative h-[500px] w-[500px] max-w-[120vw]">
          <svg viewBox="0 0 200 200" className="animate-rotate-slow absolute inset-0 h-full w-full" style={{ animationDuration: '24s' }} fill="none">
            <defs>
              <linearGradient id="cta-ring-1" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#d97706" stopOpacity="0.65" />
                <stop offset="100%" stopColor="#0284c7" stopOpacity="0.2" />
              </linearGradient>
            </defs>
            <circle cx="100" cy="100" r="98" stroke="currentColor" className="text-foreground/10" />
            <circle cx="100" cy="100" r="98" stroke="url(#cta-ring-1)" strokeWidth="1.5" strokeDasharray="36 220" strokeLinecap="round" />
          </svg>

          <svg viewBox="0 0 200 200" className="animate-rotate-slow-rev absolute inset-[12%] h-[76%] w-[76%]" style={{ animationDuration: '32s' }} fill="none">
            <circle cx="100" cy="100" r="98" stroke="currentColor" className="text-foreground/10" strokeDasharray="6 10" />
            <circle cx="100" cy="100" r="98" stroke="#0284c7" strokeOpacity="0.35" strokeWidth="1.5" strokeDasharray="26 220" strokeLinecap="round" />
          </svg>

          <div className="absolute inset-[32%] rounded-full border border-solar-500/25" />

          {dots.map((style, i) => (
            <span key={i} className="animate-infall absolute left-1/2 top-1/2 -ml-0.5 -mt-0.5 h-1.5 w-1.5 rounded-full" style={style} />
          ))}
        </div>
      </div>

      <div className="relative z-10 mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="card-glow hud-bracket-tl hud-bracket-br relative mx-auto max-w-2xl overflow-hidden rounded-3xl border border-border bg-card/95 px-6 py-12 text-center shadow-[0_24px_80px_-32px_rgba(15,23,42,0.35)] dark:bg-[#05050b]/90 dark:shadow-[0_24px_80px_-32px_rgba(0,0,0,0.95)] sm:px-12">
          <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-solar-500/60 to-transparent" />

          <div className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-border bg-background/60">
            <Rocket className="h-5 w-5 text-solar-700 dark:text-accent-300" />
          </div>

          <h2 className="mt-6 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">{t('title')}</h2>
          <p className="mx-auto mt-3 max-w-md text-sm text-muted-foreground sm:text-base">{t('subtitle')}</p>

          <Link
            href="/register"
            className="group mt-8 inline-flex h-12 items-center gap-2 rounded-full bg-gradient-to-r from-solar-400 via-solar-500 to-flare-500 px-6 text-sm font-semibold text-black shadow-[0_0_44px_-12px_rgba(245,158,11,0.9)] transition-[transform,filter] duration-300 hover:-translate-y-0.5 hover:brightness-105"
          >
            {t('button')}
            <ArrowRight className="h-4 w-4 transition-transform duration-500 group-hover:translate-x-0.5" />
          </Link>
        </div>
      </div>
    </section>
  );
}