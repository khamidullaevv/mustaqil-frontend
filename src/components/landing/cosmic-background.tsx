'use client';

import { useEffect, useRef } from 'react';

export function CosmicBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let w = (canvas.width = window.innerWidth);
    let h = (canvas.height = window.innerHeight);
    let raf = 0;
    let running = true;

    const stars: { x: number; y: number; z: number; r: number; tw: number }[] = [];
    const count = Math.min(260, Math.floor((w * h) / 6000));

    for (let i = 0; i < count; i++) {
      stars.push({
        x: Math.random() * w,
        y: Math.random() * h,
        z: Math.random() * 0.8 + 0.2,
        r: Math.random() * 1.4 + 0.3,
        tw: Math.random() * Math.PI * 2,
      });
    }

    const draw = () => {
      if (!running) return;
      ctx.clearRect(0, 0, w, h);

      for (const s of stars) {
        s.tw += 0.015;
        const alpha = 0.35 + Math.sin(s.tw) * 0.35;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255,255,255,${alpha * s.z})`;
        ctx.fill();
      }
      raf = requestAnimationFrame(draw);
    };

    draw();

    const onResize = () => {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    };
    const onVis = () => {
      running = !document.hidden;
      if (running) draw();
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

  return (
    <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none bg-[#050816]">
      {/* глубина */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(29,78,216,0.35),_transparent_55%),radial-gradient(ellipse_at_bottom_right,_rgba(245,158,11,0.18),_transparent_50%),radial-gradient(ellipse_at_bottom_left,_rgba(139,92,246,0.2),_transparent_50%)]" />

      {/* звёзды */}
      <canvas ref={canvasRef} className="absolute inset-0" />

      {/* туманности */}
      <div className="absolute -top-40 -left-32 w-[42rem] h-[42rem] rounded-full bg-brand-600/20 blur-[120px] animate-blob" />
      <div className="absolute top-1/3 -right-32 w-[38rem] h-[38rem] rounded-full bg-fuchsia-600/15 blur-[120px] animate-blob animation-delay-2000" />
      <div className="absolute bottom-0 left-1/3 w-[36rem] h-[36rem] rounded-full bg-accent-500/15 blur-[120px] animate-blob animation-delay-4000" />

      {/* орбиты */}
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[70rem] h-[70rem] rounded-full border border-white/5 animate-spin-slow" />
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[50rem] h-[50rem] rounded-full border border-white/5 animate-spin-slow-reverse" />
    </div>
  );
}