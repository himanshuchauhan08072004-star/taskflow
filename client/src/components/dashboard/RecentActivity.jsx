import { CheckCircle2, Circle, PlayCircle } from 'lucide-react';

export default function RecentActivity({ tasks }) {
  const recent = [...tasks]
    .sort((a, b) => new Date(b.updatedAt || b.createdAt) - new Date(a.updatedAt || a.createdAt))
    .slice(0, 5);

  const statusIcon = {
    done: <CheckCircle2 className="w-3.5 h-3.5 text-success" />,
    'in-progress': <PlayCircle className="w-3.5 h-3.5 text-blue-400" />,
    todo: <Circle className="w-3.5 h-3.5 text-text-secondary" />,
  };

  return (
    <div style={{ padding: '20px', borderRadius: '22px' }} className="bg-white/[0.02] border border-white/[0.05]">
      <h3 className="font-semibold text-white" style={{ fontSize: '14px', marginBottom: '16px' }}>Recent activity</h3>
      {recent.length === 0 ? (
        <p className="text-text-secondary" style={{ fontSize: '13px' }}>Nothing here yet.</p>
      ) : (
        <div className="flex flex-col" style={{ gap: '14px' }}>
          {recent.map((t) => (
            <div key={t._id} className="flex items-center" style={{ gap: '12px' }}>
              <div className="shrink-0">{statusIcon[t.status]}</div>
              <p className="text-white/80 truncate flex-1" style={{ fontSize: '13px' }}>{t.title}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
