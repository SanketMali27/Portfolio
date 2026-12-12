import { motion } from 'framer-motion';
import { JOURNEY_MILESTONES } from '../data/profile';
import { SectionHeader } from './SectionHeader';

export function Journey() {
  return (
    <section id="journey" className="border-b border-[var(--border-subtle)] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="04"
          eyebrow="Experience & Technical Journey"
          title="Learning Progression & Engineering Milestones"
          description="A chronological view of core computer science foundations, full-stack web engineering, cloud deployment, and current work in agentic AI."
        />

        <div className="relative pl-6 sm:pl-8">
          <div
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-2 w-px bg-gradient-to-b from-[var(--accent-primary)] via-[var(--accent-secondary)] to-[var(--border-subtle)] sm:left-3"
          />

          <div className="space-y-6">
            {JOURNEY_MILESTONES.map((item, idx) => (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, x: -12 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className="relative rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-6 transition-colors hover:border-[var(--border-strong)]"
              >
                <span
                  aria-hidden="true"
                  className="absolute top-7 -left-[22px] h-3 w-3 rounded-full border-2 border-[var(--bg-primary)] bg-[var(--accent-primary)] shadow-[0_0_0_4px_var(--accent-primary-soft)] sm:-left-[26px]"
                />

                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-xs font-semibold text-[var(--accent-secondary)]">
                    {item.phase}
                  </span>
                  <span className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-2.5 py-1 font-mono text-[11px] text-[var(--text-muted)]">
                    {item.period}
                  </span>
                </div>

                <h3 className="mt-2 font-display text-lg font-bold text-[var(--text-primary)] sm:text-xl">
                  {item.title}
                </h3>

                <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
                  {item.description}
                </p>

                <div className="mt-4 flex flex-wrap gap-2">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-2.5 py-1 font-mono text-[11px] text-[var(--text-secondary)]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
