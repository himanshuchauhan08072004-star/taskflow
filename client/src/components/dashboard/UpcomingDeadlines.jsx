import { Clock } from 'lucide-react';

export default function UpcomingDeadlines({ tasks }) {
  const upcoming = tasks
    .filter((t) => t.dueDate && t.status !== 'done')
    .sort((a, b) => new Date(a.dueDate) - new Date(b.dueDate))
    .slice(0, 5);

  return (
    <div style={{ padding: '20px', borderRadius: '22px' }} className="bg-white/[0.02] border border-white/[0.05]">
      <h3 className="font-semibold text-white" style={{ fontSize: '14px', marginBottom: '16px' }}>Upcoming deadlines</h3>
      {upcoming.length === 0 ? (
        <p className="text-text-secondary" style={{ fontSize: '13px' }}>No upcoming deadlines.</p>
      ) : (
        <div className="flex flex-col" style={{ gap: '14px' }}>
          {upcoming.map((t) => (
            <div key={t._id} className="flex items-center" style={{ gap: '12px' }}>
              <div className="rounded-lg bg-warning/10 flex items-center justify-center shrink-0" style={{ width: '28px', height: '28px' }}>
                <Clock className="w-3.5 h-3.5 text-warning" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-white font-medium truncate" style={{ fontSize: '13px' }}>{t.title}</p>
                <p className="text-text-secondary" style={{ fontSize: '11px', marginTop: '2px' }}>
                  {new Date(t.dueDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
