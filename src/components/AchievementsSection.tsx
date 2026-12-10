import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Trophy } from 'lucide-react';
import { ACHIEVEMENTS } from '../data/portfolioData';

export const AchievementsSection: React.FC = () => {
  return (
    <section
      id="achievements"
      className="py-24 sm:py-32 ambient-wall border-t border-[var(--border-hairline)]"
    >
      <div className="max-w-[1320px] mx-auto px-5 sm:px-10">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12 sm:mb-14">
          <div>
            <div className="flex items-center gap-2 text-xs text-[var(--ink-secondary)] mb-3">
              <span className="w-1.5 h-1.5 rounded-full bg-[var(--ink-secondary)]" />
              <span>Competitions &amp; Milestones</span>
            </div>
            <h2 className="text-4xl sm:text-5xl lg:text-[54px] font-bold tracking-[-0.03em] leading-[1.06] text-[var(--ink-primary)]">
              Achievements &amp; Recognition
            </h2>
          </div>

          <p className="text-sm text-[var(--ink-secondary)] max-w-sm">
            Verified hackathon selections, competition prototypes, and independent engineering milestones.
          </p>
        </div>

        {/* Editorial Recognition List / Cards */}
        <div className="space-y-4">
          {ACHIEVEMENTS.map((item, idx) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              className="rounded-2xl border border-white/[0.08] bg-[#1A1716]/85 hover:border-white/20 p-6 sm:p-8 transition-colors"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                <div className="lg:col-span-4">
                  <div className="flex flex-wrap items-center gap-2 mb-2">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-tech border border-white/10 bg-[#141211] text-[#DFC589]">
                      <Trophy className="w-3 h-3" />
                      <span>{item.status}</span>
                    </span>
                    {item.year && (
                      <span className="font-tech text-[11px] text-[var(--ink-muted)]">
                        {item.year}
                      </span>
                    )}
                  </div>
                  <p className="font-tech text-xs uppercase tracking-[0.14em] text-[var(--ink-muted)] mt-2">
                    {item.organization}
                  </p>
                </div>

                <div className="lg:col-span-6">
                  <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-[var(--ink-primary)]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm text-[var(--ink-secondary)] leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <div className="lg:col-span-2 flex lg:justify-end">
                  {item.evidenceUrl && (
                    <a
                      href={item.evidenceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-white/15 bg-[#141211] text-xs font-medium text-[#EFECE8] hover:border-white/35 transition-colors"
                    >
                      <span>{item.evidenceLabel || 'Evidence'}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};
