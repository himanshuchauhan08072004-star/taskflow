import { Filter } from 'lucide-react';

export default function TaskFilters({ filters, setFilters }) {
  const update = (key, value) => setFilters((prev) => ({ ...prev, [key]: value }));

  return (
    <div className="flex flex-wrap items-center gap-2.5">
      <div className="flex items-center gap-1.5 text-text-secondary text-xs font-medium pr-1">
        <Filter className="w-3.5 h-3.5" />
        Filter
      </div>

      <select
        value={filters.status}
        onChange={(e) => update('status', e.target.value)}
        className="focus-ring-purple bg-card border border-white/[0.06] rounded-xl px-3 py-2 text-[13px] text-white/80 outline-none cursor-pointer hover:bg-white/[0.04] transition-colors duration-150"
      >
        <option value="all">All status</option>
        <option value="todo">To do</option>
        <option value="in-progress">In progress</option>
        <option value="done">Done</option>
      </select>

      <select
        value={filters.priority}
        onChange={(e) => update('priority', e.target.value)}
        className="focus-ring-purple bg-card border border-white/[0.06] rounded-xl px-3 py-2 text-[13px] text-white/80 outline-none cursor-pointer hover:bg-white/[0.04] transition-colors duration-150"
      >
        <option value="all">All priorities</option>
        <option value="high">High</option>
        <option value="medium">Medium</option>
        <option value="low">Low</option>
      </select>

      <select
        value={filters.sort}
        onChange={(e) => update('sort', e.target.value)}
        className="focus-ring-purple bg-card border border-white/[0.06] rounded-xl px-3 py-2 text-[13px] text-white/80 outline-none cursor-pointer hover:bg-white/[0.04] transition-colors duration-150"
      >
        <option value="newest">Newest first</option>
        <option value="oldest">Oldest first</option>
        <option value="dueDate">Due date</option>
        <option value="priority">Priority</option>
        <option value="title">A–Z</option>
      </select>
    </div>
  );
}
