import { setRequestLocale } from 'next-intl/server';
import { hasLocale } from 'next-intl';
import { notFound } from 'next/navigation';
import { routing } from '@/i18n/routing';
import { CosmicBackground } from '@/components/landing/cosmic-background';
import { Hero } from '@/components/landing/hero';
import { Features } from '@/components/landing/features';
import { HowItWorks } from '@/components/landing/how-it-works';
import { SubjectsPreview } from '@/components/landing/subjects-preview';
import { Faq } from '@/components/landing/faq';
import { CtaBanner } from '@/components/landing/cta-banner';
import { SubjectMarquee } from '@/components/landing/subjects-marquee';
import { Footer } from '@/components/footer';

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function LocalePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }
  setRequestLocale(locale);

  return (
    <div className="cosmic-landing relative isolate min-h-screen overflow-x-clip bg-background text-foreground">
      <CosmicBackground />
      <div className="relative z-10">
        <Hero locale={locale} />
        <Features locale={locale} />
        <HowItWorks locale={locale} />
        <SubjectMarquee locale={locale} />
        <SubjectsPreview locale={locale} />
        <Faq />
        <CtaBanner locale={locale} />
        <Footer locale={locale} />
      </div>
    </div>
  );
}