import React from 'react';
import {
  ArrowUpRight,
  CheckCircle2,
  Cpu,
  Database,
  ExternalLink,
  Layers,
  ShieldCheck,
} from 'lucide-react';
import type { Project } from '../data/portfolioData';
import { GitHubIcon } from './BrandIcons';

interface ProjectShowcaseCardProps {
  project: Project;
  onInspect: (project: Project) => void;
}

const MODULE_ICONS = [Layers, Cpu, Database, ShieldCheck];

export const ProjectShowcaseCard: React.FC<ProjectShowcaseCardProps> = ({
  project,
  onInspect,
}) => {
  return (
    <article className="w-full rounded-3xl border border-white/[0.08] bg-[#1A1716] p-7 sm:p-10 lg:p-14 shadow-[0_24px_64px_rgba(0,0,0,0.45)]">
      <div className="grid grid-cols-1 md:grid-cols-[52%_1fr] gap-8 lg:gap-12 items-center">
        {/* Left Column (~52%) — Information in exact order */}
        <div className="flex flex-col items-start">
          {/* 1. Small uppercase category/identifier with letter spacing */}
          <p className="font-tech text-[11px] uppercase tracking-[0.2em] text-[var(--ink-muted)] mb-3">
            {project.category} · {project.repoName}
          </p>

          {/* 2. Large bold project title */}
          <h2 className="text-3xl sm:text-4xl lg:text-[40px] font-bold tracking-[-0.025em] leading-[1.08] text-[var(--ink-primary)]">
            {project.title}
          </h2>

          {/* 3. Short muted project subtitle */}
          <p className="mt-2 text-sm sm:text-base font-medium text-[var(--ink-secondary)]">
            {project.subtitle}
          </p>

          {/* 4. Project description paragraph */}
          <p className="mt-4 text-sm sm:text-[15px] text-[var(--ink-muted)] leading-relaxed">
            {project.description}
          </p>

          {/* 5. Feature list with small circular check icons */}
          <ul className="mt-5 space-y-2.5">
            {project.features.map((feat) => (
              <li
                key={feat}
                className="flex items-start gap-2.5 text-xs sm:text-sm text-[var(--ink-secondary)]"
              >
                <CheckCircle2 className="w-4 h-4 text-[var(--ink-muted)] shrink-0 mt-0.5" />
                <span>{feat}</span>
              </li>
            ))}
          </ul>

          {/* 6. GitHub and Live Demo actions */}
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#EFECE8] text-[#141211] text-xs font-medium hover:bg-white transition-colors"
            >
              <GitHubIcon className="w-3.5 h-3.5" />
              <span>GitHub</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>

            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/15 bg-white/[0.03] text-xs font-medium text-[#EFECE8] hover:border-white/35 transition-colors"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                <span>Live Demo</span>
              </a>
            )}

            <button
              type="button"
              onClick={() => onInspect(project)}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-white/10 text-xs text-[var(--ink-secondary)] hover:text-[#EFECE8] hover:border-white/25 transition-colors cursor-pointer"
            >
              <span>Full Spec</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* 7. Technology stack tags near the bottom */}
          <div className="mt-7 pt-5 border-t border-white/[0.07] w-full flex flex-wrap gap-2">
            {project.stack.map((tech) => (
              <span
                key={tech}
                className="px-3 py-1 rounded-full text-[11px] font-tech border border-white/10 bg-[#141211]/80 text-[var(--ink-secondary)]"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Right Column (~48%) — Realistic Browser/Desktop Architecture Preview */}
        <div className="flex flex-col items-center w-full">
          <div className="w-full rounded-2xl border-[6px] border-[#2B2725] bg-[#12100F] shadow-[0_28px_70px_rgba(0,0,0,0.65)] overflow-hidden">
            {/* Browser Top Chrome */}
            <div className="h-8 px-4 bg-[#1D1A18] border-b border-white/10 flex items-center justify-between gap-2">
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-white/20" />
                <span className="w-2.5 h-2.5 rounded-full bg-white/20" />
                <span className="w-2.5 h-2.5 rounded-full bg-white/20" />
              </div>

              <span className="font-tech text-[10px] text-[#8E847E] truncate">
                amitkushwaha2311 / {project.repoName}
              </span>

              {project.liveUrl ? (
                <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-[9px] font-tech text-emerald-400 shrink-0">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                  <span>Live Demo</span>
                </span>
              ) : (
                <span className="px-2 py-0.5 rounded-full bg-white/[0.05] border border-white/10 text-[9px] font-tech text-[#A69D96] shrink-0">
                  {project.badge || 'Verified'}
                </span>
              )}
            </div>

            {/* Miniature Interface Body */}
            <div
              className="p-5 sm:p-6 flex flex-col justify-between"
              style={{
                background: `radial-gradient(circle at 85% 12%, ${project.accentColor}22, transparent 58%), #12100F`,
              }}
            >
              <div>
                <p className="font-tech text-[10px] uppercase tracking-[0.18em] text-[#DFC589] mb-2">
                  ARCHITECTURE PREVIEW
                </p>
                <h3 className="text-lg sm:text-xl font-bold tracking-tight text-[#EFECE8]">
                  {project.title.split(' — ')[0]}
                </h3>
                <p className="mt-1 text-xs text-[#A69D96] leading-relaxed">
                  {project.subtitle}
                </p>
              </div>

              {/* Numbered Project-Specific Architecture & Module Rows */}
              <div className="mt-5 space-y-2">
                {project.architecture.map((layer, idx) => {
                  const Icon = MODULE_ICONS[idx % MODULE_ICONS.length];
                  return (
                    <div
                      key={layer}
                      className="flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl bg-white/[0.035] border border-white/[0.08] shadow-inner"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span className="font-tech text-[11px] text-[#DFC589] shrink-0">
                          0{idx + 1}
                        </span>
                        <span className="text-xs text-[#EFECE8] truncate">
                          {layer}
                        </span>
                      </div>
                      <Icon className="w-3.5 h-3.5 text-[#8E847E] shrink-0" />
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Monitor Stand */}
          <div className="w-20 h-4 bg-gradient-to-b from-[#2B2725] to-[#191615] border-x border-white/10" />
          <div className="w-36 h-1.5 rounded-full bg-[#2B2725] border border-white/10" />
        </div>
      </div>
    </article>
  );
};
