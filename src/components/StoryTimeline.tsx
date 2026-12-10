import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronUp, ChevronDown } from 'lucide-react';
import { STORY_MILESTONES } from '../data/portfolioData';

export const StoryTimeline: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = STORY_MILESTONES[activeIndex];
  const progressPct = ((activeIndex + 1) / STORY_MILESTONES.length) * 100;

  return (
    <section
      id="story"
      className="relative py-24 sm:py-36 ambient-wall border-t border-[var(--border-hairline)]"
    >
      <div className="max-w-[1320px] mx-auto px-5 sm:px-10 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-start">
        {/* Left Sticky Column with Concentric Dial Watermark (matching orig_02.jpg) */}
        <div className="lg:col-span-5 lg:sticky lg:top-28 relative py-6">
          {/* Concentric dial SVG behind year */}
          <svg
            viewBox="0 0 400 400"
            className="pointer-events-none absolute -left-16 -top-12 w-[420px] h-[420px] opacity-[0.09] text-[var(--ink-primary)]"
            aria-hidden="true"
          >
            <circle cx="200" cy="200" r="180" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="3 12" />
            <circle cx="200" cy="200" r="140" fill="none" stroke="currentColor" strokeWidth="1" />
            <circle cx="200" cy="200" r="100" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="2 8" />
            <line x1="200" y1="8" x2="200" y2="28" stroke="currentColor" strokeWidth="1.5" />
            <line x1="200" y1="372" x2="200" y2="392" stroke="currentColor" strokeWidth="1.5" />
            <line x1="8" y1="200" x2="28" y2="200" stroke="currentColor" strokeWidth="1.5" />
            <line x1="372" y1="200" x2="392" y2="200" stroke="currentColor" strokeWidth="1.5" />
          </svg>

          <div className="relative z-10">
            <div className="flex items-center gap-2 text-xs text-[var(--ink-secondary)] mb-3">
              <span className="w-1.5 h-1.5 rounded-full bg-[var(--ink-secondary)]" />
              <span>My story</span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-[-0.025em] leading-[1.08] text-[var(--ink-primary)]">
              Let&apos;s go back in time.
            </h2>

            {/* Extremely Large Animated Year Typography */}
            <div className="mt-4 min-h-[96px] sm:min-h-[128px] flex items-center overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.div
                  key={`${current.id}-${current.year}`}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.3 }}
                  className="text-7xl sm:text-8xl lg:text-[118px] font-bold tracking-[-0.04em] leading-none text-[var(--ink-primary)]"
                >
                  {current.year}
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Date range + Progress bar matching reference */}
            <p className="mt-4 font-tech text-xs uppercase tracking-[0.16em] text-[var(--ink-secondary)]">
              {current.dateRange}
            </p>

            <div className="mt-4 flex items-center gap-3">
              <span className="font-tech text-xs text-[var(--ink-primary)]">
                {current.index}
              </span>
              <span className="font-tech text-xs text-[var(--ink-muted)]">
                / 0{STORY_MILESTONES.length}
              </span>
              <div className="w-28 h-[1.5px] bg-[var(--border-hairline)] overflow-hidden rounded-full">
                <motion.div
                  className="h-full bg-[var(--ink-primary)]"
                  animate={{ width: `${progressPct}%` }}
                  transition={{ duration: 0.3 }}
                />
              </div>

              <div className="flex items-center gap-1 ml-2">
                <button
                  type="button"
                  onClick={() =>
                    setActiveIndex((prev) =>
                      prev === 0 ? STORY_MILESTONES.length - 1 : prev - 1
                    )
                  }
                  aria-label="Previous milestone"
                  className="w-7 h-7 rounded-full border border-[var(--border-hairline)] flex items-center justify-center text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] hover:border-[var(--ink-secondary)] transition-colors cursor-pointer"
                >
                  <ChevronUp className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setActiveIndex((prev) =>
                      prev === STORY_MILESTONES.length - 1 ? 0 : prev + 1
                    )
                  }
                  aria-label="Next milestone"
                  className="w-7 h-7 rounded-full border border-[var(--border-hairline)] flex items-center justify-center text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] hover:border-[var(--ink-secondary)] transition-colors cursor-pointer"
                >
                  <ChevronDown className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Right Timeline Rail Column (matching orig_02.jpg & orig_08.jpg) */}
        <div className="lg:col-span-7 relative pl-7 sm:pl-10 border-l border-[var(--border-hairline)] space-y-12">
          {STORY_MILESTONES.map((item, idx) => {
            const isActive = idx === activeIndex;
            return (
              <div
                key={item.id}
                onClick={() => setActiveIndex(idx)}
                className={`relative cursor-pointer transition-opacity duration-300 ${
                  isActive ? 'opacity-100' : 'opacity-45 hover:opacity-80'
                }`}
              >
                {/* Rail Dot */}
                <span
                  className={`absolute -left-[34px] sm:-left-[46px] top-2 w-3 h-3 rounded-full border-2 transition-all ${
                    isActive
                      ? idx === 0
                        ? 'bg-[#6BBF59] border-[#6BBF59]/40 scale-125 shadow-[0_0_12px_rgba(107,191,89,0.5)]'
                        : 'bg-[#EFECE8] border-[#EFECE8]/40 scale-125'
                      : 'bg-[var(--bg-canvas)] border-[var(--ink-muted)]'
                  }`}
                />

                <p className="font-tech text-[11px] uppercase tracking-[0.16em] text-[var(--ink-muted)]">
                  {item.dateRange}
                </p>

                <h3 className="mt-1.5 text-2xl sm:text-3xl font-bold tracking-[-0.02em] text-[var(--ink-primary)]">
                  {item.title}
                </h3>

                <p className="mt-1 text-sm font-medium text-[var(--ink-secondary)]">
                  {item.locationOrContext}
                </p>

                <div className="mt-4 space-y-2 text-sm text-[var(--ink-secondary)] leading-relaxed max-w-xl">
                  <p>— {item.summary}</p>
                  <p>— {item.details}</p>
                </div>

                {isActive && (
                  <motion.div
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-4 flex flex-wrap gap-2"
                  >
                    {item.highlights.map((hl) => (
                      <span
                        key={hl}
                        className="px-3 py-1 rounded-full text-[11px] font-tech border border-[var(--border-hairline)] bg-[var(--bg-surface)]/80 text-[var(--ink-primary)]"
                      >
                        {hl}
                      </span>
                    ))}
                  </motion.div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
