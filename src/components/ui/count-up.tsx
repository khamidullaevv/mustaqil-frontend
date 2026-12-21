'use client';

import { useEffect, useState } from 'react';

export function CountUp({ to, duration = 1200 }: { to: number; duration?: number }) {
  const [n, setN] = useState(0);

  useEffect(() => {
    let start: number | null = null;
    const step = (ts: number) => {
      if (!start) start = ts;
      const p = Math.min((ts - start) / duration, 1);
      setN(Math.floor(p * to));
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [to, duration]);

  return <span>{n}</span>;
}