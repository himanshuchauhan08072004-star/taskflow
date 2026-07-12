import { motion } from 'framer-motion';
import { Calendar, Edit3, Trash2, ChevronRight } from 'lucide-react';
import Badge from '../ui/Badge';

export default function TaskCard({ task, onEdit, onDelete, onStatusChange, index = 0 }) {
  const statusOrder = ['todo', 'in-progress', 'done'];
  const nextStatus = statusOrder[(statusOrder.indexOf(task.status) + 1) % statusOrder.length];

  const dueLabel = task.dueDate
    ? new Date(task.dueDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
    : null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, transition: { duration: 0.15 } }}
      transition={{ duration: 0.3, delay: Math.min(index * 0.04, 0.3), ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ y: -8, scale: 1.02 }}
      layout
      className="group glass card-gradient-border rounded-[22px] shadow-soft hover:shadow-soft-hover"
      style={{ padding: '24px', transition: 'box-shadow 300ms ease' }}
    >
      <div className="flex items-center justify-between" style={{ marginBottom: '16px' }}>
        <div className="flex items-center" style={{ gap: '8px' }}>
          <Badge variant={task.status} />
          <Badge variant={task.priority} />
        </div>
        <div className="flex items-center opacity-0 group-hover:opacity-100 transition-opacity duration-150" style={{ gap: '4px' }}>
          <button onClick={() => onEdit(task)} className="p-1.5 rounded-lg hover:bg-white/[0.08] text-text-secondary hover:text-white cursor-pointer">
            <Edit3 className="w-3.5 h-3.5" />
          </button>
          <button onClick={() => onDelete(task._id)} className="p-1.5 rounded-lg hover:bg-danger/10 text-text-secondary hover:text-danger cursor-pointer">
            <Trash2 className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      <h3
        className={`font-semibold ${task.status === 'done' ? 'text-text-secondary line-through' : 'text-white'}`}
        style={{ fontSize: '16px', marginBottom: '10px' }}
      >
        {task.title}
      </h3>

      {task.description && (
        <p
          className="text-text-secondary leading-relaxed line-clamp-2"
          style={{ fontSize: '14px', marginBottom: '20px' }}
        >
          {task.description}
        </p>
      )}

      <div
        className="flex items-center justify-between border-t border-white/[0.06]"
        style={{ paddingTop: '16px' }}
      >
        {dueLabel ? (
          <div className="flex items-center text-text-secondary" style={{ gap: '8px', fontSize: '13px' }}>
            <Calendar className="w-3.5 h-3.5" />
            {dueLabel}
          </div>
        ) : <div />}

        {task.status !== 'done' && (
          <button
            onClick={() => onStatusChange(task._id, nextStatus)}
            className="flex items-center font-semibold text-accent hover:text-accent-hover cursor-pointer transition-colors duration-150"
            style={{ gap: '4px', fontSize: '13px' }}
          >
            {nextStatus === 'in-progress' ? 'Start' : 'Complete'}
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        )}
      </div>
    </motion.div>
  );
}
