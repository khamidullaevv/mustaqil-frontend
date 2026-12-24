import type { CSSProperties } from 'react';
import { getTranslations } from 'next-intl/server';

type Item = { label: string; color: string };

const COLORS: Record<string, string> = {
  algebra: '#67e8f9',
  geometry: '#22d3ee',
  native: '#fbbf24',
  informatics: '#a78bfa',
  math: '#67e8f9',
  physics: '#fbbf24',
  english: '#a78bfa',
  chemistry: '#fb923c',
  biology: '#34d399',
  history: '#fb7185',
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
              className="belt-item inline-flex shrink-0 items-center gap-2.5 pr-10 text-sm font-medium uppercase tracking-[0.18em] text-slate-300/80"
              style={{
                '--wave-dur': `${3.6 + (idx % 4) * 0.5}s`,
                '--wave-delay': `${waveDelay}s`,
              } as CSSProperties}
            >
              <span className="relative inline-flex h-4 w-4 items-center justify-center" style={{ color: item.color }}>
                <span className="absolute inset-0 rounded-full border border-current opacity-45" />
                <span className="absolute inset-[28%] rounded-full border border-current opacity-70" style={{ transform: 'rotate(-25deg) scaleX(1.6)' }} />
                <span className="h-1.5 w-1.5 rounded-full bg-current" style={{ boxShadow: `0 0 10px ${item.color}` }} />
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
  const items: Item[] = keys.map((k) => ({ label: t(k), color: COLORS[k] }));

  return (
    <section className="relative overflow-hidden border-y border-white/[0.06] bg-white/[0.012] py-6">
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-void to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-void to-transparent" />

      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="photon-sweep absolute inset-y-0 left-0 w-[22vw] min-w-[140px] bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      </div>

      <div style={{ perspective: '900px' }} className="relative">
        <div className="space-y-4">
          <div style={{ transform: 'rotateX(10deg) rotateZ(-1.5deg)' }}>
            <MarqueeRow items={items} duration={40} />
          </div>
          <div style={{ transform: 'rotateX(10deg) rotateZ(1.5deg)' }}>
            <MarqueeRow items={items} duration={56} reverse offset={0.4} />
          </div>
        </div>
      </div>
    </section>
  );
}