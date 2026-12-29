import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { MapPin, Phone, Clock, Menu, X, ArrowUpRight, ChevronDown } from 'lucide-react';
import {
  COLLECTION_PARTNERS,
  getPartnerCollectionItems,
  SITE_INFO,
} from '../data/siteData';
import { BrandLogo } from './BrandLogo';

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileCollectionsOpen, setMobileCollectionsOpen] = useState(false);
  const [desktopCollectionsOpen, setDesktopCollectionsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const location = useLocation();

  const isCollectionsActive = location.pathname.startsWith('/collections');

  useEffect(() => {
    setMobileOpen(false);
    setDesktopCollectionsOpen(false);
    setMobileCollectionsOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onPointerDown = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDesktopCollectionsOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setDesktopCollectionsOpen(false);
      }
    };
    document.addEventListener('mousedown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  return (
    <header className="sticky top-0 z-40 w-full">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded focus:bg-[#DDD9CE] focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:tracking-widest focus:text-[#3E3A39] focus:uppercase"
      >
        Skip to Main Content
      </a>

      {/* Top Deep Architectural Taupe Utility Bar */}
      <div className="hidden border-b border-[#706C69]/50 bg-[#3E3A39] text-[11px] tracking-wide text-[#B9B5AC] lg:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-2.5">
          <div className="flex items-center gap-6">
            <a
              href={SITE_INFO.mapsUrl}
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex items-center gap-1.5 transition-colors hover:text-[#DDD9CE]"
            >
              <MapPin className="h-3.5 w-3.5 text-[#BFB79C]" aria-hidden="true" />
              <span>{SITE_INFO.addressShort}</span>
            </a>
            <span className="text-[#706C69]" aria-hidden="true">
              |
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5 text-[#BFB79C]" aria-hidden="true" />
              <span>{SITE_INFO.hoursShort}</span>
            </span>
          </div>

          <div className="flex items-center gap-6">
            <span className="text-[#95918B]">{SITE_INFO.hoursNote}</span>
            <a
              href={SITE_INFO.phoneHref}
              className="inline-flex items-center gap-1.5 font-semibold text-[#DDD9CE] transition-colors hover:text-white"
            >
              <Phone className="h-3.5 w-3.5 text-[#BFB79C]" aria-hidden="true" />
              <span>{SITE_INFO.phoneDisplay}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Signature #4C4847 Navigation Bar */}
      <nav
        aria-label="Primary Navigation"
        className={`border-b transition-all duration-300 ${
          scrolled
            ? 'border-[#706C69]/75 bg-[#4C4847]/95 shadow-lg shadow-black/25 backdrop-blur-md'
            : 'border-[#706C69]/55 bg-[#4C4847]'
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-3.5 sm:px-6">
          {/* Official Cabinet Visions Logo Lockup (pure white on signature #4C4847 warm taupe) */}
          <Link
            to="/"
            className="group inline-flex focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#DDD9CE]"
            aria-label="Cabinet Visions — Home"
          >
            <BrandLogo size="sm" />
          </Link>

          {/* Desktop Navigation Links */}
          <div className="hidden items-center gap-7 lg:flex">
            <NavLink
              to="/"
              end
              className={({ isActive }) =>
                `relative py-1 text-[12px] font-medium tracking-[0.16em] uppercase transition-colors ${
                  isActive ? 'text-white' : 'text-[#DDD9CE] hover:text-[#B9B5AC]'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <span>Home</span>
                  <span
                    className={`absolute inset-x-0 -bottom-1 h-[1.5px] bg-[#BFB79C] transition-transform duration-300 ${
                      isActive ? 'scale-x-100' : 'scale-x-0'
                    }`}
                  />
                </>
              )}
            </NavLink>

            <NavLink
              to="/about-the-team"
              className={({ isActive }) =>
                `relative py-1 text-[12px] font-medium tracking-[0.16em] uppercase transition-colors ${
                  isActive ? 'text-white' : 'text-[#DDD9CE] hover:text-[#B9B5AC]'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <span>About the Team</span>
                  <span
                    className={`absolute inset-x-0 -bottom-1 h-[1.5px] bg-[#BFB79C] transition-transform duration-300 ${
                      isActive ? 'scale-x-100' : 'scale-x-0'
                    }`}
                  />
                </>
              )}
            </NavLink>

            {/* Collections Dropdown (Partners whose collections are shown on this site) */}
            <div
              ref={dropdownRef}
              className="relative"
              onMouseEnter={() => setDesktopCollectionsOpen(true)}
              onMouseLeave={() => setDesktopCollectionsOpen(false)}
            >
              <button
                type="button"
                aria-expanded={desktopCollectionsOpen}
                aria-haspopup="menu"
                onClick={() => setDesktopCollectionsOpen((prev) => !prev)}
                className={`relative inline-flex items-center gap-1.5 py-1 text-[12px] font-medium tracking-[0.16em] uppercase transition-colors ${
                  isCollectionsActive ? 'text-white' : 'text-[#DDD9CE] hover:text-[#B9B5AC]'
                }`}
              >
                <span>Collections</span>
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform duration-200 ${
                    desktopCollectionsOpen ? 'rotate-180 text-[#BFB79C]' : ''
                  }`}
                  aria-hidden="true"
                />
                <span
                  className={`absolute inset-x-0 -bottom-1 h-[1.5px] bg-[#BFB79C] transition-transform duration-300 ${
                    isCollectionsActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </button>

              {desktopCollectionsOpen && (
                <div className="absolute top-full left-0 z-50 w-72 pt-3">
                  <div
                    role="menu"
                    aria-label="Partner collections"
                    className="border border-[#706C69]/80 bg-[#3E3A39] py-2 shadow-2xl shadow-black/40"
                  >
                    <p className="border-b border-[#706C69]/45 px-4 pt-1.5 pb-2 text-[10px] font-semibold tracking-[0.2em] text-[#BFB79C] uppercase">
                      Partner Collections
                    </p>
                    <div className="py-1">
                      {COLLECTION_PARTNERS.map((partner) => {
                        const count = getPartnerCollectionItems(partner.name).length;
                        return (
                          <NavLink
                            key={partner.slug}
                            to={`/collections/${partner.slug}`}
                            role="menuitem"
                            className={({ isActive }) =>
                              `flex items-center justify-between gap-3 px-4 py-2.5 text-left transition-colors ${
                                isActive
                                  ? 'bg-[#4C4847] text-white'
                                  : 'text-[#DDD9CE] hover:bg-[#4C4847] hover:text-white'
                              }`
                            }
                          >
                            <div>
                              <span className="block text-xs font-medium tracking-[0.12em] uppercase">
                                {partner.name}
                              </span>
                              <span className="mt-0.5 block text-[11px] text-[#B9B5AC]">
                                {partner.category}
                              </span>
                            </div>
                            <span className="shrink-0 text-[10px] font-medium tracking-wider text-[#BFB79C]">
                              {count} {count === 1 ? 'item' : 'items'}
                            </span>
                          </NavLink>
                        );
                      })}
                    </div>
                  </div>
                </div>
              )}
            </div>

            <NavLink
              to="/gallery"
              className={({ isActive }) =>
                `relative py-1 text-[12px] font-medium tracking-[0.16em] uppercase transition-colors ${
                  isActive ? 'text-white' : 'text-[#DDD9CE] hover:text-[#B9B5AC]'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <span>Gallery</span>
                  <span
                    className={`absolute inset-x-0 -bottom-1 h-[1.5px] bg-[#BFB79C] transition-transform duration-300 ${
                      isActive ? 'scale-x-100' : 'scale-x-0'
                    }`}
                  />
                </>
              )}
            </NavLink>

            <NavLink
              to="/blog"
              className={({ isActive }) =>
                `relative py-1 text-[12px] font-medium tracking-[0.16em] uppercase transition-colors ${
                  isActive ? 'text-white' : 'text-[#DDD9CE] hover:text-[#B9B5AC]'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <span>Blog</span>
                  <span
                    className={`absolute inset-x-0 -bottom-1 h-[1.5px] bg-[#BFB79C] transition-transform duration-300 ${
                      isActive ? 'scale-x-100' : 'scale-x-0'
                    }`}
                  />
                </>
              )}
            </NavLink>

            <NavLink
              to="/contact"
              className={({ isActive }) =>
                `relative py-1 text-[12px] font-medium tracking-[0.16em] uppercase transition-colors ${
                  isActive ? 'text-white' : 'text-[#DDD9CE] hover:text-[#B9B5AC]'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <span>Contact</span>
                  <span
                    className={`absolute inset-x-0 -bottom-1 h-[1.5px] bg-[#BFB79C] transition-transform duration-300 ${
                      isActive ? 'scale-x-100' : 'scale-x-0'
                    }`}
                  />
                </>
              )}
            </NavLink>

            <Link
              to="/contact"
              className="inline-flex items-center gap-2 border border-[#DDD9CE] bg-[#DDD9CE] px-5 py-2.5 text-[11px] font-semibold tracking-[0.18em] text-[#3E3A39] uppercase transition-all duration-200 hover:bg-[#4C4847] hover:text-[#DDD9CE]"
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
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#706C69] bg-[#3E3A39] text-[#DDD9CE] transition-colors hover:border-[#DDD9CE] hover:text-white"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
            </a>
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-menu"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#706C69] bg-[#3E3A39] text-[#DDD9CE] transition-colors hover:border-[#DDD9CE] hover:text-white"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu Drawer */}
        {mobileOpen && (
          <div
            id="mobile-menu"
            className="border-t border-[#706C69]/60 bg-[#3E3A39] px-6 pt-4 pb-7 lg:hidden"
          >
            <div className="flex flex-col divide-y divide-[#706C69]/40">
              <NavLink
                to="/"
                end
                className={({ isActive }) =>
                  `py-3.5 text-sm font-medium tracking-[0.14em] uppercase transition-colors ${
                    isActive ? 'text-white' : 'text-[#DDD9CE] hover:text-[#B9B5AC]'
                  }`
                }
              >
                Home
              </NavLink>

              <NavLink
                to="/about-the-team"
                className={({ isActive }) =>
                  `py-3.5 text-sm font-medium tracking-[0.14em] uppercase transition-colors ${
                    isActive ? 'text-white' : 'text-[#DDD9CE] hover:text-[#B9B5AC]'
                  }`
                }
              >
                About the Team
              </NavLink>

              {/* Mobile Collections Submenu */}
              <div className="py-2">
                <button
                  type="button"
                  onClick={() => setMobileCollectionsOpen((prev) => !prev)}
                  aria-expanded={mobileCollectionsOpen}
                  className={`flex w-full items-center justify-between py-1.5 text-sm font-medium tracking-[0.14em] uppercase transition-colors ${
                    isCollectionsActive ? 'text-white' : 'text-[#DDD9CE] hover:text-[#B9B5AC]'
                  }`}
                >
                  <span>Collections</span>
                  <ChevronDown
                    className={`h-4 w-4 transition-transform duration-200 ${
                      mobileCollectionsOpen ? 'rotate-180 text-[#BFB79C]' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>
                {mobileCollectionsOpen && (
                  <div className="mt-1 space-y-1 border-l border-[#706C69]/60 pl-4 pb-2">
                    {COLLECTION_PARTNERS.map((partner) => (
                      <NavLink
                        key={partner.slug}
                        to={`/collections/${partner.slug}`}
                        className={({ isActive }) =>
                          `block py-2 text-xs font-medium tracking-[0.12em] uppercase transition-colors ${
                            isActive ? 'text-white' : 'text-[#B9B5AC] hover:text-white'
                          }`
                        }
                      >
                        {partner.name}
                      </NavLink>
                    ))}
                  </div>
                )}
              </div>

              <NavLink
                to="/gallery"
                className={({ isActive }) =>
                  `py-3.5 text-sm font-medium tracking-[0.14em] uppercase transition-colors ${
                    isActive ? 'text-white' : 'text-[#DDD9CE] hover:text-[#B9B5AC]'
                  }`
                }
              >
                Gallery
              </NavLink>

              <NavLink
                to="/blog"
                className={({ isActive }) =>
                  `py-3.5 text-sm font-medium tracking-[0.14em] uppercase transition-colors ${
                    isActive ? 'text-white' : 'text-[#DDD9CE] hover:text-[#B9B5AC]'
                  }`
                }
              >
                Blog
              </NavLink>

              <NavLink
                to="/contact"
                className={({ isActive }) =>
                  `py-3.5 text-sm font-medium tracking-[0.14em] uppercase transition-colors ${
                    isActive ? 'text-white' : 'text-[#DDD9CE] hover:text-[#B9B5AC]'
                  }`
                }
              >
                Contact
              </NavLink>

              <NavLink
                to="/privacy-policy"
                className={({ isActive }) =>
                  `py-3.5 text-sm font-medium tracking-[0.14em] uppercase transition-colors ${
                    isActive ? 'text-white' : 'text-[#B9B5AC] hover:text-[#DDD9CE]'
                  }`
                }
              >
                Privacy Policy
              </NavLink>
            </div>

            <div className="mt-5 space-y-2.5 border-t border-[#706C69]/50 pt-5 text-xs text-[#B9B5AC]">
              <a
                href={SITE_INFO.mapsUrl}
                target="_blank"
                rel="noreferrer noopener"
                className="flex items-center gap-2 hover:text-[#DDD9CE]"
              >
                <MapPin className="h-3.5 w-3.5 shrink-0 text-[#BFB79C]" />
                <span>{SITE_INFO.addressFull}</span>
              </a>
              <p className="flex items-center gap-2">
                <Clock className="h-3.5 w-3.5 shrink-0 text-[#BFB79C]" />
                <span>{SITE_INFO.hoursShort}</span>
              </p>
              <Link
                to="/contact"
                className="mt-3 flex w-full items-center justify-center gap-2 border border-[#DDD9CE] bg-[#DDD9CE] px-5 py-3 text-xs font-semibold tracking-[0.18em] text-[#3E3A39] uppercase transition-colors hover:bg-[#4C4847] hover:text-[#DDD9CE]"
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
