import type { CSSProperties } from 'react';
import { getTranslations } from 'next-intl/server';

type Item = { label: string; cls: string };

const CLASSES: Record<string, string> = {
  algebra: 'glyph-math',
  geometry: 'glyph-math',
  native: 'glyph-physics',
  informatics: 'glyph-english',
  math: 'glyph-math',
  physics: 'glyph-physics',
  english: 'glyph-english',
  chemistry: 'glyph-chemistry',
  biology: 'glyph-biology',
  history: 'glyph-history',
};

function MarqueeRow({
  items,
  duration,
  reverse = false,
  offset = 0,
}: {
  items: Item[];
  duration: number;
  reverse?: boolean;
  offset?: number;
}) {
  const half = items.length;
  const doubled = [...items, ...items];

  return (
    <div className="marquee-paused overflow-hidden">
      <div
        className={`marquee-track flex w-max items-center ${reverse ? 'reverse' : ''}`}
        style={{ '--dur': `${duration}s` } as CSSProperties}
      >
        {doubled.map((item, i) => {
          const idx = i % half;
          const waveDelay = -((idx % 5) * 0.35 + offset);
          return (
            <span
              key={`${item.label}-${i}`}
              className={`belt-item inline-flex shrink-0 items-center gap-2.5 pr-9 text-sm font-semibold uppercase tracking-[0.16em] text-foreground/80 ${item.cls}`}
              style={{
                '--wave-dur': `${3.6 + (idx % 4) * 0.5}s`,
                '--wave-delay': `${waveDelay}s`,
              } as CSSProperties}
            >
              <span className="relative inline-flex h-5 w-5 items-center justify-center rounded-full" style={{ background: 'var(--glyph-soft)' }}>
                <span className="absolute inset-0 rounded-full border border-current opacity-40" />
                <span className="h-1.5 w-1.5 rounded-full bg-current shadow-[0_0_8px_currentColor]" />
              </span>
              {item.label}
            </span>
          );
        })}
      </div>
    </div>
  );
}

export async function SubjectMarquee({ locale }: { locale: string }) {
  const t = await getTranslations({ locale, namespace: 'landing.marquee' });

  const keys = ['algebra', 'geometry', 'native', 'informatics', 'math', 'physics', 'english', 'chemistry', 'biology', 'history'] as const;
  const items: Item[] = keys.map((k) => ({ label: t(k), cls: CLASSES[k] }));

  return (
    <section className="relative overflow-hidden border-y border-border bg-card/50 py-6 dark:bg-white/[0.015]">
      <div className="edge-fade-x relative space-y-4">
        <div className="rotate-[-1.2deg]">
          <MarqueeRow items={items} duration={42} />
        </div>
        <div className="rotate-[1.2deg]">
          <MarqueeRow items={items} duration={56} reverse offset={0.4} />
        </div>
      </div>
    </section>
  );
}