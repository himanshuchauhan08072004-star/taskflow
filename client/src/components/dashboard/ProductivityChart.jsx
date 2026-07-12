import { motion } from 'framer-motion';

export default function ProductivityChart({ tasks }) {
  const days = Array.from({ length: 7 }).map((_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - (6 - i));
    d.setHours(0, 0, 0, 0);
    const next = new Date(d);
    next.setDate(d.getDate() + 1);

    const count = tasks.filter((t) => {
      if (t.status !== 'done') return false;
      const updated = new Date(t.updatedAt || t.createdAt);
      return updated >= d && updated < next;
    }).length;

    return {
      label: d.toLocaleDateString('en-US', { weekday: 'short' }).slice(0, 1),
      count,
    };
  });

  const max = Math.max(...days.map((d) => d.count), 1);

  return (
    <div style={{ padding: '20px', borderRadius: '22px' }} className="bg-white/[0.02] border border-white/[0.05]">
      <div className="flex items-center justify-between" style={{ marginBottom: '20px' }}>
        <h3 className="font-semibold text-white" style={{ fontSize: '14px' }}>Weekly productivity</h3>
        <span className="text-text-secondary" style={{ fontSize: '12px' }}>Last 7 days</span>
      </div>

      <div className="flex items-end justify-between" style={{ gap: '10px', height: '112px' }}>
        {days.map((d, i) => (
          <div key={i} className="flex-1 flex flex-col items-center" style={{ gap: '8px' }}>
            <div className="w-full h-full flex items-end">
              <motion.div
                initial={{ height: 0 }}
                animate={{ height: `${(d.count / max) * 100}%` }}
                transition={{ duration: 0.5, delay: i * 0.05, ease: [0.16, 1, 0.3, 1] }}
                className="w-full rounded-md bg-gradient-to-t from-accent/30 to-accent min-h-[4px]"
              />
            </div>
            <span className="text-text-secondary font-medium" style={{ fontSize: '11px' }}>{d.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
