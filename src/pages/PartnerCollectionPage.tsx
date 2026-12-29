import { useEffect, useMemo, useState } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight, Expand, ExternalLink } from 'lucide-react';
import {
  COLLECTION_PARTNERS,
  getPartnerCollectionItems,
  type ShowcaseItem,
} from '../data/siteData';
import { LightboxModal } from '../components/LightboxModal';

export function PartnerCollectionPage() {
  const { partnerSlug } = useParams<{ partnerSlug: string }>();
  const partner = COLLECTION_PARTNERS.find((p) => p.slug === partnerSlug);

  const [selectedCategory, setSelectedCategory] = useState<'All' | ShowcaseItem['category']>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  useEffect(() => {
    setSelectedCategory('All');
    setLightboxIndex(null);
  }, [partnerSlug]);

  const partnerItems = useMemo(
    () => (partner ? getPartnerCollectionItems(partner.name) : []),
    [partner]
  );

  const categories = useMemo(() => {
    const unique = Array.from(new Set(partnerItems.map((item) => item.category)));
    return unique.length > 1 ? (['All', ...unique] as const) : [];
  }, [partnerItems]);

  const displayedItems = useMemo(() => {
    if (selectedCategory === 'All' || categories.length === 0) return partnerItems;
    return partnerItems.filter((item) => item.category === selectedCategory);
  }, [partnerItems, selectedCategory, categories.length]);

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
      {/* Partner Collection Header */}
      <section className="border-b border-[#706C69]/55 bg-gradient-to-b from-[#3E3A39] to-[#4C4847] py-16 sm:py-22">
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <Link
              to="/gallery"
              className="inline-flex items-center gap-2 text-xs font-medium tracking-[0.16em] text-[#B9B5AC] uppercase transition-colors hover:text-white"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>All Collections</span>
            </Link>

            {/* Partner Collection Switcher */}
            <div className="flex flex-wrap items-center gap-2">
              {COLLECTION_PARTNERS.map((p) => {
                const isCurrent = p.slug === partner.slug;
                return (
                  <Link
                    key={p.slug}
                    to={`/collections/${p.slug}`}
                    onClick={() => {
                      setSelectedCategory('All');
                      setLightboxIndex(null);
                    }}
                    className={`px-3.5 py-1.5 text-[11px] font-medium tracking-[0.14em] uppercase transition-colors ${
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

          <div className="mt-10 grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <p className="text-[11px] font-semibold tracking-[0.24em] text-[#BFB79C] uppercase">
                Partner Collection · {partner.category}
              </p>
              <h1 className="mt-3 font-serif text-5xl font-light text-white sm:text-6xl">
                {partner.name}
              </h1>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#DDD9CE]">
                {partner.summary}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <a
                  href={partner.url}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="inline-flex items-center gap-2.5 border border-[#DDD9CE] bg-[#DDD9CE] px-7 py-3.5 text-xs font-semibold tracking-[0.18em] text-[#3E3A39] uppercase transition-colors hover:bg-[#4C4847] hover:text-[#DDD9CE]"
                >
                  <span>Visit {partner.name} Website</span>
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 border border-[#DDD9CE]/75 bg-[#3E3A39] px-6 py-3.5 text-xs font-medium tracking-[0.16em] text-[#DDD9CE] uppercase transition-colors hover:bg-[#DDD9CE] hover:text-[#3E3A39]"
                >
                  <span>Inquire at Showroom</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="flex items-center justify-start lg:col-span-4 lg:justify-end">
              <a
                href={partner.url}
                target="_blank"
                rel="noreferrer noopener"
                aria-label={`Visit ${partner.name} official website`}
                className="flex h-36 w-full max-w-xs items-center justify-center border border-[#706C69]/75 bg-[#4C4847] p-8 transition-colors hover:border-[#BFB79C]"
              >
                {isLightPlate ? (
                  <span className="inline-flex items-center justify-center rounded-sm bg-[#DDD9CE] px-4 py-2.5">
                    <img
                      src={partner.logo}
                      alt={`${partner.name} logo`}
                      className="max-h-14 max-w-[190px] object-contain"
                    />
                  </span>
                ) : (
                  <img
                    src={partner.logo}
                    alt={`${partner.name} logo`}
                    className={`max-h-16 max-w-[210px] object-contain ${logoFilterClass}`}
                  />
                )}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Partner Collection Showcase Grid */}
      <section className="bg-[#4C4847] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#706C69]/60 pb-6">
            {categories.length > 0 ? (
              <div className="flex flex-wrap gap-2" role="tablist" aria-label={`Filter ${partner.name} designs`}>
                {categories.map((category) => {
                  const isSelected = selectedCategory === category;
                  return (
                    <button
                      key={category}
                      type="button"
                      role="tab"
                      aria-selected={isSelected}
                      onClick={() => {
                        setSelectedCategory(category);
                        setLightboxIndex(null);
                      }}
                      className={`px-4 py-2 text-xs font-medium tracking-[0.14em] uppercase transition-colors ${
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
                Featured Showroom Collection
              </p>
            )}

            <p className="text-xs tracking-wide text-[#B9B5AC]">
              Showing <span className="font-semibold text-white">{displayedItems.length}</span>{' '}
              {displayedItems.length === 1 ? 'design' : 'designs'}
            </p>
          </div>

          <div
            className={`mt-10 grid grid-cols-1 gap-7 ${
              displayedItems.length === 1
                ? 'mx-auto max-w-3xl'
                : 'md:grid-cols-2 lg:grid-cols-3'
            }`}
          >
            {displayedItems.map((item, idx) => (
              <article
                key={item.id}
                className="group flex flex-col overflow-hidden border border-[#706C69]/65 bg-[#585452] transition-all duration-300 hover:-translate-y-1 hover:border-[#BFB79C] hover:shadow-xl hover:shadow-black/25"
              >
                <button
                  type="button"
                  onClick={() => setLightboxIndex(idx)}
                  aria-label={`Inspect ${item.title} in full screen`}
                  className="relative aspect-[16/11] w-full overflow-hidden bg-[#343130] text-left focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-[#DDD9CE]"
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <span className="absolute right-3.5 bottom-3.5 inline-flex items-center gap-1.5 border border-[#DDD9CE]/60 bg-[#3E3A39]/90 px-3 py-1.5 text-[10px] font-medium tracking-[0.16em] text-[#DDD9CE] uppercase opacity-0 backdrop-blur-sm transition-opacity duration-300 group-hover:opacity-100">
                    <Expand className="h-3 w-3 text-[#BFB79C]" aria-hidden="true" />
                    <span>Zoom</span>
                  </span>
                  {item.featuredInShowroom && (
                    <span className="absolute top-3.5 left-3.5 bg-[#DDD9CE] px-2.5 py-1 text-[10px] font-semibold tracking-[0.14em] text-[#3E3A39] uppercase">
                      In Showroom
                    </span>
                  )}
                </button>

                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <div className="flex items-center justify-between gap-2 text-[10px] font-semibold tracking-[0.18em] text-[#BFB79C] uppercase">
                      <span>{item.brand}</span>
                      <span className="text-[#DDD9CE]/75">{item.category}</span>
                    </div>
                    <h2 className="mt-2 font-serif text-2xl font-normal text-white">
                      {item.title}
                    </h2>
                    {item.subtitle && (
                      <p className="mt-1 text-xs font-medium text-[#BFB79C]">{item.subtitle}</p>
                    )}
                    <p className="mt-2.5 text-xs leading-relaxed text-[#DDD9CE]/90">
                      {item.description}
                    </p>
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-[#706C69]/55 pt-4">
                    <button
                      type="button"
                      onClick={() => setLightboxIndex(idx)}
                      className="text-[11px] font-semibold tracking-[0.16em] text-white uppercase transition-colors hover:text-[#BFB79C]"
                    >
                      Inspect Details
                    </button>
                    <Link
                      to="/contact"
                      className="inline-flex items-center gap-1 text-[11px] font-semibold tracking-[0.14em] text-[#DDD9CE] uppercase transition-colors hover:text-[#BFB79C]"
                    >
                      <span>Request Design</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* Partner Website Banner */}
          <div className="mt-14 flex flex-col items-start justify-between gap-6 border border-[#706C69]/70 bg-[#3E3A39] p-8 sm:flex-row sm:items-center sm:p-10">
            <div>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#BFB79C] uppercase">
                Official Manufacturer Catalog
              </p>
              <h2 className="mt-2 font-serif text-3xl font-light text-white">
                Explore More from {partner.name}
              </h2>
              <p className="mt-2 max-w-xl text-sm text-[#DDD9CE]">
                Visit the official {partner.name} website to browse full specifications, door styles, and finish libraries, then review physical samples in our San Jose showroom.
              </p>
            </div>
            <a
              href={partner.url}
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

      <LightboxModal
        items={displayedItems}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onSelect={setLightboxIndex}
      />
    </>
  );
}
