import { getTranslations } from 'next-intl/server';
import { CalendarCheck, Flame, Trophy, ChartColumn } from 'lucide-react';
import { Section } from '@/components/ui/section';

const cards = [
  { key: 'daily_tasks', Icon: CalendarCheck },
  { key: 'streaks', Icon: Flame },
  { key: 'leaderboard', Icon: Trophy },
  { key: 'progress', Icon: ChartColumn },
] as const;

export default async function Features() {
  const t = await getTranslations('landing.features');

  return (
    <Section id="features">
      <div className="mx-auto max-w-2xl text-center">
        <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
          {t('title')}
        </h2>
        <p className="mt-4 text-base text-slate-600 sm:text-lg">
          {t('subtitle')}
        </p>
      </div>

      <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map(({ key, Icon }) => (
          <div
            key={key}
            className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm transition-all hover:-translate-y-1 hover:shadow-md"
          >
            <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
              <Icon className="h-6 w-6" />
            </div>
            <h3 className="text-lg font-semibold text-slate-900">
              {t(`cards.${key}.title`)}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              {t(`cards.${key}.description`)}
            </p>
          </div>
        ))}
      </div>
    </Section>
  );
}