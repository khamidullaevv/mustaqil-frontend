import Link from 'next/link';
import { getTranslations } from 'next-intl/server';
import { Reveal } from '@/components/ui/reveal';

export async function CtaBanner({ locale }: { locale: string }) {
  const t = await getTranslations('landing.cta');

  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 sm:pb-24">
      <Reveal>
        <div className="relative overflow-hidden bg-gradient-to-br from-brand-700 via-brand-600 to-brand-500 rounded-3xl p-8 sm:p-12 text-center text-white shadow-2xl shadow-brand-600/30">
          <div className="absolute -top-20 -right-20 w-64 h-64 bg-accent-400 rounded-full blur-3xl opacity-30" />
          <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-white rounded-full blur-3xl opacity-10" />
          <div className="relative">
            <h2 className="text-2xl sm:text-3xl font-bold">{t('title')}</h2>
            <p className="mt-3 text-brand-100 max-w-lg mx-auto">{t('subtitle')}</p>
            <Link
              href={`/${locale}/register`}
              className="inline-block mt-6 bg-white text-brand-700 font-semibold rounded-full px-7 py-3.5 hover:bg-brand-50 hover:-translate-y-0.5 transition-all duration-300 shadow-lg"
            >
              {t('button')}
            </Link>
          </div>
        </div>
      </Reveal>
    </section>
  );
}