import { useEffect } from 'react';
import { Plus, X } from 'lucide-react';

export default function MobileMenu({ isOpen, onClose, navLinks, onNewTask }) {
  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [isOpen]);

  const allLinks = [...navLinks, { label: 'New task', href: '#', action: onNewTask }];

  return (
    <div
      className={`fixed inset-0 z-50 md:hidden transition-opacity duration-300 ${
        isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
      }`}
    >
      <div className="absolute inset-0 bg-neutral-950" />

      <div className="relative z-10 flex flex-col h-full">
        <div className="flex items-center justify-between px-6 py-4 border-b border-white/10">
          <span className="font-instrument-serif italic text-xl text-violet-400 leading-none">
            TaskFlow
          </span>
          <button onClick={onClose} className="p-2 text-white cursor-pointer" aria-label="Close menu">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 flex flex-col items-start justify-center px-8 gap-1">
          {allLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={(e) => {
                if (link.action) {
                  e.preventDefault();
                  link.action();
                } else {
                  onClose();
                }
              }}
              className="w-full text-left text-3xl font-instrument-serif text-white py-3 border-b border-white/10"
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="px-6 pb-8">
          <button
            onClick={onNewTask}
            className="w-full flex items-center justify-center gap-2 bg-white text-neutral-950 rounded-full py-3.5 text-sm font-semibold cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            Create new task
          </button>
        </div>
      </div>
    </div>
  );
}
