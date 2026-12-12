import { motion } from 'framer-motion';
import { BookOpen, GraduationCap, MapPin } from 'lucide-react';
import { EDUCATION } from '../data/profile';
import { SectionHeader } from './SectionHeader';

export function Education() {
  return (
    <section
      id="education"
      className="border-b border-[var(--border-subtle)] bg-[var(--bg-secondary)] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="05"
          eyebrow="Education"
          title="Academic Foundation"
        />

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-card)] p-6 shadow-[var(--shadow-card)] sm:p-8"
        >
          <div className="flex flex-col justify-between gap-6 border-b border-[var(--border-subtle)] pb-6 md:flex-row md:items-start">
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[var(--accent-primary)]/30 bg-[var(--accent-primary-soft)] text-[var(--accent-primary)]">
                <GraduationCap className="h-6 w-6" />
              </div>
              <div>
                <p className="font-mono text-xs uppercase tracking-wider text-[var(--accent-secondary)]">
                  {EDUCATION.degree}
                </p>
                <h3 className="mt-1 font-display text-xl font-bold text-[var(--text-primary)] sm:text-2xl">
                  {EDUCATION.major}
                </h3>
                <p className="mt-1.5 text-sm font-medium text-[var(--text-secondary)]">
                  {EDUCATION.institution}
                </p>
                <p className="mt-1 inline-flex items-center gap-1.5 text-xs text-[var(--text-muted)]">
                  <MapPin className="h-3.5 w-3.5 text-[var(--accent-primary)]" />
                  {EDUCATION.university}
                </p>
              </div>
            </div>

            <span className="inline-flex w-fit items-center rounded-lg border border-[var(--accent-secondary)]/30 bg-[var(--accent-secondary-soft)] px-3.5 py-1.5 font-mono text-xs font-semibold text-[var(--accent-secondary)]">
              {EDUCATION.period}
            </span>
          </div>

          <div className="mt-6">
            <p className="mb-3 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[var(--text-muted)]">
              <BookOpen className="h-3.5 w-3.5 text-[var(--accent-primary)]" />
              Core Coursework & Engineering Fundamentals
            </p>
            <div className="flex flex-wrap gap-2">
              {EDUCATION.focusAreas.map((course) => (
                <span
                  key={course}
                  className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3 py-1.5 text-xs font-medium text-[var(--text-secondary)]"
                >
                  {course}
                </span>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
