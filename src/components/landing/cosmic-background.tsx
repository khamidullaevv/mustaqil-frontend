'use client';

import { useEffect, useRef } from 'react';
import { useTheme } from 'next-themes';

type Star = { x: number; y: number; z: number; r: number; tw: number; phase: number; color: string };
type Shooting = { x: number; y: number; vx: number; vy: number; life: number; max: number };

export function CosmicBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { resolvedTheme } = useTheme();
  const isLight = resolvedTheme === 'light';

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isMobile = window.matchMedia('(max-width: 768px)').matches;

    const palette = isLight
      ? ['#0f172a', '#334155', '#0284c7', '#b45309', '#7c3aed']
      : ['#ffffff', '#dbeafe', '#fef3c7', '#a5f3fc', '#fde68a'];

    let w = 0, h = 0, dpr = 1;
    let stars: Star[] = [];
    let shooting: Shooting | null = null;
    let nextShoot = performance.now() + 4000;
    let raf = 0;
    let last = performance.now();
    let scrollY = window.scrollY;
    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let running = true;

    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, isMobile ? 1.2 : 1.5);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas!.width = Math.floor(w * dpr);
      canvas!.height = Math.floor(h * dpr);
      canvas!.style.width = `${w}px`;
      canvas!.style.height = `${h}px`;
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);

      const base = isMobile ? 80 : 180;
      const count = Math.min(base, Math.floor((w * h) / (isMobile ? 12000 : 9000)));
      stars = Array.from({ length: count }, () => {
        const z = Math.random();
        return {
          x: Math.random() * w,
          y: Math.random() * h,
          z,
          r: 0.3 + z * (isLight ? 1.0 : 1.5),
          tw: 0.4 + Math.random() * 2.2,
          phase: Math.random() * Math.PI * 2,
          color: palette[Math.floor(Math.random() * palette.length)],
        };
      });
    }

    const onPointer = (e: PointerEvent) => {
      if (isMobile) return;
      mouseX = e.clientX;
      mouseY = e.clientY;
    };
    const onScroll = () => { scrollY = window.scrollY; };

    function frame(now: number) {
      if (!running) return;
      const dt = now - last;
      if (dt < (isMobile ? 45 : 33)) {
        raf = requestAnimationFrame(frame);
        return;
      }
      last = now;
      const t = now / 1000;
      ctx!.clearRect(0, 0, w, h);

      for (const s of stars) {
        const px = isMobile ? 0 : (mouseX - w / 2) * 0.015 * s.z;
        const py = isMobile ? 0 : (mouseY - h / 2) * 0.015 * s.z;
        let y = s.y - scrollY * 0.08 * s.z - py * 0.2;
        y = ((y % h) + h) % h;
        const x = (((s.x - px) % w) + w) % w;
        const alpha = reduce ? 0.7 : 0.45 + 0.4 * Math.sin(t * s.tw + s.phase);

        ctx!.globalAlpha = Math.max(0.06, alpha * (isLight ? 0.4 : 0.95));
        ctx!.fillStyle = s.color;
        ctx!.beginPath();
        ctx!.arc(x, y, s.r, 0, Math.PI * 2);
        ctx!.fill();
      }
      ctx!.globalAlpha = 1;

      if (!reduce && !isMobile) {
        if (!shooting && now > nextShoot) {
          shooting = {
            x: Math.random() * w * 0.8 + w * 0.1,
            y: Math.random() * h * 0.4,
            vx: (Math.random() * 0.6 + 0.5) * 6,
            vy: (Math.random() * 0.3 + 0.2) * 3,
            life: 0,
            max: 900,
          };
        }
        if (shooting) {
          shooting.life += dt;
          shooting.x += (shooting.vx * dt) / 16;
          shooting.y += (shooting.vy * dt) / 16;
          const p = shooting.life / shooting.max;
          if (p >= 1) {
            shooting = null;
            nextShoot = now + 4500 + Math.random() * 5000;
          } else {
            const a = 1 - p;
            ctx!.globalAlpha = a * 0.35;
            ctx!.strokeStyle = isLight ? '#0284c7' : '#67e8f9';
            ctx!.lineWidth = 3;
            ctx!.beginPath();
            ctx!.moveTo(shooting.x, shooting.y);
            ctx!.lineTo(shooting.x - shooting.vx * 12, shooting.y - shooting.vy * 12);
            ctx!.stroke();

            ctx!.globalAlpha = a * (isLight ? 0.6 : 0.9);
            ctx!.strokeStyle = isLight ? '#0f172a' : '#ffffff';
            ctx!.lineWidth = 1;
            ctx!.beginPath();
            ctx!.moveTo(shooting.x, shooting.y);
            ctx!.lineTo(shooting.x - shooting.vx * 12, shooting.y - shooting.vy * 12);
            ctx!.stroke();
          }
        }
        ctx!.globalAlpha = 1;
      }

      raf = requestAnimationFrame(frame);
    }

    const onVis = () => {
      if (document.hidden) {
        running = false;
        cancelAnimationFrame(raf);
      } else {
        running = true;
        last = performance.now();
        raf = requestAnimationFrame(frame);
      }
    };

    resize();
    raf = requestAnimationFrame(frame);

    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', onPointer, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });
    document.addEventListener('visibilitychange', onVis);

    return () => {
      running = false;
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointer);
      window.removeEventListener('scroll', onScroll);
      document.removeEventListener('visibilitychange', onVis);
    };
  }, [isLight]);

  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      style={{
        background: isLight
          ? 'linear-gradient(180deg, #faf6ee 0%, #f4eee2 45%, #eef3f9 100%)'
          : '#030307',
      }}
    >
      <div
        className="absolute -left-[12%] top-[6%] h-[62vh] w-[62vh] rounded-full"
        style={{
          background: isLight
            ? 'radial-gradient(circle, rgba(245,158,11,0.16), transparent 66%)'
            : 'radial-gradient(circle, rgba(103,232,249,0.10), transparent 65%)',
        }}
      />
      <div
        className="absolute right-[-12%] top-[28%] h-[72vh] w-[72vh] rounded-full"
        style={{
          background: isLight
            ? 'radial-gradient(circle, rgba(2,132,199,0.12), transparent 66%)'
            : 'radial-gradient(circle, rgba(251,191,36,0.08), transparent 65%)',
        }}
      />
      <div
        className="absolute bottom-[-22%] left-[28%] h-[62vh] w-[62vh] rounded-full"
        style={{
          background: isLight
            ? 'radial-gradient(circle, rgba(234,88,12,0.09), transparent 66%)'
            : 'radial-gradient(circle, rgba(251,146,60,0.06), transparent 65%)',
        }}
      />

      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full opacity-80" />

      <div
        className="absolute inset-0"
        style={{
          background: isLight
            ? 'radial-gradient(ellipse at center, transparent 55%, rgba(180, 150, 100, 0.08) 100%)'
            : 'radial-gradient(ellipse at center, transparent 35%, rgba(0,0,0,0.55) 100%)',
        }}
      />
      <div className="cosmic-noise absolute inset-0" />
    </div>
  );
}