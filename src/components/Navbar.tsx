import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';

interface NavbarProps {
  isDark: boolean;
  onToggleTheme: () => void;
  activeDisciplineId: string | null;
  onNavigateHomeSection: (sectionId: string) => void;
}

const NAV_SECTIONS = [
  { label: 'Home', sectionId: 'top' },
  { label: 'Work', sectionId: 'work' },
  { label: 'My Story', sectionId: 'story' },
  { label: 'Education', sectionId: 'education' },
  { label: 'Certifications', sectionId: 'certifications' },
  { label: 'Achievements', sectionId: 'achievements' },
  { label: 'Contact', sectionId: 'contact' },
];

export const Navbar: React.FC<NavbarProps> = ({
  isDark,
  onToggleTheme,
  activeDisciplineId,
  onNavigateHomeSection,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [timeStr, setTimeStr] = useState('');
  const [dateStr, setDateStr] = useState('');
  const [pulling, setPulling] = useState(false);

  useEffect(() => {
    const updateClock = () => {
      try {
        const now = new Date();
        const t = new Intl.DateTimeFormat('en-US', {
          timeZone: 'Asia/Kolkata',
          hour: 'numeric',
          minute: '2-digit',
          hour12: true,
        })
          .format(now)
          .toLowerCase()
          .replace(/\s+/g, '');
        const d = new Intl.DateTimeFormat('en-GB', {
          timeZone: 'Asia/Kolkata',
          day: 'numeric',
          month: 'long',
          year: 'numeric',
        }).format(now);
        setTimeStr(t);
        setDateStr(d);
      } catch {
        setTimeStr('11:00am');
        setDateStr('10 December, 2026');
      }
    };
    updateClock();
    const timer = setInterval(updateClock, 30000);
    return () => clearInterval(timer);
  }, []);

  const handlePullCord = () => {
    setPulling(true);
    onToggleTheme();
    setTimeout(() => setPulling(false), 320);
  };

  return (
    <>
      <header className="fixed top-0 inset-x-0 z-40 h-14 bg-[var(--bg-canvas)]/90 backdrop-blur-md border-b border-[var(--border-hairline)]">
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8 h-full flex items-center justify-between gap-4 pr-14 sm:pr-16">
          {/* Left-aligned compact navigation matching reference */}
          <nav className="hidden lg:flex items-center gap-6 text-[13px] text-[var(--ink-secondary)]">
            {NAV_SECTIONS.map((item) => {
              const isWorkActive = item.sectionId === 'work' && Boolean(activeDisciplineId);
              return (
                <button
                  key={item.sectionId}
                  type="button"
                  onClick={() => onNavigateHomeSection(item.sectionId)}
                  className={`transition-colors cursor-pointer pb-0.5 ${
                    isWorkActive
                      ? 'text-[var(--ink-primary)] border-b border-[var(--ink-primary)]'
                      : item.sectionId === 'top' && !activeDisciplineId
                      ? 'text-[var(--ink-primary)]'
                      : 'hover:text-[var(--ink-primary)]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Compact mobile brand */}
          <a
            href="#top"
            className="lg:hidden text-sm font-semibold tracking-tight text-[var(--ink-primary)]"
          >
            Amit Kushwaha
          </a>

          {/* Right-aligned Local time pill matching reference */}
          <div className="flex items-center gap-3 ml-auto">
            <div className="hidden sm:flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)]/70 text-[12px]">
              <span className="text-[var(--ink-muted)]">Local time</span>
              <span className="font-medium text-[var(--ink-primary)]">{timeStr}</span>
              <span className="text-[var(--ink-muted)]">·</span>
              <span className="text-[var(--ink-secondary)]">{dateStr}</span>
            </div>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
              className="lg:hidden w-8 h-8 rounded-full flex items-center justify-center border border-[var(--border-hairline)] text-[var(--ink-primary)] cursor-pointer"
            >
              {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </header>

      {/* Hanging Pull-Cord Light/Dark Switch (matching reference top-right cord) */}
      <button
        type="button"
        onClick={handlePullCord}
        title={isDark ? 'Pull cord for light mode' : 'Pull cord for dark mode'}
        aria-label="Toggle light or dark theme"
        className="fixed top-0 right-4 sm:right-6 z-50 flex flex-col items-center group cursor-pointer focus:outline-none"
      >
        <motion.div
          animate={{ y: pulling ? 12 : 0 }}
          transition={{ type: 'spring', stiffness: 420, damping: 18 }}
          className="flex flex-col items-center"
        >
          {/* Braided cord */}
          <div className="w-[2px] h-28 sm:h-36 bg-gradient-to-b from-[#6B615A] via-[#C8BEB4] to-[#9B8F84] shadow-sm" />
          {/* Wooden acorn bob */}
          <div className="w-3.5 h-5 -mt-0.5 rounded-full bg-gradient-to-b from-[#8A5A36] via-[#6D4123] to-[#3B2110] border border-[#9E6E47]/50 shadow-md group-hover:scale-110 transition-transform" />
        </motion.div>
      </button>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-x-0 top-14 z-30 lg:hidden bg-[var(--bg-canvas)] border-b border-[var(--border-hairline)] px-6 py-5 shadow-2xl"
          >
            <div className="flex flex-col gap-3 text-sm">
              {NAV_SECTIONS.map((item) => (
                <button
                  key={item.sectionId}
                  type="button"
                  onClick={() => {
                    onNavigateHomeSection(item.sectionId);
                    setMobileOpen(false);
                  }}
                  className="py-1.5 text-left text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] cursor-pointer"
                >
                  {item.label}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
