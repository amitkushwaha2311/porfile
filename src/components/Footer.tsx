import React, { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { GitHubIcon, LinkedInIcon } from './BrandIcons';

interface FooterProps {
  onSelectDiscipline: (doorId: string) => void;
  onNavigateHomeSection: (sectionId: string) => void;
}

export const Footer: React.FC<FooterProps> = ({
  onSelectDiscipline,
  onNavigateHomeSection,
}) => {
  const [localTime, setLocalTime] = useState('');

  useEffect(() => {
    const updateClock = () => {
      try {
        const formatted = new Intl.DateTimeFormat('en-US', {
          timeZone: 'Asia/Kolkata',
          hour: 'numeric',
          minute: '2-digit',
          hour12: true,
        })
          .format(new Date())
          .toLowerCase()
          .replace(/\s+/g, '');
        setLocalTime(formatted);
      } catch {
        setLocalTime('11:00am');
      }
    };
    updateClock();
    const timer = setInterval(updateClock, 30000);
    return () => clearInterval(timer);
  }, []);

  return (
    <footer className="bg-[var(--bg-canvas)] border-t border-[var(--border-hairline)] pt-14 pb-10">
      <div className="max-w-[1320px] mx-auto px-5 sm:px-10">
        {/* 3-Column Footer Grid matching orig_10.jpg & orig_11.jpg */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 pb-14">
          <div className="lg:col-span-6">
            <p className="font-tech text-[11px] uppercase tracking-[0.16em] text-[var(--ink-muted)] mb-4">
              WORK
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-2.5 gap-x-6 text-sm text-[var(--ink-primary)]">
              <button
                type="button"
                onClick={() => onSelectDiscipline('ai-ml')}
                className="text-left hover:text-[var(--ink-secondary)] cursor-pointer"
              >
                AI &amp; Machine Learning
              </button>
              <button
                type="button"
                onClick={() => onSelectDiscipline('full-stack')}
                className="text-left hover:text-[var(--ink-secondary)] cursor-pointer"
              >
                Full-Stack Development
              </button>
              <button
                type="button"
                onClick={() => onSelectDiscipline('genai-agents')}
                className="text-left hover:text-[var(--ink-secondary)] cursor-pointer"
              >
                Generative AI &amp; Agents
              </button>
              <button
                type="button"
                onClick={() => onSelectDiscipline('software-eng')}
                className="text-left hover:text-[var(--ink-secondary)] cursor-pointer"
              >
                Software Engineer
              </button>
              <button
                type="button"
                onClick={() => onSelectDiscipline('system-arch')}
                className="text-left hover:text-[var(--ink-secondary)] cursor-pointer"
              >
                System Architect
              </button>
            </div>
          </div>

          <div className="lg:col-span-3">
            <p className="font-tech text-[11px] uppercase tracking-[0.16em] text-[var(--ink-muted)] mb-4">
              NAVIGATE
            </p>
            <div className="grid grid-cols-2 gap-y-2 gap-x-4 text-sm text-[var(--ink-primary)]">
              <button
                type="button"
                onClick={() => onNavigateHomeSection('top')}
                className="text-left hover:text-[var(--ink-secondary)] cursor-pointer"
              >
                Home
              </button>
              <button
                type="button"
                onClick={() => onNavigateHomeSection('work')}
                className="text-left hover:text-[var(--ink-secondary)] cursor-pointer"
              >
                Work
              </button>
              <button
                type="button"
                onClick={() => onNavigateHomeSection('story')}
                className="text-left hover:text-[var(--ink-secondary)] cursor-pointer"
              >
                My Story
              </button>
              <button
                type="button"
                onClick={() => onNavigateHomeSection('education')}
                className="text-left hover:text-[var(--ink-secondary)] cursor-pointer"
              >
                Education
              </button>
              <button
                type="button"
                onClick={() => onNavigateHomeSection('certifications')}
                className="text-left hover:text-[var(--ink-secondary)] cursor-pointer"
              >
                Certifications
              </button>
              <button
                type="button"
                onClick={() => onNavigateHomeSection('achievements')}
                className="text-left hover:text-[var(--ink-secondary)] cursor-pointer"
              >
                Achievements
              </button>
              <button
                type="button"
                onClick={() => onNavigateHomeSection('contact')}
                className="text-left hover:text-[var(--ink-secondary)] cursor-pointer"
              >
                Contact
              </button>
            </div>
          </div>

          <div className="lg:col-span-3">
            <p className="font-tech text-[11px] uppercase tracking-[0.16em] text-[var(--ink-muted)] mb-4">
              STATUS
            </p>
            <div className="flex flex-col gap-2.5 text-sm text-[var(--ink-secondary)]">
              <span className="text-[var(--ink-primary)]">
                Open to collaborations
              </span>
              <span>Parul University · India</span>
              <span>Local time {localTime}</span>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Row */}
        <div className="pt-6 border-t border-[var(--border-hairline)] flex flex-wrap items-center justify-between gap-4 text-xs text-[var(--ink-muted)]">
          <span>
            © 2026 {PROFILE.name}. B.Tech CSE (AI &amp; ML).
          </span>

          <div className="flex items-center gap-4">
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-[var(--ink-primary)] transition-colors"
            >
              <GitHubIcon className="w-3.5 h-3.5" />
              <span>GitHub</span>
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-[var(--ink-primary)] transition-colors"
            >
              <LinkedInIcon className="w-3.5 h-3.5" />
              <span>LinkedIn</span>
            </a>
          </div>

          <a
            href="#top"
            className="hover:text-[var(--ink-primary)] transition-colors"
          >
            Back to top ↑
          </a>
        </div>
      </div>

      {/* Floating bottom-right circular Back-to-top button matching reference */}
      <a
        href="#top"
        aria-label="Scroll back to top"
        className="fixed bottom-5 right-5 z-30 w-10 h-10 rounded-full bg-[#EFECE8] text-[#141211] flex items-center justify-center shadow-lg hover:scale-105 transition-transform"
      >
        <ArrowUp className="w-4 h-4" />
      </a>
    </footer>
  );
};
