import { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight, Expand, Pause, Play, ArrowUpRight } from 'lucide-react';
import { getPartnerByBrand, type ShowcaseItem } from '../data/siteData';

interface ShowroomImageSliderProps {
  items: ShowcaseItem[];
  onZoom: (index: number) => void;
  pausedByModal?: boolean;
  autoPlayIntervalMs?: number;
}

export function ShowroomImageSlider({
  items,
  onZoom,
  pausedByModal = false,
  autoPlayIntervalMs = 4500,
}: ShowroomImageSliderProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [isHovered, setIsHovered] = useState(false);
  const [isFocusWithin, setIsFocusWithin] = useState(false);
  const touchStartX = useRef<number | null>(null);

  const total = items.length;

  const goPrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + total) % total);
  }, [total]);

  const goNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % total);
  }, [total]);

  useEffect(() => {
    if (!isAutoPlaying || isHovered || isFocusWithin || pausedByModal || total <= 1) {
      return;
    }

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      return;
    }

    const timer = window.setInterval(goNext, autoPlayIntervalMs);
    return () => window.clearInterval(timer);
  }, [isAutoPlaying, isHovered, isFocusWithin, pausedByModal, total, goNext, autoPlayIntervalMs]);

  const activeItem = items[activeIndex];
  const activePartner = activeItem ? getPartnerByBrand(activeItem.brand) : undefined;

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Vendor and showroom image slider"
      className="border-b border-[#706C69]/55 bg-[#4C4847] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-6">
        {/* Slider Viewport */}
        <div
          tabIndex={0}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          onFocus={() => setIsFocusWithin(true)}
          onBlur={(e) => {
            if (!e.currentTarget.contains(e.relatedTarget)) {
              setIsFocusWithin(false);
            }
          }}
          onKeyDown={(e) => {
            if (e.key === 'ArrowLeft') {
              e.preventDefault();
              goPrev();
            } else if (e.key === 'ArrowRight') {
              e.preventDefault();
              goNext();
            }
          }}
          onTouchStart={(e) => {
            touchStartX.current = e.touches[0]?.clientX ?? null;
          }}
          onTouchEnd={(e) => {
            if (touchStartX.current === null) return;
            const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
            const delta = endX - touchStartX.current;
            touchStartX.current = null;
            if (Math.abs(delta) > 45) {
              if (delta < 0) goNext();
              else goPrev();
            }
          }}
          className="group relative overflow-hidden border border-[#706C69]/75 bg-[#343130] shadow-2xl shadow-black/30 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#DDD9CE]"
        >
          {/* Horizontal Sliding Track */}
          <div
            className="flex transition-transform duration-700 ease-out"
            style={{ transform: `translateX(-${activeIndex * 100}%)` }}
          >
            {items.map((item, idx) => (
              <div
                key={item.id}
                role="group"
                aria-roledescription="slide"
                aria-label={`${idx + 1} of ${total}: ${item.title}`}
                className="relative aspect-[16/10] w-full shrink-0 sm:aspect-[16/9] lg:max-h-[600px]"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  loading={idx === 0 ? 'eager' : 'lazy'}
                  className="h-full w-full object-cover"
                />
                {/* Clickable center area to zoom */}
                <button
                  type="button"
                  onClick={() => onZoom(idx)}
                  aria-label={`Press to zoom ${item.title}`}
                  className="absolute inset-0 cursor-zoom-in focus:outline-none"
                />
              </div>
            ))}
          </div>

          {/* Top Bar: Counter + Auto-Play Toggle */}
          <div className="pointer-events-none absolute inset-x-0 top-0 flex items-center justify-between p-4 sm:p-5">
            <div className="pointer-events-auto border border-[#DDD9CE]/45 bg-[#3E3A39]/90 px-3.5 py-1.5 text-xs font-medium tracking-[0.16em] text-[#DDD9CE] backdrop-blur-sm">
              {activeIndex + 1} / {total}
            </div>

            <div className="pointer-events-auto flex items-center gap-2">
              <button
                type="button"
                onClick={() => setIsAutoPlaying((prev) => !prev)}
                aria-label={isAutoPlaying ? 'Pause automatic slideshow' : 'Play automatic slideshow'}
                className="inline-flex items-center gap-1.5 border border-[#DDD9CE]/50 bg-[#3E3A39]/90 px-3 py-1.5 text-[11px] font-medium tracking-[0.14em] text-[#DDD9CE] uppercase backdrop-blur-sm transition-colors hover:border-[#DDD9CE] hover:bg-[#DDD9CE] hover:text-[#3E3A39]"
              >
                {isAutoPlaying ? (
                  <>
                    <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                    <span className="hidden sm:inline">Auto</span>
                  </>
                ) : (
                  <>
                    <Play className="h-3.5 w-3.5" aria-hidden="true" />
                    <span className="hidden sm:inline">Paused</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => onZoom(activeIndex)}
                aria-label={`Zoom ${activeItem.title}`}
                className="inline-flex items-center gap-1.5 border border-[#DDD9CE]/50 bg-[#3E3A39]/90 px-3 py-1.5 text-[11px] font-medium tracking-[0.14em] text-[#DDD9CE] uppercase backdrop-blur-sm transition-colors hover:border-[#DDD9CE] hover:bg-[#DDD9CE] hover:text-[#3E3A39]"
              >
                <Expand className="h-3.5 w-3.5" aria-hidden="true" />
                <span className="hidden sm:inline">Zoom</span>
              </button>
            </div>
          </div>

          {/* Left / Right Manual Slide Arrows */}
          <button
            type="button"
            onClick={goPrev}
            aria-label="Previous slide"
            className="absolute top-1/2 left-3 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-[#DDD9CE]/60 bg-[#3E3A39]/88 text-[#DDD9CE] shadow-lg backdrop-blur-sm transition-all hover:border-[#DDD9CE] hover:bg-[#DDD9CE] hover:text-[#3E3A39] sm:left-5 sm:h-12 sm:w-12"
          >
            <ChevronLeft className="h-5 w-5" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={goNext}
            aria-label="Next slide"
            className="absolute top-1/2 right-3 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-[#DDD9CE]/60 bg-[#3E3A39]/88 text-[#DDD9CE] shadow-lg backdrop-blur-sm transition-all hover:border-[#DDD9CE] hover:bg-[#DDD9CE] hover:text-[#3E3A39] sm:right-5 sm:h-12 sm:w-12"
          >
            <ChevronRight className="h-5 w-5" aria-hidden="true" />
          </button>

          {/* Subtle Bottom Caption Overlay */}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#242120]/90 via-[#242120]/55 to-transparent px-5 pt-14 pb-5 sm:px-8 sm:pb-6">
            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
              <div>
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="text-[11px] font-semibold tracking-[0.2em] text-[#BFB79C] uppercase">
                    {activeItem.brand}
                  </span>
                  {activeItem.featuredInShowroom && (
                    <span className="border border-[#BFB79C]/60 bg-[#3E3A39]/85 px-2 py-0.5 text-[10px] font-semibold tracking-[0.12em] text-[#DDD9CE] uppercase">
                      See in our showroom
                    </span>
                  )}
                </div>
                <h2 className="mt-1 font-serif text-2xl font-light text-white sm:text-3xl">
                  {activeItem.title}
                </h2>
              </div>

              {activePartner && (
                <Link
                  to={`/collections/${activePartner.slug}`}
                  className="pointer-events-auto inline-flex shrink-0 items-center gap-1.5 self-start border border-[#DDD9CE]/70 bg-[#3E3A39]/85 px-4 py-2 text-[11px] font-medium tracking-[0.16em] text-[#DDD9CE] uppercase backdrop-blur-sm transition-colors hover:border-[#DDD9CE] hover:bg-[#DDD9CE] hover:text-[#3E3A39] sm:self-end"
                >
                  <span>View {activePartner.name} Collection</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              )}
            </div>
          </div>
        </div>

        {/* Bottom Manual Controls & Pagination Dots */}
        <div className="mt-5 flex flex-col items-center justify-between gap-3 sm:flex-row">
          <p className="text-xs tracking-wide text-[#B9B5AC]">
            Click image to zoom or use arrows &amp; dots to slide through vendor collections
          </p>

          <div className="flex items-center gap-2" role="tablist" aria-label="Select slide">
            {items.map((item, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-label={`Go to slide ${idx + 1}: ${item.title}`}
                  onClick={() => setActiveIndex(idx)}
                  className={`h-2 transition-all duration-300 ${
                    isActive
                      ? 'w-7 bg-[#DDD9CE]'
                      : 'w-2 bg-[#706C69] hover:bg-[#B9B5AC]'
                  }`}
                />
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

