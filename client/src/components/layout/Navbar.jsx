import { useState } from 'react';
import { Plus } from 'lucide-react';
import MobileMenu from './MobileMenu';

export default function Navbar({ onNewTask, stats }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { label: 'Dashboard', href: '#dashboard' },
    { label: 'Tasks', href: '#tasks' },
  ];

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-40 bg-neutral-950/90 backdrop-blur-md border-b border-white/10">
        <div className="max-w-6xl mx-auto flex items-center justify-between px-6 py-3.5">
          <div className="flex items-center gap-8">
            <a href="#" className="flex items-center gap-2">
              <span className="font-instrument-serif italic text-xl text-violet-400 leading-none">T</span>
              <span className="text-white font-semibold text-[15px] tracking-tight">TaskFlow</span>
            </a>

            <div className="hidden md:flex items-center gap-6">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="text-neutral-400 hover:text-white text-sm font-medium transition-colors duration-150"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-3">
            {stats && (
              <div className="hidden lg:flex items-center gap-3 text-xs text-neutral-400 mr-1">
                <span className="flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />
                  {stats.todo}
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-500" />
                  {stats.inProgress}
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                  {stats.done}
                </span>
              </div>
            )}

            <button
              onClick={onNewTask}
              className="hidden md:flex items-center gap-1.5 bg-white text-neutral-950 rounded-full px-4 py-2 text-sm font-semibold hover:bg-neutral-200 transition-colors duration-150 cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              New task
            </button>

            <button
              onClick={() => setMobileMenuOpen(true)}
              className="md:hidden flex flex-col gap-1.5 p-2 cursor-pointer"
              aria-label="Open menu"
            >
              <span className="block h-[2px] w-6 bg-white rounded-full" />
              <span className="block h-[2px] w-6 bg-white rounded-full" />
            </button>
          </div>
        </div>
      </nav>

      <MobileMenu
        isOpen={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
        navLinks={navLinks}
        onNewTask={() => {
          setMobileMenuOpen(false);
          setTimeout(onNewTask, 200);
        }}
      />
    </>
  );
}
