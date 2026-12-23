'use client';

import { useEffect, useRef } from 'react';

export function CosmicBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const parallaxRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let w = (canvas.width = window.innerWidth);
    let h = (canvas.height = window.innerHeight);
    let raf = 0;
    let running = true;
    let last = 0;
    const fps = 30;
    const interval = 1000 / fps;

    const stars: { x: number; y: number; r: number; a: number; tw: number; speed: number }[] = [];
    const count = Math.min(140, Math.floor((w * h) / 12000));

    for (let i = 0; i < count; i++) {
      stars.push({
        x: Math.random() * w,
        y: Math.random() * h,
        r: Math.random() * 1.1 + 0.3,
        a: Math.random() * 0.5 + 0.2,
        tw: Math.random() * Math.PI * 2,
        speed: Math.random() * 0.015 + 0.005,
      });
    }

    const draw = (ts: number) => {
      if (!running) return;
      raf = requestAnimationFrame(draw);
      if (ts - last < interval) return;
      last = ts;

      ctx.clearRect(0, 0, w, h);

      for (const s of stars) {
        s.tw += s.speed;
        const alpha = s.a + Math.sin(s.tw) * 0.25;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(226,232,240,${alpha})`;
        ctx.fill();
      }
    };

    raf = requestAnimationFrame(draw);

    const onResize = () => {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    };
    const onVis = () => {
      running = !document.hidden;
      if (running) raf = requestAnimationFrame(draw);
      else cancelAnimationFrame(raf);
    };

    window.addEventListener('resize', onResize);
    document.addEventListener('visibilitychange', onVis);

    return () => {
      running = false;
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', onResize);
      document.removeEventListener('visibilitychange', onVis);
    };
  }, []);

  // Параллакс через rAF, без лагов
  useEffect(() => {
    const el = parallaxRef.current;
    if (!el) return;
    let target = 0;
    let current = 0;
    let raf = 0;

    const onScroll = () => {
      target = window.scrollY;
    };

    const loop = () => {
      current += (target - current) * 0.08;
      el.style.transform = `translate3d(0, ${current * 0.08}px, 0)`;
      raf = requestAnimationFrame(loop);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    raf = requestAnimationFrame(loop);

    return () => {
      window.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none bg-[#08080c]">
      {/* Глубокий фон с лёгким дыханием света */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,_rgba(201,169,110,0.07),_transparent_55%),radial-gradient(ellipse_at_80%_80%,_rgba(100,120,180,0.05),_transparent_50%)]" />

      {/* Звёзды */}
      <canvas ref={canvasRef} className="absolute inset-0" />

      {/* Слой параллакса: тонкие орбиты */}
      <div ref={parallaxRef} className="absolute inset-0 will-change-transform">
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[44rem] h-[44rem] rounded-full border border-white/[0.04] animate-spin-slow" />
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[64rem] h-[64rem] rounded-full border border-white/[0.03] animate-spin-slow-reverse" />
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[84rem] h-[84rem] rounded-full border border-white/[0.02] animate-spin-slow" />

        {/* Центральное свечение — «дыхание» обсерватории */}
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 rounded-full bg-[radial-gradient(circle,_rgba(201,169,110,0.18),_transparent_70%)] animate-breathe" />
      </div>

      {/* Виньетка */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_transparent_55%,_rgba(8,8,12,0.85)_100%)]" />
    </div>
  );
}