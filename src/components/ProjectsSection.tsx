import { useState } from 'react';
import { PROJECTS, type ProjectCategory, type ProjectItem } from '../data/portfolioData';
import { filterProjectsByCategory } from '../utils/portfolioLogic';
import { ProjectCard, type ProjectModalMode } from './ProjectCard';
import { ProjectModal } from './ProjectModal';

const PROJECT_FILTERS: { id: ProjectCategory; label: string }[] = [
  { id: 'all', label: 'All Projects' },
  { id: 'web', label: 'Full-Stack Web' },
  { id: 'frontend', label: 'UI & Directory' },
  { id: 'systems', label: 'C & Algorithms' },
];

export function ProjectsSection() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('all');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [modalMode, setModalMode] = useState<ProjectModalMode>('demo');

  const visibleProjects = filterProjectsByCategory(PROJECTS, activeCategory);

  const handleOpenModal = (project: ProjectItem, mode: ProjectModalMode) => {
    setSelectedProject(project);
    setModalMode(mode);
  };

  return (
    <section
      id="projects"
      aria-label="Selected Works Exhibition"
      className="w-full border-b border-[#242424] bg-[#050505]/45"
    >
      <div className="mx-auto flex max-w-4xl flex-col gap-6 px-6 py-12 sm:px-10 lg:px-12 xl:pr-16">
        {/* Straight Single-Column Header & Filter Controls */}
        <div className="rounded-2xl border border-[#242424] bg-[#0A0A0A]/70 p-6 sm:p-8">
          <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.2em] text-[#999999]">
            <span className="text-[#E62429]">04 · Projects Exhibition</span>
            <span>Selected Works</span>
          </div>

          <h2 className="mt-3 font-editorial text-[1.4rem] font-extrabold uppercase leading-[1.04] tracking-[-0.02em] text-[#E5E5E5] sm:text-3xl lg:text-[2.2rem]">
            Engineering Across <span className="text-[#E62429]">Web</span> & Core Systems.
          </h2>

          <p className="mt-3 text-sm leading-relaxed text-[#B8B8B8]">
            Explore project architecture, live deployments, or interactive workflow previews directly from any exhibition plate.
          </p>

          <div
            role="group"
            aria-label="Filter projects by category"
            className="mt-5 flex flex-wrap items-center gap-2 border-t border-[#242424] pt-4"
          >
            {PROJECT_FILTERS.map((filter) => {
              const isActive = activeCategory === filter.id;
              return (
                <button
                  key={filter.id}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setActiveCategory(filter.id)}
                  className={`min-h-[38px] rounded-full border px-4 py-1.5 font-display text-[11px] font-semibold uppercase tracking-[0.1em] whitespace-nowrap shrink-0 ${
                    isActive
                      ? 'wave-btn-primary border-[#E62429] bg-[#E62429] text-white'
                      : 'wave-btn-outline border-[#333333] bg-[#141414] text-[#D4D4D4] hover:border-[#E62429] hover:text-white'
                  }`}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Straight Single-Column Vertical Project Stack */}
        <div
          key={activeCategory}
          data-testid="projects-grid"
          className="flex flex-col gap-6"
        >
          {visibleProjects.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={index}
              onOpenModal={handleOpenModal}
            />
          ))}
        </div>

        {/* Bottom Folio */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#242424] pt-4 font-mono text-[11px] uppercase tracking-[0.18em] text-[#999999]">
          <span>Exhibition Catalogue · {String(visibleProjects.length).padStart(2, '0')} Projects</span>
          <span className="text-[#EAEAEA] tabular-nums">P. 05</span>
        </div>
      </div>

      <ProjectModal
        project={selectedProject}
        mode={modalMode}
        onModeChange={setModalMode}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
