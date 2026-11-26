import React from 'react';

interface NavbarProps {
  onQuickGenerate: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onQuickGenerate }) => {
  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-black/75 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-8 px-4 py-3.5 sm:px-6">
        {/* Zone 1: Single-line Brand Wordmark with App Photo */}
        <a
          href="#top"
          className="font-display flex items-center gap-2.5 text-xl font-bold tracking-wider text-white whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 rounded-md"
        >
          <span className="h-9 w-9 overflow-hidden rounded-lg border border-cyan-400/60 bg-black shadow-[0_0_14px_rgba(0,229,255,0.45)] shrink-0">
            <img
              src="/assets/aistudio/IMG_20261126_131005_4866d957.jpg"
              alt="SENSI PRO app icon"
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover object-center scale-110"
            />
          </span>
          <span className="rgb-gradient-text">SENSI PRO</span>
        </a>

        {/* Zone 2: Concise single-line navigation links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-zinc-300"
        >
          <a
            href="#device-setup"
            className="hover:text-white transition-colors whitespace-nowrap shrink-0"
          >
            Device Setup
          </a>
          <a
            href="#sensitivity-settings"
            className="hover:text-white transition-colors whitespace-nowrap shrink-0"
          >
            Sensitivity
          </a>
          <a
            href="#hud-layout"
            className="hover:text-white transition-colors whitespace-nowrap shrink-0"
          >
            HUD Layout
          </a>
          <a
            href="#saved-profiles"
            className="hover:text-white transition-colors whitespace-nowrap shrink-0"
          >
            Saved Profiles
          </a>
        </nav>

        {/* Zone 3: Single primary action button */}
        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onQuickGenerate}
            className="rgb-button-glow min-h-[40px] rounded-lg px-4 py-2 text-xs sm:text-sm font-semibold text-white whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300 cursor-pointer"
          >
            Generate Settings
          </button>
        </div>
      </div>
    </header>
  );
};
