const items = [
  'Matematika', 'Fizika', 'Ingliz tili', 'Kimyo', 'Biologiya',
  'Tarix', 'Algebra', 'Geometriya', 'Ona tili', 'Informatika',
];

export function SubjectMarquee() {
  return (
    <div className="relative overflow-hidden py-6 border-y border-white/10 bg-white/[0.03] backdrop-blur">
      <div className="flex gap-8 animate-marquee whitespace-nowrap">
        {[...items, ...items].map((s, i) => (
          <span key={i} className="text-sm font-medium text-slate-300 flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-gradient-to-r from-brand-400 to-fuchsia-400 shadow-[0_0_10px_rgba(168,85,247,0.8)]" />
            {s}
          </span>
        ))}
      </div>
    </div>
  );
}