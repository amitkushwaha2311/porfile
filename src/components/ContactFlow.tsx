import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, ArrowRight, Check, Copy, Send, X } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { GitHubIcon, LinkedInIcon } from './BrandIcons';

interface ContactSectionProps {
  modalOpen: boolean;
  onOpenModal: () => void;
  onCloseModal: () => void;
}

const STEP_1_TYPES = [
  'AI / ML or Software Engineering Role',
  'Full-Stack Web / AI System Collaboration',
  'Hackathon or Research Team',
  'Product / Architecture Build',
  'I have a question about this portfolio',
];

const STEP_2_BUDGET_OR_SCOPE = [
  'Full-time / Internship / Team Role',
  'Collaborative / Open-Source Sprint',
  'Project Scope: Under $500 / MVP',
  'Project Scope: $500 – $2,000+',
];

const STEP_3_TIMELINE = [
  'Within a month',
  'In 1 to 3 months',
  'Flexible / Just exploring for now',
];

export const ContactSection: React.FC<ContactSectionProps> = ({
  modalOpen,
  onOpenModal,
  onCloseModal,
}) => {
  const [step, setStep] = useState(1);
  const [projectType, setProjectType] = useState('');
  const [scope, setScope] = useState('');
  const [timeline, setTimeline] = useState('');
  const [aboutProject, setAboutProject] = useState('');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  const canAdvance =
    (step === 1 && Boolean(projectType)) ||
    (step === 2 && Boolean(scope)) ||
    (step === 3 && Boolean(timeline)) ||
    (step === 4 && aboutProject.trim().length > 3) ||
    (step === 5 && name.trim().length > 0 && email.trim().includes('@'));

  const summaryText = `Hi Amit,\n\nName: ${name} (${email})\nOpportunity / Type: ${projectType}\nScope: ${scope}\nTimeline: ${timeline}\n\nAbout:\n${aboutProject}`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(summaryText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Clipboard fallback ignored
    }
  };

  const resetAll = () => {
    setStep(1);
    setProjectType('');
    setScope('');
    setTimeline('');
    setAboutProject('');
    setName('');
    setEmail('');
    setSubmitted(false);
  };

  return (
    <>
      {/* Editorial CTA Section matching orig_10.jpg & orig_11.jpg */}
      <section
        id="contact"
        className="py-28 sm:py-36 bg-[var(--bg-canvas)] border-t border-[var(--border-hairline)]"
      >
        <div className="max-w-[1320px] mx-auto px-5 sm:px-10">
          <div className="flex items-center gap-2 font-tech text-[11px] uppercase tracking-[0.16em] text-[var(--ink-secondary)] mb-5">
            <span className="w-1.5 h-1.5 rounded-full bg-[#6BBF59]" />
            <span>OPEN TO COLLABORATIONS &amp; ENGINEERING ROLES</span>
          </div>

          <h2 className="text-5xl sm:text-7xl lg:text-[84px] font-bold tracking-[-0.035em] leading-[0.98]">
            <span className="block text-[var(--ink-primary)]">
              Need something built?
            </span>
            <span className="block text-[var(--ink-muted)] mt-1">
              Let&apos;s make it happen.
            </span>
          </h2>

          <p className="mt-7 text-sm sm:text-base text-[var(--ink-secondary)] max-w-md leading-relaxed">
            I&apos;m open to AI/ML engineering roles, full-stack collaborations, hackathons, and architecture projects. Tell me what you&apos;re building and I&apos;ll respond promptly.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={onOpenModal}
              className="inline-flex items-center gap-3 pl-5 pr-2 py-2 rounded-full bg-[#EFECE8] text-[#141211] text-[13px] font-medium hover:bg-white transition-colors cursor-pointer"
            >
              <span>Start an inquiry</span>
              <span className="w-7 h-7 rounded-full bg-[#141211] text-[#EFECE8] flex items-center justify-center">
                <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </button>

            <a
              href="#work"
              className="inline-flex items-center px-5 py-2.5 rounded-full border border-[var(--border-hairline)] text-[13px] font-medium text-[var(--ink-primary)] hover:border-[var(--ink-secondary)] transition-colors"
            >
              See my work
            </a>

            <div className="flex items-center gap-2 ml-2">
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border border-[var(--border-hairline)] text-xs text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]"
              >
                <LinkedInIcon className="w-3.5 h-3.5" />
                <span>LinkedIn</span>
              </a>
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border border-[var(--border-hairline)] text-xs text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]"
              >
                <GitHubIcon className="w-3.5 h-3.5" />
                <span>GitHub</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 5-Step Interactive Contact Modal */}
      <AnimatePresence>
        {modalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onCloseModal}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ opacity: 0, y: 18, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-xl rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-primary)] p-6 sm:p-8 shadow-2xl"
            >
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="text-xl font-bold tracking-tight">
                    Tell me what you&apos;re building.
                  </h3>
                  <p className="text-xs text-[var(--ink-muted)] mt-0.5">
                    Five quick questions.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={onCloseModal}
                  aria-label="Close contact dialog"
                  className="w-8 h-8 rounded-full border border-[var(--border-hairline)] flex items-center justify-center hover:border-[var(--ink-secondary)] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {submitted ? (
                <div className="space-y-5">
                  <div className="w-10 h-10 rounded-full bg-[#6BBF59]/15 border border-[#6BBF59]/30 flex items-center justify-center text-[#6BBF59]">
                    <Check className="w-5 h-5" />
                  </div>
                  <p className="text-sm text-[var(--ink-secondary)]">
                    Your inquiry brief is ready. Copy it and send directly on LinkedIn.
                  </p>
                  <pre className="p-4 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-hairline)] text-xs font-tech text-[var(--ink-secondary)] whitespace-pre-wrap">
                    {summaryText}
                  </pre>
                  <div className="flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={handleCopy}
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#EFECE8] text-[#141211] text-xs font-medium cursor-pointer"
                    >
                      {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                      <span>{copied ? 'Copied' : 'Copy brief'}</span>
                    </button>
                    <a
                      href={PROFILE.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[var(--border-hairline)] text-xs font-medium hover:border-[var(--ink-secondary)]"
                    >
                      <LinkedInIcon className="w-3.5 h-3.5" />
                      <span>Open LinkedIn</span>
                    </a>
                    <button
                      type="button"
                      onClick={resetAll}
                      className="text-xs font-tech text-[var(--ink-muted)] hover:text-[var(--ink-primary)] ml-auto cursor-pointer"
                    >
                      Reset
                    </button>
                  </div>
                </div>
              ) : (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (canAdvance) setSubmitted(true);
                  }}
                >
                  <div className="flex items-center justify-between mb-5 pb-3 border-b border-[var(--border-hairline)]">
                    <span className="font-tech text-xs text-[var(--ink-muted)]">
                      {step} of 5
                    </span>
                    <div className="flex gap-1.5">
                      {[1, 2, 3, 4, 5].map((n) => (
                        <span
                          key={n}
                          className={`h-1 rounded-full transition-all ${
                            n <= step ? 'w-6 bg-[var(--ink-primary)]' : 'w-3 bg-[var(--border-hairline)]'
                          }`}
                        />
                      ))}
                    </div>
                  </div>

                  {step === 1 && (
                    <div className="space-y-2">
                      <p className="text-base font-medium mb-3">
                        What type of project or opportunity is this?
                      </p>
                      {STEP_1_TYPES.map((opt) => (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => {
                            setProjectType(opt);
                            setStep(2);
                          }}
                          className={`w-full text-left px-4 py-3 rounded-xl border text-sm transition-colors cursor-pointer ${
                            projectType === opt
                              ? 'border-[var(--ink-primary)] bg-[var(--bg-surface)]'
                              : 'border-[var(--border-hairline)] hover:border-[var(--ink-muted)] text-[var(--ink-secondary)]'
                          }`}
                        >
                          {opt}
                        </button>
                      ))}
                    </div>
                  )}

                  {step === 2 && (
                    <div className="space-y-2">
                      <p className="text-base font-medium mb-3">
                        What is the scope or budget?
                      </p>
                      {STEP_2_BUDGET_OR_SCOPE.map((opt) => (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => {
                            setScope(opt);
                            setStep(3);
                          }}
                          className={`w-full text-left px-4 py-3 rounded-xl border text-sm transition-colors cursor-pointer ${
                            scope === opt
                              ? 'border-[var(--ink-primary)] bg-[var(--bg-surface)]'
                              : 'border-[var(--border-hairline)] hover:border-[var(--ink-muted)] text-[var(--ink-secondary)]'
                          }`}
                        >
                          {opt}
                        </button>
                      ))}
                    </div>
                  )}

                  {step === 3 && (
                    <div className="space-y-2">
                      <p className="text-base font-medium mb-3">
                        When do you want to start?
                      </p>
                      {STEP_3_TIMELINE.map((opt) => (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => {
                            setTimeline(opt);
                            setStep(4);
                          }}
                          className={`w-full text-left px-4 py-3 rounded-xl border text-sm transition-colors cursor-pointer ${
                            timeline === opt
                              ? 'border-[var(--ink-primary)] bg-[var(--bg-surface)]'
                              : 'border-[var(--border-hairline)] hover:border-[var(--ink-muted)] text-[var(--ink-secondary)]'
                          }`}
                        >
                          {opt}
                        </button>
                      ))}
                    </div>
                  )}

                  {step === 4 && (
                    <div>
                      <p className="text-base font-medium mb-3">
                        Tell me briefly about the project or role
                      </p>
                      <textarea
                        rows={4}
                        required
                        value={aboutProject}
                        onChange={(e) => setAboutProject(e.target.value)}
                        placeholder="Goals, technical stack, or context..."
                        className="w-full px-4 py-3 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)]/50 text-sm focus:outline-none focus:border-[var(--ink-primary)] resize-none"
                      />
                    </div>
                  )}

                  {step === 5 && (
                    <div className="space-y-3">
                      <p className="text-base font-medium mb-2">
                        Last step: how do I reach you?
                      </p>
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Your name *"
                        className="w-full px-4 py-2.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)]/50 text-sm focus:outline-none focus:border-[var(--ink-primary)]"
                      />
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="Work or personal email *"
                        className="w-full px-4 py-2.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)]/50 text-sm focus:outline-none focus:border-[var(--ink-primary)]"
                      />
                    </div>
                  )}

                  <div className="mt-6 pt-4 border-t border-[var(--border-hairline)] flex items-center justify-between">
                    <button
                      type="button"
                      onClick={() => setStep((s) => Math.max(1, s - 1))}
                      disabled={step === 1}
                      className="inline-flex items-center gap-1.5 text-xs text-[var(--ink-muted)] hover:text-[var(--ink-primary)] disabled:opacity-30 cursor-pointer"
                    >
                      <ArrowLeft className="w-3.5 h-3.5" />
                      <span>Back</span>
                    </button>

                    {step < 5 ? (
                      <button
                        type="button"
                        onClick={() => canAdvance && setStep((s) => s + 1)}
                        disabled={!canAdvance}
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#EFECE8] text-[#141211] text-xs font-medium disabled:opacity-35 cursor-pointer"
                      >
                        <span>Next</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    ) : (
                      <button
                        type="submit"
                        disabled={!canAdvance}
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#EFECE8] text-[#141211] text-xs font-medium disabled:opacity-35 cursor-pointer"
                      >
                        <Send className="w-3.5 h-3.5" />
                        <span>Finish</span>
                      </button>
                    )}
                  </div>
                </form>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
