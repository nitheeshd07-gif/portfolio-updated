import { useState } from 'react';
import { ArrowRight, Download, Info, X } from 'lucide-react';
import {
  CERTIFICATIONS,
  EDUCATION,
  PROFILE,
  PROJECTS,
  TECHNICAL_SKILLS,
} from '../data/portfolioData';
import { triggerResumeDownload } from '../utils/resumePdf';
import { SpiderEyesMark } from './SpiderEyesMark';

interface HeroSectionProps {
  onExploreWorks: () => void;
}

export function HeroSection({ onExploreWorks }: HeroSectionProps) {
  const [showPlateInfo, setShowPlateInfo] = useState(false);

  return (
    <section
      id="home"
      aria-label="Hero Introduction"
      className="w-full border-b border-[#242424] bg-[#0A0A0A]/45"
    >
      <div className="mx-auto flex max-w-4xl flex-col gap-6 px-6 py-8 sm:px-10 sm:py-10 lg:px-12 xl:pr-16">
        {/* Top Metadata + Quick Info Toggle */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#242424] pb-4 font-mono text-[11px] uppercase tracking-[0.2em] text-[#999999]">
          <div className="flex flex-wrap items-center gap-3">
            <SpiderEyesMark variant="crest" idPrefix="hero-top-eyes" className="h-5 w-11" />
            <span className="text-[#E62429]">Issue 01 · Vol. 2026</span>
            <span aria-hidden="true" className="text-[#444444]">·</span>
            <span>{PROFILE.location}</span>
          </div>

          <button
            type="button"
            onClick={() => setShowPlateInfo((prev) => !prev)}
            aria-label={showPlateInfo ? 'Close portfolio info' : 'Open portfolio info'}
            aria-expanded={showPlateInfo}
            title="View degree, stack & direct contact info"
            className={`wave-btn-outline inline-flex h-9 items-center gap-2 rounded-full border px-4 font-display text-[11px] font-medium uppercase tracking-[0.12em] transition-colors duration-150 ${
              showPlateInfo
                ? 'border-[#E62429] bg-[#E62429] text-white'
                : 'border-[#333333] bg-[#0E0E0E] text-[#E5E5E5] hover:border-[#E62429] hover:text-white'
            }`}
          >
            {showPlateInfo ? (
              <>
                <X className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Close</span>
              </>
            ) : (
              <>
                <Info className="h-3.5 w-3.5 text-[#E62429]" aria-hidden="true" />
                <span>Quick Info</span>
              </>
            )}
          </button>
        </div>

        {/* Expandable Quick Specs Drawer */}
        {showPlateInfo && (
          <div
            role="region"
            aria-label="Portfolio information summary"
            className="rounded-2xl border border-[#303030] bg-[#0A0A0A]/94 p-5 backdrop-blur-md"
          >
            <div className="flex items-center justify-between border-b border-[#242424] pb-2.5 font-mono text-[11px] uppercase tracking-[0.18em]">
              <span className="text-[#E62429]">Edition Info</span>
              <span className="text-[#999999]">{PROFILE.location}</span>
            </div>

            <dl className="mt-4 flex flex-col gap-3 text-xs">
              <div>
                <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#999999]">
                  Degree
                </dt>
                <dd className="mt-1 font-medium text-[#E5E5E5]">{PROFILE.degree}</dd>
              </div>
              <div>
                <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#999999]">
                  Institution
                </dt>
                <dd className="mt-1 font-medium text-[#E5E5E5]">{EDUCATION.institution}</dd>
              </div>
              <div>
                <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#999999]">
                  Technical Stack
                </dt>
                <dd className="mt-1 text-[#B8B8B8]">
                  {TECHNICAL_SKILLS.map((s) => s.name).join(' · ')}
                </dd>
              </div>
              <div>
                <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#999999]">
                  Catalogue Index
                </dt>
                <dd className="mt-1 font-mono text-[#E62429] tabular-nums">
                  {PROJECTS.length} Projects · {CERTIFICATIONS.length} Certifications
                </dd>
              </div>
              <div>
                <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#999999]">
                  Email
                </dt>
                <dd className="mt-1 font-mono text-[#D4D4D4]">
                  <a href={`mailto:${PROFILE.email}`} className="transition-colors hover:text-[#E62429]">
                    {PROFILE.email}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#999999]">
                  Phone
                </dt>
                <dd className="mt-1 font-mono text-[#D4D4D4] tabular-nums">
                  <a href={`tel:${PROFILE.phone}`} className="transition-colors hover:text-[#E62429]">
                    {PROFILE.phone}
                  </a>
                </dd>
              </div>
            </dl>
          </div>
        )}

        {/* Straight Editorial Typography & CTA Block */}
        <div className="flex flex-col py-4">
          <p className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-[#999999]">
            {PROFILE.degree} <span className="text-[#E62429]">/</span> {PROFILE.university}
          </p>

          <h1 className="animate-text-reveal mt-4 font-editorial text-[2.2rem] font-extrabold uppercase leading-[0.94] tracking-[-0.03em] text-[#E5E5E5] sm:text-5xl xl:text-[4rem] text-balance">
            Nitheesh <span className="text-[#B8B8B8]">Reddy<span className="text-[#E62429]">.</span></span>
          </h1>

          <p className="mt-4 font-display text-sm font-semibold uppercase tracking-[0.06em] text-[#CCCCCC] sm:text-base text-balance">
            <span className="text-[#E62429]">/</span> {PROFILE.headline}
          </p>

          {/* Preserved Plus Jakarta Sans Introduction Typography */}
          <p className="animate-intro-reveal font-intro mt-5 max-w-3xl text-lg font-normal leading-[1.7] tracking-[0.2px] text-[#B8B8B8] [text-shadow:0_2px_12px_rgba(0,0,0,0.85)] sm:text-[19px] lg:text-[21px]">
            {PROFILE.summary
              .split(/(Artificial Intelligence and Machine Learning|REVA University)/)
              .map((segment, index) => {
                if (segment === 'Artificial Intelligence and Machine Learning') {
                  return (
                    <span key={index} className="text-white">
                      {segment}
                    </span>
                  );
                }
                if (segment === 'REVA University') {
                  return (
                    <span key={index} className="text-[#E62429]">
                      {segment}
                    </span>
                  );
                }
                return <span key={index}>{segment}</span>;
              })}
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={onExploreWorks}
              className="wave-btn-primary inline-flex min-h-[44px] items-center gap-2.5 rounded-full bg-[#E62429] px-6 py-3 font-display text-xs font-semibold uppercase tracking-[0.14em] text-white whitespace-nowrap shrink-0 hover:bg-[#750000]"
            >
              <span>Explore Works</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={triggerResumeDownload}
              className="wave-btn-outline inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#2C2C2C] bg-transparent px-6 py-3 font-display text-xs font-semibold uppercase tracking-[0.14em] text-[#D4D4D4] whitespace-nowrap shrink-0 hover:border-[#E62429] hover:text-white"
            >
              <Download className="h-4 w-4 text-[#E62429]" aria-hidden="true" />
              <span>Download Resume</span>
            </button>
          </div>
        </div>

        {/* Bottom Hero Metadata */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#242424] pt-4 font-mono text-[11px] uppercase tracking-[0.18em] text-[#999999]">
          <span>{EDUCATION.courseworkFocus.slice(0, 3).join(' · ')}</span>
          <span className="text-[#B8B8B8] tabular-nums">P. 01</span>
        </div>
      </div>
    </section>
  );
}
