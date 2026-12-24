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
      background: i % 2 === 0 ? '#fbbf24' : '#67e8f9',
      boxShadow: i % 2 === 0 ? '0 0 8px 1px rgba(251,191,36,0.7)' : '0 0 8px 1px rgba(103,232,249,0.7)',
    } as CSSProperties;
  });

  return (
    <section className="relative overflow-hidden py-24 sm:py-28">
      <div className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
        <div className="relative h-[520px] w-[520px] max-w-[120vw]">
          <svg viewBox="0 0 200 200" className="animate-rotate-slow absolute inset-0 h-full w-full [will-change:transform]" style={{ animationDuration: '22s' }} fill="none">
            <defs>
              <linearGradient id="cta-ring-1" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#fbbf24" stopOpacity="0.6" />
                <stop offset="100%" stopColor="#67e8f9" stopOpacity="0.1" />
              </linearGradient>
            </defs>
            <circle cx="100" cy="100" r="98" stroke="rgba(255,255,255,0.05)" />
            <circle cx="100" cy="100" r="98" stroke="url(#cta-ring-1)" strokeWidth="1" strokeDasharray="36 220" strokeLinecap="round" />
          </svg>

          <svg viewBox="0 0 200 200" className="animate-rotate-slow-rev absolute inset-[12%] h-[76%] w-[76%] [will-change:transform]" style={{ animationDuration: '30s' }} fill="none">
            <defs>
              <linearGradient id="cta-ring-2" x1="1" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#67e8f9" stopOpacity="0.5" />
                <stop offset="100%" stopColor="#fb923c" stopOpacity="0.1" />
              </linearGradient>
            </defs>
            <circle cx="100" cy="100" r="98" stroke="rgba(255,255,255,0.04)" />
            <circle cx="100" cy="100" r="98" stroke="url(#cta-ring-2)" strokeWidth="1" strokeDasharray="28 220" strokeLinecap="round" />
          </svg>

          <div className="absolute inset-[30%] rounded-full border border-accent-300/10" />

          {dots.map((style, i) => (
            <span key={i} className="animate-infall absolute left-1/2 top-1/2 -ml-0.5 -mt-0.5 h-1 w-1 rounded-full" style={style} />
          ))}
        </div>
      </div>

      <div className="relative z-10 mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="card-glow relative mx-auto max-w-2xl overflow-hidden rounded-3xl border border-white/[0.08] bg-[#05050b]/92 px-6 py-12 text-center sm:px-12">
          <span className="pointer-events-none absolute left-0 top-0 h-4 w-4 border-l border-t border-ion-300/40" />
          <span className="pointer-events-none absolute bottom-0 right-0 h-4 w-4 border-b border-r border-ion-300/40" />
          <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent-300/50 to-transparent" />

          <div className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.04]">
            <Rocket className="h-5 w-5 text-accent-300" />
          </div>

          <h2 className="mt-6 text-3xl font-semibold tracking-tight text-white sm:text-4xl">{t('title')}</h2>
          <p className="mx-auto mt-3 max-w-md text-sm text-slate-400 sm:text-base">{t('subtitle')}</p>

          <Link
            href={`/${locale}/register`}
            className="group mt-8 inline-flex h-12 items-center gap-2 rounded-full bg-gradient-to-r from-white via-slate-100 to-slate-200 px-6 text-sm font-semibold text-black shadow-[0_0_50px_-12px_rgba(103,232,249,0.7)] transition-[transform,filter] duration-300 hover:-translate-y-0.5 hover:brightness-110"
          >
            {t('button')}
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>
      </div>
    </section>
  );
}