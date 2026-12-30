import { useEffect, useMemo, useState } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight, ExternalLink } from 'lucide-react';
import {
  COLLECTION_PARTNERS_LIST,
  COLOR_SWATCHES,
  getCollectionItemsBySlug,
  getCollectionPartnerBySlug,
} from '../data/collectionsData';
import { DesignCard } from '../components/DesignCard';

export function PartnerCollectionPage() {
  const { partnerSlug } = useParams<{ partnerSlug: string }>();
  const partner = getCollectionPartnerBySlug(partnerSlug);

  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedColor, setSelectedColor] = useState<string>('All');

  useEffect(() => {
    setSelectedCategory('All');
    setSelectedColor('All');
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

  const displayedItems = useMemo(
    () =>
      partnerItems.filter((item) => {
        if (selectedCategory !== 'All' && categories.length > 0 && item.category !== selectedCategory) {
          return false;
        }
        if (selectedColor !== 'All' && item.color !== selectedColor) {
          return false;
        }
        return true;
      }),
    [partnerItems, selectedCategory, selectedColor, categories.length]
  );

  if (!partner) {
    return <Navigate to="/gallery" replace />;
  }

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
      <section className="bg-[#4C4847] pt-8 pb-8 sm:pt-12 sm:pb-10">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            <Link
              to="/gallery"
              className="inline-flex items-center gap-2 text-xs font-medium tracking-[0.16em] text-[#B9B5AC] uppercase transition-colors hover:text-white"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>All Collections</span>
            </Link>

            {/* Partner Switcher */}
            <div className="flex gap-1.5 overflow-x-auto pb-1 sm:flex-wrap sm:overflow-visible sm:pb-0">
              {COLLECTION_PARTNERS_LIST.map((p) => {
                const isCurrent = p.slug === partner.slug;
                return (
                  <Link
                    key={p.slug}
                    to={`/collections/${p.slug}`}
                    className={`shrink-0 px-3 py-1.5 text-[11px] font-medium tracking-[0.12em] uppercase transition-colors ${
                      isCurrent
                        ? 'border border-[#DDD9CE] bg-[#DDD9CE] font-semibold text-[#3E3A39]'
                        : 'border border-[#706C69] bg-[#3E3A39] text-[#DDD9CE] hover:border-[#DDD9CE] hover:text-white'
                    }`}
                  >
                    {p.name}
                  </Link>
                );
              })}
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <p className="text-[11px] font-semibold tracking-[0.24em] text-[#BFB79C] uppercase">
                {partner.subtitle}
              </p>
              <h1 className="mt-2 font-serif text-4xl font-light text-white sm:text-5xl">
                {partner.name}
              </h1>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#DDD9CE] sm:text-base">
                {partner.description}
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3.5">
                <a
                  href={partner.websiteUrl}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="inline-flex items-center gap-2 border border-[#DDD9CE] bg-[#DDD9CE] px-6 py-3 text-xs font-semibold tracking-[0.18em] text-[#3E3A39] uppercase transition-colors hover:bg-[#4C4847] hover:text-[#DDD9CE]"
                >
                  <span>Visit {partner.name} Website</span>
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 border border-[#DDD9CE]/75 bg-[#3E3A39] px-5 py-3 text-xs font-medium tracking-[0.16em] text-[#DDD9CE] uppercase transition-colors hover:bg-[#DDD9CE] hover:text-[#3E3A39]"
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
                  className="flex h-32 w-full max-w-xs items-center justify-center border border-[#706C69]/75 bg-[#433F3E] p-7 transition-colors hover:border-[#BFB79C]"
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
                      className={`max-h-14 max-w-[200px] object-contain ${logoFilterClass}`}
                    />
                  )}
                </a>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Hairline Divider */}
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <div className="h-px w-full bg-[#DDD9CE]/50" />
      </div>

      {/* Partner Collection Photo-First Grid */}
      <section className="bg-[#4C4847] py-10 sm:py-14">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-col gap-4 border-b border-[#706C69]/60 pb-5">
            <div className="flex flex-wrap items-center justify-between gap-4">
              {categories.length > 0 ? (
                <div className="flex gap-2 overflow-x-auto pb-1 sm:flex-wrap sm:overflow-visible sm:pb-0" role="tablist" aria-label={`Filter ${partner.name} designs`}>
                  {categories.map((category) => {
                    const isSelected = selectedCategory === category;
                    return (
                      <button
                        key={category}
                        type="button"
                        role="tab"
                        aria-selected={isSelected}
                        onClick={() => setSelectedCategory(category)}
                        className={`shrink-0 px-3.5 py-2 text-xs font-medium tracking-[0.14em] uppercase transition-colors ${
                          isSelected
                            ? 'border border-[#DDD9CE] bg-[#DDD9CE] font-semibold text-[#3E3A39]'
                            : 'border border-[#706C69] bg-[#3E3A39] text-[#DDD9CE] hover:border-[#DDD9CE] hover:text-white'
                        }`}
                      >
                        {category}
                      </button>
                    );
                  })}
                </div>
              ) : (
                <p className="text-xs font-semibold tracking-[0.2em] text-[#BFB79C] uppercase">
                  {partner.name} Collection
                </p>
              )}

              <p className="text-xs tracking-wide text-[#B9B5AC]">
                <span className="font-semibold text-white">{displayedItems.length}</span>{' '}
                {displayedItems.length === 1 ? 'design' : 'designs'}
              </p>
            </div>

            {/* Compact Color Swatch Filter when partner has multiple color families */}
            {availableSwatches.length > 0 && (
              <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:flex-wrap sm:overflow-visible sm:pb-0">
                {availableSwatches.map((swatch) => {
                  const isSelected = selectedColor === swatch.key;
                  return (
                    <button
                      key={swatch.key}
                      type="button"
                      onClick={() => setSelectedColor(swatch.key)}
                      aria-pressed={isSelected}
                      className={`inline-flex shrink-0 items-center gap-1.5 border px-2.5 py-1 text-[11px] transition-colors ${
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
              </div>
            )}
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 sm:mt-10 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3 lg:gap-7">
            {displayedItems.map((item) => (
              <DesignCard key={item.id} item={item} />
            ))}
          </div>

          {/* Partner Official Website CTA */}
          <div className="mt-14 flex flex-col items-start justify-between gap-6 border border-[#706C69]/70 bg-[#3E3A39] p-6 sm:flex-row sm:items-center sm:p-8">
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
              className="inline-flex shrink-0 items-center gap-2 border border-[#DDD9CE] bg-[#DDD9CE] px-7 py-3.5 text-xs font-semibold tracking-[0.18em] text-[#3E3A39] uppercase transition-colors hover:bg-[#4C4847] hover:text-[#DDD9CE]"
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
