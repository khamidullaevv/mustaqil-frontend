import Link from 'next/link';
import type { CSSProperties } from 'react';
import { getTranslations } from 'next-intl/server';
import { ArrowRight, Rocket } from 'lucide-react';

export async function CtaBanner({ locale }: { locale: string }) {
  const t = await getTranslations('landing.cta');

  const dots = Array.from({ length: 12 }, (_, i) => {
    const angle = (i / 12) * Math.PI * 2;
    const dist = 170 + (i % 3) * 45;
    const style = {
      '--sx': `${Math.cos(angle) * dist}px`,
      '--sy': `${Math.sin(angle) * dist}px`,
      '--dur': `${3.2 + (i % 4) * 0.9}s`,
      '--delay': `${(i % 5) * 0.6}s`,
      background: i % 2 === 0 ? '#fbbf24' : '#67e8f9',
      boxShadow:
        i % 2 === 0
          ? '0 0 8px 1px rgba(251,191,36,0.7)'
          : '0 0 8px 1px rgba(103,232,249,0.7)',
    } as CSSProperties;
    return style;
  });

  return (
    <section className="relative overflow-hidden py-24 sm:py-28">
      <div className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
        <div className="relative h-[520px] w-[520px] max-w-[120vw]">
          <div className="absolute inset-0 rounded-full border border-white/[0.05]" />
          <div className="absolute inset-[10%] rounded-full border border-ion-300/10" />
          <div className="absolute inset-[22%] rounded-full border border-accent-300/10" />

          <div
            className="animate-rotate-slow absolute inset-0 rounded-full"
            style={{
              animationDuration: '18s',
              background:
                'conic-gradient(from 0deg, transparent 0deg, rgba(251,191,36,0.55) 50deg, transparent 100deg, transparent 200deg, rgba(103,232,249,0.45) 250deg, transparent 300deg)',
              WebkitMaskImage:
                'radial-gradient(farthest-side, transparent calc(100% - 2px), #000 calc(100% - 1px))',
              maskImage:
                'radial-gradient(farthest-side, transparent calc(100% - 2px), #000 calc(100% - 1px))',
            }}
          />
          <div
            className="animate-rotate-slow-rev absolute inset-[14%] rounded-full"
            style={{
              animationDuration: '26s',
              background:
                'conic-gradient(from 90deg, transparent 0deg, rgba(103,232,249,0.4) 40deg, transparent 90deg, transparent 210deg, rgba(251,146,60,0.45) 260deg, transparent 320deg)',
              WebkitMaskImage:
                'radial-gradient(farthest-side, transparent calc(100% - 2px), #000 calc(100% - 1px))',
              maskImage:
                'radial-gradient(farthest-side, transparent calc(100% - 2px), #000 calc(100% - 1px))',
            }}
          />

          {dots.map((style, i) => (
            <span
              key={i}
              className="animate-infall absolute left-1/2 top-1/2 -ml-0.5 -mt-0.5 h-1 w-1 rounded-full"
              style={style}
            />
          ))}
        </div>
      </div>

      <div className="relative z-10 mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="corner-frame relative mx-auto max-w-2xl overflow-hidden rounded-3xl border border-white/[0.08] bg-[#05050b]/70 px-6 py-12 text-center backdrop-blur-xl sm:px-12">
          <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent-300/50 to-transparent" />

          <div className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.04]">
            <Rocket className="h-5 w-5 text-accent-300" />
          </div>

          <h2 className="mt-6 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            {t('title')}
          </h2>
          <p className="mx-auto mt-3 max-w-md text-sm text-slate-400 sm:text-base">
            {t('subtitle')}
          </p>

          <Link
            href={`/${locale}/register`}
            className="group mt-8 inline-flex h-12 items-center gap-2 rounded-full bg-gradient-to-r from-white via-slate-100 to-slate-200 px-6 text-sm font-semibold text-black shadow-[0_0_50px_-12px_rgba(103,232,249,0.7)] transition hover:-translate-y-0.5 hover:shadow-[0_0_70px_-10px_rgba(103,232,249,0.9)]"
          >
            {t('button')}
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>
      </div>
    </section>
  );
}