import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap } from 'lucide-react';
import { EDUCATION_LIST } from '../data/portfolioData';

export const EducationSection: React.FC = () => {
  const [university, ...schooling] = EDUCATION_LIST;

  return (
    <section
      id="education"
      className="py-24 sm:py-32 ambient-wall border-t border-[var(--border-hairline)]"
    >
      <div className="max-w-[1320px] mx-auto px-5 sm:px-10">
        {/* Section Header */}
        <div className="mb-12 sm:mb-14">
          <div className="flex items-center gap-2 text-xs text-[var(--ink-secondary)] mb-3">
            <span className="w-1.5 h-1.5 rounded-full bg-[var(--ink-secondary)]" />
            <span>Academic Background</span>
          </div>
          <h2 className="text-4xl sm:text-5xl lg:text-[54px] font-bold tracking-[-0.03em] leading-[1.06] text-[var(--ink-primary)]">
            Education &amp; Academic Journey
          </h2>
        </div>

        {/* Featured University Editorial Card */}
        <motion.article
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.45 }}
          className="rounded-3xl border border-white/[0.08] bg-[#1A1716] p-7 sm:p-10 lg:p-12 shadow-[0_20px_50px_rgba(0,0,0,0.4)] mb-6"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-full border border-white/10 bg-[#141211] flex items-center justify-center">
                  <GraduationCap className="w-5 h-5 text-[#DFC589]" />
                </div>
                <span className="font-tech text-[11px] uppercase tracking-[0.18em] text-[var(--ink-muted)]">
                  {university.periodOrStatus}
                </span>
              </div>

              <h3 className="text-3xl sm:text-4xl font-bold tracking-[-0.025em] text-[var(--ink-primary)]">
                {university.institution}
              </h3>
              <p className="mt-2 text-lg sm:text-xl font-medium text-[#EFECE8]/90">
                {university.credential}
              </p>
              {university.specialization && (
                <p className="mt-1 font-tech text-xs uppercase tracking-[0.14em] text-[#DFC589]">
                  Specialization: {university.specialization}
                </p>
              )}

              <p className="mt-5 text-sm sm:text-base text-[var(--ink-secondary)] leading-relaxed max-w-2xl">
                {university.summary}
              </p>
            </div>

            <div className="lg:col-span-5 lg:border-l lg:border-white/[0.08] lg:pl-8">
              <p className="font-tech text-[11px] uppercase tracking-[0.16em] text-[var(--ink-muted)] mb-4">
                Academic Focus &amp; Coursework
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2.5">
                {university.highlights.map((item, idx) => (
                  <div
                    key={item}
                    className="flex items-center gap-3 px-4 py-2.5 rounded-xl border border-white/[0.07] bg-[#141211]/70 text-sm text-[var(--ink-primary)]"
                  >
                    <span className="font-tech text-[11px] text-[var(--ink-muted)]">
                      0{idx + 1}
                    </span>
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.article>

        {/* Secondary Academic Qualifications (HSC 12th & SSC 10th) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {schooling.map((edu, idx) => (
            <motion.article
              key={edu.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
              className="rounded-2xl border border-white/[0.08] bg-[#1A1716]/80 hover:border-white/20 p-6 sm:p-8 transition-colors flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-3 mb-3">
                  <span className="font-tech text-[11px] uppercase tracking-[0.16em] text-[var(--ink-muted)]">
                    {edu.periodOrStatus}
                  </span>
                  {edu.score && (
                    <span className="px-3 py-1 rounded-full text-xs font-tech border border-white/15 bg-[#141211] text-[#EFECE8]">
                      {edu.score}
                    </span>
                  )}
                </div>

                <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-[var(--ink-primary)]">
                  {edu.institution}
                </h3>
                <p className="mt-1 text-sm text-[var(--ink-secondary)]">
                  {edu.credential}
                </p>
                <p className="mt-3 text-sm text-[var(--ink-muted)] leading-relaxed">
                  {edu.summary}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};
