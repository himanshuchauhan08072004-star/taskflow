export default function Badge({ variant = 'default', children }) {
  const variants = {
    todo: 'bg-white/[0.06] text-text-secondary border-white/[0.08]',
    'in-progress': 'bg-blue-500/10 text-blue-400 border-blue-500/20',
    done: 'bg-success/10 text-success border-success/20',
    low: 'bg-white/[0.06] text-text-secondary border-white/[0.08]',
    medium: 'bg-warning/10 text-warning border-warning/20',
    high: 'bg-danger/10 text-danger border-danger/20',
    default: 'bg-white/[0.06] text-text-secondary border-white/[0.08]',
  };

  const labels = {
    todo: 'To Do', 'in-progress': 'In Progress', done: 'Done',
    low: 'Low', medium: 'Medium', high: 'High',
  };

  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-semibold border ${variants[variant] || variants.default}`}>
      {children || labels[variant] || variant}
    </span>
  );
}
