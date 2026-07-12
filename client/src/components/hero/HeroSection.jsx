import { ArrowRight, Sparkles } from 'lucide-react';
import FloatingModel from './FloatingModel';

export default function HeroSection({ onScrollToTasks }) {
  return (
    <section className="relative w-full bg-neutral-950 overflow-hidden">
      {/* Soft glow background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[700px] h-[500px] bg-violet-600/10 rounded-full blur-3xl" />
      </div>

      {/* 3D model layer */}
      <FloatingModel />

      {/* Content */}
      <div className="relative z-10 max-w-3xl mx-auto px-6 py-24 md:py-32 flex flex-col items-center text-center">
        {/* Badge */}
        <div className="pointer-events-auto inline-flex items-center gap-2 bg-white/5 border border-white/10 rounded-full px-4 py-1.5 mb-8">
          <Sparkles className="w-3.5 h-3.5 text-violet-400" />
          <span className="text-xs font-medium text-neutral-300 tracking-wide uppercase">
            Premium Task Management
          </span>
        </div>

        {/* Heading */}
        <h1 className="font-instrument-serif text-white leading-[1.1] text-4xl sm:text-5xl md:text-6xl">
          Organize with <span className="italic text-violet-400">clarity</span>.
          <br />
          Execute with <span className="italic text-violet-400">precision</span>.
        </h1>

        {/* Subtext */}
        <p className="mt-6 text-neutral-400 text-base md:text-lg max-w-md leading-relaxed">
          A clean, fast task tracker that helps you stay focused and ship faster.
        </p>

        {/* CTAs */}
        <div className="pointer-events-auto mt-10 flex flex-col sm:flex-row items-center gap-4">
          <button
            onClick={onScrollToTasks}
            className="group flex items-center gap-2 bg-white text-neutral-950 rounded-full px-7 py-3.5 text-sm font-semibold hover:bg-neutral-200 transition-colors duration-200 cursor-pointer"
          >
            Get started
            <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
          </button>
          <button
            onClick={onScrollToTasks}
            className="flex items-center gap-2 border border-white/15 text-white rounded-full px-7 py-3.5 text-sm font-medium hover:bg-white/5 hover:border-white/30 transition-colors duration-200 cursor-pointer"
          >
            View tasks
          </button>
        </div>

        {/* Stats strip */}
        <div className="pointer-events-auto mt-16 w-full max-w-md grid grid-cols-3 gap-4 border-t border-white/10 pt-8">
          {[
            { label: 'Productivity', value: '10×' },
            { label: 'Time saved', value: '40%' },
            { label: 'Focus score', value: '98' },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="font-instrument-serif text-2xl md:text-3xl text-white">
                {stat.value}
              </div>
              <div className="mt-1 text-[10px] md:text-xs text-neutral-500 tracking-wide uppercase">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
