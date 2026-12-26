import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { MapPin, Phone, Clock, Menu, X, ArrowUpRight } from 'lucide-react';
import { NAV_ITEMS, SITE_INFO } from '../data/siteData';
import { BrandLogo } from './BrandLogo';

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className="sticky top-0 z-40 w-full">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded focus:bg-[#9C7A54] focus:px-4 focus:py-2 focus:text-xs focus:font-medium focus:tracking-widest focus:text-white focus:uppercase"
      >
        Skip to Main Content
      </a>

      {/* Top Warm Limestone Showroom Utility Bar */}
      <div className="hidden border-b border-[#E5DEC9] bg-[#EFEAE0] text-[11px] tracking-wide text-[#5E574E] lg:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-2.5">
          <div className="flex items-center gap-6">
            <a
              href={SITE_INFO.mapsUrl}
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex items-center gap-1.5 transition-colors hover:text-[#826341]"
            >
              <MapPin className="h-3.5 w-3.5 text-[#9C7A54]" aria-hidden="true" />
              <span>{SITE_INFO.addressShort}</span>
            </a>
            <span className="text-[#C8BFA9]" aria-hidden="true">
              |
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5 text-[#9C7A54]" aria-hidden="true" />
              <span>{SITE_INFO.hoursShort}</span>
            </span>
          </div>

          <div className="flex items-center gap-6">
            <span className="text-[#7A7266]">{SITE_INFO.hoursNote}</span>
            <a
              href={SITE_INFO.phoneHref}
              className="inline-flex items-center gap-1.5 font-semibold text-[#3A352F] transition-colors hover:text-[#826341]"
            >
              <Phone className="h-3.5 w-3.5 text-[#9C7A54]" aria-hidden="true" />
              <span>{SITE_INFO.phoneDisplay}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Porcelain Ivory Navigation Bar */}
      <nav
        aria-label="Primary Navigation"
        className={`border-b transition-all duration-300 ${
          scrolled
            ? 'border-[#E6DFD2] bg-[#FCFBF8]/95 shadow-md shadow-[#5E5343]/6 backdrop-blur-md'
            : 'border-[#EAE4D8] bg-[#FCFBF8]'
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-3 sm:px-6">
          {/* Official Cabinet Visions Logo Lockup (original white on signature #4C4847 warm taupe) */}
          <Link
            to="/"
            className="group inline-flex focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#9C7A54]"
            aria-label="Cabinet Visions — Home"
          >
            <BrandLogo size="sm" />
          </Link>

          {/* Desktop Navigation Links */}
          <div className="hidden items-center gap-8 lg:flex">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `relative py-1 text-[12px] font-medium tracking-[0.16em] uppercase transition-colors ${
                    isActive ? 'text-[#826341]' : 'text-[#5C554C] hover:text-[#3A352F]'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <span>{item.label}</span>
                    <span
                      className={`absolute inset-x-0 -bottom-1 h-[1.5px] bg-[#9C7A54] transition-transform duration-300 ${
                        isActive ? 'scale-x-100' : 'scale-x-0'
                      }`}
                    />
                  </>
                )}
              </NavLink>
            ))}

            <Link
              to="/contact"
              className="inline-flex items-center gap-2 bg-[#9C7A54] px-5 py-2.5 text-[11px] font-medium tracking-[0.18em] text-white uppercase transition-all duration-200 hover:bg-[#826341]"
            >
              <span>Learn More</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>

          {/* Mobile Controls */}
          <div className="flex items-center gap-2.5 lg:hidden">
            <a
              href={SITE_INFO.phoneHref}
              aria-label={`Call ${SITE_INFO.phoneDisplay}`}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#DFD7C8] bg-[#F6F3EC] text-[#826341] transition-colors hover:border-[#9C7A54]"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
            </a>
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-menu"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#DFD7C8] bg-[#F6F3EC] text-[#3A352F] transition-colors hover:border-[#9C7A54]"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu Drawer */}
        {mobileOpen && (
          <div
            id="mobile-menu"
            className="border-t border-[#E6DFD2] bg-[#FCFBF8] px-6 pt-4 pb-7 lg:hidden"
          >
            <div className="flex flex-col divide-y divide-[#EFEAE0]">
              {NAV_ITEMS.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) =>
                    `py-3.5 text-sm font-medium tracking-[0.14em] uppercase transition-colors ${
                      isActive ? 'text-[#826341]' : 'text-[#5C554C] hover:text-[#3A352F]'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
              <NavLink
                to="/privacy-policy"
                className={({ isActive }) =>
                  `py-3.5 text-sm font-medium tracking-[0.14em] uppercase transition-colors ${
                    isActive ? 'text-[#826341]' : 'text-[#7A7266] hover:text-[#3A352F]'
                  }`
                }
              >
                Privacy Policy
              </NavLink>
            </div>

            <div className="mt-5 space-y-2.5 border-t border-[#EAE4D8] pt-5 text-xs text-[#6E675E]">
              <a
                href={SITE_INFO.mapsUrl}
                target="_blank"
                rel="noreferrer noopener"
                className="flex items-center gap-2 hover:text-[#826341]"
              >
                <MapPin className="h-3.5 w-3.5 shrink-0 text-[#9C7A54]" />
                <span>{SITE_INFO.addressFull}</span>
              </a>
              <p className="flex items-center gap-2">
                <Clock className="h-3.5 w-3.5 shrink-0 text-[#9C7A54]" />
                <span>{SITE_INFO.hoursShort}</span>
              </p>
              <Link
                to="/contact"
                className="mt-3 flex w-full items-center justify-center gap-2 bg-[#9C7A54] px-5 py-3 text-xs font-medium tracking-[0.18em] text-white uppercase hover:bg-[#826341]"
              >
                <span>Schedule Consultation</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
