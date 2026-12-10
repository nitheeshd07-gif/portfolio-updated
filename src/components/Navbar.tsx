import { useEffect, useState } from 'react';
import { Download, Menu, X } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { MAGAZINE_SPREADS } from '../data/magazineSpreads';
import { triggerResumeDownload } from '../utils/resumePdf';

interface NavbarProps {
  activeSpread: number;
  onSelectSpread: (index: number, anchorId?: string) => void;
}

const MASTHEAD_LINKS = MAGAZINE_SPREADS.slice(1); // 5 concise single-line section links

export function Navbar({ activeSpread, onSelectSpread }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (!mobileOpen) return;
    const handleEsc = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [mobileOpen]);

  const handleNav = (index: number, id: string) => {
    setMobileOpen(false);
    onSelectSpread(index, id);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#050505]/92 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-[1440px] items-center justify-between gap-8 px-4 sm:px-6 lg:px-10">
        {/* Zone 1: Single-line Editorial Brand Masthead */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleNav(0, 'home');
          }}
          title="Back to Cover Spread"
          className="font-editorial text-base font-extrabold tracking-[0.06em] uppercase text-white whitespace-nowrap shrink-0 hover:text-[#E62429] transition-colors duration-150"
        >
          {PROFILE.name}
        </a>

        {/* Zone 2: 5 concise single-line editorial spread links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 font-display text-xs font-medium uppercase tracking-[0.14em]"
        >
          {MASTHEAD_LINKS.map((spread) => {
            const isActive = activeSpread === spread.index;
            return (
              <a
                key={spread.id}
                href={`#${spread.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNav(spread.index, spread.id);
                }}
                aria-current={isActive ? 'page' : undefined}
                className={`relative py-1 whitespace-nowrap shrink-0 transition-colors duration-150 after:absolute after:bottom-0 after:left-0 after:h-[1.5px] after:rounded-full after:bg-white after:transition-all after:duration-200 ${
                  isActive
                    ? 'text-white after:w-full'
                    : 'text-[#B0B0B0] hover:text-white after:w-0 hover:after:w-full'
                }`}
              >
                {spread.navLabel}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: 1 Primary CTA + mobile menu toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#resume"
            onClick={(e) => {
              e.preventDefault();
              handleNav(4, 'resume');
            }}
            className="wave-btn-primary hidden sm:inline-flex items-center justify-center rounded-full border border-[#E62429] bg-[#E62429] px-5 py-1.5 font-display text-xs font-semibold tracking-[0.12em] uppercase text-white whitespace-nowrap shrink-0 hover:bg-[#750000] hover:border-[#750000]"
          >
            Resume
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#242424] bg-[#0A0A0A] text-[#EAEAEA] hover:border-[#E62429] hover:text-white transition-colors md:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
          </button>
        </div>
      </div>
      <div aria-hidden="true" className="h-px w-full bg-[#1C1C1C]" />

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <nav
          id="mobile-nav-drawer"
          aria-label="Mobile navigation"
          className="relative overflow-hidden border-t border-[#242424] bg-[#070707] px-4 py-4 md:hidden"
        >
          <div className="relative z-10 flex flex-col gap-1">
            {MAGAZINE_SPREADS.map((spread) => {
              const isCurrent = activeSpread === spread.index;
              return (
                <a
                  key={spread.id}
                  href={`#${spread.id}`}
                  aria-current={isCurrent ? 'page' : undefined}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNav(spread.index, spread.id);
                  }}
                  className={`flex min-h-[44px] items-center justify-between rounded-xl border px-3.5 py-2 font-display text-xs font-medium uppercase tracking-[0.12em] transition-colors ${
                    isCurrent
                      ? 'border-[#E62429]/60 bg-[#151515]/95 text-white'
                      : 'border-transparent text-[#D4D4D4] hover:border-[#242424] hover:bg-[#151515]/90 hover:text-white'
                  }`}
                >
                  <span>{spread.title}</span>
                  <span className="font-mono text-[11px] text-[#E62429] tabular-nums">{spread.folio}</span>
                </a>
              );
            })}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                triggerResumeDownload();
              }}
              className="wave-btn-primary mt-2 flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-[#E62429] px-4 py-2.5 font-display text-xs font-semibold uppercase tracking-[0.12em] text-white"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>Download Resume (PDF)</span>
            </button>
          </div>
        </nav>
      )}
    </header>
  );
}
