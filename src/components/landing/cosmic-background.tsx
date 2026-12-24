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
    const interval = 1000 / 30;

    const stars: { x: number; y: number; r: number; a: number; tw: number; speed: number }[] = [];
    const count = Math.min(120, Math.floor((w * h) / 14000));

    for (let i = 0; i < count; i++) {
      stars.push({
        x: Math.random() * w,
        y: Math.random() * h,
        r: Math.random() * 1.1 + 0.3,
        a: Math.random() * 0.4 + 0.15,
        tw: Math.random() * Math.PI * 2,
        speed: Math.random() * 0.012 + 0.004,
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
        const alpha = s.a + Math.sin(s.tw) * 0.2;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(245, 197, 24, ${alpha})`;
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

  useEffect(() => {
    const el = parallaxRef.current;
    if (!el) return;
    let target = 0;
    let current = 0;
    let raf = 0;

    const onScroll = () => { target = window.scrollY; };
    const loop = () => {
      current += (target - current) * 0.08;
      el.style.transform = `translate3d(0, ${current * 0.06}px, 0)`;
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
    <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none bg-[#0a0a0a]">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,_rgba(245,197,24,0.06),_transparent_55%),radial-gradient(ellipse_at_80%_80%,_rgba(245,197,24,0.03),_transparent_50%)]" />

      <canvas ref={canvasRef} className="absolute inset-0" />

      <div ref={parallaxRef} className="absolute inset-0 will-change-transform">
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[42rem] h-[42rem] rounded-full border border-[#f5c518]/[0.07] orbit-cw" />
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[62rem] h-[62rem] rounded-full border border-white/[0.03] orbit-ccw" />
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[82rem] h-[82rem] rounded-full border border-white/[0.02] orbit-cw" />

        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 rounded-full bg-[radial-gradient(circle,_rgba(245,197,24,0.18),_transparent_70%)] animate-breathe" />
      </div>

      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_transparent_50%,_rgba(0,0,0,0.9)_100%)]" />
    </div>
  );
}