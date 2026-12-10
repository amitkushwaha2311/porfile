import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Award,
  ArrowUpRight,
  Eye,
  FileClock,
  ShieldCheck,
  Trophy,
  X,
} from 'lucide-react';
import {
  CERTIFICATES,
  type CertificateCategory,
  type CertificateRecord,
} from '../data/certificates';

type FilterKey =
  | 'all'
  | 'certification'
  | 'achievement'
  | CertificateCategory;

const FILTERS: { key: FilterKey; label: string }[] = [
  { key: 'all', label: `All (${CERTIFICATES.length})` },
  {
    key: 'certification',
    label: `Courses & Credentials (${
      CERTIFICATES.filter((c) => c.kind === 'certification').length
    })`,
  },
  {
    key: 'achievement',
    label: `Competitions & Hackathons (${
      CERTIFICATES.filter((c) => c.kind === 'achievement').length
    })`,
  },
  { key: 'AI & ML', label: 'AI & ML' },
  { key: 'Cloud & Systems', label: 'Cloud & Systems' },
  { key: 'Data & Architecture', label: 'Data & Architecture' },
  { key: 'Web & Design', label: 'Web & Design' },
];

export const CertificationsSection: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<FilterKey>('all');
  const [selectedCert, setSelectedCert] = useState<CertificateRecord | null>(
    null
  );

  const filtered = CERTIFICATES.filter((cert) => {
    if (activeFilter === 'all') return true;
    if (activeFilter === 'certification' || activeFilter === 'achievement') {
      return cert.kind === activeFilter;
    }
    return cert.category === activeFilter;
  });

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedCert(null);
    };
    if (selectedCert) {
      document.addEventListener('keydown', onKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [selectedCert]);

  return (
    <section
      id="certifications"
      className="py-24 sm:py-32 bg-[var(--bg-canvas)] border-t border-[var(--border-hairline)]"
    >
      <div className="max-w-[1320px] mx-auto px-5 sm:px-10">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <div className="flex items-center gap-2 text-xs text-[var(--ink-secondary)] mb-3">
              <span className="w-1.5 h-1.5 rounded-full bg-[var(--ink-secondary)]" />
              <span>Verified Credentials &amp; Competition Records</span>
            </div>
            <h2 className="text-4xl sm:text-5xl lg:text-[54px] font-bold tracking-[-0.03em] leading-[1.06] text-[var(--ink-primary)]">
              Certifications &amp; Credentials
            </h2>
          </div>

          <p className="text-sm text-[var(--ink-secondary)] max-w-md">
            All {CERTIFICATES.length} unique records across courses, job simulations, industry certifications, and competitive programming events.
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap gap-2 mb-10">
          {FILTERS.map((f) => {
            const active = activeFilter === f.key;
            return (
              <button
                key={f.key}
                type="button"
                onClick={() => setActiveFilter(f.key)}
                className={`px-3.5 py-1.5 rounded-full text-xs transition-colors cursor-pointer border ${
                  active
                    ? 'bg-[#EFECE8] text-[#141211] border-[#EFECE8] font-medium'
                    : 'border-[var(--border-hairline)] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
                }`}
              >
                {f.label}
              </button>
            );
          })}
        </div>

        {/* 14-Entry Responsive Gallery */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((cert, idx) => {
            const isCompetition = cert.kind === 'achievement';
            const isPdf = cert.assetPath?.toLowerCase().endsWith('.pdf');

            return (
              <motion.article
                key={cert.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.35, delay: Math.min(idx * 0.03, 0.25) }}
                className="group rounded-3xl border border-white/[0.08] bg-[#1A1716] hover:border-white/25 transition-all overflow-hidden flex flex-col justify-between shadow-[0_18px_44px_rgba(0,0,0,0.35)]"
              >
                {/* Top Preview Area: Original asset if present, otherwise honest pending state */}
                <div
                  onClick={() => setSelectedCert(cert)}
                  className="p-5 pb-4 border-b border-white/[0.07] bg-[#151211] cursor-pointer"
                >
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span
                      className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-tech border ${
                        isCompetition
                          ? 'border-[#DFC589]/30 bg-[#DFC589]/10 text-[#DFC589]'
                          : 'border-white/10 bg-white/[0.04] text-[#A69D96]'
                      }`}
                    >
                      {isCompetition ? (
                        <Trophy className="w-3 h-3" />
                      ) : (
                        <Award className="w-3 h-3" />
                      )}
                      <span>
                        {isCompetition ? 'Competition' : 'Certification'}
                      </span>
                    </span>

                    <span className="font-tech text-[10px] text-[var(--ink-muted)]">
                      {cert.category}
                    </span>
                  </div>

                  {cert.assetPath && !isPdf ? (
                    <div className="rounded-xl overflow-hidden border border-white/10 aspect-[16/10] bg-[#100E0D]">
                      <img
                        src={cert.assetPath}
                        alt={cert.title}
                        className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300"
                      />
                    </div>
                  ) : (
                    <div className="rounded-xl border border-dashed border-white/15 bg-[#12100F] p-4 min-h-[124px] flex flex-col justify-between">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-tech text-[11px] uppercase tracking-[0.14em] text-[#DFC589]">
                          {cert.issuer}
                        </span>
                        {cert.date && (
                          <span className="font-tech text-[10px] text-[var(--ink-muted)]">
                            {cert.date}
                          </span>
                        )}
                      </div>

                      <h3 className="text-base sm:text-lg font-bold tracking-tight text-[#EFECE8] leading-snug my-2">
                        {cert.title}
                      </h3>

                      <div className="flex items-center gap-1.5 text-[10px] font-tech text-[var(--ink-muted)]">
                        <FileClock className="w-3 h-3 shrink-0" />
                        <span>
                          {cert.assetPath && isPdf
                            ? 'PDF asset attached — click to preview'
                            : 'Original certificate file pending upload'}
                        </span>
                      </div>
                    </div>
                  )}
                </div>

                {/* Card Metadata & Actions */}
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div className="space-y-2">
                    {cert.highlight && (
                      <p className="text-xs sm:text-sm text-[var(--ink-secondary)] leading-relaxed">
                        {cert.highlight}
                      </p>
                    )}

                    {(cert.credentialId || cert.date) && (
                      <div className="pt-1 flex flex-wrap gap-x-4 gap-y-1 text-[11px] font-tech text-[var(--ink-muted)]">
                        {cert.date && <span>Issued: {cert.date}</span>}
                        {cert.credentialId && (
                          <span>ID: {cert.credentialId}</span>
                        )}
                      </div>
                    )}
                  </div>

                  <div className="mt-5 pt-4 border-t border-white/[0.07] flex items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => setSelectedCert(cert)}
                      className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#EFECE8] text-[#141211] text-xs font-medium hover:bg-white transition-colors cursor-pointer"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span>View Details</span>
                    </button>

                    {cert.verificationUrl && (
                      <a
                        href={cert.verificationUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-tech text-[#DFC589] hover:underline"
                      >
                        <span>Verify</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      {/* Full-Size Certificate Lightbox / Detail Modal */}
      <AnimatePresence>
        {selectedCert && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedCert(null)}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
              className="w-full max-w-2xl rounded-3xl border border-white/15 bg-[#161413] text-[#EFECE8] p-6 sm:p-8 shadow-2xl relative max-h-[90vh] overflow-y-auto"
            >
              <button
                type="button"
                onClick={() => setSelectedCert(null)}
                aria-label="Close certificate preview"
                className="absolute top-5 right-5 w-9 h-9 rounded-full border border-white/15 flex items-center justify-center hover:border-white/35 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="pr-10 mb-5">
                <span className="inline-flex items-center gap-1.5 font-tech text-[11px] uppercase tracking-[0.16em] text-[#DFC589]">
                  <ShieldCheck className="w-4 h-4" />
                  <span>{selectedCert.issuer}</span>
                </span>
                <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#EFECE8] mt-1.5">
                  {selectedCert.title}
                </h3>
              </div>

              {selectedCert.assetPath ? (
                selectedCert.assetPath.toLowerCase().endsWith('.pdf') ? (
                  <iframe
                    src={selectedCert.assetPath}
                    title={selectedCert.title}
                    className="w-full h-[420px] rounded-xl border border-white/10 bg-[#100E0D] mb-5"
                  />
                ) : (
                  <div className="rounded-xl overflow-hidden border border-white/10 bg-[#100E0D] mb-5">
                    <img
                      src={selectedCert.assetPath}
                      alt={selectedCert.title}
                      className="w-full h-auto object-contain max-h-[460px]"
                    />
                  </div>
                )
              ) : (
                <div className="rounded-2xl border border-dashed border-white/15 bg-[#11100F] p-6 mb-5">
                  <div className="flex items-center gap-2 text-xs font-tech text-[#DFC589] mb-2">
                    <FileClock className="w-4 h-4" />
                    <span>ORIGINAL CERTIFICATE FILE PENDING</span>
                  </div>
                  <p className="text-sm text-[#A69D96] leading-relaxed">
                    Metadata for this verified record is preserved below. The original certificate image or PDF has not yet been uploaded to the repository assets.
                  </p>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs font-tech mb-5">
                <div className="p-3 rounded-xl border border-white/10 bg-[#12100F]">
                  <span className="text-[var(--ink-muted)] block mb-0.5">
                    CATEGORY
                  </span>
                  <span className="text-[#EFECE8]">{selectedCert.category}</span>
                </div>
                {selectedCert.date && (
                  <div className="p-3 rounded-xl border border-white/10 bg-[#12100F]">
                    <span className="text-[var(--ink-muted)] block mb-0.5">
                      DATE
                    </span>
                    <span className="text-[#EFECE8]">{selectedCert.date}</span>
                  </div>
                )}
                {selectedCert.credentialId && (
                  <div className="p-3 rounded-xl border border-white/10 bg-[#12100F] sm:col-span-2">
                    <span className="text-[var(--ink-muted)] block mb-0.5">
                      CREDENTIAL / CERTIFICATE ID
                    </span>
                    <span className="text-[#EFECE8]">
                      {selectedCert.credentialId}
                    </span>
                  </div>
                )}
              </div>

              {selectedCert.highlight && (
                <p className="text-sm text-[#A69D96] leading-relaxed mb-6">
                  {selectedCert.highlight}
                </p>
              )}

              <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-white/10">
                <span className="font-tech text-[11px] text-[var(--ink-muted)]">
                  Holder: Amit Kushwaha
                </span>

                {selectedCert.verificationUrl && (
                  <a
                    href={selectedCert.verificationUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-[#EFECE8] text-[#141211] text-xs font-medium hover:bg-white transition-colors"
                  >
                    <span>Open Verification URL</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
