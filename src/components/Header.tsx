import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import type { InquiryPrefill } from './InquiryForm';

interface HeaderProps {
  currentPath: string;
  onNavigate: (path: string, prefill?: InquiryPrefill) => void;
}

const NAV_ITEMS = [
  { label: 'Home', fullLabel: 'Home', path: '/' },
  { label: 'About', fullLabel: 'About Us', path: '/about' },
  { label: 'Products', fullLabel: 'Products', path: '/products' },
  { label: 'Manufacturing', fullLabel: 'Manufacturing', path: '/manufacturing' },
  { label: 'Custom Artwork', fullLabel: 'Custom Artwork', path: '/custom-artwork' },
  { label: 'OEM', fullLabel: 'OEM & Private Label', path: '/oem-private-label' },
  { label: 'Contact', fullLabel: 'Contact', path: '/contact' },
];

export function Header({ currentPath, onNavigate }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  const isActive = (path: string) => {
    if (path === '/') return currentPath === '/';
    return currentPath === path || currentPath.startsWith(`${path}/`);
  };

  const handleLinkClick = (path: string) => {
    setMenuOpen(false);
    onNavigate(path);
  };

  return (
    <header className="sticky top-0 z-40 bg-white border-b border-[#E5E0D5]">
      <div className="max-w-[1360px] mx-auto px-5 md:px-8 h-16 md:h-20 flex items-center justify-between gap-6 xl:gap-8">
        {/* Zone 1: Single-line brand wordmark */}
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('/');
          }}
          className="font-serif-display text-lg sm:text-xl xl:text-[26px] font-semibold tracking-tight text-[#1E2A5A] whitespace-nowrap shrink-0 hover:opacity-85 transition-opacity"
        >
          Authentic Singing Bowl Nepal
        </a>

        {/* Zone 2: Clean single-line navigation links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-4 xl:gap-7 text-[12.5px] xl:text-[13px] font-medium text-[#475066]"
        >
          {NAV_ITEMS.map((item) => {
            const active = isActive(item.path);
            return (
              <a
                key={item.path}
                href={item.path}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(item.path);
                }}
                className={`relative py-1 whitespace-nowrap shrink-0 transition-colors ${
                  active ? 'text-[#1E2A5A] font-semibold' : 'hover:text-[#1E2A5A]'
                }`}
              >
                {item.label}
                {active && (
                  <span
                    aria-hidden="true"
                    className="absolute left-0 right-0 -bottom-0.5 h-[1.5px] bg-[#C8102E]"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Single primary action & mobile menu */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleLinkClick('/contact')}
            className="hidden sm:inline-flex items-center justify-center px-4 xl:px-5 py-2.5 text-[12.5px] xl:text-[13px] font-medium text-white bg-[#1E2A5A] hover:bg-[#141D40] transition-colors rounded-sm whitespace-nowrap shrink-0 cursor-pointer"
          >
            Request Quote
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 text-[#1E2A5A] border border-[#E5E0D5] rounded-sm hover:bg-[#F8F6F0] transition-colors cursor-pointer"
          >
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {menuOpen && (
        <div className="lg:hidden bg-white border-t border-[#E5E0D5] px-5 py-6">
          <nav aria-label="Mobile Navigation" className="flex flex-col space-y-1">
            {NAV_ITEMS.map((item) => {
              const active = isActive(item.path);
              return (
                <a
                  key={item.path}
                  href={item.path}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(item.path);
                  }}
                  className={`py-3 px-1 text-base border-b border-[#F0ECE1] flex items-center justify-between transition-colors ${
                    active ? 'text-[#1E2A5A] font-semibold' : 'text-[#475066] hover:text-[#1E2A5A]'
                  }`}
                >
                  <span>{item.fullLabel}</span>
                  {active && (
                    <span aria-hidden="true" className="w-5 h-[1.5px] bg-[#C8102E]" />
                  )}
                </a>
              );
            })}
            <div className="pt-5">
              <button
                type="button"
                onClick={() => handleLinkClick('/contact')}
                className="w-full py-3.5 px-5 text-sm font-medium text-white bg-[#1E2A5A] hover:bg-[#141D40] transition-colors rounded-sm cursor-pointer"
              >
                Request Wholesale Quote
              </button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
