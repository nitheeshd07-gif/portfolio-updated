import { PROFILE } from '../data/portfolioData';
import { MAGAZINE_SPREADS } from '../data/magazineSpreads';
import { SpiderEyesMark } from './SpiderEyesMark';

interface MagazineFooterRailProps {
  onSelectSpread: (index: number, anchorId?: string) => void;
}

export function MagazineFooterRail({ onSelectSpread }: MagazineFooterRailProps) {
  return (
    <footer className="bg-[#050505]/94 backdrop-blur-md">
      <div aria-hidden="true" className="h-px w-full bg-[#1C1C1C]" />

      <div className="mx-auto flex max-w-4xl flex-col gap-5 px-6 py-8 sm:px-10 lg:px-12 xl:pr-16">
        <div className="flex items-center gap-4">
          <SpiderEyesMark variant="crest" idPrefix="footer-eyes" className="h-6 w-14 shrink-0" />
          <div>
            <p className="font-editorial text-sm font-extrabold uppercase tracking-[0.08em] text-white">
              {PROFILE.name}
            </p>
            <p className="mt-1 font-mono text-xs text-[#A3A3A3]">
              {PROFILE.degree} · {PROFILE.university} · {PROFILE.location}
            </p>
          </div>
        </div>

        <nav aria-label="Footer quick links" className="flex flex-wrap items-center gap-x-4 gap-y-2 font-display text-[11px] uppercase tracking-[0.12em] lg:flex-nowrap">
          {MAGAZINE_SPREADS.map((spread) => (
            <a
              key={spread.id}
              href={`#${spread.id}`}
              onClick={(e) => {
                e.preventDefault();
                onSelectSpread(spread.index, spread.id);
              }}
              className="text-[#B0B0B0] transition-colors hover:text-[#E62429] whitespace-nowrap shrink-0"
            >
              {spread.navLabel}
            </a>
          ))}
        </nav>

        <p className="font-mono text-xs text-[#8E8E8E] whitespace-nowrap shrink-0">
          © 2026 {PROFILE.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
