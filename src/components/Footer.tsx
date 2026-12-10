import { NAV_LINKS, PROFILE } from '../data/portfolioData';

export function Footer() {
  return (
    <footer className="bg-[#050505] py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
        <div>
          <p className="font-display text-sm font-bold uppercase tracking-widest text-white">
            {PROFILE.name}
          </p>
          <p className="mt-1 text-xs text-[#777777]">
            {PROFILE.degree} · {PROFILE.university} · {PROFILE.location}
          </p>
        </div>

        <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-5 text-xs text-[#B8B8B8]">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="hover:text-[#E62429] transition-colors"
            >
              {link.label}
            </a>
          ))}
          <a href="#resume" className="hover:text-[#E62429] transition-colors">
            Resume
          </a>
        </nav>
      </div>

      <div className="mx-auto mt-8 max-w-6xl border-t border-[#242424] px-4 pt-6 sm:px-6 lg:px-8">
        <p className="text-xs text-[#777777]">
          © 2026 {PROFILE.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
