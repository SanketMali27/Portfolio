import { motion } from 'framer-motion';
import { Award, Calendar, ExternalLink, Eye, FileCheck, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { CERTIFICATIONS, type CertificationItem } from '../data/certifications';
import { SectionHeader } from './SectionHeader';

export function Certifications() {
  const [selectedCert, setSelectedCert] = useState<CertificationItem | null>(null);

  useEffect(() => {
    if (!selectedCert) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedCert(null);
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selectedCert]);

  return (
    <section
      id="certifications"
      className="border-b border-[var(--border-subtle)] bg-[var(--bg-secondary)] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="07"
          eyebrow="Course Completions"
          title="Certifications & Structured Training"
          description="Verified Udemy course completions focused on generative AI, agentic workflows, LLM guardrails, and observability."
        />

        <div className="grid gap-6 md:grid-cols-2">
          {CERTIFICATIONS.map((cert, idx) => (
            <motion.article
              key={cert.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: idx * 0.06 }}
              className="flex flex-col justify-between overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] transition-all hover:border-[var(--border-strong)]"
            >
              <div>
                {/* Preview banner */}
                <div className="relative h-48 overflow-hidden border-b border-[var(--border-subtle)] bg-[#0b0d13]">
                  {cert.imageUrl ? (
                    <button
                      type="button"
                      onClick={() => setSelectedCert(cert)}
                      aria-label={`Preview certificate for ${cert.title}`}
                      className="group relative h-full w-full cursor-pointer"
                    >
                      <img
                        src={cert.imageUrl}
                        alt={`${cert.title} certificate`}
                        loading="lazy"
                        className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                      <div className="absolute inset-0 flex items-end justify-end bg-gradient-to-t from-black/70 via-transparent to-transparent p-3">
                        <span className="inline-flex items-center gap-1.5 rounded-lg border border-white/20 bg-black/65 px-3 py-1.5 text-xs font-medium text-white backdrop-blur-sm">
                          <Eye className="h-3.5 w-3.5 text-teal-400" />
                          Open Lightbox
                        </span>
                      </div>
                    </button>
                  ) : (
                    <div className="flex h-full flex-col items-center justify-center gap-2 p-6 text-center">
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-violet-500/30 bg-violet-500/10 text-violet-400">
                        <FileCheck className="h-6 w-6" />
                      </div>
                      <p className="font-mono text-xs text-zinc-300">
                        {cert.issuer} · {cert.typeLabel}
                      </p>
                      <p className="max-w-xs text-[11px] text-zinc-500">
                        Certificate image preview not uploaded yet; recorded as verified course completion.
                      </p>
                    </div>
                  )}
                </div>

                <div className="p-6">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-md border border-[var(--accent-secondary)]/30 bg-[var(--accent-secondary-soft)] px-2.5 py-1 font-mono text-[11px] font-medium text-[var(--accent-secondary)]">
                      <Award className="h-3 w-3" />
                      {cert.typeLabel}
                    </span>
                    <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[var(--text-muted)]">
                      <Calendar className="h-3.5 w-3.5" />
                      {cert.date}
                    </span>
                  </div>

                  <h3 className="mt-4 font-display text-lg font-bold text-[var(--text-primary)]">
                    {cert.title}
                  </h3>
                  <p className="mt-1 text-xs font-medium text-[var(--accent-primary)]">
                    Issued by {cert.issuer}
                    {cert.duration ? ` · ${cert.duration}` : ''}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-[var(--text-muted)]">
                    {cert.description}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {cert.skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-2.5 py-1 font-mono text-[11px] text-[var(--text-secondary)]"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-subtle)] px-6 py-4">
                <button
                  type="button"
                  onClick={() => setSelectedCert(cert)}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--accent-primary)] transition-colors hover:text-[var(--accent-secondary)] cursor-pointer"
                >
                  <Eye className="h-3.5 w-3.5" />
                  View Details
                </button>

                {cert.verificationUrl ? (
                  <a
                    href={cert.verificationUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3 py-1.5 text-xs font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--accent-secondary)]"
                  >
                    Verify on {cert.issuer}
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                ) : (
                  <span className="font-mono text-[11px] text-[var(--text-muted)]">
                    Course completion record
                  </span>
                )}
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Certificate Lightbox Modal */}
      {selectedCert ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="cert-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          onClick={() => setSelectedCert(null)}
        >
          <div
            className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-card)] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-[var(--border-subtle)] px-6 py-5">
              <div>
                <span className="inline-block rounded-md border border-[var(--accent-secondary)]/30 bg-[var(--accent-secondary-soft)] px-2.5 py-1 font-mono text-[11px] font-medium text-[var(--accent-secondary)]">
                  {selectedCert.typeLabel}
                </span>
                <h3
                  id="cert-modal-title"
                  className="mt-2 font-display text-xl font-bold text-[var(--text-primary)]"
                >
                  {selectedCert.title}
                </h3>
                <p className="mt-1 text-xs text-[var(--text-muted)]">
                  {selectedCert.issuer} · {selectedCert.date}
                  {selectedCert.credentialId ? ` · Credential ID: ${selectedCert.credentialId}` : ''}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedCert(null)}
                aria-label="Close certificate preview"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] text-[var(--text-muted)] hover:text-[var(--text-primary)] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="space-y-5 p-6">
              {selectedCert.imageUrl ? (
                <div className="overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[#0b0d13]">
                  <img
                    src={selectedCert.imageUrl}
                    alt={`${selectedCert.title} certificate preview`}
                    className="max-h-[26rem] w-full object-contain"
                  />
                </div>
              ) : (
                <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-6 text-center">
                  <FileCheck className="mx-auto h-8 w-8 text-[var(--accent-primary)]" />
                  <p className="mt-2 text-sm font-medium text-[var(--text-primary)]">
                    Course Completion Record
                  </p>
                  <p className="mt-1 text-xs text-[var(--text-muted)]">
                    No certificate image file is attached in this repository for this course yet.
                  </p>
                </div>
              )}

              <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                {selectedCert.description}
              </p>

              <div className="flex flex-wrap gap-2">
                {selectedCert.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3 py-1 font-mono text-xs text-[var(--text-secondary)]"
                  >
                    {skill}
                  </span>
                ))}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-subtle)] pt-4">
                {selectedCert.verificationUrl ? (
                  <a
                    href={selectedCert.verificationUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl bg-[var(--accent-primary)] px-4 py-2.5 text-xs font-semibold text-white hover:brightness-110"
                  >
                    Verify Credential
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                ) : (
                  <span className="font-mono text-xs text-[var(--text-muted)]">
                    Verification URL not attached
                  </span>
                )}

                <button
                  type="button"
                  onClick={() => setSelectedCert(null)}
                  className="rounded-xl border border-[var(--border-subtle)] px-4 py-2 text-xs font-medium text-[var(--text-muted)] hover:text-[var(--text-primary)] cursor-pointer"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}
