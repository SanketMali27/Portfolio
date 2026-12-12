import { useMemo, useState } from 'react';
import {
  PROJECT_FILTERS,
  PROJECTS,
  type ProjectCategory,
  type ProjectItem,
} from '../data/projects';
import { ProjectCard } from './ProjectCard';
import { SectionHeader } from './SectionHeader';

interface ProjectsProps {
  onSelectProject: (project: ProjectItem) => void;
}

export function Projects({ onSelectProject }: ProjectsProps) {
  const [activeFilter, setActiveFilter] = useState<'All' | ProjectCategory>('All');

  const filteredProjects = useMemo(() => {
    const base =
      activeFilter === 'All'
        ? PROJECTS
        : PROJECTS.filter((p) => p.categories.includes(activeFilter));
    return [...base].sort((a, b) => a.priorityOrder - b.priorityOrder);
  }, [activeFilter]);

  const flagshipProject =
    filteredProjects.find((p) => p.id === 'autonomous-research-analytics-agent') ?? null;

  const remainingProjects = filteredProjects.filter(
    (p) => !flagshipProject || p.id !== flagshipProject.id,
  );

  return (
    <section
      id="projects"
      className="border-b border-[var(--border-subtle)] bg-[var(--bg-secondary)] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeader
            index="03"
            eyebrow="Selected Engineering Work"
            title="Projects & System Architectures"
            description="Production-oriented applications across agentic AI, RAG pipelines, AWS cloud deployment, real-time backends, and machine learning."
          />

          {/* Category filter bar */}
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="mb-12 flex flex-wrap gap-2"
          >
            {PROJECT_FILTERS.map((filter) => {
              const isActive = activeFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(filter)}
                  className={`rounded-xl border px-3.5 py-2 text-xs font-semibold transition-all cursor-pointer ${
                    isActive
                      ? 'border-[var(--accent-primary)] bg-[var(--accent-primary)] text-white shadow-sm'
                      : 'border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-muted)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {filter}
                </button>
              );
            })}
          </div>
        </div>

        {filteredProjects.length === 0 ? (
          <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-12 text-center">
            <p className="text-sm text-[var(--text-muted)]">
              No projects found in the &quot;{activeFilter}&quot; category.
            </p>
          </div>
        ) : (
          <div className="space-y-8">
            {flagshipProject ? (
              <ProjectCard
                project={flagshipProject}
                onSelect={onSelectProject}
                isFlagship
              />
            ) : null}

            {remainingProjects.length > 0 ? (
              <div className="grid gap-6 md:grid-cols-2">
                {remainingProjects.map((project) => (
                  <ProjectCard
                    key={project.id}
                    project={project}
                    onSelect={onSelectProject}
                  />
                ))}
              </div>
            ) : null}
          </div>
        )}
      </div>
    </section>
  );
}
