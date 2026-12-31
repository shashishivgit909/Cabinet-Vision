import { useEffect, useMemo, useState } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight, ExternalLink, Heart, RotateCcw, Search, X } from 'lucide-react';
import {
  COLLECTION_PARTNERS_LIST,
  COLOR_SWATCHES,
  getCollectionItemsBySlug,
  getCollectionPartnerBySlug,
} from '../data/collectionsData';
import { useFavorites } from '../context/FavoritesContext';
import { DesignCard } from '../components/DesignCard';
import { AutoScrollFilterStrip } from '../components/AutoScrollFilterStrip';

export function PartnerCollectionPage() {
  const { partnerSlug } = useParams<{ partnerSlug: string }>();
  const partner = getCollectionPartnerBySlug(partnerSlug);
  const { savedIds } = useFavorites();

  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedColor, setSelectedColor] = useState<string>('All');
  const [selectedDoor, setSelectedDoor] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');

  useEffect(() => {
    setSelectedCategory('All');
    setSelectedColor('All');
    setSelectedDoor('All');
    setSearchQuery('');
  }, [partnerSlug]);

  const partnerItems = useMemo(
    () => (partner ? getCollectionItemsBySlug(partner.slug) : []),
    [partner]
  );

  const categories = useMemo(() => {
    const unique = Array.from(new Set(partnerItems.map((item) => item.category).filter(Boolean)));
    return unique.length > 1 ? ['All', ...unique] : [];
  }, [partnerItems]);

  const availableSwatches = useMemo(() => {
    const colorSet = new Set(partnerItems.map((item) => item.color).filter(Boolean));
    return colorSet.size > 1
      ? COLOR_SWATCHES.filter((s) => s.key === 'All' || colorSet.has(s.key))
      : [];
  }, [partnerItems]);

  const availableDoorStyles = useMemo(() => {
    const unique = Array.from(new Set(partnerItems.map((item) => item.doorStyle).filter(Boolean))).sort();
    return unique.length > 1 ? unique : [];
  }, [partnerItems]);

  const hasActiveFilters =
    selectedCategory !== 'All' ||
    selectedColor !== 'All' ||
    selectedDoor !== 'All' ||
    searchQuery.trim().length > 0;

  const displayedItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return partnerItems.filter((item) => {
      if (selectedCategory !== 'All' && categories.length > 0 && item.category !== selectedCategory) {
        return false;
      }
      if (selectedColor !== 'All' && item.color !== selectedColor) {
        return false;
      }
      if (selectedDoor !== 'All' && item.doorStyle !== selectedDoor) {
        return false;
      }
      if (
        q &&
        !item.title.toLowerCase().includes(q) &&
        !item.color.toLowerCase().includes(q) &&
        !item.doorStyle.toLowerCase().includes(q) &&
        !item.category.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });
  }, [partnerItems, selectedCategory, selectedColor, selectedDoor, searchQuery, categories.length]);

  if (!partner) {
    return <Navigate to="/gallery" replace />;
  }

  const resetFilters = () => {
    setSelectedCategory('All');
    setSelectedColor('All');
    setSelectedDoor('All');
    setSearchQuery('');
  };

  const isLightPlate = partner.logoType === 'light-plate';
  const logoFilterClass =
    partner.logoType === 'dark-original'
      ? 'partner-logo-invert'
      : partner.logoType === 'full-color'
        ? 'rounded-sm shadow-sm'
        : '';

  return (
    <>
      {/* Compact Architectural Partner Header */}
      <section className="bg-[#4C4847] pt-6 pb-8 sm:pt-10 sm:pb-10">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-col gap-3">
            <div className="flex items-center justify-between gap-3">
              <Link
                to="/gallery"
                className="inline-flex items-center gap-2 text-xs font-medium tracking-[0.16em] text-[#B9B5AC] uppercase transition-colors hover:text-white"
              >
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                <span>All Collections</span>
              </Link>

              <Link
                to="/favorites"
                className="inline-flex items-center gap-1.5 border border-[#706C69] bg-[#3E3A39] px-3 py-1.5 text-[11px] font-medium tracking-[0.12em] text-[#DDD9CE] uppercase transition-colors hover:border-[#DDD9CE] hover:text-white"
              >
                <Heart
                  className={`h-3.5 w-3.5 ${savedIds.length > 0 ? 'fill-[#BFB79C] text-[#BFB79C]' : ''}`}
                  aria-hidden="true"
                />
                <span>Saved ({savedIds.length})</span>
              </Link>
            </div>

            {/* Auto-Moving Partner Switcher Strip */}
            <AutoScrollFilterStrip ariaLabel="Partner collections">
              {COLLECTION_PARTNERS_LIST.map((p) => {
                const isCurrent = p.slug === partner.slug;
                return (
                  <Link
                    key={p.slug}
                    to={`/collections/${p.slug}`}
                    className={`shrink-0 px-3.5 py-2 text-[11px] font-medium tracking-[0.12em] uppercase transition-colors ${
                      isCurrent
                        ? 'border border-[#DDD9CE] bg-[#DDD9CE] font-semibold text-[#3E3A39]'
                        : 'border border-[#706C69] bg-[#3E3A39] text-[#DDD9CE] hover:border-[#DDD9CE] hover:text-white'
                    }`}
                  >
                    {p.name}
                  </Link>
                );
              })}
            </AutoScrollFilterStrip>
          </div>

          <div className="mt-7 grid grid-cols-1 items-center gap-6 lg:mt-8 lg:grid-cols-12 lg:gap-8">
            <div className="lg:col-span-8">
              <p className="text-[11px] font-semibold tracking-[0.24em] text-[#BFB79C] uppercase">
                {partner.subtitle}
              </p>
              <h1 className="mt-1.5 font-serif text-3xl font-light text-white sm:text-4xl lg:text-5xl">
                {partner.name}
              </h1>
              <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-[#DDD9CE] sm:text-base">
                {partner.description}
              </p>

              <div className="mt-5 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3.5">
                <a
                  href={partner.websiteUrl}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="inline-flex w-full items-center justify-center gap-2 border border-[#DDD9CE] bg-[#DDD9CE] px-6 py-3 text-xs font-semibold tracking-[0.16em] text-[#3E3A39] uppercase transition-colors hover:bg-[#4C4847] hover:text-[#DDD9CE] sm:w-auto"
                >
                  <span>Visit {partner.name} Website</span>
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
                <Link
                  to="/contact"
                  className="inline-flex w-full items-center justify-center gap-2 border border-[#DDD9CE]/75 bg-[#3E3A39] px-5 py-3 text-xs font-medium tracking-[0.16em] text-[#DDD9CE] uppercase transition-colors hover:bg-[#DDD9CE] hover:text-[#3E3A39] sm:w-auto"
                >
                  <span>Inquire at Showroom</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            {partner.logo && (
              <div className="flex items-center justify-start lg:col-span-4 lg:justify-end">
                <a
                  href={partner.websiteUrl}
                  target="_blank"
                  rel="noreferrer noopener"
                  aria-label={`Visit ${partner.name} official website`}
                  className="flex h-28 w-full max-w-xs items-center justify-center border border-[#706C69]/75 bg-[#433F3E] p-6 transition-colors hover:border-[#BFB79C] sm:h-32 sm:p-7"
                >
                  {isLightPlate ? (
                    <span className="inline-flex items-center justify-center rounded-sm bg-[#DDD9CE] px-4 py-2.5">
                      <img
                        src={partner.logo}
                        alt={`${partner.name} logo`}
                        className="max-h-12 max-w-[180px] object-contain"
                      />
                    </span>
                  ) : (
                    <img
                      src={partner.logo}
                      alt={`${partner.name} logo`}
                      className={`max-h-14 max-w-[190px] object-contain ${logoFilterClass}`}
                    />
                  )}
                </a>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Hairline Divider */}
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="h-px w-full bg-[#DDD9CE]/50" />
      </div>

      {/* Responsive Auto-Moving Filter Section + Unobstructed Photo Grid */}
      <section className="bg-[#4C4847] py-8 sm:py-14">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-col gap-3.5 border-b border-[#706C69]/60 pb-5">
            {/* Auto-Moving Category Filter Strip */}
            {categories.length > 0 && (
              <AutoScrollFilterStrip ariaLabel={`${partner.name} categories`}>
                {categories.map((category) => {
                  const isSelected = selectedCategory === category;
                  return (
                    <button
                      key={category}
                      type="button"
                      aria-pressed={isSelected}
                      onClick={() => setSelectedCategory(category)}
                      className={`shrink-0 px-3.5 py-2 text-[11px] font-medium tracking-[0.14em] uppercase transition-colors sm:text-xs ${
                        isSelected
                          ? 'border border-[#DDD9CE] bg-[#DDD9CE] font-semibold text-[#3E3A39]'
                          : 'border border-[#706C69] bg-[#3E3A39] text-[#DDD9CE] hover:border-[#DDD9CE] hover:text-white'
                      }`}
                    >
                      {category}
                    </button>
                  );
                })}
              </AutoScrollFilterStrip>
            )}

            {/* Auto-Moving Color Swatches + Door Style & Search */}
            <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
              {availableSwatches.length > 0 && (
                <AutoScrollFilterStrip
                  ariaLabel={`${partner.name} color palette`}
                  className="min-w-0 lg:flex-1"
                >
                  {availableSwatches.map((swatch) => {
                    const isSelected = selectedColor === swatch.key;
                    return (
                      <button
                        key={swatch.key}
                        type="button"
                        onClick={() => setSelectedColor(swatch.key)}
                        aria-pressed={isSelected}
                        className={`inline-flex shrink-0 items-center gap-1.5 border px-2.5 py-1.5 text-[11px] transition-colors ${
                          isSelected
                            ? 'border-[#DDD9CE] bg-[#DDD9CE] font-semibold text-[#3E3A39]'
                            : 'border-[#706C69]/75 bg-[#3E3A39] text-[#DDD9CE] hover:border-[#DDD9CE] hover:text-white'
                        }`}
                      >
                        <span
                          aria-hidden="true"
                          className="inline-block h-2.5 w-2.5 rounded-full border border-white/35"
                          style={{ background: swatch.hex }}
                        />
                        <span>{swatch.label}</span>
                      </button>
                    );
                  })}
                </AutoScrollFilterStrip>
              )}

              <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
                {availableDoorStyles.length > 0 && (
                  <>
                    <label htmlFor="partner-door-filter" className="sr-only">
                      Filter by door style
                    </label>
                    <select
                      id="partner-door-filter"
                      value={selectedDoor}
                      onChange={(e) => setSelectedDoor(e.target.value)}
                      className="w-full border border-[#706C69] bg-[#3E3A39] px-3 py-2 text-xs text-[#DDD9CE] focus:border-[#DDD9CE] focus:outline-none sm:w-auto"
                    >
                      <option value="All">All Door Styles</option>
                      {availableDoorStyles.map((style) => (
                        <option key={style} value={style}>
                          {style}
                        </option>
                      ))}
                    </select>
                  </>
                )}

                <div className="relative w-full sm:w-52">
                  <label htmlFor="partner-search" className="sr-only">
                    Search {partner.name} designs
                  </label>
                  <Search
                    className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-[#B9B5AC]"
                    aria-hidden="true"
                  />
                  <input
                    id="partner-search"
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder={`Search ${partner.name}...`}
                    className="w-full border border-[#706C69] bg-[#3E3A39] py-2 pr-8 pl-8 text-xs text-white placeholder:text-[#95918B] focus:border-[#DDD9CE] focus:outline-none"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery('')}
                      aria-label="Clear search"
                      className="absolute top-1/2 right-2.5 -translate-y-1/2 text-[#B9B5AC] hover:text-white"
                    >
                      <X className="h-3.5 w-3.5" />
                    </button>
                  )}
                </div>
              </div>
            </div>

            {/* Count & Reset Bar */}
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#B9B5AC]">
              <span>
                Showing <span className="font-semibold text-white">{displayedItems.length}</span>{' '}
                {displayedItems.length === 1 ? 'design' : 'designs'}
              </span>
              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={resetFilters}
                  className="inline-flex items-center gap-1 font-medium text-[#DDD9CE] underline underline-offset-4 hover:text-white"
                >
                  <RotateCcw className="h-3 w-3" aria-hidden="true" />
                  <span>Reset Filters</span>
                </button>
              )}
            </div>
          </div>

          {displayedItems.length === 0 ? (
            <div className="mt-10 border border-[#706C69]/65 bg-[#433F3E] p-10 text-center">
              <p className="font-serif text-2xl text-white">No matching designs found</p>
              <button
                type="button"
                onClick={resetFilters}
                className="mt-4 border border-[#DDD9CE] bg-[#DDD9CE] px-5 py-2.5 text-xs font-semibold tracking-[0.16em] text-[#3E3A39] uppercase transition-colors hover:bg-[#4C4847] hover:text-[#DDD9CE]"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="mt-8 grid grid-cols-1 gap-5 sm:mt-10 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3 lg:gap-7">
              {displayedItems.map((item) => (
                <DesignCard key={item.id} item={item} />
              ))}
            </div>
          )}

          {/* Partner Official Website CTA */}
          <div className="mt-12 flex flex-col items-start justify-between gap-5 border border-[#706C69]/70 bg-[#3E3A39] p-6 sm:mt-14 sm:flex-row sm:items-center sm:p-8">
            <div>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#BFB79C] uppercase">
                Official Manufacturer Website
              </p>
              <h2 className="mt-1.5 font-serif text-2xl font-light text-white sm:text-3xl">
                Explore More from {partner.name}
              </h2>
            </div>
            <a
              href={partner.websiteUrl}
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex w-full shrink-0 items-center justify-center gap-2 border border-[#DDD9CE] bg-[#DDD9CE] px-7 py-3.5 text-xs font-semibold tracking-[0.18em] text-[#3E3A39] uppercase transition-colors hover:bg-[#4C4847] hover:text-[#DDD9CE] sm:w-auto"
            >
              <span>Visit Website</span>
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
