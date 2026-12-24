import { getTranslations } from 'next-intl/server';

type Item = { label: string; color: string };

function Row({
  items,
  duration,
  reverse = false,
}: {
  items: Item[];
  duration: number;
  reverse?: boolean;
}) {
  const doubled = [...items, ...items];

  return (
    <div className="overflow-hidden">
      <div
        className="animate-marquee flex w-max"
        style={{
          animationDuration: `${duration}s`,
          animationDirection: reverse ? 'reverse' : 'normal',
        }}
      >
        {doubled.map((item, i) => (
          <span
            key={`${item.label}-${i}`}
            className="inline-flex shrink-0 items-center gap-2.5 pr-10 text-sm font-medium uppercase tracking-[0.18em] text-slate-300/75"
          >
            <span
              className="relative inline-flex h-3.5 w-3.5 items-center justify-center"
              style={{ color: item.color }}
            >
              <span
                className="absolute inset-0 rounded-full border border-current opacity-40"
                style={{ transform: 'rotate(-25deg) scaleX(1.6)' }}
              />
              <span
                className="h-1.5 w-1.5 rounded-full bg-current"
                style={{ boxShadow: `0 0 10px ${item.color}` }}
              />
            </span>
            {item.label}
          </span>
        ))}
      </div>
    </div>
  );
}

export async function SubjectMarquee() {
  const t = await getTranslations('landing.subjects');

  const items: Item[] = [
    { label: t('math'), color: '#67e8f9' },
    { label: t('physics'), color: '#fbbf24' },
    { label: t('english'), color: '#a78bfa' },
    { label: t('chemistry'), color: '#fb923c' },
    { label: t('biology'), color: '#34d399' },
    { label: t('history'), color: '#fb7185' },
  ];

  return (
    <section className="relative border-y border-white/[0.06] bg-white/[0.012] py-5">
      <div className="edge-fade-x space-y-4">
        <Row items={items} duration={40} />
        <Row items={items} duration={55} reverse />
      </div>
    </section>
  );
}