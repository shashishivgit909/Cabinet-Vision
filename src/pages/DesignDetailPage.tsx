import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Link, Navigate, useNavigate, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowUpRight,
  Check,
  ChevronLeft,
  ChevronRight,
  Copy,
  Expand,
  ExternalLink,
  Heart,
  Pause,
  Play,
} from 'lucide-react';
import {
  COLLECTION_ITEMS,
  getCollectionItemById,
  getCollectionPartnerBySlug,
  getColorHex,
  getCrossBrandHighlights,
  getSimilarAcrossBrands,
} from '../data/collectionsData';
import { useFavorites } from '../context/FavoritesContext';
import { DesignCard } from '../components/DesignCard';
import { LightboxModal } from '../components/LightboxModal';

async function copyToClipboard(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // Fallback below
  }
  try {
    const el = document.createElement('textarea');
    el.value = text;
    el.style.position = 'fixed';
    el.style.opacity = '0';
    document.body.appendChild(el);
    el.select();
    document.execCommand('copy');
    document.body.removeChild(el);
    return true;
  } catch {
    return false;
  }
}

export function DesignDetailPage() {
  const { designId } = useParams<{ designId: string }>();
  const navigate = useNavigate();
  const { isSaved, toggleFavorite } = useFavorites();

  const [isAutoPlaying, setIsAutoPlaying] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const activeThumbRef = useRef<HTMLButtonElement>(null);

  const currentIndex = useMemo(
    () => COLLECTION_ITEMS.findIndex((item) => item.id === designId),
    [designId]
  );

  const item = currentIndex >= 0 ? COLLECTION_ITEMS[currentIndex] : getCollectionItemById(designId);
  const partner = item ? getCollectionPartnerBySlug(item.brandSlug) : undefined;

  const goToOffset = useCallback(
    (delta: number) => {
      if (currentIndex < 0) return;
      const nextIndex = (currentIndex + delta + COLLECTION_ITEMS.length) % COLLECTION_ITEMS.length;
      navigate(`/design/${COLLECTION_ITEMS[nextIndex].id}`, { replace: false });
    },
    [currentIndex, navigate]
  );

  // Reset copied feedback when switching designs
  useEffect(() => {
    setCopied(false);
    setLightboxOpen(false);
  }, [designId]);

  // Keep active filmstrip thumbnail scrolled into view
  useEffect(() => {
    activeThumbRef.current?.scrollIntoView({
      behavior: 'smooth',
      inline: 'center',
      block: 'nearest',
    });
  }, [designId]);

  // Keyboard arrow navigation
  useEffect(() => {
    if (lightboxOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.tagName === 'SELECT')) {
        return;
      }
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        goToOffset(-1);
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        goToOffset(1);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [goToOffset, lightboxOpen]);

  // Optional auto-slideshow mode
  useEffect(() => {
    if (!isAutoPlaying || lightboxOpen) return;
    const timer = window.setInterval(() => goToOffset(1), 4200);
    return () => window.clearInterval(timer);
  }, [isAutoPlaying, lightboxOpen, goToOffset]);

  const similarDesigns = useMemo(
    () => (item ? getSimilarAcrossBrands(item, 6) : []),
    [item]
  );

  const crossBrandHighlights = useMemo(() => {
    if (!item) return [];
    const excludeIds = new Set<string>([item.id, ...similarDesigns.map((d) => d.id)]);
    return getCrossBrandHighlights(item, excludeIds);
  }, [item, similarDesigns]);

  // Filmstrip window: 15 thumbnails centered on current item (keeps DOM light & fast)
  const filmstripItems = useMemo(() => {
    if (currentIndex < 0) return [];
    const windowRadius = 7;
    const result: Array<{ item: (typeof COLLECTION_ITEMS)[number]; index: number }> = [];
    for (let offset = -windowRadius; offset <= windowRadius; offset++) {
      const idx = (currentIndex + offset + COLLECTION_ITEMS.length) % COLLECTION_ITEMS.length;
      result.push({ item: COLLECTION_ITEMS[idx], index: idx });
    }
    return result;
  }, [currentIndex]);

  if (!item) {
    return <Navigate to="/gallery" replace />;
  }

  const saved = isSaved(item.id);
  const referenceText = `${item.brand} — ${item.title}`;
  const swatchHex = getColorHex(item.color);

  const handleCopyReference = async () => {
    await copyToClipboard(referenceText);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2200);
  };

  const handleCopyAndInquire = async () => {
    await copyToClipboard(referenceText);
    navigate(`/contact?design=${encodeURIComponent(referenceText)}`);
  };

  return (
    <>
      {/* Top Breadcrumb & Counter Bar */}
      <section className="bg-[#4C4847] pt-6 pb-4 sm:pt-8">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 sm:px-6">
          <div className="flex flex-wrap items-center gap-3">
            <Link
              to="/gallery"
              className="inline-flex items-center gap-2 border border-[#706C69] bg-[#3E3A39] px-3.5 py-2 text-xs font-medium tracking-[0.14em] text-[#DDD9CE] uppercase transition-colors hover:border-[#DDD9CE] hover:text-white"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Gallery</span>
            </Link>
            <Link
              to={`/collections/${item.brandSlug}`}
              className="text-xs font-medium tracking-[0.14em] text-[#BFB79C] uppercase transition-colors hover:text-white"
            >
              {item.brand}
            </Link>
          </div>

          <span className="text-xs font-medium tracking-[0.14em] text-[#B9B5AC]">
            Design {currentIndex + 1} of {COLLECTION_ITEMS.length}
          </span>
        </div>
      </section>

      {/* Studio Showcase Stage (100% Unobstructed Photograph + Controls Strictly Below) */}
      <section className="bg-[#4C4847] pb-12 sm:pb-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="overflow-hidden border border-[#706C69]/75 bg-[#3E3A39] shadow-2xl shadow-black/30">
            {/* 100% Unobstructed Full-Resolution Photograph */}
            <div className="flex items-center justify-center bg-[#2E2B2A]">
              <img
                src={item.image}
                alt={referenceText}
                onClick={() => setLightboxOpen(true)}
                className="max-h-[70vh] w-full cursor-zoom-in object-contain sm:max-h-[640px]"
              />
            </div>

            {/* Slideshow & Action Controls Bar (strictly below image) */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#706C69]/55 bg-[#3E3A39] px-4 py-3.5 sm:px-6">
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => goToOffset(-1)}
                  aria-label="Previous design"
                  className="inline-flex h-10 items-center gap-1.5 border border-[#706C69] bg-[#4C4847] px-3 text-xs font-medium tracking-[0.12em] text-[#DDD9CE] uppercase transition-colors hover:border-[#DDD9CE] hover:bg-[#DDD9CE] hover:text-[#3E3A39]"
                >
                  <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                  <span className="hidden sm:inline">Previous</span>
                </button>
                <button
                  type="button"
                  onClick={() => goToOffset(1)}
                  aria-label="Next design"
                  className="inline-flex h-10 items-center gap-1.5 border border-[#706C69] bg-[#4C4847] px-3 text-xs font-medium tracking-[0.12em] text-[#DDD9CE] uppercase transition-colors hover:border-[#DDD9CE] hover:bg-[#DDD9CE] hover:text-[#3E3A39]"
                >
                  <span className="hidden sm:inline">Next</span>
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => setIsAutoPlaying((prev) => !prev)}
                  className={`inline-flex h-10 items-center gap-1.5 border px-3.5 text-xs font-medium tracking-[0.12em] uppercase transition-colors ${
                    isAutoPlaying
                      ? 'border-[#DDD9CE] bg-[#DDD9CE] font-semibold text-[#3E3A39]'
                      : 'border-[#706C69] bg-[#4C4847] text-[#DDD9CE] hover:border-[#DDD9CE] hover:text-white'
                  }`}
                >
                  {isAutoPlaying ? (
                    <>
                      <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Pause Slideshow</span>
                    </>
                  ) : (
                    <>
                      <Play className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Play Slideshow</span>
                    </>
                  )}
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => setLightboxOpen(true)}
                  className="inline-flex h-10 items-center gap-1.5 border border-[#706C69] bg-[#4C4847] px-3.5 text-xs font-medium tracking-[0.12em] text-[#DDD9CE] uppercase transition-colors hover:border-[#DDD9CE] hover:bg-[#DDD9CE] hover:text-[#3E3A39]"
                >
                  <Expand className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Zoom</span>
                </button>
                <button
                  type="button"
                  onClick={() => toggleFavorite(item.id)}
                  aria-pressed={saved}
                  className={`inline-flex h-10 items-center gap-1.5 border px-3.5 text-xs font-medium tracking-[0.12em] uppercase transition-colors ${
                    saved
                      ? 'border-[#DDD9CE] bg-[#DDD9CE] font-semibold text-[#3E3A39]'
                      : 'border-[#706C69] bg-[#4C4847] text-[#DDD9CE] hover:border-[#DDD9CE] hover:text-white'
                  }`}
                >
                  <Heart className={`h-3.5 w-3.5 ${saved ? 'fill-current' : ''}`} aria-hidden="true" />
                  <span>{saved ? 'Saved' : 'Save Favorite'}</span>
                </button>
              </div>
            </div>

            {/* Interactive Thumbnail Filmstrip */}
            <div
              aria-label="Design filmstrip"
              className="no-scrollbar flex gap-2 overflow-x-auto border-t border-[#706C69]/45 bg-[#343130] px-4 py-3 sm:px-6"
            >
              {filmstripItems.map(({ item: thumb }) => {
                const isCurrent = thumb.id === item.id;
                return (
                  <button
                    key={thumb.id}
                    ref={isCurrent ? activeThumbRef : undefined}
                    type="button"
                    onClick={() => navigate(`/design/${thumb.id}`)}
                    aria-label={`View ${thumb.brand} — ${thumb.title}`}
                    aria-current={isCurrent ? 'true' : undefined}
                    className={`h-14 w-20 shrink-0 overflow-hidden border-2 transition-all sm:h-16 sm:w-24 ${
                      isCurrent
                        ? 'border-[#DDD9CE] opacity-100 ring-1 ring-[#DDD9CE]'
                        : 'border-transparent opacity-55 hover:opacity-100'
                    }`}
                  >
                    <img
                      src={thumb.image}
                      alt={thumb.title}
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                  </button>
                );
              })}
            </div>

            {/* Concise Design Info, Reference Copy & Consultation Actions */}
            <div className="grid grid-cols-1 gap-6 border-t border-[#706C69]/55 bg-[#433F3E] p-5 sm:p-7 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-7">
                <Link
                  to={`/collections/${item.brandSlug}`}
                  className="text-[11px] font-semibold tracking-[0.22em] text-[#BFB79C] uppercase transition-colors hover:text-white"
                >
                  {item.brand}
                </Link>
                <h1 className="mt-1.5 font-serif text-3xl font-light text-white sm:text-4xl">
                  {item.title}
                </h1>

                <div className="mt-3.5 flex flex-wrap items-center gap-2 text-xs text-[#DDD9CE]">
                  {item.color && (
                    <span className="inline-flex items-center gap-1.5 border border-[#706C69]/75 bg-[#3E3A39] px-3 py-1">
                      <span
                        aria-hidden="true"
                        className="inline-block h-2.5 w-2.5 rounded-full border border-white/30"
                        style={{ background: swatchHex }}
                      />
                      <span>{item.color}</span>
                    </span>
                  )}
                  {item.doorStyle && (
                    <span className="border border-[#706C69]/75 bg-[#3E3A39] px-3 py-1">
                      {item.doorStyle}
                    </span>
                  )}
                  {item.category && (
                    <span className="border border-[#706C69]/75 bg-[#3E3A39] px-3 py-1">
                      {item.category}
                    </span>
                  )}
                </div>
              </div>

              <div className="flex flex-col gap-3 lg:col-span-5">
                {/* Tap-to-Copy Reference Pill */}
                <button
                  type="button"
                  onClick={handleCopyReference}
                  className="flex items-center justify-between gap-3 border border-[#706C69] bg-[#3E3A39] px-4 py-2.5 text-left transition-colors hover:border-[#DDD9CE]"
                >
                  <span className="min-w-0">
                    <span className="block text-[10px] font-semibold tracking-[0.16em] text-[#BFB79C] uppercase">
                      Design Reference (Tap to Copy)
                    </span>
                    <span className="mt-0.5 block truncate text-xs font-medium text-white">
                      {referenceText}
                    </span>
                  </span>
                  <span className="inline-flex shrink-0 items-center gap-1 text-[11px] font-semibold tracking-[0.12em] text-[#DDD9CE] uppercase">
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#BFB79C]" aria-hidden="true" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Copy</span>
                      </>
                    )}
                  </span>
                </button>

                {/* Primary & Partner Website CTAs */}
                <div className="flex flex-col gap-2.5 sm:flex-row">
                  <button
                    type="button"
                    onClick={handleCopyAndInquire}
                    className="inline-flex flex-1 items-center justify-center gap-2 border border-[#DDD9CE] bg-[#DDD9CE] px-5 py-3 text-xs font-semibold tracking-[0.16em] text-[#3E3A39] uppercase transition-colors hover:bg-[#4C4847] hover:text-[#DDD9CE]"
                  >
                    <span>Book Consultation</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </button>

                  {partner && (
                    <a
                      href={partner.websiteUrl}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="inline-flex items-center justify-center gap-2 border border-[#DDD9CE]/75 bg-[#3E3A39] px-4 py-3 text-xs font-medium tracking-[0.14em] text-[#DDD9CE] uppercase transition-colors hover:bg-[#DDD9CE] hover:text-[#3E3A39]"
                    >
                      <span>Partner Site</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 1: Similar Designs Across Different Brands */}
      {similarDesigns.length > 0 && (
        <>
          <div className="mx-auto max-w-6xl px-5 sm:px-6">
            <div className="h-px w-full bg-[#DDD9CE]/50" />
          </div>

          <section aria-labelledby="similar-brands-heading" className="bg-[#4C4847] py-12 sm:py-16">
            <div className="mx-auto max-w-6xl px-4 sm:px-6">
              <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
                <div>
                  <p className="text-[11px] font-semibold tracking-[0.22em] text-[#BFB79C] uppercase">
                    Cross-Brand Comparison
                  </p>
                  <h2
                    id="similar-brands-heading"
                    className="mt-1 font-serif text-3xl font-light text-white sm:text-4xl"
                  >
                    Similar Designs Across Brands
                  </h2>
                </div>
                <Link
                  to="/gallery"
                  className="text-xs font-medium tracking-[0.14em] text-[#DDD9CE] uppercase transition-colors hover:text-white"
                >
                  Full Gallery →
                </Link>
              </div>

              <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3 lg:gap-7">
                {similarDesigns.map((design) => (
                  <DesignCard key={design.id} item={design} />
                ))}
              </div>
            </div>
          </section>
        </>
      )}

      {/* Section 2: More Signature Brands to Explore */}
      {crossBrandHighlights.length > 0 && (
        <>
          <div className="mx-auto max-w-6xl px-5 sm:px-6">
            <div className="h-px w-full bg-[#DDD9CE]/50" />
          </div>

          <section aria-labelledby="other-brands-heading" className="bg-[#4C4847] py-12 sm:py-16">
            <div className="mx-auto max-w-6xl px-4 sm:px-6">
              <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
                <h2
                  id="other-brands-heading"
                  className="font-serif text-3xl font-light text-white sm:text-4xl"
                >
                  More Signature Brands to Explore
                </h2>
                <Link
                  to="/gallery"
                  className="text-xs font-medium tracking-[0.14em] text-[#DDD9CE] uppercase transition-colors hover:text-white"
                >
                  View All {COLLECTION_ITEMS.length} Designs →
                </Link>
              </div>

              <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3 lg:gap-7">
                {crossBrandHighlights.map((design) => (
                  <DesignCard key={design.id} item={design} />
                ))}
              </div>
            </div>
          </section>
        </>
      )}

      <LightboxModal
        items={COLLECTION_ITEMS}
        activeIndex={lightboxOpen ? currentIndex : null}
        onClose={() => setLightboxOpen(false)}
        onSelect={(idx) => {
          navigate(`/design/${COLLECTION_ITEMS[idx].id}`);
        }}
      />
    </>
  );
}

