import { motion } from 'framer-motion';
import {
  BrainCircuit,
  Cloud,
  Code2,
  Cpu,
  Database,
  Layout,
  Layers,
  Server,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { SKILL_CATEGORIES, type SkillCategoryId } from '../data/skills';
import { SectionHeader } from './SectionHeader';

const CATEGORY_ICONS: Record<SkillCategoryId, LucideIcon> = {
  languages: Code2,
  frontend: Layout,
  backend: Server,
  genai: BrainCircuit,
  ml: Cpu,
  databases: Database,
  cloud: Cloud,
  core: Layers,
};

export function Skills() {
  return (
    <section id="skills" className="border-b border-[var(--border-subtle)] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="02"
          eyebrow="Technical Stack"
          title="Skills & Engineering Capabilities"
          description="Organized across languages, full-stack web engineering, agentic AI workflows, machine learning, databases, cloud deployment, and computer science fundamentals."
        />

        <div className="grid gap-5 md:grid-cols-2">
          {SKILL_CATEGORIES.map((category, idx) => {
            const Icon = CATEGORY_ICONS[category.id];
            const isViolet = category.accent === 'violet';

            return (
              <motion.article
                key={category.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.4, delay: Math.min(idx * 0.04, 0.2) }}
                className="group rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-6 transition-all hover:border-[var(--border-strong)]"
              >
                <div className="mb-4 flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border ${
                        isViolet
                          ? 'border-[var(--accent-primary)]/30 bg-[var(--accent-primary-soft)] text-[var(--accent-primary)]'
                          : 'border-[var(--accent-secondary)]/30 bg-[var(--accent-secondary-soft)] text-[var(--accent-secondary)]'
                      }`}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="font-display text-lg font-bold text-[var(--text-primary)]">
                        {category.title}
                      </h3>
                      <p className="text-xs text-[var(--text-muted)]">{category.subtitle}</p>
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2">
                  {category.items.map((skill) => (
                    <span
                      key={skill.name}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3 py-1.5 text-xs font-medium text-[var(--text-secondary)] transition-colors group-hover:border-[var(--border-strong)]"
                    >
                      <span>{skill.name}</span>
                      {skill.note ? (
                        <span
                          className={`rounded px-1.5 py-0.5 font-mono text-[10px] ${
                            skill.note === 'Hands-on'
                              ? 'bg-[var(--accent-secondary-soft)] text-[var(--accent-secondary)]'
                              : 'bg-[var(--accent-primary-soft)] text-[var(--accent-primary)]'
                          }`}
                        >
                          {skill.note}
                        </span>
                      ) : null}
                    </span>
                  ))}
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
