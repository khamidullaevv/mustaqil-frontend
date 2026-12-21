export function SubjectsMarquee() {
  const items = [
    'Matematika', 'Fizika', 'Ingliz tili', 'Kimyo', 'Biologiya',
    'Tarix', 'Algebra', 'Geometriya', 'Ona tili', 'Informatika',
  ];

  return (
    <div className="relative overflow-hidden py-6 border-y border-slate-200/60 dark:border-white/10 bg-white/40 dark:bg-white/[0.03] backdrop-blur">
      <div className="flex gap-8 animate-marquee whitespace-nowrap">
        {[...items, ...items].map((s, i) => (
          <span key={i} className="text-sm font-medium text-slate-500 dark:text-slate-400 flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-accent-500" />
            {s}
          </span>
        ))}
      </div>
    </div>
  );
}