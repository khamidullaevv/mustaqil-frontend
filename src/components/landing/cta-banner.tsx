import Link from 'next/link';
import { getTranslations } from 'next-intl/server';
import { Reveal } from '@/components/ui/reveal';
import { Rocket } from 'lucide-react';

export async function CtaBanner({ locale }: { locale: string }) {
  const t = await getTranslations('landing.cta');

  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 sm:pb-24">
      <Reveal>
        <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-brand-600/30 via-fuchsia-600/20 to-accent-500/20 backdrop-blur-2xl p-8 sm:p-12 text-center shadow-[0_0_100px_-30px_rgba(99,102,241,0.9)]">
          <div className="absolute -top-24 -right-24 w-72 h-72 bg-fuchsia-500/30 rounded-full blur-3xl animate-blob" />
          <div className="absolute -bottom-24 -left-24 w-72 h-72 bg-brand-500/30 rounded-full blur-3xl animate-blob animation-delay-2000" />
          <div className="relative">
            <div className="mx-auto w-14 h-14 rounded-2xl bg-white/10 border border-white/15 flex items-center justify-center mb-5">
              <Rocket className="w-7 h-7 text-accent-300" />
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-white">{t('title')}</h2>
            <p className="mt-3 text-slate-200 max-w-lg mx-auto">{t('subtitle')}</p>
            <Link
              href={`/${locale}/register`}
              className="inline-block mt-6 bg-white text-[#030014] font-semibold rounded-full px-7 py-3.5 hover:bg-slate-100 hover:-translate-y-0.5 transition-all duration-300 shadow-lg"
            >
              {t('button')}
            </Link>
          </div>
        </div>
      </Reveal>
    </section>
  );
}