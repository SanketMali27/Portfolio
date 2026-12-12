import { motion } from 'framer-motion';
import { ArrowUpRight, CheckCircle2, ExternalLink, Github, Sparkles } from 'lucide-react';
import type { ProjectItem } from '../data/projects';
import { ProjectArchitectureVisual } from './ProjectArchitectureVisual';

interface ProjectCardProps {
  project: ProjectItem;
  onSelect: (project: ProjectItem) => void;
  isFlagship?: boolean;
}

export function ProjectCard({ project, onSelect, isFlagship = false }: ProjectCardProps) {
  if (isFlagship) {
    return (
      <motion.article
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="group relative overflow-hidden rounded-2xl border border-[var(--accent-primary)]/40 bg-[var(--bg-card)] p-6 shadow-[var(--shadow-card)] transition-all hover:border-[var(--accent-primary)] sm:p-8"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-[var(--accent-primary)]/10 blur-3xl"
        />

        <div className="relative grid gap-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <div className="mb-4 flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--accent-primary)]/40 bg-[var(--accent-primary-soft)] px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--accent-primary)]">
                <Sparkles className="h-3 w-3" />
                Featured Flagship
              </span>
              {project.categories.map((cat) => (
                <span
                  key={cat}
                  className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-2.5 py-1 font-mono text-[11px] text-[var(--text-muted)]"
                >
                  {cat}
                </span>
              ))}
            </div>

            <h3 className="font-display text-2xl font-bold tracking-tight text-[var(--text-primary)] sm:text-3xl">
              {project.title}
            </h3>
            <p className="mt-2 text-sm font-medium text-[var(--accent-secondary)]">
              {project.tagline}
            </p>
            <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
              {project.shortDescription}
            </p>

            <div className="mt-5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-4">
              <p className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                Problem Solved
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-secondary)] sm:text-sm">
                {project.problemSolved}
              </p>
            </div>

            <ul className="mt-5 grid gap-2 sm:grid-cols-2">
              {project.features.slice(0, 6).map((feature) => (
                <li
                  key={feature}
                  className="flex items-start gap-2 text-xs leading-relaxed text-[var(--text-muted)]"
                >
                  <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--accent-secondary)]" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>

            <div className="mt-6 flex flex-wrap gap-1.5">
              {project.techStack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-2.5 py-1 font-mono text-[11px] text-[var(--text-secondary)]"
                >
                  {tech}
                </span>
              ))}
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onSelect(project)}
                className="inline-flex items-center gap-2 rounded-xl bg-[var(--accent-primary)] px-4 py-2.5 text-xs font-semibold text-white transition-all hover:brightness-110 cursor-pointer"
              >
                Inspect Architecture & Details
                <ArrowUpRight className="h-4 w-4" />
              </button>

              {project.githubUrl ? (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-secondary)] px-4 py-2.5 text-xs font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--accent-primary)]"
                >
                  <Github className="h-4 w-4" />
                  GitHub
                </a>
              ) : (
                <span className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3.5 py-2.5 font-mono text-[11px] text-[var(--text-muted)]">
                  Repo link not yet published
                </span>
              )}
            </div>
          </div>

          <div className="lg:col-span-5">
            <ProjectArchitectureVisual type={project.diagramType} />
            <p className="mt-2.5 text-center font-mono text-[11px] text-[var(--text-muted)]">
              System Architecture: LangGraph + Qdrant + PostgreSQL + LangSmith
            </p>
          </div>
        </div>
      </motion.article>
    );
  }

  return (
    <motion.article
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="group flex flex-col justify-between rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-6 transition-all hover:-translate-y-1 hover:border-[var(--border-strong)] hover:shadow-[var(--shadow-card)]"
    >
      <div>
        <ProjectArchitectureVisual type={project.diagramType} compact />

        <div className="mt-5 flex flex-wrap items-center gap-2">
          {project.tier === 'featured' ? (
            <span className="rounded-md border border-[var(--accent-secondary)]/30 bg-[var(--accent-secondary-soft)] px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-[var(--accent-secondary)]">
              Featured
            </span>
          ) : null}
          {project.categories.map((cat) => (
            <span
              key={cat}
              className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-2 py-0.5 font-mono text-[10px] text-[var(--text-muted)]"
            >
              {cat}
            </span>
          ))}
        </div>

        <h3 className="mt-3 font-display text-xl font-bold tracking-tight text-[var(--text-primary)]">
          {project.title}
        </h3>

        <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
          {project.shortDescription}
        </p>

        <div className="mt-4 space-y-1.5">
          {project.features.slice(0, 3).map((feature) => (
            <div
              key={feature}
              className="flex items-start gap-2 text-xs text-[var(--text-secondary)]"
            >
              <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--accent-secondary)]" />
              <span>{feature}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-6 border-t border-[var(--border-subtle)] pt-4">
        <div className="mb-4 flex flex-wrap gap-1.5">
          {project.techStack.slice(0, 6).map((tech) => (
            <span
              key={tech}
              className="rounded border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-2 py-0.5 font-mono text-[11px] text-[var(--text-secondary)]"
            >
              {tech}
            </span>
          ))}
          {project.techStack.length > 6 ? (
            <span className="rounded border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-2 py-0.5 font-mono text-[11px] text-[var(--text-muted)]">
              +{project.techStack.length - 6}
            </span>
          ) : null}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => onSelect(project)}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--accent-primary)] transition-colors hover:text-[var(--accent-secondary)] cursor-pointer"
          >
            View Details
            <ArrowUpRight className="h-3.5 w-3.5" />
          </button>

          <div className="flex items-center gap-2">
            {project.githubUrl ? (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-2.5 py-1.5 text-xs font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--accent-primary)]"
              >
                <Github className="h-3.5 w-3.5" />
                Code
              </a>
            ) : (
              <span className="font-mono text-[11px] text-[var(--text-muted)]">
                Private / Local Repo
              </span>
            )}

            {project.demoUrl ? (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--accent-secondary-soft)] px-2.5 py-1.5 text-xs font-medium text-[var(--accent-secondary)]"
              >
                <ExternalLink className="h-3.5 w-3.5" />
                Demo
              </a>
            ) : null}
          </div>
        </div>
      </div>
    </motion.article>
  );
}
