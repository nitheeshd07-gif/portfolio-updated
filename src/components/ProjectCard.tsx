import { useState } from 'react';
import { ChevronLeft, ChevronRight, Code2, ExternalLink, FolderGit2, Images } from 'lucide-react';
import type { ProjectItem } from '../data/portfolioData';

export type ProjectModalMode = 'demo' | 'github' | 'screenshots';

interface ProjectCardProps {
  project: ProjectItem;
  index: number;
  onOpenModal: (project: ProjectItem, mode: ProjectModalMode) => void;
}

export function ProjectCard({ project, index, onOpenModal }: ProjectCardProps) {
  const [imgError, setImgError] = useState(false);
  const [slideIndex, setSlideIndex] = useState(0);

  const gallery = project.galleryImages;
  const hasGallery = Boolean(gallery && gallery.length > 1);
  const activeMedia = hasGallery && gallery ? gallery[slideIndex] : null;
  const activeSrc = activeMedia ? activeMedia.src : project.imageUrl;
  const activeAlt = activeMedia ? activeMedia.alt : project.imageAlt;

  const handlePrevSlide = () => {
    if (!gallery) return;
    setImgError(false);
    setSlideIndex((prev) => (prev - 1 + gallery.length) % gallery.length);
  };

  const handleNextSlide = () => {
    if (!gallery) return;
    setImgError(false);
    setSlideIndex((prev) => (prev + 1) % gallery.length);
  };

  return (
    <article
      style={{ animationDelay: `${index * 70}ms` }}
      className="wave-card animate-wave-enter group flex flex-col overflow-hidden rounded-2xl border border-[#242424] bg-[#0A0A0A]/90 hover:border-[#E62429]"
    >
      {/* Editorial Plate Media Showcase */}
      <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-[#242424] bg-[#050505]">
        {!imgError ? (
          <img
            src={activeSrc}
            alt={activeAlt}
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.04]"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center bg-[#0A0A0A] p-6 text-center">
            <Code2 className="h-8 w-8 text-[#E62429]" aria-hidden="true" />
            <span className="mt-2 font-display text-sm font-semibold text-white">
              {project.title}
            </span>
          </div>
        )}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050505]/85 via-transparent to-transparent"
        />

        {/* Minimal Figure Stamp */}
        <div className="pointer-events-none absolute top-3 left-3 rounded-full border border-[#242424] bg-[#050505]/90 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-[#EAEAEA]">
          Plate <span className="text-[#E62429] tabular-nums">{String(index + 1).padStart(2, '0')}</span>
        </div>

        {hasGallery && gallery && (
          <div className="absolute inset-x-3 bottom-3 flex items-center justify-between gap-2">
            <button
              type="button"
              onClick={() => onOpenModal(project, 'screenshots')}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#242424] bg-[#050505]/92 px-3 py-1.5 font-mono text-[11px] font-medium text-white backdrop-blur-sm hover:border-[#E62429] transition-colors"
            >
              <Images className="h-3.5 w-3.5 text-[#E62429]" aria-hidden="true" />
              <span className="tabular-nums">
                {activeMedia?.label} ({slideIndex + 1}/{gallery.length})
              </span>
            </button>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={handlePrevSlide}
                aria-label={`Previous screenshot for ${project.title}`}
                className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#242424] bg-[#050505]/92 text-[#EAEAEA] backdrop-blur-sm hover:border-[#E62429] hover:text-white transition-colors"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={handleNextSlide}
                aria-label={`Next screenshot for ${project.title}`}
                className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#242424] bg-[#050505]/92 text-[#EAEAEA] backdrop-blur-sm hover:border-[#E62429] hover:text-white transition-colors"
              >
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Monograph Card Body */}
      <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
        <div>
          <div className="flex flex-wrap items-center gap-2 font-mono text-[11px]">
            <span className="font-semibold uppercase tracking-[0.16em] text-[#E62429]">
              {project.categoryLabel}
            </span>
            <span aria-hidden="true" className="text-[#555555]">·</span>
            <span className="text-[#999999]">
              {project.techStack.join(' · ')}
            </span>
          </div>

          <h3 className="mt-2.5 font-display text-lg font-bold uppercase tracking-[-0.015em] text-white sm:text-xl">
            {project.title}
          </h3>

          <p className="mt-2 text-xs leading-relaxed text-[#B8B8B8] sm:text-sm">
            {project.summary}
          </p>

          <ul className="mt-3.5 space-y-1 border-t border-[#242424] pt-3 text-xs leading-relaxed text-[#999999]">
            {project.highlights.map((item) => (
              <li key={item} className="flex items-start gap-2">
                <span aria-hidden="true" className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#E62429]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Action Row: GitHub & Live Demo */}
        <div className="mt-5 flex flex-wrap items-center gap-3 pt-1">
          <button
            type="button"
            onClick={() => onOpenModal(project, 'github')}
            aria-label={`View GitHub repository architecture for ${project.title}`}
            className="wave-btn-outline inline-flex min-h-[40px] flex-1 items-center justify-center gap-2 rounded-xl border border-[#242424] bg-[#050505] px-4 py-2 font-display text-xs font-semibold uppercase tracking-[0.1em] text-white whitespace-nowrap shrink-0 hover:border-[#E62429] hover:bg-[#151515]"
          >
            <FolderGit2 className="h-4 w-4 text-[#E62429]" aria-hidden="true" />
            <span>GitHub</span>
          </button>

          {project.liveDemoUrl ? (
            <a
              href={project.liveDemoUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Open live demo for ${project.title}`}
              className="wave-btn-primary inline-flex min-h-[40px] flex-1 items-center justify-center gap-2 rounded-xl bg-[#E62429] px-4 py-2 font-display text-xs font-semibold uppercase tracking-[0.1em] text-white whitespace-nowrap shrink-0 hover:bg-[#750000]"
            >
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
              <span>Live Demo</span>
            </a>
          ) : (
            <button
              type="button"
              onClick={() => onOpenModal(project, 'demo')}
              aria-label={`Open live demo preview for ${project.title}`}
              className="wave-btn-primary inline-flex min-h-[40px] flex-1 items-center justify-center gap-2 rounded-xl bg-[#E62429] px-4 py-2 font-display text-xs font-semibold uppercase tracking-[0.1em] text-white whitespace-nowrap shrink-0 hover:bg-[#750000]"
            >
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
              <span>Live Demo</span>
            </button>
          )}
        </div>
      </div>
    </article>
  );
}
