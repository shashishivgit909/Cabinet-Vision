import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { ABOUT_HOME_COPY, SITE_INFO } from '../data/siteData';
import {
  COLLECTION_ITEMS,
  COLLECTION_PARTNERS_LIST,
  HOME_SLIDER_ITEMS,
} from '../data/collectionsData';
import { PartnerWall } from '../components/PartnerWall';
import { LightboxModal, type LightboxImageItem } from '../components/LightboxModal';
import { ShowroomImageSlider } from '../components/ShowroomImageSlider';
import { DesignCard } from '../components/DesignCard';

const HOME_GRID_LIMIT = 9;

export function HomePage() {
  const [selectedBrandSlug, setSelectedBrandSlug] = useState<string>('all');
  const [lightboxState, setLightboxState] = useState<{
    items: LightboxImageItem[];
    index: number;
  } | null>(null);

  const selectedPartner = useMemo(
    () => COLLECTION_PARTNERS_LIST.find((p) => p.slug === selectedBrandSlug),
    [selectedBrandSlug]
  );

  const matchingCollectionItems = useMemo(() => {
    if (selectedBrandSlug === 'all') {
      return COLLECTION_ITEMS;
    }
    return COLLECTION_ITEMS.filter((item) => item.brandSlug === selectedBrandSlug);
  }, [selectedBrandSlug]);

  const curatedPreviewItems = useMemo(
    () => matchingCollectionItems.slice(0, HOME_GRID_LIMIT),
    [matchingCollectionItems]
  );

  return (
    <>
      {/* 1. Full-Width Automatic + Manual Image Slider (exact cabinetvisions.com top section beneath masthead) */}
      <ShowroomImageSlider
        items={HOME_SLIDER_ITEMS}
        onZoom={(index) => setLightboxState({ items: HOME_SLIDER_ITEMS, index })}
        pausedByModal={lightboxState !== null}
      />

      {/* Hairline Divider */}
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <div className="h-px w-full bg-[#DDD9CE]/50" />
      </div>

      {/* 2. Curated Collections Visual Showcase (from uploaded folder, uncluttered & image-first) */}
      <section aria-labelledby="featured-collections-heading" className="bg-[#4C4847] py-12 sm:py-18">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <h2
              id="featured-collections-heading"
              className="font-serif text-3xl font-light text-white sm:text-4xl lg:text-5xl"
            >
              Featured Collections
            </h2>

            <Link
              to={selectedPartner ? `/collections/${selectedPartner.slug}` : '/gallery'}
              className="inline-flex items-center gap-2 self-start border border-[#DDD9CE]/75 bg-[#3E3A39] px-4 py-2.5 text-[11px] font-medium tracking-[0.16em] text-[#DDD9CE] uppercase transition-colors hover:border-[#DDD9CE] hover:bg-[#DDD9CE] hover:text-[#3E3A39] md:self-auto"
            >
              <span>
                {selectedPartner
                  ? `View All ${matchingCollectionItems.length} ${selectedPartner.name}`
                  : `Explore All ${COLLECTION_ITEMS.length} Designs`}
              </span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>

          {/* Clean Responsive Brand Filter Tabs (horizontally scrollable on small phones, wraps cleanly on tablet/desktop) */}
          <div
            className="mt-6 flex gap-2 overflow-x-auto border-b border-[#706C69]/55 pb-5 sm:mt-8 sm:flex-wrap sm:overflow-visible"
            role="tablist"
            aria-label="Filter featured collections by partner"
          >
            <button
              type="button"
              role="tab"
              aria-selected={selectedBrandSlug === 'all'}
              onClick={() => setSelectedBrandSlug('all')}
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
                  onClick={() => setSelectedBrandSlug(partner.slug)}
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

          {/* Image-First Grid (100% unobstructed photos, opens Design Detail showcase, save heart below) */}
          <div className="mt-8 grid grid-cols-1 gap-5 sm:mt-10 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3 lg:gap-7">
            {curatedPreviewItems.map((item) => (
              <DesignCard key={item.id} item={item} />
            ))}
          </div>
        </div>
      </section>

      {/* Hairline Divider */}
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <div className="h-px w-full bg-[#DDD9CE]/50" />
      </div>

      {/* 3. About Us (matching cabinetvisions.com clean editorial section) */}
      <section aria-labelledby="about-us-heading" className="bg-[#4C4847] py-14 sm:py-20">
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6">
            <h2
              id="about-us-heading"
              className="font-serif text-3xl font-light text-white sm:text-4xl lg:text-5xl"
            >
              {ABOUT_HOME_COPY.heading}
            </h2>
            <div className="mt-3.5 h-[1.5px] w-16 bg-[#BFB79C]" />

            <div className="mt-6 space-y-4 text-sm leading-relaxed text-[#DDD9CE] sm:text-base">
              {ABOUT_HOME_COPY.paragraphs.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-3.5">
              <Link
                to="/about-the-team"
                className="inline-flex items-center gap-2 border border-[#DDD9CE] bg-[#DDD9CE] px-6 py-3 text-xs font-semibold tracking-[0.18em] text-[#3E3A39] uppercase transition-colors hover:bg-[#4C4847] hover:text-[#DDD9CE]"
              >
                <span>About the Team</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 border border-[#DDD9CE]/70 bg-[#3E3A39] px-5 py-3 text-xs font-medium tracking-[0.16em] text-[#DDD9CE] uppercase transition-colors hover:bg-[#DDD9CE] hover:text-[#3E3A39]"
              >
                <span>Visit Our Showroom</span>
              </Link>
            </div>
          </div>

          {/* Unobstructed Editorial Imagery */}
          <div className="lg:col-span-6">
            <div className="grid grid-cols-12 gap-3.5 sm:gap-4">
              <div className="col-span-8 overflow-hidden border border-[#706C69]/70 bg-[#3E3A39]">
                <img
                  src="/assets/gallery/hacker-eiche-elegant.jpg"
                  alt="Hacker Eiche Elegant fluted oak kitchen cabinetry"
                  loading="lazy"
                  className="aspect-[4/5] w-full object-cover"
                />
              </div>
              <div className="col-span-4 flex flex-col justify-between gap-3.5 sm:gap-4">
                <div className="overflow-hidden border border-[#706C69]/70 bg-[#3E3A39]">
                  <img
                    src="/assets/gallery/timberline-vanity.png"
                    alt="Timberline bath vanity in showroom"
                    loading="lazy"
                    className="aspect-square w-full object-cover"
                  />
                </div>
                <div className="flex flex-1 flex-col justify-center border border-[#706C69]/75 bg-[#3E3A39] p-3.5 text-[#DDD9CE] sm:p-5">
                  <img
                    src={SITE_INFO.logos.monogram}
                    alt="Cabinet Visions CV monogram"
                    className="logo-brand-header h-9 w-9 object-contain sm:h-11 sm:w-11"
                  />
                  <p className="mt-2.5 font-serif text-sm leading-snug text-white sm:mt-3 sm:text-base">
                    Inside Apex Marble · Tile Mile
                  </p>
                  <p className="mt-1 text-[10px] text-[#B9B5AC] sm:text-[11px]">
                    1730 Junction Ave #40
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Hairline Divider (matching #comp-mgtzvts2 before Our Vendor-Partners on cabinetvisions.com) */}
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <div className="h-px w-full bg-[#DDD9CE]/60" />
      </div>

      {/* 4. Our Vendor-Partners (Logo-Only Clickable Wall matching cabinetvisions.com) */}
      <PartnerWall />

      <LightboxModal
        items={lightboxState?.items ?? []}
        activeIndex={lightboxState?.index ?? null}
        onClose={() => setLightboxState(null)}
        onSelect={(index) =>
          setLightboxState((prev) => (prev ? { ...prev, index } : null))
        }
      />
    </>
  );
}
