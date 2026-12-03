import { PageRoute } from '../types';

interface FooterProps {
  onNavigate: (page: PageRoute) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="border-t-2 border-[#0B0B0F] bg-white py-12">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
        <div className="grid gap-8 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="font-display text-xl font-extrabold tracking-tight text-[#0B0B0F]">
              STAINLESS
            </div>
            <p className="mt-2 max-w-xs text-sm font-medium text-[#3F3F46]">
              Messy AI code to spotless production. Web, Android, DB &amp; Cloud.
            </p>
            <p className="mt-3 text-xs font-semibold text-[#52525B]">
              Upwork &amp; Fiverr proven engineers · Accepting projects
            </p>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-xs font-extrabold tracking-wider text-[#0B0B0F] uppercase">
              Pages
            </h3>
            <ul className="mt-3 space-y-2 text-sm font-semibold text-[#3F3F46]">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('home')}
                  className="hover:text-[#0B0B0F] hover:underline"
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('rescue')}
                  className="hover:text-[#0B0B0F] hover:underline"
                >
                  Rescue Lab
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('services')}
                  className="hover:text-[#0B0B0F] hover:underline"
                >
                  Services
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('portfolio')}
                  className="hover:text-[#0B0B0F] hover:underline"
                >
                  Work
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('about')}
                  className="hover:text-[#0B0B0F] hover:underline"
                >
                  About
                </button>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <h3 className="text-xs font-extrabold tracking-wider text-[#0B0B0F] uppercase">
              Start Today
            </h3>
            <div className="mt-3 flex flex-wrap gap-3">
              <button
                type="button"
                data-cursor="cta"
                onClick={() => onNavigate('order')}
                className="gumroad-btn-pink rounded-xl px-4 py-2 text-xs font-extrabold whitespace-nowrap shrink-0"
              >
                Open Order Portal
              </button>
              <a
                href="mailto:engineering@stainless.studio"
                className="gumroad-btn-white rounded-xl px-4 py-2 text-xs font-bold whitespace-nowrap shrink-0"
              >
                Email Us
              </a>
            </div>
            <p className="mt-3 font-mono text-xs text-[#52525B]">
              Next.js · React · Kotlin · PostgreSQL · Docker
            </p>
          </div>
        </div>

        <div className="mt-10 flex flex-col justify-between gap-3 border-t-2 border-[#0B0B0F] pt-5 text-xs font-semibold text-[#52525B] sm:flex-row">
          <p>© {new Date().getFullYear()} STAINLESS Studio</p>
          <p>100% Source Code Ownership</p>
        </div>
      </div>
    </footer>
  );
}
