import { useCallback, useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutAndEducationSection } from './components/AboutAndEducationSection';
import { SkillsSection } from './components/SkillsSection';
import { ProjectsSection } from './components/ProjectsSection';
import { CertificationsAndResumeSection } from './components/CertificationsAndResumeSection';
import { ProfilesAndContactSection } from './components/ProfilesAndContactSection';
import { MagazineFooterRail } from './components/MagazineFooterRail';
import { SpiderBackdrop } from './components/SpiderBackdrop';
import { SpiderEyesSidebar } from './components/SpiderEyesSidebar';
import { HangingSpiderHero } from './components/HangingSpiderHero';
import { LoadingScreen } from './components/LoadingScreen';
import { MAGAZINE_SPREADS } from './data/magazineSpreads';
import { resolveActiveSectionIndex } from './utils/portfolioLogic';

export default function App() {
  const [showLoader, setShowLoader] = useState(true);
  const [activeSpread, setActiveSpread] = useState(0);
  const [showBackToTop, setShowBackToTop] = useState(false);

  const handleLoaderComplete = useCallback(() => {
    setShowLoader(false);
  }, []);

  const handleSelectSection = useCallback((index: number, anchorId?: string) => {
    const clampedIndex = Math.max(0, Math.min(MAGAZINE_SPREADS.length - 1, index));
    setActiveSpread(clampedIndex);

    const targetId = anchorId ?? MAGAZINE_SPREADS[clampedIndex]?.id;
    if (targetId === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    if (targetId) {
      const el = document.getElementById(targetId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  }, []);

  // Sync active navigation link & Back-to-Top button smoothly while scrolling
  useEffect(() => {
    let rafId = 0;
    const handleWindowScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        setShowBackToTop(window.scrollY > 420);

        const viewportAnchorY = window.innerHeight * 0.35;
        const rects = MAGAZINE_SPREADS.map((spread) => {
          const el = document.getElementById(spread.id);
          return {
            index: spread.index,
            top: el ? el.getBoundingClientRect().top : Number.POSITIVE_INFINITY,
          };
        });
        const nextIdx = resolveActiveSectionIndex(rects, viewportAnchorY);
        setActiveSpread((prev) => (prev !== nextIdx ? nextIdx : prev));
      });
    };

    window.addEventListener('scroll', handleWindowScroll, { passive: true });
    handleWindowScroll();
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', handleWindowScroll);
    };
  }, []);

  return (
    <div className="magazine-canvas min-h-screen text-white">
      {showLoader && <LoadingScreen onComplete={handleLoaderComplete} />}
      <div
        aria-hidden="true"
        className="magazine-grain pointer-events-none fixed inset-0 z-0 opacity-70"
      />
      <SpiderBackdrop />
      <SpiderEyesSidebar activeSpread={activeSpread} onSelectSpread={handleSelectSection} />

      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-xl focus:bg-[#E62429] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to main content
      </a>

      <div className="relative z-10 flex min-h-screen flex-col">
        <Navbar activeSpread={activeSpread} onSelectSpread={handleSelectSection} />

        <main id="main-content" className="flex flex-1 flex-col">
          <HeroSection onExploreWorks={() => handleSelectSection(3, 'projects')} />
          <AboutAndEducationSection />
          <SkillsSection />
          <ProjectsSection />
          <CertificationsAndResumeSection />
          <ProfilesAndContactSection />

          {/* Bottom Closing Showcase: Original Hanging Spider-Man & Full Web */}
          <section
            aria-label="Closing Visual Showcase"
            className="w-full border-b border-[#1C1C1C] bg-[#040404]/70"
          >
            <div className="mx-auto max-w-4xl px-6 py-12 sm:px-10 lg:px-12 xl:pr-16">
              <HangingSpiderHero />
            </div>
          </section>
        </main>

        {/* Floating Quick Back-to-Top button when scrolled down */}
        {showBackToTop && (
          <button
            type="button"
            onClick={() => handleSelectSection(0, 'home')}
            aria-label="Back to top"
            title="Back to top"
            className="wave-btn-primary fixed right-6 bottom-6 z-30 inline-flex h-11 items-center gap-1.5 rounded-full border border-[#333333] bg-[#0A0A0A]/92 px-4 font-display text-[11px] font-semibold uppercase tracking-wider text-white shadow-lg backdrop-blur-md hover:border-[#E62429] hover:bg-[#E62429] xl:right-14"
          >
            <ArrowUp className="h-3.5 w-3.5 text-[#E62429]" aria-hidden="true" />
            <span>Top</span>
          </button>
        )}

        <MagazineFooterRail onSelectSpread={handleSelectSection} />
      </div>
    </div>
  );
}
