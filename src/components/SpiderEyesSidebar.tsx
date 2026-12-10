import { MAGAZINE_SPREADS } from '../data/magazineSpreads';
import { SpiderEyesMark } from './SpiderEyesMark';

interface SpiderEyesSidebarProps {
  activeSpread: number;
  onSelectSpread: (index: number, anchorId?: string) => void;
}

export function SpiderEyesSidebar({ activeSpread, onSelectSpread }: SpiderEyesSidebarProps) {
  return (
    <aside
      aria-label="Section eyes navigation"
      className="fixed top-1/2 right-2.5 z-30 hidden -translate-y-1/2 flex-col items-center gap-3 rounded-full border border-[#1E1E1E] bg-[#080808]/88 px-2 py-3.5 backdrop-blur-md xl:flex"
    >
      {MAGAZINE_SPREADS.map((spread) => {
        const isActive = activeSpread === spread.index;
        return (
          <button
            key={spread.id}
            type="button"
            onClick={() => onSelectSpread(spread.index, spread.id)}
            aria-label={`Jump to ${spread.title}`}
            aria-current={isActive ? 'location' : undefined}
            title={spread.title}
            className={`group flex h-7 w-7 items-center justify-center rounded-full transition-all duration-200 ${
              isActive
                ? 'scale-115 bg-[#161616] opacity-100 shadow-[0_0_12px_rgba(255,255,255,0.16)]'
                : 'opacity-45 hover:scale-110 hover:bg-[#121212] hover:opacity-95'
            }`}
          >
            <SpiderEyesMark
              variant="crest"
              idPrefix={`sidebar-eyes-${spread.id}`}
              className="h-3.5 w-6"
            />
          </button>
        );
      })}
    </aside>
  );
}
