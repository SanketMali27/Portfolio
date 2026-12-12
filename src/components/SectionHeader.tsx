import { motion } from 'framer-motion';

interface SectionHeaderProps {
  index: string;
  eyebrow: string;
  title: string;
  description?: string;
}

export function SectionHeader({ index, eyebrow, title, description }: SectionHeaderProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.45, ease: 'easeOut' }}
      className="mb-12 max-w-2xl"
    >
      <div className="mb-3 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.18em] text-[var(--accent-secondary)]">
        <span className="text-[var(--accent-primary)]">{index}</span>
        <span className="h-px w-6 bg-[var(--border-strong)]" />
        <span>{eyebrow}</span>
      </div>
      <h2 className="font-display text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl">
        {title}
      </h2>
      {description ? (
        <p className="mt-3 text-base leading-relaxed text-[var(--text-muted)]">{description}</p>
      ) : null}
    </motion.div>
  );
}
