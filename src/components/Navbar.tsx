import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { MapPin, Phone, Clock, Menu, X, ArrowUpRight, ChevronDown, Heart } from 'lucide-react';
import { SITE_INFO } from '../data/siteData';
import {
  COLLECTION_PARTNERS_LIST,
  getCollectionItemsBySlug,
} from '../data/collectionsData';
import { useFavorites } from '../context/FavoritesContext';
import { BrandLogo } from './BrandLogo';

/**
 * Sticky top navigation bar mirroring cabinetvisions.com's top nav row.
 * Paired with <SiteMasthead /> directly below so the monumental official logo
 * stays identical in size, proportion, and placement across EVERY page and viewport.
 */
export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileCollectionsOpen, setMobileCollectionsOpen] = useState(false);
  const [desktopCollectionsOpen, setDesktopCollectionsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const location = useLocation();
  const { savedIds } = useFavorites();

  const isCollectionsActive = location.pathname.startsWith('/collections');

  useEffect(() => {
    setMobileOpen(false);
    setDesktopCollectionsOpen(false);
    setMobileCollectionsOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 170);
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
    <div className="sticky top-0 z-40 w-full">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded focus:bg-[#DDD9CE] focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:tracking-widest focus:text-[#3E3A39] focus:uppercase"
      >
        Skip to Main Content
      </a>

      <nav
        aria-label="Primary Navigation"
        className={`border-b transition-all duration-300 ${
          scrolled
            ? 'border-[#706C69]/75 bg-[#4C4847]/95 shadow-lg shadow-black/25 backdrop-blur-md'
            : 'border-[#706C69]/35 bg-[#4C4847]'
        }`}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-2.5 sm:px-6 sm:py-3">
          {/* Exact-proportion compact brand lockup fades in ONLY after scrolling past the monumental masthead (avoids duplicate logos on mobile & desktop) */}
          <div className="flex min-w-0 items-center">
            <Link
              to="/"
              aria-label="Cabinet Visions — Home"
              className={`group inline-flex w-[150px] items-center transition-opacity duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#DDD9CE] sm:w-[178px] ${
                scrolled ? 'opacity-100' : 'pointer-events-none opacity-0'
              }`}
            >
              <BrandLogo size="compact" />
            </Link>
          </div>

          {/* Desktop Navigation Links (centered/editorial like cabinetvisions.com) */}
          <div className="hidden items-center gap-7 lg:flex">
            <NavLink
              to="/"
              end
              className={({ isActive }) =>
                `relative py-1 font-serif text-[15px] italic tracking-[0.04em] transition-colors ${
                  isActive ? 'font-semibold text-white' : 'text-[#DDD9CE] hover:text-[#B9B5AC]'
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
                `relative py-1 font-serif text-[15px] italic tracking-[0.04em] transition-colors ${
                  isActive ? 'font-semibold text-white' : 'text-[#DDD9CE] hover:text-[#B9B5AC]'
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

            {/* Collections Dropdown (All 7 partners whose collections are shown on this site) */}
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
                className={`relative inline-flex items-center gap-1.5 py-1 font-serif text-[15px] italic tracking-[0.04em] transition-colors ${
                  isCollectionsActive
                    ? 'font-semibold text-white'
                    : 'text-[#DDD9CE] hover:text-[#B9B5AC]'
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
                      {COLLECTION_PARTNERS_LIST.map((partner) => {
                        const count = getCollectionItemsBySlug(partner.slug).length;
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
                                {partner.subtitle}
                              </span>
                            </div>
                            <span className="shrink-0 text-[10px] font-medium tracking-wider text-[#BFB79C]">
                              {count}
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
                `relative py-1 font-serif text-[15px] italic tracking-[0.04em] transition-colors ${
                  isActive ? 'font-semibold text-white' : 'text-[#DDD9CE] hover:text-[#B9B5AC]'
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
                `relative py-1 font-serif text-[15px] italic tracking-[0.04em] transition-colors ${
                  isActive ? 'font-semibold text-white' : 'text-[#DDD9CE] hover:text-[#B9B5AC]'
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
                `relative py-1 font-serif text-[15px] italic tracking-[0.04em] transition-colors ${
                  isActive ? 'font-semibold text-white' : 'text-[#DDD9CE] hover:text-[#B9B5AC]'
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
          </div>

          {/* Right: Saved Favorites badge + quick CTA when scrolled on desktop */}
          <div className="hidden w-[178px] items-center justify-end gap-2 lg:flex">
            <Link
              to="/favorites"
              aria-label={`Saved favorites (${savedIds.length})`}
              className="inline-flex items-center gap-1.5 border border-[#706C69] bg-[#3E3A39] px-2.5 py-1.5 text-[11px] font-medium tracking-[0.12em] text-[#DDD9CE] uppercase transition-colors hover:border-[#DDD9CE] hover:text-white"
            >
              <Heart
                className={`h-3.5 w-3.5 ${savedIds.length > 0 ? 'fill-[#BFB79C] text-[#BFB79C]' : ''}`}
                aria-hidden="true"
              />
              <span>{savedIds.length}</span>
            </Link>

            <Link
              to="/contact"
              className={`inline-flex items-center gap-1.5 border border-[#DDD9CE] bg-[#DDD9CE] px-3.5 py-1.5 text-[11px] font-semibold tracking-[0.14em] text-[#3E3A39] uppercase transition-all duration-300 hover:bg-[#4C4847] hover:text-[#DDD9CE] ${
                scrolled ? 'opacity-100' : 'pointer-events-none opacity-0'
              }`}
            >
              <span>Learn More</span>
            </Link>
          </div>

          {/* Mobile Controls */}
          <div className="flex items-center gap-2 lg:hidden">
            <Link
              to="/favorites"
              aria-label={`Saved favorites (${savedIds.length})`}
              className="inline-flex h-9 items-center justify-center gap-1 rounded-full border border-[#706C69] bg-[#3E3A39] px-3 text-xs font-medium text-[#DDD9CE] transition-colors hover:border-[#DDD9CE] hover:text-white"
            >
              <Heart
                className={`h-3.5 w-3.5 ${savedIds.length > 0 ? 'fill-[#BFB79C] text-[#BFB79C]' : ''}`}
                aria-hidden="true"
              />
              <span>{savedIds.length}</span>
            </Link>
            <a
              href={SITE_INFO.phoneHref}
              aria-label={`Call ${SITE_INFO.phoneDisplay}`}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#706C69] bg-[#3E3A39] text-[#DDD9CE] transition-colors hover:border-[#DDD9CE] hover:text-white"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
            </a>
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-menu"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#706C69] bg-[#3E3A39] text-[#DDD9CE] transition-colors hover:border-[#DDD9CE] hover:text-white"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu Drawer */}
        {mobileOpen && (
          <div
            id="mobile-menu"
            className="max-h-[calc(100dvh-56px)] overflow-y-auto border-t border-[#706C69]/60 bg-[#3E3A39] px-5 pt-3 pb-7 lg:hidden"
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
                    {COLLECTION_PARTNERS_LIST.map((partner) => (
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
                <span>Learn More</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        )}
      </nav>
    </div>
  );
}

/**
 * Monumental Cabinet Visions Brand Masthead identical across EVERY page (Home & all subpages),
 * matching #SITE_HEADER on cabinetvisions.com:
 * - Exact aspect-locked pure-white CV monogram + "Cabinet Visions" + "THE PINNACLE OF DESIGN"
 * - Showroom Location, Phone, Business Hours & "Learn More" CTA row directly beneath
 * - Signature crisp 1px #DDD9CE horizontal hairline divider
 */
export function SiteMasthead() {
  return (
    <header className="w-full bg-[#4C4847]">
      <div className="mx-auto max-w-6xl px-4 pt-6 pb-5 sm:px-6 sm:pt-10 sm:pb-8 lg:pt-12 lg:pb-10">
        {/* Exact Monumental Brand Logo (identical position, proportion & color on every page and viewport) */}
        <div className="flex justify-center">
          <Link
            to="/"
            aria-label="Cabinet Visions — Home"
            className="group flex w-full justify-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#DDD9CE]"
          >
            <BrandLogo size="hero" />
          </Link>
        </div>

        {/* Showroom Contact, Location, Business Hours & Learn More CTA */}
        <div className="mt-6 grid grid-cols-1 items-center gap-4 border-t border-[#706C69]/45 pt-5 sm:mt-8 sm:grid-cols-2 sm:pt-6 lg:mt-10 lg:flex lg:flex-wrap lg:items-center lg:justify-between lg:gap-6">
          {/* Location & Connect */}
          <div className="flex flex-col gap-3 sm:col-span-2 sm:flex-row sm:flex-wrap sm:items-center sm:gap-6 lg:col-span-1">
            <a
              href={SITE_INFO.mapsUrl}
              target="_blank"
              rel="noreferrer noopener"
              className="group inline-flex items-center gap-2.5 text-sm text-[#DDD9CE] transition-colors hover:text-white"
            >
              <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#DDD9CE] text-[#4C4847] transition-colors group-hover:bg-white">
                <MapPin className="h-4 w-4" aria-hidden="true" />
              </span>
              <span className="min-w-0 leading-tight">
                <span className="block text-[10px] font-semibold tracking-[0.18em] text-[#BFB79C] uppercase">
                  Location
                </span>
                <span className="block truncate text-xs sm:text-sm">{SITE_INFO.addressShort}</span>
              </span>
            </a>

            <a
              href={SITE_INFO.phoneHref}
              className="group inline-flex items-center gap-2.5 text-sm text-[#DDD9CE] transition-colors hover:text-white"
            >
              <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#DDD9CE] text-[#4C4847] transition-colors group-hover:bg-white">
                <Phone className="h-4 w-4" aria-hidden="true" />
              </span>
              <span className="leading-tight">
                <span className="block text-[10px] font-semibold tracking-[0.18em] text-[#BFB79C] uppercase">
                  Connect
                </span>
                <span className="text-xs font-medium sm:text-sm">{SITE_INFO.phoneDisplay}</span>
              </span>
            </a>
          </div>

          {/* Business Hours */}
          <div className="flex items-start gap-2.5 text-xs text-[#DDD9CE] sm:col-span-1 lg:items-center">
            <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#BFB79C] lg:mt-0" aria-hidden="true" />
            <div className="leading-snug">
              <span className="font-semibold tracking-[0.14em] text-[#BFB79C] uppercase">
                Business Hours:{' '}
              </span>
              <span>{SITE_INFO.hoursShort}</span>
              <span className="block text-[11px] text-[#B9B5AC]">{SITE_INFO.hoursNote}</span>
            </div>
          </div>

          {/* Learn More Button */}
          <div className="sm:col-span-1 sm:justify-self-end lg:justify-self-auto">
            <Link
              to="/contact"
              className="inline-flex w-full items-center justify-center gap-2 border border-[#DDD9CE] bg-[#4C4847] px-6 py-2.5 text-xs font-medium tracking-[0.18em] text-[#DDD9CE] uppercase transition-colors hover:bg-[#DDD9CE] hover:text-[#4C4847] sm:w-auto"
            >
              <span>Learn More</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>

      {/* Signature 1px #DDD9CE Hairline Divider */}
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="h-px w-full bg-[#DDD9CE]/70" />
      </div>
    </header>
  );
}
