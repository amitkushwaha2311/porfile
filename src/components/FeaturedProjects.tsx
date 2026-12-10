import React, { useState } from 'react';
import { ArrowUpRight, ExternalLink } from 'lucide-react';
import { PROJECTS, type Project } from '../data/portfolioData';
import { GitHubIcon } from './BrandIcons';

interface FeaturedProjectsProps {
  onSelectProject: (project: Project) => void;
}

const CATEGORIES = [
  'All',
  'Verification & Governance',
  'AI & Agents',
  'Full-Stack & Systems',
  'Hackathons',
] as const;

export const FeaturedProjects: React.FC<FeaturedProjectsProps> = ({
  onSelectProject,
}) => {
  const [activeCategory, setActiveCategory] =
    useState<(typeof CATEGORIES)[number]>('All');

  const filtered =
    activeCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeCategory);

  return (
    <section
      id="projects"
      className="py-24 sm:py-32 ambient-wall border-t border-[var(--border-hairline)]"
    >
      <div className="max-w-[1320px] mx-auto px-5 sm:px-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div>
            <div className="flex items-center gap-2 text-xs text-[var(--ink-secondary)] mb-3">
              <span className="w-1.5 h-1.5 rounded-full bg-[var(--ink-secondary)]" />
              <span>Selected work</span>
            </div>
            <h2 className="text-4xl sm:text-5xl font-bold tracking-[-0.03em] text-[var(--ink-primary)]">
              Verified repositories &amp; systems.
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((category) => {
              const selected = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  className={`px-3.5 py-1.5 rounded-full text-xs transition-colors cursor-pointer border ${
                    selected
                      ? 'bg-[var(--ink-primary)] text-[var(--bg-canvas)] border-[var(--ink-primary)] font-medium'
                      : 'border-[var(--border-hairline)] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Clean editorial rows/cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filtered.map((project) => (
            <article
              key={project.id}
              onClick={() => onSelectProject(project)}
              className="group rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)]/45 hover:bg-[var(--bg-surface)]/85 hover:border-[var(--ink-muted)] p-6 transition-all cursor-pointer flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-3 mb-3">
                  <span className="font-tech text-[11px] uppercase tracking-[0.14em] text-[var(--ink-muted)]">
                    {project.category}
                  </span>
                  <div className="flex items-center gap-2">
                    {project.badge && (
                      <span className="px-2.5 py-0.5 rounded-full text-[10px] font-tech border border-[var(--border-hairline)] text-[var(--ink-secondary)]">
                        {project.badge}
                      </span>
                    )}
                    <ArrowUpRight className="w-4 h-4 text-[var(--ink-muted)] group-hover:text-[var(--ink-primary)] transition-colors" />
                  </div>
                </div>

                <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-[var(--ink-primary)]">
                  {project.title}
                </h3>
                <p className="mt-1 text-sm text-[var(--ink-secondary)]">
                  {project.subtitle}
                </p>
                <p className="mt-3 text-xs sm:text-sm text-[var(--ink-muted)] leading-relaxed line-clamp-2">
                  {project.description}
                </p>
              </div>

              <div
                className="mt-6 pt-4 border-t border-[var(--border-hairline)] flex flex-wrap items-center justify-between gap-3"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="flex flex-wrap gap-1.5">
                  {project.stack.slice(0, 4).map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-0.5 rounded-full text-[11px] font-tech border border-[var(--border-hairline)] text-[var(--ink-secondary)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-2">
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs border border-[var(--border-hairline)] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] transition-colors"
                  >
                    <GitHubIcon className="w-3.5 h-3.5" />
                    <span>GitHub</span>
                  </a>
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs bg-[var(--ink-primary)] text-[var(--bg-canvas)] font-medium hover:opacity-90 transition-opacity"
                    >
                      <ExternalLink className="w-3 h-3" />
                      <span>Live</span>
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
