import React, { useRef } from 'react';
import { motion, useScroll, useTransform, type MotionValue } from 'framer-motion';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import {
  SKILL_DOORS,
  PROJECTS,
  type Project,
  type SkillDoor,
} from '../data/portfolioData';
import { ProjectShowcaseCard } from './ProjectShowcaseCard';

interface DisciplinePageProps {
  door: SkillDoor;
  onBackToDoors: () => void;
  onSelectDiscipline: (doorId: string) => void;
  onSelectProject: (project: Project) => void;
}

interface StickyProjectCardProps {
  project: Project;
  index: number;
  total: number;
  progress: MotionValue<number>;
  onInspect: (project: Project) => void;
}

const StickyProjectCard: React.FC<StickyProjectCardProps> = ({
  project,
  index,
  total,
  progress,
  onInspect,
}) => {
  const isLast = index === total - 1;
  const targetScale = 1 - (total - 1 - index) * 0.04;
  const rangeStart = total > 1 ? index / total : 0;
  const scale = useTransform(progress, [rangeStart, 1], [1, targetScale]);
  const topOffsetPx = 84 + index * 22;

  return (
    <div
      className={isLast ? 'pb-6' : 'pb-[36vh] sm:pb-[44vh]'}
      style={{ zIndex: index + 1, position: 'relative' }}
    >
      <motion.div
        style={{
          scale,
          top: `${topOffsetPx}px`,
          transformOrigin: 'top center',
        }}
        className="sticky will-change-transform"
      >
        <ProjectShowcaseCard project={project} onInspect={onInspect} />
      </motion.div>
    </div>
  );
};

export const DisciplinePage: React.FC<DisciplinePageProps> = ({
  door,
  onBackToDoors,
  onSelectDiscipline,
  onSelectProject,
}) => {
  const stackContainerRef = useRef<HTMLDivElement>(null);
  const projects = PROJECTS.filter((p) => door.projectIds.includes(p.id));
  const otherDoors = SKILL_DOORS.filter((d) => d.id !== door.id);

  const { scrollYProgress } = useScroll({
    target: stackContainerRef,
    offset: ['start start', 'end end'],
  });

  return (
    <motion.div
      key={door.id}
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      className="pt-28 pb-20 ambient-wall min-h-screen"
    >
      <div className="max-w-[1320px] mx-auto px-5 sm:px-10">
        {/* Page Heading */}
        <header className="max-w-3xl mb-14 sm:mb-18">
          <h1 className="text-5xl sm:text-6xl lg:text-[72px] font-bold tracking-[-0.035em] leading-[1.02] text-[var(--ink-primary)]">
            {door.title}
          </h1>
          <p className="mt-5 text-base sm:text-lg text-[var(--ink-secondary)] leading-relaxed max-w-2xl">
            {door.description}
          </p>

          <div className="mt-7 flex flex-wrap gap-2">
            {door.skills.map((skill) => (
              <span
                key={skill}
                className="px-3.5 py-1.5 rounded-full text-xs font-tech border border-[var(--border-hairline)] bg-[var(--bg-surface)]/70 text-[var(--ink-primary)]"
              >
                {skill}
              </span>
            ))}
          </div>
        </header>

        {/* Dedicated Sticky Overlapping Project Card-Stack Container */}
        <div ref={stackContainerRef} className="relative">
          {projects.map((project, index) => (
            <StickyProjectCard
              key={project.id}
              project={project}
              index={index}
              total={projects.length}
              progress={scrollYProgress}
              onInspect={onSelectProject}
            />
          ))}
        </div>

        {/* Explore Other Disciplines Navigation */}
        <div className="mt-20 pt-12 border-t border-[var(--border-hairline)]">
          <p className="font-tech text-[11px] uppercase tracking-[0.18em] text-[var(--ink-muted)] mb-5">
            Explore other disciplines
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {otherDoors.map((other) => (
              <button
                key={other.id}
                type="button"
                onClick={() => onSelectDiscipline(other.id)}
                className="group text-left rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)]/45 hover:bg-[var(--bg-surface)]/90 hover:border-[var(--ink-muted)] p-5 transition-all cursor-pointer flex items-center justify-between gap-3"
              >
                <div>
                  <span className="font-tech text-[10px] text-[var(--ink-muted)]">
                    DOOR {other.index}
                  </span>
                  <h3 className="text-base font-bold text-[var(--ink-primary)] mt-0.5">
                    {other.title}
                  </h3>
                </div>
                <ArrowUpRight className="w-4 h-4 text-[var(--ink-muted)] group-hover:text-[var(--ink-primary)] shrink-0" />
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Fixed bottom-left "Back to the doors" control */}
      <button
        type="button"
        onClick={onBackToDoors}
        className="fixed bottom-5 left-5 z-40 inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#1C1918]/92 backdrop-blur-md border border-white/15 text-xs font-medium text-[#EFECE8] hover:border-white/40 transition-all shadow-xl cursor-pointer"
      >
        <ArrowLeft className="w-3.5 h-3.5" />
        <span>Back to the doors</span>
      </button>
    </motion.div>
  );
};
