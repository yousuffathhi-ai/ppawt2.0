import {Menu, X} from 'lucide-react';
import {useState} from 'react';
import type {Language, PageId, SiteCopy} from '../data/translations';

interface NavbarProps {
  activePage: PageId;
  onNavigate: (page: PageId) => void;
  language: Language;
  onToggleLanguage: () => void;
  copy: SiteCopy;
}

const LOGO_URL = '/assets/aistudio/IMG-20261212-WA0164_1684ec59.jpg';

export function Navbar({
  activePage,
  onNavigate,
  language,
  onToggleLanguage,
  copy,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems: {id: PageId; label: string}[] = [
    {id: 'home', label: copy.navHome},
    {id: 'programs', label: copy.navPrograms},
    {id: 'history', label: copy.navHistory},
    {id: 'budget', label: copy.navBudget},
    {id: 'contact', label: copy.navContact},
  ];

  const handleNav = (page: PageId) => {
    onNavigate(page);
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 bg-[#1E3A2F] text-white border-b border-white/10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line brand mark */}
        <button
          type="button"
          onClick={() => handleNav('home')}
          className="flex items-center gap-2.5 text-left whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A3D9A5] rounded"
        >
          <img
            src={LOGO_URL}
            alt="PPAWT Crest"
            referrerPolicy="no-referrer"
            className="w-8 h-8 rounded-full object-cover bg-white p-0.5 shrink-0"
          />
          <span className="font-display text-xl font-semibold tracking-tight text-white whitespace-nowrap shrink-0">
            {copy.siteShort}
          </span>
        </button>

        {/* Zone 2: 5 concise single-line text links */}
        <nav aria-label="Main navigation" className="hidden md:flex items-center gap-6">
          {navItems.map((item) => {
            const isActive = activePage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNav(item.id)}
                className={`text-sm font-medium whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A3D9A5] ${
                  isActive
                    ? 'text-[#A3D9A5] border-[#A3D9A5]'
                    : 'text-white/90 border-transparent hover:text-[#A3D9A5] hover:border-[#A3D9A5]/50'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: 1 primary action (Language switcher) + mobile drawer trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onToggleLanguage}
            aria-label={language === 'en' ? 'Switch language to Tamil' : 'Switch language to English'}
            className="px-3.5 py-1.5 text-xs font-semibold rounded border border-[#A3D9A5]/60 bg-[#2E7D32] text-white hover:bg-[#256428] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A3D9A5]"
          >
            {copy.langToggleLabel}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded text-white hover:bg-white/10 transition-colors focus-visible:outline-2 focus-visible:outline-[#A3D9A5]"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="md:hidden bg-[#193127] border-t border-white/10 px-4 py-3 flex flex-col gap-1"
        >
          {navItems.map((item) => {
            const isActive = activePage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNav(item.id)}
                className={`w-full text-left px-3 py-2.5 rounded text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-[#2E7D32]/30 text-[#A3D9A5]'
                    : 'text-white/90 hover:bg-white/5 hover:text-white'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>
      )}
    </header>
  );
}
