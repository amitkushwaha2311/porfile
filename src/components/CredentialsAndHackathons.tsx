import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import {
  PROFILE,
  CERTIFICATIONS,
  HACKATHONS,
} from '../data/portfolioData';

export const CredentialsAndHackathons: React.FC = () => {
  return (
    <section
      id="credentials"
      className="py-24 sm:py-32 ambient-wall border-t border-[var(--border-hairline)]"
    >
      <div className="max-w-[1320px] mx-auto px-5 sm:px-10 space-y-20">
        {/* Education & Certifications */}
        <div>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <div className="flex items-center gap-2 text-xs text-[var(--ink-secondary)] mb-3">
                <span className="w-1.5 h-1.5 rounded-full bg-[var(--ink-secondary)]" />
                <span>Education &amp; Credentials</span>
              </div>
              <h2 className="text-3xl sm:text-5xl font-bold tracking-[-0.03em] text-[var(--ink-primary)]">
                Academic &amp; verified certifications.
              </h2>
            </div>

            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-tech text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]"
            >
              <span>Verify on LinkedIn</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>

          <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)]/45 p-6 mb-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <p className="font-tech text-[11px] uppercase tracking-[0.14em] text-[var(--ink-muted)]">
                {PROFILE.education.institution}
              </p>
              <h3 className="text-xl sm:text-2xl font-bold text-[var(--ink-primary)] mt-1">
                {PROFILE.education.degree} — {PROFILE.education.specialization}
              </h3>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {PROFILE.interests.slice(0, 4).map((interest) => (
                <span
                  key={interest}
                  className="px-3 py-1 rounded-full text-[11px] font-tech border border-[var(--border-hairline)] text-[var(--ink-secondary)]"
                >
                  {interest}
                </span>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {CERTIFICATIONS.map((cert) => (
              <a
                key={cert.id}
                href={cert.credentialUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)]/35 hover:bg-[var(--bg-surface)]/75 hover:border-[var(--ink-muted)] p-5 transition-all flex items-start justify-between gap-4"
              >
                <div>
                  <p className="font-tech text-[11px] uppercase tracking-[0.14em] text-[var(--ink-muted)]">
                    {cert.issuer}
                  </p>
                  <h4 className="text-lg font-bold text-[var(--ink-primary)] mt-1">
                    {cert.title}
                  </h4>
                  <p className="text-xs sm:text-sm text-[var(--ink-secondary)] mt-1.5">
                    {cert.focus}
                  </p>
                </div>
                <ArrowUpRight className="w-4 h-4 text-[var(--ink-muted)] group-hover:text-[var(--ink-primary)] shrink-0 mt-1" />
              </a>
            ))}
          </div>
        </div>

        {/* Hackathons & Initiatives */}
        <div>
          <div className="mb-10">
            <div className="flex items-center gap-2 text-xs text-[var(--ink-secondary)] mb-3">
              <span className="w-1.5 h-1.5 rounded-full bg-[var(--ink-secondary)]" />
              <span>Hackathons &amp; Sprints</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-bold tracking-[-0.03em] text-[var(--ink-primary)]">
              Competitions &amp; technical builds.
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            {HACKATHONS.map((item) => (
              <a
                key={item.id}
                href={item.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)]/35 hover:bg-[var(--bg-surface)]/75 hover:border-[var(--ink-muted)] p-6 transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="font-tech text-[11px] uppercase tracking-[0.14em] text-[var(--ink-muted)]">
                      {item.event}
                    </span>
                    <ArrowUpRight className="w-4 h-4 text-[var(--ink-muted)] group-hover:text-[var(--ink-primary)]" />
                  </div>
                  <h3 className="text-xl font-bold text-[var(--ink-primary)]">
                    {item.projectTitle}
                  </h3>
                  <p className="text-xs font-tech text-[var(--ink-secondary)] mt-1">
                    {item.roleOrType}
                  </p>
                  <p className="mt-3 text-sm text-[var(--ink-secondary)] leading-relaxed">
                    {item.summary}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-[var(--border-hairline)] flex flex-wrap gap-1.5">
                  {item.stack.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-0.5 rounded-full text-[10px] font-tech border border-[var(--border-hairline)] text-[var(--ink-muted)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
