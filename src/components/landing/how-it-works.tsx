import { getTranslations } from 'next-intl/server';
import { Section } from '@/components/ui/section';

const steps = ['step1', 'step2', 'step3'] as const;

export default async function HowItWorks() {
  const t = await getTranslations('landing.how');

  return (
    <Section id="how">
      <div className="mx-auto max-w-2xl text-center">
        <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
          {t('title')}
        </h2>
        <p className="mt-4 text-base text-slate-600 sm:text-lg">
          {t('subtitle')}
        </p>
      </div>

      <ol className="relative mt-12 grid grid-cols-1 gap-8 md:grid-cols-3 md:gap-6">
        {/* Connecting line — desktop only, runs behind the number badges */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-[16.6667%] right-[16.6667%] top-6 hidden h-0.5 -translate-y-1/2 bg-slate-200 md:block"
        />

        {steps.map((key, index) => (
          <li
            key={key}
            className="relative flex flex-row items-start gap-4 md:flex-col md:items-center md:text-center"
          >
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-brand-600 text-lg font-semibold text-white">
              {index + 1}
            </span>
            <div>
              <h3 className="text-lg font-semibold text-slate-900">
                {t(`steps.${key}.title`)}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                {t(`steps.${key}.description`)}
              </p>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}