export default function SkeletonCard() {
  return (
    <div className="glass rounded-[20px] p-5 animate-pulse">
      <div className="flex items-center gap-2 mb-4">
        <div className="h-5 w-16 rounded-full bg-white/[0.06]" />
        <div className="h-5 w-14 rounded-full bg-white/[0.06]" />
      </div>
      <div className="h-4 w-3/4 rounded bg-white/[0.08] mb-2" />
      <div className="h-3 w-full rounded bg-white/[0.05] mb-1.5" />
      <div className="h-3 w-2/3 rounded bg-white/[0.05] mb-4" />
      <div className="pt-3.5 border-t border-white/[0.06] flex items-center justify-between">
        <div className="h-3 w-16 rounded bg-white/[0.05]" />
        <div className="h-3 w-12 rounded bg-white/[0.05]" />
      </div>
    </div>
  );
}
