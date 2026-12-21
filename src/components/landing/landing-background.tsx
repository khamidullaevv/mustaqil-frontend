'use client';

export function LandingBackground() {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
      <div className="absolute inset-0 bg-gradient-to-br from-slate-50 via-white to-brand-50 dark:from-slate-950 dark:via-slate-900 dark:to-brand-950" />
      <div
        className="absolute inset-0 opacity-[0.04] dark:opacity-[0.07] text-slate-900 dark:text-white"
        style={{
          backgroundImage:
            'linear-gradient(to right, currentColor 1px, transparent 1px), linear-gradient(to bottom, currentColor 1px, transparent 1px)',
          backgroundSize: '64px 64px',
        }}
      />
      <div className="absolute -top-40 -right-40 w-[40rem] h-[40rem] bg-brand-400/20 dark:bg-brand-500/20 rounded-full blur-3xl animate-blob" />
      <div className="absolute top-1/3 -left-40 w-[36rem] h-[36rem] bg-accent-400/20 dark:bg-accent-500/15 rounded-full blur-3xl animate-blob animation-delay-2000" />
      <div className="absolute bottom-0 right-1/4 w-[32rem] h-[32rem] bg-purple-400/15 dark:bg-purple-500/15 rounded-full blur-3xl animate-blob animation-delay-4000" />
    </div>
  );
}