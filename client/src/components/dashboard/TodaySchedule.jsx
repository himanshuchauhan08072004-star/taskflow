import { Circle, CheckCircle2, PlayCircle } from 'lucide-react';

export default function TodaySchedule({ tasks, onStatusChange }) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const tomorrow = new Date(today);
  tomorrow.setDate(today.getDate() + 1);

  const todayTasks = tasks.filter((t) => {
    if (!t.dueDate) return false;
    const d = new Date(t.dueDate);
    return d >= today && d < tomorrow;
  });

  const statusIcon = {
    done: <CheckCircle2 className="w-4 h-4 text-success" />,
    'in-progress': <PlayCircle className="w-4 h-4 text-blue-400" />,
    todo: <Circle className="w-4 h-4 text-text-secondary" />,
  };

  return (
    <div style={{ padding: '20px', borderRadius: '22px' }} className="bg-white/[0.02] border border-white/[0.05]">
      <h3 className="font-semibold text-white" style={{ fontSize: '14px', marginBottom: '16px' }}>Today's schedule</h3>
      {todayTasks.length === 0 ? (
        <p className="text-text-secondary" style={{ fontSize: '13px' }}>Nothing due today. Enjoy the clear runway.</p>
      ) : (
        <div className="flex flex-col" style={{ gap: '14px' }}>
          {todayTasks.map((t) => (
            <div key={t._id} className="flex items-center" style={{ gap: '12px' }}>
              <button
                onClick={() => onStatusChange(t._id, t.status === 'done' ? 'todo' : 'done')}
                className="shrink-0 cursor-pointer"
              >
                {statusIcon[t.status]}
              </button>
              <p
                className={`flex-1 truncate ${t.status === 'done' ? 'text-text-secondary line-through' : 'text-white/85'}`}
                style={{ fontSize: '13px' }}
              >
                {t.title}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
