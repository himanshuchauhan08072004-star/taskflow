import { useState, useEffect, useCallback } from 'react';
import { taskAPI } from '../services/api';

export function useTasks() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filters, setFilters] = useState({ status: 'all', priority: 'all', sort: 'newest', search: '' });
  const [toast, setToast] = useState(null);

  const showToast = useCallback((message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  }, []);

  const fetchTasks = useCallback(async () => {
    try {
      setLoading(true);
      const params = {};
      if (filters.status !== 'all') params.status = filters.status;
      if (filters.priority !== 'all') params.priority = filters.priority;
      if (filters.sort !== 'newest') params.sort = filters.sort;
      if (filters.search) params.search = filters.search;
      const res = await taskAPI.getAll(params);
      setTasks(res.data); setError(null);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to fetch tasks');
      showToast('Failed to fetch tasks', 'error');
    } finally { setLoading(false); }
  }, [filters, showToast]);

  useEffect(() => { fetchTasks(); }, [fetchTasks]);

  const createTask = async (taskData) => {
    try {
      const res = await taskAPI.create(taskData);
      setTasks(prev => [res.data, ...prev]);
      showToast('Task created'); return res.data;
    } catch (err) {
      showToast(err.response?.data?.message || 'Failed', 'error'); throw err;
    }
  };

  const updateTask = async (id, taskData) => {
    try {
      const res = await taskAPI.update(id, taskData);
      setTasks(prev => prev.map(t => t._id === id ? res.data : t));
      showToast('Task updated'); return res.data;
    } catch (err) {
      showToast(err.response?.data?.message || 'Failed', 'error'); throw err;
    }
  };

  const deleteTask = async (id) => {
    try {
      await taskAPI.delete(id);
      setTasks(prev => prev.filter(t => t._id !== id));
      showToast('Task deleted');
    } catch (err) { showToast(err.response?.data?.message || 'Failed', 'error'); throw err; }
  };

  const updateStatus = async (id, status) => updateTask(id, { status });

  const stats = {
    total: tasks.length,
    todo: tasks.filter(t => t.status === 'todo').length,
    inProgress: tasks.filter(t => t.status === 'in-progress').length,
    done: tasks.filter(t => t.status === 'done').length
  };

  return { tasks, loading, error, filters, setFilters, createTask, updateTask, deleteTask, updateStatus, stats, toast, setToast, refreshTasks: fetchTasks };
}
