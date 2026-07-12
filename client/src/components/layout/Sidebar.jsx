import { motion } from 'framer-motion';
import {
  LayoutDashboard, CheckSquare, CalendarCheck, CheckCircle2,
  Calendar, BarChart3, FolderKanban, Settings, LogOut, ChevronLeft,
} from 'lucide-react';

const navItems = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'my-tasks', label: 'My Tasks', icon: CheckSquare },
  { id: 'today', label: "Today's Tasks", icon: CalendarCheck },
  { id: 'completed', label: 'Completed', icon: CheckCircle2 },
  { id: 'calendar', label: 'Calendar', icon: Calendar },
  { id: 'analytics', label: 'Analytics', icon: BarChart3 },
  { id: 'projects', label: 'Projects', icon: FolderKanban },
];

export default function Sidebar({ activePage, onNavigate, collapsed, onToggleCollapse }) {
  return (
    <motion.aside
      initial={false}
      animate={{ width: collapsed ? 80 : 280 }}
      transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
      className="hidden md:flex flex-col h-screen sticky top-0 bg-bg-secondary border-r border-white/[0.06] shrink-0 overflow-hidden"
      style={{ padding: '20px' }}
    >
      {/* Logo */}
      <div className="flex items-center" style={{ gap: '10px', marginBottom: '32px', height: '32px' }}>
        <div className="rounded-lg bg-accent flex items-center justify-center shrink-0" style={{ width: '32px', height: '32px' }}>
          <span className="text-white font-bold text-sm">T</span>
        </div>
        {!collapsed && (
          <span className="text-white font-semibold whitespace-nowrap" style={{ fontSize: '16px' }}>TaskFlow</span>
        )}
      </div>

      {/* Nav */}
      <nav className="flex-1 overflow-y-auto flex flex-col" style={{ gap: '8px' }}>
        {navItems.map((item) => {
          const isActive = activePage === item.id;
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className={`relative w-full flex items-center text-sm font-medium transition-colors duration-150 cursor-pointer ${
                isActive
                  ? 'bg-accent/10 text-white'
                  : 'text-text-secondary hover:text-white hover:bg-white/[0.04]'
              }`}
              style={{ height: '48px', borderRadius: '16px', paddingLeft: '14px', paddingRight: '14px', gap: '12px' }}
            >
              {isActive && (
                <motion.span
                  layoutId="sidebar-active-glow"
                  className="absolute left-0 top-2 bottom-2 rounded-full bg-accent shadow-[0_0_8px_2px_rgba(139,92,246,0.6)]"
                  style={{ width: '3px' }}
                  transition={{ duration: 0.2 }}
                />
              )}
              <Icon className="w-[18px] h-[18px] shrink-0" />
              {!collapsed && <span className="whitespace-nowrap">{item.label}</span>}
            </button>
          );
        })}
      </nav>

      {/* Bottom */}
      <div className="border-t border-white/[0.06] flex flex-col" style={{ paddingTop: '16px', gap: '8px' }}>
        <button
          onClick={() => onNavigate('settings')}
          className="w-full flex items-center text-sm font-medium text-text-secondary hover:text-white hover:bg-white/[0.04] transition-colors duration-150 cursor-pointer"
          style={{ height: '48px', borderRadius: '16px', paddingLeft: '14px', gap: '12px' }}
        >
          <Settings className="w-[18px] h-[18px] shrink-0" />
          {!collapsed && <span className="whitespace-nowrap">Settings</span>}
        </button>
        <button
          className="w-full flex items-center text-sm font-medium text-text-secondary hover:text-danger hover:bg-danger/10 transition-colors duration-150 cursor-pointer"
          style={{ height: '48px', borderRadius: '16px', paddingLeft: '14px', gap: '12px' }}
        >
          <LogOut className="w-[18px] h-[18px] shrink-0" />
          {!collapsed && <span className="whitespace-nowrap">Logout</span>}
        </button>

        <button
          onClick={onToggleCollapse}
          className="w-full flex items-center justify-center text-text-secondary hover:text-white hover:bg-white/[0.04] transition-colors duration-150 cursor-pointer"
          style={{ height: '40px', borderRadius: '16px', gap: '8px', marginTop: '4px' }}
          aria-label="Toggle sidebar"
        >
          <motion.span animate={{ rotate: collapsed ? 180 : 0 }} transition={{ duration: 0.25 }}>
            <ChevronLeft className="w-4 h-4" />
          </motion.span>
        </button>
      </div>
    </motion.aside>
  );
}
