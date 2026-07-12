import { useState } from 'react';
import { Search, Plus, Bell, Moon, Menu } from 'lucide-react';

export default function Topbar({ onNewTask, onSearch, search, onMobileMenuOpen }) {
  const [notifOpen, setNotifOpen] = useState(false);

  return (
    <header
      className="sticky top-0 z-30 flex items-center bg-bg/80 backdrop-blur-md border-b border-white/[0.06]"
      style={{ height: '72px', paddingLeft: '32px', paddingRight: '32px', gap: '24px' }}
    >
      {/* Mobile menu button */}
      <button
        onClick={onMobileMenuOpen}
        className="md:hidden flex items-center justify-center rounded-full text-text-secondary hover:text-white hover:bg-white/[0.06] cursor-pointer -ml-2"
        style={{ width: '40px', height: '40px' }}
        aria-label="Open menu"
      >
        <Menu className="w-5 h-5" />
      </button>

      {/* Search */}
      <div className="relative" style={{ width: '420px', maxWidth: '100%' }}>
        <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-text-secondary" />
        <input
          type="text"
          value={search}
          onChange={(e) => onSearch(e.target.value)}
          placeholder="Search tasks..."
          className="focus-ring-purple w-full bg-card border border-white/[0.06] text-sm text-white placeholder-text-secondary outline-none transition-shadow duration-150"
          style={{ borderRadius: '14px', paddingLeft: '38px', paddingRight: '14px', height: '44px' }}
        />
      </div>

      <div className="flex-1" />

      {/* Quick add */}
      <button
        onClick={onNewTask}
        className="flex items-center bg-accent hover:bg-accent-hover text-white font-semibold hover:shadow-[0_0_18px_rgba(139,92,246,0.45)] hover:scale-[1.03] active:scale-[0.98] transition-all duration-200 cursor-pointer"
        style={{ height: '44px', borderRadius: '14px', paddingLeft: '18px', paddingRight: '18px', gap: '8px', fontSize: '14px' }}
      >
        <Plus className="w-4 h-4" />
        <span className="hidden sm:inline">Quick add</span>
      </button>

      {/* Notifications */}
      <button
        onClick={() => setNotifOpen((v) => !v)}
        className="relative flex items-center justify-center rounded-full text-text-secondary hover:text-white hover:bg-white/[0.06] transition-colors duration-150 cursor-pointer"
        style={{ width: '40px', height: '40px' }}
        aria-label="Notifications"
      >
        <Bell className="w-[18px] h-[18px]" />
        <span className="absolute top-2 right-2 w-1.5 h-1.5 rounded-full bg-accent" />
      </button>

      {/* Theme toggle */}
      <button
        className="flex items-center justify-center rounded-full text-text-secondary hover:text-white hover:bg-white/[0.06] transition-colors duration-150 cursor-pointer"
        style={{ width: '40px', height: '40px' }}
        aria-label="Theme"
      >
        <Moon className="w-[18px] h-[18px]" />
      </button>

      {/* Avatar */}
      <div
        className="rounded-full bg-gradient-to-br from-accent to-accent-hover flex items-center justify-center text-white font-bold cursor-pointer"
        style={{ width: '40px', height: '40px', fontSize: '13px' }}
      >
        H
      </div>
    </header>
  );
}
