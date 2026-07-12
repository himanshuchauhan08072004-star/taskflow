import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, AlertCircle } from 'lucide-react';

export default function TaskModal({ isOpen, onClose, onSubmit, editTask }) {
  const [formData, setFormData] = useState({
    title: '', description: '', status: 'todo', priority: 'medium', dueDate: '',
  });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (editTask) {
      setFormData({
        title: editTask.title || '',
        description: editTask.description || '',
        status: editTask.status || 'todo',
        priority: editTask.priority || 'medium',
        dueDate: editTask.dueDate ? new Date(editTask.dueDate).toISOString().split('T')[0] : '',
      });
    } else {
      setFormData({ title: '', description: '', status: 'todo', priority: 'medium', dueDate: '' });
    }
    setErrors({});
  }, [editTask, isOpen]);

  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [isOpen]);

  const validate = () => {
    const newErrors = {};
    if (!formData.title.trim()) newErrors.title = 'Task title is required';
    else if (formData.title.trim().length > 100) newErrors.title = 'Title cannot exceed 100 characters';
    if (formData.description.length > 500) newErrors.description = 'Description cannot exceed 500 characters';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    setIsSubmitting(true);
    try {
      await onSubmit({
        ...formData,
        title: formData.title.trim(),
        description: formData.description.trim(),
        dueDate: formData.dueDate || null,
      });
      onClose();
    } catch (err) {
      // handled upstream
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: null }));
  };

  const statusOptions = [
    { value: 'todo', label: 'To do', dot: 'bg-text-secondary' },
    { value: 'in-progress', label: 'In progress', dot: 'bg-blue-400' },
    { value: 'done', label: 'Done', dot: 'bg-success' },
  ];
  const priorityOptions = [
    { value: 'low', label: 'Low', dot: 'bg-text-secondary' },
    { value: 'medium', label: 'Medium', dot: 'bg-warning' },
    { value: 'high', label: 'High', dot: 'bg-danger' },
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center p-4"
          onClick={(e) => e.target === e.currentTarget && onClose()}
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-black/70"
          />

          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.98 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 w-full max-w-lg glass rounded-[20px] overflow-hidden max-h-[90vh] flex flex-col shadow-2xl"
          >
            <div className="flex items-center justify-between px-6 py-4 border-b border-white/[0.06] shrink-0">
              <h2 className="text-lg font-semibold text-white">
                {editTask ? 'Edit task' : 'Create a task'}
              </h2>
              <button onClick={onClose} className="p-1.5 rounded-lg hover:bg-white/[0.08] text-text-secondary hover:text-white cursor-pointer">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="px-6 py-5 space-y-5 overflow-y-auto">
              <div>
                <label className="block text-sm text-white/80 font-medium mb-1.5">
                  Title <span className="text-accent">*</span>
                </label>
                <input
                  type="text"
                  value={formData.title}
                  onChange={(e) => handleChange('title', e.target.value)}
                  placeholder="What needs to get done?"
                  className={`focus-ring-purple w-full bg-card border ${errors.title ? 'border-danger/50' : 'border-white/[0.08]'} rounded-xl px-3.5 py-2.5 text-sm text-white placeholder-text-secondary outline-none transition-shadow duration-150`}
                  autoFocus
                />
                {errors.title && (
                  <p className="mt-1.5 text-xs text-danger flex items-center gap-1">
                    <AlertCircle className="w-3 h-3" /> {errors.title}
                  </p>
                )}
              </div>

              <div>
                <label className="block text-sm text-white/80 font-medium mb-1.5">Description</label>
                <textarea
                  value={formData.description}
                  onChange={(e) => handleChange('description', e.target.value)}
                  placeholder="Add a description..."
                  rows={3}
                  className={`focus-ring-purple w-full bg-card border ${errors.description ? 'border-danger/50' : 'border-white/[0.08]'} rounded-xl px-3.5 py-2.5 text-sm text-white placeholder-text-secondary outline-none transition-shadow duration-150 resize-none`}
                />
                {errors.description && (
                  <p className="mt-1.5 text-xs text-danger flex items-center gap-1">
                    <AlertCircle className="w-3 h-3" /> {errors.description}
                  </p>
                )}
              </div>

              <div>
                <label className="block text-sm text-white/80 font-medium mb-2">Status</label>
                <div className="flex flex-wrap gap-2">
                  {statusOptions.map((opt) => (
                    <label
                      key={opt.value}
                      className={`flex items-center gap-2 px-3 py-1.5 rounded-full border cursor-pointer transition-colors duration-150 ${
                        formData.status === opt.value ? 'border-accent bg-accent/10' : 'border-white/[0.08] hover:border-white/[0.16]'
                      }`}
                    >
                      <input type="radio" name="status" value={opt.value} checked={formData.status === opt.value}
                        onChange={(e) => handleChange('status', e.target.value)} className="sr-only" />
                      <span className={`w-1.5 h-1.5 rounded-full ${opt.dot}`} />
                      <span className="text-xs font-medium text-white/85">{opt.label}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm text-white/80 font-medium mb-2">Priority</label>
                <div className="flex flex-wrap gap-2">
                  {priorityOptions.map((opt) => (
                    <label
                      key={opt.value}
                      className={`flex items-center gap-2 px-3 py-1.5 rounded-full border cursor-pointer transition-colors duration-150 ${
                        formData.priority === opt.value ? 'border-accent bg-accent/10' : 'border-white/[0.08] hover:border-white/[0.16]'
                      }`}
                    >
                      <input type="radio" name="priority" value={opt.value} checked={formData.priority === opt.value}
                        onChange={(e) => handleChange('priority', e.target.value)} className="sr-only" />
                      <span className={`w-1.5 h-1.5 rounded-full ${opt.dot}`} />
                      <span className="text-xs font-medium text-white/85">{opt.label}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm text-white/80 font-medium mb-1.5">Due date</label>
                <input
                  type="date"
                  value={formData.dueDate}
                  onChange={(e) => handleChange('dueDate', e.target.value)}
                  className="focus-ring-purple w-full bg-card border border-white/[0.08] rounded-xl px-3.5 py-2.5 text-sm text-white outline-none transition-shadow duration-150"
                />
              </div>
            </form>

            <div className="flex items-center gap-3 px-6 py-4 border-t border-white/[0.06] shrink-0">
              <button type="button" onClick={onClose} className="flex-1 border border-white/[0.08] text-white/80 rounded-xl py-2.5 text-sm font-medium hover:bg-white/[0.04] transition-colors duration-150 cursor-pointer">
                Cancel
              </button>
              <button
                type="submit"
                onClick={handleSubmit}
                disabled={isSubmitting}
                className="flex-1 bg-accent hover:bg-accent-hover text-white rounded-xl py-2.5 text-sm font-semibold hover:shadow-[0_0_18px_rgba(139,92,246,0.4)] hover:scale-[1.02] active:scale-[0.99] disabled:opacity-50 disabled:hover:scale-100 transition-all duration-200 cursor-pointer"
              >
                {isSubmitting ? 'Saving...' : editTask ? 'Update task' : 'Create task'}
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
