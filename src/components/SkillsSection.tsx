import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { SKILL_CATEGORIES } from '../data/portfolioData';

const TiltSkillCard: React.FC<{
  title: string;
  subtitle: string;
  items: { name: string; evidence: string }[];
  index: number;
}> = ({ title, subtitle, items, index }) => {
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rotateX: -y * 8, rotateY: x * 8 });
  };

  const handleMouseLeave = () => {
    setTilt({ rotateX: 0, rotateY: 0 });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.45, delay: index * 0.08 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: `perspective(900px) rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg)`,
        transition: 'transform 0.18s ease-out',
      }}
      className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-6 sm:p-7 flex flex-col justify-between shadow-xs hover:border-[var(--accent-gold)]/70"
    >
      <div>
        <div className="flex items-center justify-between gap-2 mb-2">
          <span className="text-xs font-tech text-[var(--accent-gold)]">
            0{index + 1}
          </span>
          <span className="text-[11px] font-tech text-[var(--ink-muted)]">
            {items.length} verified
          </span>
        </div>
        <h3 className="font-editorial text-2xl sm:text-3xl text-[var(--ink-primary)]">
          {title}
        </h3>
        <p className="mt-1 text-xs text-[var(--ink-muted)]">{subtitle}</p>

        <div className="mt-6 space-y-3">
          {items.map((item) => (
            <div
              key={item.name}
              className="group/item flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 py-2 border-b border-[var(--border-hairline)]/60 last:border-b-0"
            >
              <span className="text-sm font-medium text-[var(--ink-primary)] group-hover/item:text-[var(--accent-gold)] transition-colors">
                {item.name}
              </span>
              <span className="text-[11px] font-tech text-[var(--ink-muted)] sm:text-right">
                {item.evidence}
              </span>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

export const SkillsSection: React.FC = () => {
  return (
    <section id="skills" className="py-24 sm:py-32 bg-[var(--bg-canvas)]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div>
            <p className="text-xs font-tech uppercase tracking-[0.2em] text-[var(--accent-gold)] mb-3">
              Skills &amp; Technology
            </p>
            <h2 className="font-editorial text-4xl sm:text-5xl md:text-6xl leading-[1.02] text-[var(--ink-primary)]">
              Tools backed by shipped code.
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[var(--ink-secondary)] max-w-md">
            No arbitrary proficiency bars—every technology listed here is grounded in public repositories, architectures, or verified credentials.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {SKILL_CATEGORIES.map((category, idx) => (
            <TiltSkillCard
              key={category.id}
              title={category.title}
              subtitle={category.subtitle}
              items={category.items}
              index={idx}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
