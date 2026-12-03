import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import { PageRoute } from '../types';

interface NavbarProps {
  currentPage: PageRoute;
  onNavigate: (page: PageRoute) => void;
}

const NAV_LINKS: { page: PageRoute; label: string }[] = [
  { page: 'home', label: 'Home' },
  { page: 'rescue', label: 'Rescue' },
  { page: 'services', label: 'Services' },
  { page: 'portfolio', label: 'Work' },
  { page: 'about', label: 'About' },
];

export function Navbar({ currentPage, onNavigate }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleSelect = (page: PageRoute) => {
    setMobileOpen(false);
    onNavigate(page);
  };

  return (
    <header className="sticky top-0 z-50 border-b-2 border-[#0B0B0F] bg-white">
      <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-8 px-4 py-3 sm:px-6">
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            handleSelect('home');
          }}
          className="font-display text-xl font-extrabold tracking-tight text-[#0B0B0F] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0B0B0F]"
        >
          STAINLESS
        </a>

        <nav
          aria-label="Primary Navigation"
          className="hidden items-center gap-7 md:flex"
        >
          {NAV_LINKS.map((item) => {
            const active = currentPage === item.page;
            return (
              <button
                key={item.page}
                type="button"
                onClick={() => handleSelect(item.page)}
                className={`relative py-1 text-sm font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 ${
                  active
                    ? 'text-[#0B0B0F]'
                    : 'text-[#52525B] hover:text-[#0B0B0F]'
                }`}
              >
                {item.label}
                {active ? (
                  <span
                    aria-hidden="true"
                    className="absolute right-0 -bottom-0.5 left-0 h-[3px] bg-[#FF90E8]"
                  />
                ) : null}
              </button>
            );
          })}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            data-cursor="cta"
            onClick={() => handleSelect('order')}
            className="gumroad-btn-pink rounded-xl px-4 py-2 text-xs font-extrabold tracking-tight whitespace-nowrap shrink-0 sm:text-sm"
          >
            Order Project
          </button>

          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="flex h-10 w-10 items-center justify-center rounded-xl border-2 border-[#0B0B0F] bg-[#F4F4F0] text-[#0B0B0F] md:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen ? (
        <nav
          aria-label="Mobile Navigation"
          className="border-t-2 border-[#0B0B0F] bg-white px-4 py-3 md:hidden"
        >
          <div className="flex flex-col gap-1.5">
            {NAV_LINKS.map((item) => {
              const active = currentPage === item.page;
              return (
                <button
                  key={item.page}
                  type="button"
                  onClick={() => handleSelect(item.page)}
                  className={`flex min-h-[44px] items-center justify-between rounded-xl border-2 px-3 text-left text-sm font-bold transition-colors ${
                    active
                      ? 'border-[#0B0B0F] bg-[#FFC900] text-[#0B0B0F]'
                      : 'border-transparent text-[#3F3F46] hover:bg-[#F4F4F0]'
                  }`}
                >
                  <span>{item.label}</span>
                  {active ? <span className="text-xs">Active</span> : null}
                </button>
              );
            })}
          </div>
        </nav>
      ) : null}
    </header>
  );
}
