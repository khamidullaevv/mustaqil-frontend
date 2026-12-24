'use client';

import { useEffect, useRef, useState } from 'react';

export function DoorReveal({
  children,
  className = '',
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setOpen(true);
          obs.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <div ref={ref} className={`relative overflow-hidden ${className}`}>
      {/* левая дверь */}
      <div
        className={`absolute inset-y-0 left-0 w-1/2 bg-[#0a0a0a] z-10 transition-transform duration-1000 ease-[cubic-bezier(0.77,0,0.18,1)] ${
          open ? '-translate-x-full' : 'translate-x-0'
        }`}
      />
      {/* правая дверь */}
      <div
        className={`absolute inset-y-0 right-0 w-1/2 bg-[#0a0a0a] z-10 transition-transform duration-1000 ease-[cubic-bezier(0.77,0,0.18,1)] ${
          open ? 'translate-x-full' : 'translate-x-0'
        }`}
      />
      {/* жёлтая линия по центру, пока закрыто */}
      <div
        className={`absolute inset-y-0 left-1/2 w-px bg-[#f5c518]/40 z-20 transition-opacity duration-500 ${
          open ? 'opacity-0' : 'opacity-100'
        }`}
      />
      <div className={`transition-opacity duration-700 ${open ? 'opacity-100' : 'opacity-0'}`}>
        {children}
      </div>
    </div>
  );
}