'use client';

import { useEffect, useRef } from 'react';

export function CosmicBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const parallaxRef = useRef<HTMLDivElement>(null);

  // Звёзды на canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let w = (canvas.width = window.innerWidth);
    let h = (canvas.height = window.innerHeight);
    let raf = 0;
    let running = true;

    const stars: { x: number; y: number; z: number; r: number; tw: number; speed: number }[] = [];
    const count = Math.min(320, Math.floor((w * h) / 5000));

    for (let i = 0; i < count; i++) {
      stars.push({
        x: Math.random() * w,
        y: Math.random() * h,
        z: Math.random() * 0.8 + 0.2,
        r: Math.random() * 1.6 + 0.3,
        tw: Math.random() * Math.PI * 2,
        speed: Math.random() * 0.02 + 0.005,
      });
    }

    const draw = () => {
      if (!running) return;
      ctx.clearRect(0, 0, w, h);

      for (const s of stars) {
        s.tw += s.speed;
        const alpha = 0.3 + Math.sin(s.tw) * 0.4;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255,255,255,${alpha * s.z})`;
        ctx.fill();

        // блик у крупных звёзд
        if (s.r > 1.2) {
          ctx.beginPath();
          ctx.arc(s.x, s.y, s.r * 3, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(147,197,253,${alpha * 0.08})`;
          ctx.fill();
        }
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

  // Параллакс при скролле
  useEffect(() => {
    const el = parallaxRef.current;
    if (!el) return;
    const onScroll = () => {
      const y = window.scrollY;
      el.style.transform = `translateY(${y * 0.15}px)`;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none bg-[#030014]">
      {/* Глубокий градиент фона */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_20%_10%,_rgba(59,130,246,0.18),_transparent_50%),radial-gradient(ellipse_at_80%_30%,_rgba(168,85,247,0.16),_transparent_50%),radial-gradient(ellipse_at_50%_90%,_rgba(245,158,11,0.10),_transparent_55%)]" />

      {/* Звёзды */}
      <canvas ref={canvasRef} className="absolute inset-0" />

      {/* Слой параллакса */}
      <div ref={parallaxRef} className="absolute inset-0 will-change-transform">
        {/* Чёрная дыра (справа сверху) */}
        <div className="absolute top-[8%] right-[6%] w-[26rem] h-[26rem] sm:w-[34rem] sm:h-[34rem]">
          {/* аккреционный диск */}
          <div className="absolute inset-0 rounded-full bg-[conic-gradient(from_0deg,rgba(59,130,246,0.0),rgba(59,130,246,0.55),rgba(168,85,247,0.6),rgba(245,158,11,0.5),rgba(59,130,246,0.0))] blur-2xl animate-spin-slow" />
          <div className="absolute inset-[12%] rounded-full bg-[conic-gradient(from_180deg,rgba(245,158,11,0.0),rgba(245,158,11,0.4),rgba(168,85,247,0.4),rgba(59,130,246,0.0))] blur-xl animate-spin-slow-reverse" />
          {/* горизонт событий */}
          <div className="absolute inset-[26%] rounded-full bg-black shadow-[0_0_80px_20px_rgba(0,0,0,0.9),0_0_120px_40px_rgba(99,102,241,0.25)]" />
          {/* светящееся кольцо */}
          <div className="absolute inset-[24%] rounded-full border border-white/20 animate-pulse" />
        </div>

        {/* Луна (слева, ниже) */}
        <div className="absolute top-[58%] left-[4%] w-24 h-24 sm:w-32 sm:h-32 rounded-full bg-[radial-gradient(circle_at_30%_30%,#e2e8f0,#94a3b8_55%,#475569)] shadow-[inset_-12px_-12px_24px_rgba(0,0,0,0.5),0_0_60px_rgba(226,232,240,0.25)] animate-float-slow">
          <div className="absolute top-[28%] left-[30%] w-4 h-4 rounded-full bg-slate-500/40 blur-[1px]" />
          <div className="absolute top-[55%] left-[55%] w-6 h-6 rounded-full bg-slate-600/40 blur-[1px]" />
          <div className="absolute top-[70%] left-[28%] w-3 h-3 rounded-full bg-slate-500/40 blur-[1px]" />
        </div>

        {/* Маленькая планета-акцент */}
        <div className="absolute top-[38%] left-[46%] w-10 h-10 rounded-full bg-gradient-to-br from-amber-300 to-orange-500 shadow-[0_0_40px_rgba(245,158,11,0.6)] animate-float" />

        {/* Кометы */}
        <div className="absolute top-[20%] left-[30%] w-40 h-px bg-gradient-to-r from-transparent via-white/70 to-transparent rotate-[25deg] animate-comet" />
        <div className="absolute top-[70%] right-[20%] w-32 h-px bg-gradient-to-r from-transparent via-brand-300/70 to-transparent -rotate-[18deg] animate-comet animation-delay-3000" />
      </div>

      {/* Туманности */}
      <div className="absolute -bottom-40 left-1/3 w-[42rem] h-[42rem] rounded-full bg-fuchsia-600/15 blur-[140px] animate-blob" />
      <div className="absolute top-1/2 -left-40 w-[38rem] h-[38rem] rounded-full bg-brand-600/15 blur-[140px] animate-blob animation-delay-2000" />

      {/* Виньетка */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_transparent_50%,_rgba(3,0,20,0.8)_100%)]" />
    </div>
  );
}