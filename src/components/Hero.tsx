import { motion } from 'framer-motion';
import {
  ArrowDown,
  ArrowUpRight,
  Download,
  Github,
  Linkedin,
  Mail,
  Terminal,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { PROFILE } from '../data/profile';

const ROTATING_PHRASES = [
  'LangGraph Multi-Agent Workflows',
  'FastAPI & PostgreSQL Backends',
  'Qdrant Vector RAG Pipelines',
  'AWS EC2 & S3 Cloud Systems',
];

export function Hero() {
  const [phraseIndex, setPhraseIndex] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setPhraseIndex((prev) => (prev + 1) % ROTATING_PHRASES.length);
    }, 3200);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-[var(--border-subtle)] pt-16 pb-20 sm:pt-24 sm:pb-28"
    >
      {/* Subtle ambient background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-arch-grid opacity-45 [mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_80%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/4 h-96 w-96 rounded-full bg-[var(--accent-primary)]/10 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-1/6 bottom-0 h-80 w-80 rounded-full bg-[var(--accent-secondary)]/10 blur-[120px]"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Primary editorial column */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="mb-6 inline-flex flex-wrap items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)] px-3.5 py-1.5 text-xs font-medium text-[var(--text-secondary)]"
            >
              <span className="h-2 w-2 rounded-full bg-[var(--accent-secondary)]" />
              <span>{PROFILE.name}</span>
              <span className="text-[var(--text-muted)]">·</span>
              <span className="text-[var(--accent-secondary)]">B.Tech CSBS ’27 · Pune</span>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.05 }}
              className="mb-3 font-mono text-xs font-medium tracking-wide text-[var(--accent-primary)] sm:text-sm"
            >
              {PROFILE.positioning}
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="font-display text-4xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-5xl lg:text-[3.5rem] lg:leading-[1.08]"
            >
              Building Intelligent{' '}
              <span className="bg-gradient-to-r from-[var(--accent-primary)] via-[#a78bfa] to-[var(--accent-secondary)] bg-clip-text text-transparent">
                Software & AI-Powered
              </span>{' '}
              Products.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.16 }}
              className="mt-5 max-w-2xl text-base leading-relaxed text-[var(--text-muted)] sm:text-lg"
            >
              {PROFILE.supportingDescription}
            </motion.p>

            {/* Focus highlights */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.22 }}
              className="mt-6 flex flex-wrap gap-2"
            >
              {PROFILE.heroHighlights.map((item) => (
                <span
                  key={item}
                  className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3 py-1 font-mono text-xs text-[var(--text-secondary)]"
                >
                  {item}
                </span>
              ))}
            </motion.div>

            {/* Primary CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.28 }}
              className="mt-8 flex flex-wrap items-center gap-3"
            >
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-xl bg-[var(--accent-primary)] px-5 py-3 text-sm font-semibold text-white transition-all hover:-translate-y-0.5 hover:brightness-110"
              >
                View Projects
                <ArrowUpRight className="h-4 w-4" />
              </a>

              <a
                href={PROFILE.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-card)] px-5 py-3 text-sm font-semibold text-[var(--text-primary)] transition-all hover:border-[var(--accent-secondary)] hover:text-[var(--accent-secondary)]"
              >
                <Download className="h-4 w-4" />
                Download Resume
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-transparent px-4 py-3 text-sm font-semibold text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
              >
                <Mail className="h-4 w-4" />
                Contact Me
              </a>
            </motion.div>

            {/* Social links */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.34 }}
              className="mt-7 flex flex-wrap items-center gap-5 text-sm text-[var(--text-muted)]"
            >
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 transition-colors hover:text-[var(--text-primary)]"
              >
                <Github className="h-4 w-4" />
                <span>GitHub</span>
              </a>
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 transition-colors hover:text-[var(--text-primary)]"
              >
                <Linkedin className="h-4 w-4" />
                <span>LinkedIn</span>
              </a>
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-2 font-mono text-xs transition-colors hover:text-[var(--accent-secondary)]"
              >
                {PROFILE.email}
              </a>
            </motion.div>
          </div>

          {/* Right visual panel — architectural system profile card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.55, delay: 0.15 }}
            className="lg:col-span-5"
          >
            <div className="relative rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-card)] p-6 shadow-[var(--shadow-card)]">
              <div className="mb-5 flex items-center justify-between border-b border-[var(--border-subtle)] pb-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[var(--accent-primary)]/40 bg-gradient-to-br from-[var(--accent-primary-soft)] to-[var(--accent-secondary-soft)] font-display text-lg font-bold text-[var(--text-primary)]">
                    SM
                  </div>
                  <div>
                    <p className="font-display text-base font-bold text-[var(--text-primary)]">
                      {PROFILE.name}
                    </p>
                    <p className="font-mono text-xs text-[var(--text-muted)]">
                      @{PROFILE.handle} · {PROFILE.location}
                    </p>
                  </div>
                </div>
                <span className="rounded-md border border-[var(--accent-secondary)]/30 bg-[var(--accent-secondary-soft)] px-2.5 py-1 font-mono text-[11px] font-medium text-[var(--accent-secondary)]">
                  2027 Grad
                </span>
              </div>

              {/* Animated engineering focus readout */}
              <div className="mb-5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-4">
                <div className="mb-2 flex items-center justify-between font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                  <span className="inline-flex items-center gap-1.5">
                    <Terminal className="h-3.5 w-3.5 text-[var(--accent-primary)]" />
                    Active Engineering Focus
                  </span>
                  <span className="text-[var(--accent-secondary)]">LIVE</span>
                </div>
                <p className="min-h-[1.75rem] font-mono text-sm font-medium text-[var(--text-primary)]">
                  {ROTATING_PHRASES[phraseIndex]}
                </p>
              </div>

              {/* Architecture summary grid */}
              <div className="grid grid-cols-2 gap-3 text-left">
                <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-3.5">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                    Problem Solving
                  </p>
                  <p className="mt-1 font-display text-xl font-bold text-[var(--text-primary)]">
                    400+ LeetCode
                  </p>
                  <p className="mt-0.5 text-xs text-[var(--text-muted)]">C++ · DSA</p>
                </div>
                <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-3.5">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                    Primary Stack
                  </p>
                  <p className="mt-1 font-display text-xl font-bold text-[var(--text-primary)]">
                    TS · Python
                  </p>
                  <p className="mt-0.5 text-xs text-[var(--text-muted)]">React · FastAPI · Node</p>
                </div>
                <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-3.5">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                    AI Systems
                  </p>
                  <p className="mt-1 font-display text-base font-bold text-[var(--text-primary)]">
                    LangGraph · Qdrant
                  </p>
                  <p className="mt-0.5 text-xs text-[var(--text-muted)]">RAG · Eval · Guardrails</p>
                </div>
                <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-3.5">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                    Cloud & Infra
                  </p>
                  <p className="mt-1 font-display text-base font-bold text-[var(--text-primary)]">
                    AWS EC2 · S3
                  </p>
                  <p className="mt-0.5 text-xs text-[var(--text-muted)]">Docker · Nginx · PM2</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <div className="mt-14 flex justify-center sm:mt-16">
          <a
            href="#about"
            className="inline-flex items-center gap-2 font-mono text-xs text-[var(--text-muted)] transition-colors hover:text-[var(--text-primary)]"
          >
            <span>Scroll to explore</span>
            <ArrowDown className="h-3.5 w-3.5 animate-bounce text-[var(--accent-secondary)]" />
          </a>
        </div>
      </div>
    </section>
  );
}
