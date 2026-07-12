import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import {
  CheckSquare, CheckCircle2, Clock, TrendingUp,
  Calendar as CalendarIcon, BarChart3, FolderKanban, Settings as SettingsIcon,
} from 'lucide-react';

import Sidebar from './components/layout/Sidebar';
import Topbar from './components/layout/Topbar';
import ComingSoon from './components/layout/ComingSoon';
import StatCard from './components/dashboard/StatCard';
import ProductivityChart from './components/dashboard/ProductivityChart';
import TodaySchedule from './components/dashboard/TodaySchedule';
import UpcomingDeadlines from './components/dashboard/UpcomingDeadlines';
import RecentActivity from './components/dashboard/RecentActivity';
import MiniCalendar from './components/dashboard/MiniCalendar';
import TaskList from './components/tasks/TaskList';
import TaskFilters from './components/tasks/TaskFilters';
import TaskModal from './components/tasks/TaskModal';
import Toast from './components/ui/Toast';
import { useTasks } from './hooks/useTasks';

function App() {
  const {
    tasks, loading, error, filters, setFilters,
    createTask, updateTask, deleteTask, updateStatus,
    stats, toast, setToast,
  } = useTasks();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [taskToEdit, setTaskToEdit] = useState(null);
  const [activePage, setActivePage] = useState('dashboard');
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  const handleNewTask = () => { setTaskToEdit(null); setIsModalOpen(true); };
  const handleEditTask = (task) => { setTaskToEdit(task); setIsModalOpen(true); };
  const handleSubmitTask = async (taskData) => {
    if (taskToEdit) await updateTask(taskToEdit._id, taskData);
    else await createTask(taskData);
  };

  const visibleTasks = useMemo(() => {
    if (activePage === 'my-tasks' || activePage === 'dashboard') return tasks;
    if (activePage === 'today') {
      const today = new Date(); today.setHours(0, 0, 0, 0);
      const tomorrow = new Date(today); tomorrow.setDate(today.getDate() + 1);
      return tasks.filter((t) => t.dueDate && new Date(t.dueDate) >= today && new Date(t.dueDate) < tomorrow);
    }
    if (activePage === 'completed') return tasks.filter((t) => t.status === 'done');
    return tasks;
  }, [tasks, activePage]);

  const productivity = stats.total > 0 ? Math.round((stats.done / stats.total) * 100) : 0;
  const pending = stats.todo + stats.inProgress;

  const greetingHour = new Date().getHours();
  const greeting = greetingHour < 12 ? 'Good morning' : greetingHour < 18 ? 'Good afternoon' : 'Good evening';

  const pageTitles = {
    dashboard: 'Dashboard',
    'my-tasks': 'My Tasks',
    today: "Today's Tasks",
    completed: 'Completed',
  };

  return (
    <div className="flex bg-bg min-h-screen w-full text-white font-sans">
      <Toast toast={toast} onClose={() => setToast(null)} />

      <Sidebar
        activePage={activePage}
        onNavigate={(id) => setActivePage(id)}
        collapsed={sidebarCollapsed}
        onToggleCollapse={() => setSidebarCollapsed((v) => !v)}
      />

      {mobileNavOpen && (
        <div className="fixed inset-0 z-50 md:hidden">
          <div className="absolute inset-0 bg-black/70" onClick={() => setMobileNavOpen(false)} />
          <div className="relative z-10 w-[280px] h-full">
            <Sidebar
              activePage={activePage}
              onNavigate={(id) => { setActivePage(id); setMobileNavOpen(false); }}
              collapsed={false}
              onToggleCollapse={() => {}}
            />
          </div>
        </div>
      )}

      <div className="flex-1 min-w-0">
        <Topbar
          onNewTask={handleNewTask}
          search={filters.search}
          onSearch={(v) => setFilters((p) => ({ ...p, search: v }))}
          onMobileMenuOpen={() => setMobileNavOpen(true)}
        />

        {/* pt-8 = 32px below navbar, pb-10 = 40px bottom */}
        <main className="page-container pt-8 pb-10">
          {activePage === 'calendar' && (
            <ComingSoon icon={CalendarIcon} title="Calendar view" description="A full calendar view of your tasks is on the way." />
          )}
          {activePage === 'analytics' && (
            <ComingSoon icon={BarChart3} title="Analytics" description="Deeper productivity analytics are coming soon." />
          )}
          {activePage === 'projects' && (
            <ComingSoon icon={FolderKanban} title="Projects" description="Group your tasks into projects — coming soon." />
          )}
          {activePage === 'settings' && (
            <ComingSoon icon={SettingsIcon} title="Settings" description="Account and preference settings are coming soon." />
          )}

          {['dashboard', 'my-tasks', 'today', 'completed'].includes(activePage) && (
            <>
              {/* Greeting */}
              {activePage === 'dashboard' && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4 }}
                >
                  <h1
                    className="font-bold text-white tracking-tight"
                    style={{ fontSize: '42px', lineHeight: 1.15 }}
                  >
                    {greeting}, Himanshu 👋
                  </h1>
                  <p
                    className="mt-2 text-text-secondary"
                    style={{ fontSize: '18px' }}
                  >
                    Let's make today productive.
                  </p>
                </motion.div>
              )}

              {activePage !== 'dashboard' && (
                <h1
                  className="font-bold text-white tracking-tight"
                  style={{ fontSize: '42px', lineHeight: 1.15 }}
                >
                  {pageTitles[activePage]}
                </h1>
              )}

              {/* 32px between title and stat cards */}
              {activePage === 'dashboard' && (
                <div
                  className="grid grid-cols-2 lg:grid-cols-4"
                  style={{ marginTop: '32px', gap: '24px' }}
                >
                  <StatCard icon={CheckSquare} label="Total tasks" value={stats.total} accentColor="#8b5cf6" index={0} />
                  <StatCard icon={CheckCircle2} label="Completed" value={stats.done} accentColor="#22c55e" index={1} progress={stats.total > 0 ? Math.round((stats.done / stats.total) * 100) : 0} />
                  <StatCard icon={Clock} label="Pending" value={pending} accentColor="#f59e0b" index={2} progress={stats.total > 0 ? Math.round((pending / stats.total) * 100) : 0} />
                  <StatCard icon={TrendingUp} label="Productivity" value={productivity} suffix="%" accentColor="#8b5cf6" index={3} />
                </div>
              )}

              {/* 36px between stats and task section */}
              <div
                className="grid grid-cols-1 lg:grid-cols-[1fr_360px]"
                style={{
                  marginTop: activePage === 'dashboard' ? '36px' : '32px',
                  gap: '32px',
                }}
              >
                {/* Main column — task section, not edge-to-edge */}
                <div
                  className="glass rounded-[24px]"
                  style={{ padding: '28px' }}
                >
                  <div className="flex items-center justify-between" style={{ marginBottom: '16px' }}>
                    <h2 className="font-bold text-white" style={{ fontSize: '24px' }}>
                      {activePage === 'dashboard' ? 'Recent tasks' : pageTitles[activePage]}
                    </h2>
                  </div>

                  <div style={{ marginBottom: '20px' }}>
                    <TaskFilters filters={filters} setFilters={setFilters} />
                  </div>

                  <TaskList
                    tasks={visibleTasks}
                    loading={loading}
                    error={error}
                    onEdit={handleEditTask}
                    onDelete={deleteTask}
                    onStatusChange={updateStatus}
                  />
                </div>

                {/* Right sidebar — its own glass panel, 40px between dashboard sections handled via widget gap */}
                {activePage === 'dashboard' && (
                  <div
                    className="glass rounded-[24px]"
                    style={{ padding: '24px' }}
                  >
                    <div className="flex flex-col" style={{ gap: '24px' }}>
                      <ProductivityChart tasks={tasks} />
                      <TodaySchedule tasks={tasks} onStatusChange={updateStatus} />
                      <UpcomingDeadlines tasks={tasks} />
                      <RecentActivity tasks={tasks} />
                      <MiniCalendar tasks={tasks} />
                    </div>
                  </div>
                )}
              </div>
            </>
          )}
        </main>
      </div>

      <TaskModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleSubmitTask}
        editTask={taskToEdit}
      />
    </div>
  );
}

export default App;
