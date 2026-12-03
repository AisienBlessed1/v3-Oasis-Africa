import { useState } from 'react';
import { Heart, Menu, X } from 'lucide-react';
import { OasisLogo } from './OasisLogo';

interface NavbarProps {
  onOpenDonate: () => void;
}

const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Programs', href: '#programs' },
  { label: 'Campaigns', href: '#campaigns' },
  { label: 'Roadmap', href: '#roadmap' },
  { label: 'Governance', href: '#governance' },
];

export function Navbar({ onOpenDonate }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNavClick = () => {
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#FCFDFC]/95 backdrop-blur-sm border-b border-[#D8E0DB]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-2 sm:gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#top"
          className="inline-flex items-center whitespace-nowrap shrink-0 focus-visible:rounded-md"
          aria-label="Oasis Africa home"
        >
          <OasisLogo variant="dark" />
        </a>

        {/* Zone 2: 5 concise single-line navigation links */}
        <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-[#36423B]" aria-label="Primary navigation">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="whitespace-nowrap shrink-0 py-1 hover:text-[#0B462D] border-b-2 border-transparent hover:border-[#C29124] transition-colors duration-150"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single Primary Action + Mobile Menu Trigger */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenDonate}
            className="inline-flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-2 text-xs sm:text-sm font-semibold text-[#06291A] bg-[#E2B340] hover:bg-[#d3a331] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Heart className="w-3.5 h-3.5 sm:w-4 sm:h-4" aria-hidden="true" />
            <span>Donate</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 sm:w-11 sm:h-11 rounded-lg border border-[#D8E0DB] text-[#0B462D] hover:bg-[#F4F7F5] transition-colors cursor-pointer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Responsive Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-[#D8E0DB] bg-[#FCFDFC] px-4 py-4">
          <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={handleNavClick}
                className="px-3 py-3 text-base font-medium text-[#141B17] hover:bg-[#F4F7F5] hover:text-[#0B462D] rounded-lg transition-colors"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={handleNavClick}
              className="px-3 py-3 text-base font-medium text-[#0B462D] hover:bg-[#F4F7F5] rounded-lg transition-colors"
            >
              Partner or Volunteer
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
