import { AnimatePresence } from 'framer-motion';
import TaskCard from './TaskCard';
import SkeletonCard from './SkeletonCard';
import MiniFloatingModel from '../hero/MiniFloatingModel';

export default function TaskList({ tasks, loading, error, onEdit, onDelete, onStatusChange }) {
  if (loading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3" style={{ gap: '20px' }}>
        {Array.from({ length: 6 }).map((_, i) => <SkeletonCard key={i} />)}
      </div>
    );
  }

  if (error) {
    return (
      <div className="border border-danger/20 bg-danger/5 rounded-[20px]" style={{ padding: '24px', textAlign: 'center' }}>
        <p className="text-danger font-medium text-sm">Unable to load tasks</p>
        <p className="text-danger/70 text-xs mt-1">{error}</p>
      </div>
    );
  }

  if (tasks.length === 0) {
    return (
      <div
        className="border border-dashed border-white/[0.1] rounded-[22px] text-center flex flex-col items-center"
        style={{ padding: '56px' }}
      >
        <div style={{ marginBottom: '8px' }}>
          <MiniFloatingModel size={96} />
        </div>
        <h3 className="text-white font-semibold" style={{ marginBottom: '8px' }}>No tasks found</h3>
        <p className="text-text-secondary text-sm max-w-sm">
          Nothing matches your current filters. Create a new task to get started.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3" style={{ gap: '20px' }}>
      <AnimatePresence mode="popLayout">
        {tasks.map((task, i) => (
          <TaskCard
            key={task._id}
            task={task}
            index={i}
            onEdit={onEdit}
            onDelete={onDelete}
            onStatusChange={onStatusChange}
          />
        ))}
      </AnimatePresence>
    </div>
  );
}
