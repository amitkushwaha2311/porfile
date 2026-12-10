import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ExternalLink, CheckCircle2 } from 'lucide-react';
import type { Project } from '../data/portfolioData';
import { GitHubIcon } from './BrandIcons';

interface ProjectDetailModalProps {
  project: Project | null;
  onClose: () => void;
}

export const ProjectDetailModal: React.FC<ProjectDetailModalProps> = ({
  project,
  onClose,
}) => {
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (project) {
      document.addEventListener('keydown', onKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
        >
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.22 }}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            className="relative w-full max-w-3xl max-h-[88vh] overflow-y-auto rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-primary)] shadow-2xl"
          >
            <div className="sticky top-0 z-10 px-6 sm:px-8 py-5 border-b border-[var(--border-hairline)] bg-[var(--bg-canvas)]/95 backdrop-blur-md flex items-start justify-between gap-4">
              <div>
                <p className="font-tech text-[11px] uppercase tracking-[0.16em] text-[var(--ink-muted)] mb-1">
                  {project.category} · {project.repoName}
                </p>
                <h3
                  id="project-modal-title"
                  className="text-2xl sm:text-3xl font-bold tracking-tight"
                >
                  {project.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                className="w-8 h-8 rounded-full border border-[var(--border-hairline)] flex items-center justify-center shrink-0 hover:border-[var(--ink-secondary)] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 sm:p-8 space-y-6">
              <p className="text-sm sm:text-base text-[var(--ink-secondary)] leading-relaxed">
                {project.description}
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)]/50 p-4">
                  <p className="font-tech text-[10px] uppercase tracking-[0.16em] text-[var(--ink-muted)] mb-2">
                    Problem Solved
                  </p>
                  <p className="text-sm text-[var(--ink-secondary)] leading-relaxed">
                    {project.problem}
                  </p>
                </div>

                <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)]/50 p-4">
                  <p className="font-tech text-[10px] uppercase tracking-[0.16em] text-[var(--ink-muted)] mb-2">
                    My Contribution
                  </p>
                  <p className="text-sm text-[var(--ink-secondary)] leading-relaxed">
                    {project.contribution}
                  </p>
                </div>
              </div>

              <div>
                <p className="font-tech text-[10px] uppercase tracking-[0.16em] text-[var(--ink-muted)] mb-3">
                  Architecture Layers
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {project.architecture.map((layer, idx) => (
                    <div
                      key={layer}
                      className="flex items-start gap-2.5 p-3 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)]/40 text-sm"
                    >
                      <span className="font-tech text-xs text-[var(--ink-muted)] mt-0.5">
                        0{idx + 1}
                      </span>
                      <span>{layer}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <p className="font-tech text-[10px] uppercase tracking-[0.16em] text-[var(--ink-muted)] mb-3">
                  Key Features
                </p>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {project.features.map((feat) => (
                    <li
                      key={feat}
                      className="flex items-start gap-2 text-sm text-[var(--ink-secondary)]"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[var(--ink-muted)] shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1 rounded-full text-xs font-tech border border-[var(--border-hairline)] text-[var(--ink-secondary)]"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="pt-5 border-t border-[var(--border-hairline)] flex flex-wrap items-center gap-3">
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[var(--ink-primary)] text-[var(--bg-canvas)] text-xs font-medium hover:opacity-90"
                >
                  <GitHubIcon className="w-4 h-4" />
                  <span>View Repository</span>
                </a>
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[var(--border-hairline)] text-xs font-medium hover:border-[var(--ink-secondary)]"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    <span>Open Live Demo</span>
                  </a>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
