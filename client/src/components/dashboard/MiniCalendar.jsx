export default function MiniCalendar({ tasks }) {
  const today = new Date();
  const year = today.getFullYear();
  const month = today.getMonth();
  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const dueDays = new Set(
    tasks
      .filter((t) => t.dueDate)
      .map((t) => new Date(t.dueDate))
      .filter((d) => d.getFullYear() === year && d.getMonth() === month)
      .map((d) => d.getDate())
  );

  const cells = [];
  for (let i = 0; i < firstDay; i++) cells.push(null);
  for (let d = 1; d <= daysInMonth; d++) cells.push(d);

  return (
    <div style={{ padding: '20px', borderRadius: '22px' }} className="bg-white/[0.02] border border-white/[0.05]">
      <h3 className="font-semibold text-white" style={{ fontSize: '14px', marginBottom: '16px' }}>
        {today.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
      </h3>
      <div className="grid grid-cols-7 text-center" style={{ gap: '4px', marginBottom: '8px' }}>
        {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((d, i) => (
          <span key={i} className="text-text-secondary font-medium" style={{ fontSize: '10px' }}>{d}</span>
        ))}
      </div>
      <div className="grid grid-cols-7" style={{ gap: '4px' }}>
        {cells.map((day, i) => {
          const isToday = day === today.getDate();
          const hasDue = day && dueDays.has(day);
          return (
            <div
              key={i}
              className={`relative aspect-square flex items-center justify-center rounded-md ${
                isToday ? 'bg-accent text-white font-semibold' : day ? 'text-white/70 hover:bg-white/[0.06]' : ''
              }`}
              style={{ fontSize: '11px' }}
            >
              {day}
              {hasDue && !isToday && (
                <span className="absolute bottom-0.5 w-1 h-1 rounded-full bg-accent" />
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
