import { useState } from 'react';
import { TECHNICAL_SKILLS, type SkillCategory } from '../data/portfolioData';
import { filterSkillsByCategory } from '../utils/portfolioLogic';

const SKILL_FILTERS: { id: SkillCategory; label: string }[] = [
  { id: 'all', label: 'All Skills' },
  { id: 'core', label: 'Languages & CS' },
  { id: 'web-db', label: 'Web & Database' },
];

export function SkillsSection() {
  const [activeFilter, setActiveFilter] = useState<SkillCategory>('all');
  const visibleSkills = filterSkillsByCategory(TECHNICAL_SKILLS, activeFilter);

  return (
    <section
      id="skills"
      aria-label="Technical Disciplines"
      className="w-full border-b border-[#242424] bg-[#080808]/55"
    >
      <div className="mx-auto flex max-w-4xl flex-col gap-6 px-6 py-12 sm:px-10 lg:px-12 xl:pr-16">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#242424] pb-4 font-mono text-[11px] uppercase tracking-[0.2em] text-[#999999]">
          <span className="text-[#E62429]">03 · Technical Skills</span>
          <span className="tabular-nums">{String(visibleSkills.length).padStart(2, '0')} Active</span>
        </div>

        <div>
          <h2 className="font-editorial text-[1.45rem] font-extrabold uppercase leading-[1.04] tracking-[-0.025em] text-[#E5E5E5] sm:text-4xl text-balance">
            Core Languages, <span className="text-[#E62429]">Web</span> & Database Systems.
          </h2>

          <p className="mt-4 text-[15px] leading-[1.7] text-[#B8B8B8] sm:text-base">
            Organized across foundational systems programming, algorithmic problem-solving, and modern frontend development.
          </p>

          <div className="mt-6 border-t border-[#242424] pt-5">
            <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.18em] text-[#999999]">
              Filter Index By Discipline
            </p>
            <div
              role="group"
              aria-label="Filter technical skills by category"
              className="flex flex-wrap items-center gap-2"
            >
              {SKILL_FILTERS.map((filter) => {
                const isActive = activeFilter === filter.id;
                return (
                  <button
                    key={filter.id}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setActiveFilter(filter.id)}
                    className={`min-h-[40px] rounded-full border px-4 py-2 font-display text-xs font-semibold uppercase tracking-[0.1em] whitespace-nowrap shrink-0 ${
                      isActive
                        ? 'wave-btn-primary border-[#E62429] bg-[#E62429] text-white'
                        : 'wave-btn-outline border-[#242424] bg-[#050505]/90 text-[#B8B8B8] hover:border-[#E62429] hover:text-white'
                    }`}
                  >
                    {filter.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Straight Single-Column Vertical Skills List */}
        <div
          key={activeFilter}
          data-testid="skills-grid"
          className="flex flex-col gap-3"
        >
          {visibleSkills.map((skill, index) => (
            <div
              key={skill.id}
              style={{ animationDelay: `${index * 45}ms` }}
              className="wave-card animate-wave-enter group flex flex-col justify-between rounded-2xl border border-[#2D2D2D] bg-[#141414]/82 p-5 hover:border-[#E62429] hover:bg-[#0A0A0A]/92 sm:p-6"
            >
              <div className="flex items-center justify-between gap-2 font-mono text-[11px]">
                <span className="uppercase tracking-[0.15em] text-[#888888] group-hover:text-[#B8B8B8]">
                  {skill.categoryLabel}
                </span>
                <span className="font-semibold text-[#E62429] tabular-nums">
                  {String(index + 1).padStart(2, '0')}
                </span>
              </div>
              <h3 className="mt-2 font-display text-lg font-bold uppercase tracking-[-0.015em] text-[#E5E5E5] transition-colors duration-150 group-hover:text-[#E62429]">
                {skill.name}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[#B0B0B0] group-hover:text-[#D4D4D4]">
                {skill.focus}
              </p>
            </div>
          ))}
        </div>

        <div className="flex items-center justify-between border-t border-[#242424] pt-4 font-mono text-[11px] uppercase tracking-[0.18em] text-[#999999]">
          <span>Python · C · DSA · React.js · MySQL</span>
          <span className="font-semibold text-[#D4D4D4] tabular-nums">P. 04</span>
        </div>
      </div>
    </section>
  );
}
