import { useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Heart, RotateCcw, Search, X } from 'lucide-react';
import {
  ALL_DOOR_STYLES,
  COLLECTION_ITEMS,
  COLLECTION_PARTNERS_LIST,
  COLOR_SWATCHES,
} from '../data/collectionsData';
import { useFavorites } from '../context/FavoritesContext';
import { DesignCard } from '../components/DesignCard';

const PAGE_SIZE = 15;

export function GalleryPage() {
  const { savedIds } = useFavorites();
  const [selectedBrandSlug, setSelectedBrandSlug] = useState<string>('all');
  const [selectedColor, setSelectedColor] = useState<string>('All');
  const [selectedDoor, setSelectedDoor] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [currentPage, setCurrentPage] = useState<number>(1);
  const gridTopRef = useRef<HTMLDivElement>(null);

  const hasActiveFilters =
    selectedBrandSlug !== 'all' ||
    selectedColor !== 'All' ||
    selectedDoor !== 'All' ||
    searchQuery.trim().length > 0;

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return COLLECTION_ITEMS.filter((item) => {
      if (selectedBrandSlug !== 'all' && item.brandSlug !== selectedBrandSlug) return false;
      if (selectedColor !== 'All' && item.color !== selectedColor) return false;
      if (selectedDoor !== 'All' && item.doorStyle !== selectedDoor) return false;
      if (
        q &&
        !item.title.toLowerCase().includes(q) &&
        !item.brand.toLowerCase().includes(q) &&
        !item.color.toLowerCase().includes(q) &&
        !item.doorStyle.toLowerCase().includes(q) &&
        !item.category.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });
  }, [selectedBrandSlug, selectedColor, selectedDoor, searchQuery]);

  const totalPages = Math.max(1, Math.ceil(filteredItems.length / PAGE_SIZE));
  const safePage = Math.min(currentPage, totalPages);

  const pageItems = useMemo(() => {
    const start = (safePage - 1) * PAGE_SIZE;
    return filteredItems.slice(start, start + PAGE_SIZE);
  }, [filteredItems, safePage]);

  const selectedPartner = useMemo(
    () => COLLECTION_PARTNERS_LIST.find((p) => p.slug === selectedBrandSlug),
    [selectedBrandSlug]
  );

  const resetAllFilters = () => {
    setSelectedBrandSlug('all');
    setSelectedColor('All');
    setSelectedDoor('All');
    setSearchQuery('');
    setCurrentPage(1);
  };

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    gridTopRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <>
      {/* Compact Header */}
      <section className="bg-[#4C4847] pt-8 pb-6 sm:pt-12 sm:pb-8">
        <div className="mx-auto flex max-w-6xl flex-col justify-between gap-4 px-4 sm:px-6 md:flex-row md:items-end">
          <div>
            <h1 className="font-serif text-3xl font-light text-white sm:text-4xl lg:text-5xl">
              Gallery
            </h1>
            <p className="mt-2 max-w-xl text-sm text-[#DDD9CE]">
              Discover innovative engineering and timeless design—visit our San Jose showroom to explore the collection.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 self-start md:self-auto">
            <Link
              to="/favorites"
              className="inline-flex items-center gap-2 border border-[#706C69] bg-[#3E3A39] px-4 py-2.5 text-[11px] font-medium tracking-[0.14em] text-[#DDD9CE] uppercase transition-colors hover:border-[#DDD9CE] hover:text-white"
            >
              <Heart
                className={`h-3.5 w-3.5 ${savedIds.length > 0 ? 'fill-[#BFB79C] text-[#BFB79C]' : ''}`}
                aria-hidden="true"
              />
              <span>Saved ({savedIds.length})</span>
            </Link>

            {selectedPartner && (
              <Link
                to={`/collections/${selectedPartner.slug}`}
                className="inline-flex items-center gap-2 border border-[#DDD9CE]/75 bg-[#3E3A39] px-4 py-2.5 text-[11px] font-medium tracking-[0.14em] text-[#DDD9CE] uppercase transition-colors hover:border-[#DDD9CE] hover:bg-[#DDD9CE] hover:text-[#3E3A39]"
              >
                <span>{selectedPartner.name} Page</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            )}
          </div>
        </div>
      </section>

      {/* Filters + Spacious Unobstructed Photo Grid */}
      <section ref={gridTopRef} className="bg-[#4C4847] pt-2 pb-16 sm:pb-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          {/* Row 1: Brand Tabs */}
          <div
            className="flex gap-2 overflow-x-auto pb-2 sm:flex-wrap sm:overflow-visible sm:pb-0"
            role="tablist"
            aria-label="Filter gallery by partner"
          >
            <button
              type="button"
              role="tab"
              aria-selected={selectedBrandSlug === 'all'}
              onClick={() => {
                setSelectedBrandSlug('all');
                setCurrentPage(1);
              }}
              className={`shrink-0 px-3.5 py-2 text-[11px] font-medium tracking-[0.14em] uppercase transition-colors sm:px-4 sm:text-xs ${
                selectedBrandSlug === 'all'
                  ? 'border border-[#DDD9CE] bg-[#DDD9CE] font-semibold text-[#3E3A39]'
                  : 'border border-[#706C69] bg-[#3E3A39] text-[#DDD9CE] hover:border-[#DDD9CE] hover:text-white'
              }`}
            >
              All
            </button>
            {COLLECTION_PARTNERS_LIST.map((partner) => {
              const isSelected = selectedBrandSlug === partner.slug;
              return (
                <button
                  key={partner.slug}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => {
                    setSelectedBrandSlug(partner.slug);
                    setCurrentPage(1);
                  }}
                  className={`shrink-0 px-3.5 py-2 text-[11px] font-medium tracking-[0.14em] uppercase transition-colors sm:px-4 sm:text-xs ${
                    isSelected
                      ? 'border border-[#DDD9CE] bg-[#DDD9CE] font-semibold text-[#3E3A39]'
                      : 'border border-[#706C69] bg-[#3E3A39] text-[#DDD9CE] hover:border-[#DDD9CE] hover:text-white'
                  }`}
                >
                  {partner.name}
                </button>
              );
            })}
          </div>

          {/* Row 2: Color Palette Swatches + Door Style + Search */}
          <div className="mt-4 flex flex-col gap-3.5 border-y border-[#706C69]/55 py-4 lg:flex-row lg:items-center lg:justify-between">
            {/* Color Swatches */}
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1 lg:flex-wrap lg:overflow-visible lg:pb-0">
              {COLOR_SWATCHES.map((swatch) => {
                const isSelected = selectedColor === swatch.key;
                return (
                  <button
                    key={swatch.key}
                    type="button"
                    onClick={() => {
                      setSelectedColor(swatch.key);
                      setCurrentPage(1);
                    }}
                    aria-pressed={isSelected}
                    className={`inline-flex shrink-0 items-center gap-1.5 border px-2.5 py-1.5 text-[11px] transition-colors ${
                      isSelected
                        ? 'border-[#DDD9CE] bg-[#DDD9CE] font-semibold text-[#3E3A39]'
                        : 'border-[#706C69]/75 bg-[#3E3A39] text-[#DDD9CE] hover:border-[#DDD9CE] hover:text-white'
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className="inline-block h-3 w-3 rounded-full border border-white/35"
                      style={{ background: swatch.hex }}
                    />
                    <span>{swatch.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Door Style + Search */}
            <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
              <label htmlFor="gallery-door-filter" className="sr-only">
                Filter by door style
              </label>
              <select
                id="gallery-door-filter"
                value={selectedDoor}
                onChange={(e) => {
                  setSelectedDoor(e.target.value);
                  setCurrentPage(1);
                }}
                className="border border-[#706C69] bg-[#3E3A39] px-3 py-2 text-xs text-[#DDD9CE] focus:border-[#DDD9CE] focus:outline-none"
              >
                <option value="All">All Door Styles</option>
                {ALL_DOOR_STYLES.map((style) => (
                  <option key={style} value={style}>
                    {style}
                  </option>
                ))}
              </select>

              <div className="relative w-full sm:w-56">
                <label htmlFor="gallery-search" className="sr-only">
                  Search designs
                </label>
                <Search
                  className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-[#B9B5AC]"
                  aria-hidden="true"
                />
                <input
                  id="gallery-search"
                  type="text"
                  value={searchQuery}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    setCurrentPage(1);
                  }}
                  placeholder="Search designs..."
                  className="w-full border border-[#706C69] bg-[#3E3A39] py-2 pr-8 pl-8 text-xs text-white placeholder:text-[#95918B] focus:border-[#DDD9CE] focus:outline-none"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => {
                      setSearchQuery('');
                      setCurrentPage(1);
                    }}
                    aria-label="Clear search"
                    className="absolute top-1/2 right-2.5 -translate-y-1/2 text-[#B9B5AC] hover:text-white"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Status & Reset */}
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-xs text-[#B9B5AC]">
            <div className="flex flex-wrap items-center gap-3">
              <span>
                Showing <span className="font-semibold text-white">{filteredItems.length}</span>{' '}
                {filteredItems.length === 1 ? 'design' : 'designs'}
              </span>
              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={resetAllFilters}
                  className="inline-flex items-center gap-1 font-medium text-[#DDD9CE] underline underline-offset-4 hover:text-white"
                >
                  <RotateCcw className="h-3 w-3" aria-hidden="true" />
                  <span>Reset Filters</span>
                </button>
              )}
            </div>
            {totalPages > 1 && (
              <span>
                Page <span className="font-semibold text-white">{safePage}</span> of {totalPages}
              </span>
            )}
          </div>

          {/* Results Grid */}
          {pageItems.length === 0 ? (
            <div className="mt-10 border border-[#706C69]/65 bg-[#433F3E] p-12 text-center">
              <p className="font-serif text-2xl text-white">No matching designs found</p>
              <button
                type="button"
                onClick={resetAllFilters}
                className="mt-5 border border-[#DDD9CE] bg-[#DDD9CE] px-5 py-2.5 text-xs font-semibold tracking-[0.16em] text-[#3E3A39] uppercase transition-colors hover:bg-[#4C4847] hover:text-[#DDD9CE]"
              >
                Reset All Filters
              </button>
            </div>
          ) : (
            <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3 lg:gap-7">
              {pageItems.map((item) => (
                <DesignCard key={item.id} item={item} />
              ))}
            </div>
          )}

          {/* Numbered Pagination Bar */}
          {totalPages > 1 && (
            <nav
              aria-label="Gallery pagination"
              className="mt-12 flex flex-wrap items-center justify-center gap-2"
            >
              <button
                type="button"
                disabled={safePage <= 1}
                onClick={() => handlePageChange(safePage - 1)}
                className="border border-[#706C69] bg-[#3E3A39] px-3.5 py-2 text-xs font-medium tracking-[0.12em] text-[#DDD9CE] uppercase transition-colors hover:border-[#DDD9CE] hover:text-white disabled:cursor-not-allowed disabled:opacity-40"
              >
                Prev
              </button>

              {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => {
                const isCurrent = page === safePage;
                return (
                  <button
                    key={page}
                    type="button"
                    onClick={() => handlePageChange(page)}
                    aria-current={isCurrent ? 'page' : undefined}
                    className={`h-9 min-w-9 border px-3 text-xs font-medium transition-colors ${
                      isCurrent
                        ? 'border-[#DDD9CE] bg-[#DDD9CE] font-semibold text-[#3E3A39]'
                        : 'border-[#706C69] bg-[#3E3A39] text-[#DDD9CE] hover:border-[#DDD9CE] hover:text-white'
                    }`}
                  >
                    {page}
                  </button>
                );
              })}

              <button
                type="button"
                disabled={safePage >= totalPages}
                onClick={() => handlePageChange(safePage + 1)}
                className="border border-[#706C69] bg-[#3E3A39] px-3.5 py-2 text-xs font-medium tracking-[0.12em] text-[#DDD9CE] uppercase transition-colors hover:border-[#DDD9CE] hover:text-white disabled:cursor-not-allowed disabled:opacity-40"
              >
                Next
              </button>
            </nav>
          )}
        </div>
      </section>
    </>
  );
}
