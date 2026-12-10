import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowDown, ArrowRight } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { GitHubIcon, LinkedInIcon } from './BrandIcons';

interface HeroProps {
  onOpenAbilityCard: () => void;
  onOpenContactModal: () => void;
}

const SPIRAL_RINGS = Array.from({ length: 12 }, (_, i) => i);

export const Hero: React.FC<HeroProps> = ({
  onOpenAbilityCard,
  onOpenContactModal,
}) => {
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % PROFILE.designations.length);
    }, 2800);
    return () => clearInterval(interval);
  }, []);

  return (
    <section
      id="top"
      className="relative min-h-screen pt-24 pb-8 sm:pt-28 flex flex-col justify-between ambient-wall overflow-hidden"
    >
      <div className="max-w-[1320px] mx-auto w-full px-5 sm:px-10 my-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-6 items-center">
        {/* Left Editorial Column (matching reference proportions) */}
        <div className="lg:col-span-6 flex flex-col items-start">
          {/* Small top status dot */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="flex items-center gap-2 text-xs text-[var(--ink-secondary)] mb-5"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[var(--ink-secondary)]" />
            <span>B.Tech CSE (AI &amp; ML) · Parul University</span>
          </motion.div>

          {/* Hi, I'm Amit. */}
          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.05 }}
            className="text-5xl sm:text-6xl lg:text-[72px] font-bold tracking-[-0.03em] leading-[1.02] text-[var(--ink-primary)]"
          >
            {PROFILE.headline}
          </motion.h1>

          {/* I am a */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="text-4xl sm:text-5xl lg:text-[58px] font-bold tracking-[-0.03em] leading-[1.05] text-[var(--ink-muted)] mt-1"
          >
            I am a
          </motion.p>

          {/* Spiral-bound flip notepad widget matching reference */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.18 }}
            className="relative mt-6 mb-7 w-full max-w-[470px]"
            style={{ transform: 'rotate(-1.2deg)' }}
          >
            {/* Stacked paper edge layers underneath */}
            <div className="absolute inset-x-1 -bottom-2 h-full rounded-2xl bg-[#D8D3CC] border border-black/15" />
            <div className="absolute inset-x-0.5 -bottom-1 h-full rounded-2xl bg-[#E8E4DE] border border-black/15" />

            {/* Top white paper sheet */}
            <div className="relative rounded-2xl bg-[#F5F2EE] text-[#151312] px-6 sm:px-8 pt-8 pb-6 shadow-[0_18px_40px_rgba(0,0,0,0.45)] border border-black/10">
              {/* Spiral binding rings along top */}
              <div className="absolute -top-3 inset-x-6 flex items-center justify-between pointer-events-none">
                {SPIRAL_RINGS.map((ring) => (
                  <div
                    key={ring}
                    className="w-2.5 h-6 rounded-full border-2 border-[#6B6560] bg-gradient-to-b from-[#E5E0DA] via-[#9C958E] to-[#4A4540] shadow-xs"
                  />
                ))}
              </div>

              <div className="min-h-[54px] sm:min-h-[64px] flex items-center overflow-hidden">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={PROFILE.designations[roleIndex]}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -16 }}
                    transition={{ duration: 0.32 }}
                    className="text-2xl sm:text-4xl font-bold tracking-[-0.025em] text-[#141211]"
                  >
                    {PROFILE.designations[roleIndex]}
                  </motion.span>
                </AnimatePresence>
              </div>

              <div className="mt-1 flex items-center justify-end">
                <span className="font-tech text-[11px] text-[#7D756E]">
                  0{roleIndex + 1} / 0{PROFILE.designations.length}
                </span>
              </div>
            </div>
          </motion.div>

          {/* Compact subheadline */}
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.24 }}
            className="text-sm sm:text-base text-[var(--ink-secondary)] max-w-md leading-relaxed mb-6"
          >
            {PROFILE.subheadline}
          </motion.p>

          {/* Compact CTAs matching reference */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.3 }}
            className="flex flex-wrap items-center gap-3"
          >
            <button
              type="button"
              onClick={onOpenContactModal}
              className="inline-flex items-center gap-3 pl-5 pr-2 py-2 rounded-full bg-[#EFECE8] text-[#141211] text-[13px] font-medium hover:bg-white transition-colors cursor-pointer"
            >
              <span>Let&apos;s connect</span>
              <span className="w-7 h-7 rounded-full bg-[#141211] text-[#EFECE8] flex items-center justify-center">
                <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </button>

            <a
              href="#work"
              className="inline-flex items-center px-5 py-2.5 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)]/50 text-[13px] font-medium text-[var(--ink-primary)] hover:border-[var(--ink-secondary)] transition-colors"
            >
              See my work
            </a>

            <a
              href="#story"
              className="inline-flex items-center px-4 py-2.5 rounded-full text-[13px] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] transition-colors"
            >
              My story
            </a>

            <div className="flex items-center gap-2 ml-1">
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="w-9 h-9 rounded-full border border-[var(--border-hairline)] flex items-center justify-center text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] hover:border-[var(--ink-secondary)] transition-colors"
              >
                <GitHubIcon className="w-4 h-4" />
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="w-9 h-9 rounded-full border border-[var(--border-hairline)] flex items-center justify-center text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] hover:border-[var(--ink-secondary)] transition-colors"
              >
                <LinkedInIcon className="w-4 h-4" />
              </a>
            </div>
          </motion.div>
        </div>

        {/* Right Portrait Column matching reference */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="lg:col-span-6 relative flex justify-center lg:justify-end"
        >
          <div className="relative w-full max-w-[440px]">
            <div className="relative aspect-[4/4.5] overflow-hidden rounded-2xl">
              <img
                src={PROFILE.photoUrl}
                alt="Amit Kushwaha in formal black suit and tie"
                className="w-full h-full object-cover object-top"
              />
              {/* Soft dark bottom/side vignette to blend into the dark ambient stage */}
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[var(--bg-canvas)] via-transparent to-transparent opacity-80" />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[var(--bg-canvas)]/40 via-transparent to-[var(--bg-canvas)]/30" />
            </div>

            {/* Floating "My ability card" pill matching reference */}
            <button
              type="button"
              onClick={onOpenAbilityCard}
              className="absolute bottom-8 left-4 sm:left-6 px-4 py-2 rounded-full bg-[#1C1918]/90 backdrop-blur-md border border-white/15 text-xs font-medium text-[#EFECE8] hover:border-white/35 transition-all cursor-pointer shadow-lg"
            >
              My ability card
            </button>
          </div>
        </motion.div>
      </div>

      {/* Bottom 3-column micro-bar matching reference */}
      <div className="max-w-[1320px] mx-auto w-full px-5 sm:px-10 pt-5 mt-8 border-t border-[var(--border-hairline)] flex flex-wrap items-center justify-between gap-4 text-[11px] font-tech tracking-[0.14em] uppercase text-[var(--ink-muted)]">
        <span>OPEN TO COLLABORATIONS</span>
        <span>PARUL UNIVERSITY · INDIA</span>
        <a
          href="#work"
          className="inline-flex items-center gap-1.5 hover:text-[var(--ink-primary)] transition-colors"
        >
          <span>SCROLL TO EXPLORE</span>
          <ArrowDown className="w-3 h-3" />
        </a>
      </div>
    </section>
  );
};
