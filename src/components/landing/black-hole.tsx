'use client';

import { useEffect, useRef } from 'react';
import { useTheme } from 'next-themes';

type Particle = { r: number; a: number; speed: number; size: number; color: string; alpha: number };

export function BlackHole({
  className = '',
  onClick,
  ariaLabel = 'Open site description',
}: {
  className?: string;
  onClick?: () => void;
  ariaLabel?: string;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);
  const { resolvedTheme } = useTheme();
  const isLight = resolvedTheme === 'light';

  useEffect(() => {
    const canvas = canvasRef.current;
    const wrap = wrapRef.current;
    if (!canvas || !wrap) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isMobile = window.matchMedia('(max-width: 768px)').matches;

    let dpr = 1, size = 0, raf = 0, last = performance.now();
    let mouseX = 0, mouseY = 0, tiltX = 0, tiltY = 0;
    let running = false;

    const count = isMobile ? 70 : 140;
    const particles: Particle[] = Array.from({ length: count }, () => {
      const t = Math.pow(Math.random(), 1.4);
      const r = 0.58 + t * 0.62;
      const speed = (1.15 - t * 0.85) * (0.7 + Math.random() * 0.6);
      const color = isLight
        ? t < 0.45
          ? '#1e293b'
          : t < 0.78
            ? '#b45309'
            : '#c2410c'
        : t < 0.45
          ? '#fff7e0'
          : t < 0.78
            ? '#fbbf24'
            : '#fb923c';
      return {
        r,
        a: Math.random() * Math.PI * 2,
        speed,
        size: (2.0 - t * 1.1) * (0.7 + Math.random() * 0.7),
        color,
        alpha: 0.35 + (1 - t) * 0.65,
      };
    });

    function resize() {
      const rect = wrap!.getBoundingClientRect();
      size = Math.min(rect.width, rect.height) || 500;
      dpr = Math.min(window.devicePixelRatio || 1, isMobile ? 1.2 : 1.5);
      canvas!.width = Math.floor(size * dpr);
      canvas!.height = Math.floor(size * dpr);
      canvas!.style.width = `${size}px`;
      canvas!.style.height = `${size}px`;
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function onPointer(e: PointerEvent) {
      if (isMobile) return;
      const rect = wrap!.getBoundingClientRect();
      const nx = (e.clientX - (rect.left + rect.width / 2)) / (rect.width / 2);
      const ny = (e.clientY - (rect.top + rect.height / 2)) / (rect.height / 2);
      mouseX = Math.max(-1, Math.min(1, nx));
      mouseY = Math.max(-1, Math.min(1, ny));
    }

    function draw(now: number) {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      tiltX += (mouseX - tiltX) * Math.min(1, dt * 3);
      tiltY += (mouseY - tiltY) * Math.min(1, dt * 3);

      const cx = size / 2;
      const cy = size / 2;
      const R = size * 0.5;

      ctx!.clearRect(0, 0, size, size);

      const glow = ctx!.createRadialGradient(cx, cy, R * 0.2, cx, cy, R * 0.95);
      if (isLight) {
        glow.addColorStop(0, 'rgba(180, 83, 9, 0.14)');
        glow.addColorStop(0.45, 'rgba(14, 116, 144, 0.08)');
      } else {
        glow.addColorStop(0, 'rgba(251, 146, 60, 0.16)');
        glow.addColorStop(0.45, 'rgba(251, 191, 36, 0.06)');
      }
      glow.addColorStop(1, 'rgba(0,0,0,0)');
      ctx!.fillStyle = glow;
      ctx!.fillRect(0, 0, size, size);

      ctx!.save();
      ctx!.translate(cx, cy);
      ctx!.rotate(tiltX * 0.12);
      const haloRx = R * 0.54;
      const haloRy = R * 0.88;
      const halo = ctx!.createLinearGradient(0, -haloRy, 0, haloRy);
      halo.addColorStop(0, isLight ? 'rgba(15,23,42,0)' : 'rgba(254, 243, 199, 0)');
      halo.addColorStop(0.2, isLight ? 'rgba(15,23,42,0.35)' : 'rgba(254, 243, 199, 0.55)');
      halo.addColorStop(0.5, 'rgba(251, 146, 60, 0)');
      halo.addColorStop(0.8, isLight ? 'rgba(15,23,42,0.35)' : 'rgba(254, 243, 199, 0.55)');
      halo.addColorStop(1, isLight ? 'rgba(15,23,42,0)' : 'rgba(254, 243, 199, 0)');
      ctx!.strokeStyle = halo;
      ctx!.lineWidth = Math.max(1, R * 0.006);
      ctx!.beginPath();
      ctx!.ellipse(0, 0, haloRx, haloRy, 0, 0, Math.PI * 2);
      ctx!.stroke();
      ctx!.restore();

      ctx!.save();
      ctx!.translate(cx, cy + tiltY * R * 0.04);
      ctx!.rotate(tiltX * 0.18);
      const tiltYFactor = 0.3 + tiltY * 0.08;
      ctx!.scale(1, tiltYFactor);

      const band = ctx!.createRadialGradient(0, 0, R * 0.42, 0, 0, R * 1.2);
      if (isLight) {
        band.addColorStop(0, 'rgba(15, 23, 42, 0.35)');
        band.addColorStop(0.25, 'rgba(180, 83, 9, 0.28)');
        band.addColorStop(0.6, 'rgba(194, 65, 12, 0.12)');
      } else {
        band.addColorStop(0, 'rgba(255, 247, 224, 0.55)');
        band.addColorStop(0.25, 'rgba(251, 191, 36, 0.30)');
        band.addColorStop(0.6, 'rgba(251, 146, 60, 0.12)');
      }
      band.addColorStop(1, 'rgba(0,0,0,0)');
      ctx!.fillStyle = band;
      ctx!.beginPath();
      ctx!.arc(0, 0, R * 1.2, 0, Math.PI * 2);
      ctx!.fill();

      for (const p of particles) {
        if (!reduce) p.a += p.speed * dt;
        const x = Math.cos(p.a) * p.r * R;
        const y = Math.sin(p.a) * p.r * R;
        const alpha = p.alpha * (0.65 + 0.35 * Math.sin(now / 600 + p.a * 4));
        ctx!.globalAlpha = Math.max(0.05, alpha);
        ctx!.fillStyle = p.color;
        ctx!.beginPath();
        ctx!.arc(x, y, p.size * (R / 250), 0, Math.PI * 2);
        ctx!.fill();
      }
      ctx!.globalAlpha = 1;
      ctx!.restore();

      const ringGrad = ctx!.createRadialGradient(cx, cy, R * 0.36, cx, cy, R * 0.56);
      ringGrad.addColorStop(0, 'rgba(255,255,255,0)');
      ringGrad.addColorStop(0.55, isLight ? 'rgba(15,23,42,0.35)' : 'rgba(255, 236, 190, 0.55)');
      ringGrad.addColorStop(0.68, isLight ? 'rgba(180,83,9,0.55)' : 'rgba(255, 214, 150, 0.75)');
      ringGrad.addColorStop(1, 'rgba(255,255,255,0)');
      ctx!.fillStyle = ringGrad;
      ctx!.beginPath();
      ctx!.arc(cx, cy, R * 0.56, 0, Math.PI * 2);
      ctx!.fill();

      ctx!.fillStyle = '#000000';
      ctx!.beginPath();
      ctx!.arc(cx, cy, R * 0.4, 0, Math.PI * 2);
      ctx!.fill();
      ctx!.strokeStyle = isLight ? 'rgba(15,23,42,0.35)' : 'rgba(255, 236, 200, 0.35)';
      ctx!.lineWidth = 1.2;
      ctx!.beginPath();
      ctx!.arc(cx, cy, R * 0.405, 0, Math.PI * 2);
      ctx!.stroke();
    }

    function loop(now: number) {
      if (!running) return;
      if (now - last < (isMobile ? 40 : 28)) {
        raf = requestAnimationFrame(loop);
        return;
      }
      draw(now);
      raf = requestAnimationFrame(loop);
    }

    function start() {
      if (running) return;
      running = true;
      last = performance.now();
      raf = requestAnimationFrame(loop);
    }

    function stop() {
      running = false;
      cancelAnimationFrame(raf);
    }

    resize();
    if (reduce) {
      draw(performance.now());
    } else {
      start();
    }

    const ro = new ResizeObserver(() => {
      resize();
      if (reduce) draw(performance.now());
    });
    ro.observe(wrap);

    const io = new IntersectionObserver(
      ([entry]) => {
        if (reduce) return;
        if (entry.isIntersecting) start();
        else stop();
      },
      { threshold: 0.01 }
    );
    io.observe(wrap);

    window.addEventListener('pointermove', onPointer, { passive: true });

    return () => {
      stop();
      ro.disconnect();
      io.disconnect();
      window.removeEventListener('pointermove', onPointer);
    };
  }, [isLight]);

  return (
    <div
      ref={wrapRef}
      className={`relative aspect-square w-full ${onClick ? 'cursor-pointer' : ''} ${className}`}
      onClick={onClick}
      role={onClick ? 'button' : undefined}
      tabIndex={onClick ? 0 : undefined}
      aria-label={onClick ? ariaLabel : undefined}
      onKeyDown={(e) => {
        if (!onClick) return;
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onClick();
        }
      }}
    >
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
    </div>
  );
}