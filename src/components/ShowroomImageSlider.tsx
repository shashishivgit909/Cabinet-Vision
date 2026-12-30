import { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight, Expand, Pause, Play, ArrowUpRight } from 'lucide-react';
import type { CollectionItem } from '../data/collectionsData';

interface ShowroomImageSliderProps {
  items: CollectionItem[];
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

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Cabinet Visions showroom image slider"
      className="bg-[#4C4847] pt-6 pb-12 sm:pt-8 sm:pb-16"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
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
          className="overflow-hidden border border-[#706C69]/75 bg-[#343130] shadow-2xl shadow-black/30 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#DDD9CE]"
        >
          {/* 100% Unobstructed Sliding Image Viewport (zero text/overlays on image) */}
          <div className="overflow-hidden bg-[#2E2B2A]">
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
                  className="relative aspect-[4/3] w-full shrink-0 sm:aspect-[16/10] lg:aspect-[16/9] lg:max-h-[620px]"
                >
                  <img
                    src={item.image}
                    alt={`${item.brand} — ${item.title}`}
                    loading={idx === 0 ? 'eager' : 'lazy'}
                    fetchPriority={idx === 0 ? 'high' : 'auto'}
                    onClick={() => onZoom(idx)}
                    className="h-full w-full cursor-zoom-in object-cover"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Clean Architectural Caption & Manual/Auto Controls Bar (strictly BELOW image) */}
          <div className="border-t border-[#706C69]/60 bg-[#3E3A39] px-4 py-4 sm:px-6">
            <div className="flex flex-col justify-between gap-3.5 md:flex-row md:items-center">
              {/* Slide Brand + Title */}
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <Link
                    to={`/collections/${activeItem.brandSlug}`}
                    className="text-[11px] font-semibold tracking-[0.2em] text-[#BFB79C] uppercase transition-colors hover:text-white"
                  >
                    {activeItem.brand}
                  </Link>
                  <span className="text-[#706C69]" aria-hidden="true">
                    ·
                  </span>
                  <span className="text-xs font-medium tracking-[0.14em] text-[#B9B5AC]">
                    {activeIndex + 1} / {total}
                  </span>
                </div>
                <Link
                  to={`/design/${activeItem.id}`}
                  className="mt-1 block truncate font-serif text-xl font-light text-white transition-colors hover:text-[#DDD9CE] sm:text-2xl lg:text-3xl"
                >
                  {activeItem.title}
                </Link>
              </div>

              {/* Manual Arrows + Auto/Pause + Zoom + Collection Link */}
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={goPrev}
                  aria-label="Previous slide"
                  className="inline-flex h-10 w-10 items-center justify-center border border-[#706C69] bg-[#4C4847] text-[#DDD9CE] transition-colors hover:border-[#DDD9CE] hover:bg-[#DDD9CE] hover:text-[#3E3A39]"
                >
                  <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={goNext}
                  aria-label="Next slide"
                  className="inline-flex h-10 w-10 items-center justify-center border border-[#706C69] bg-[#4C4847] text-[#DDD9CE] transition-colors hover:border-[#DDD9CE] hover:bg-[#DDD9CE] hover:text-[#3E3A39]"
                >
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => setIsAutoPlaying((prev) => !prev)}
                  aria-label={isAutoPlaying ? 'Pause automatic slider' : 'Resume automatic slider'}
                  className="inline-flex h-10 items-center gap-1.5 border border-[#706C69] bg-[#4C4847] px-3 text-[11px] font-medium tracking-[0.14em] text-[#DDD9CE] uppercase transition-colors hover:border-[#DDD9CE] hover:bg-[#DDD9CE] hover:text-[#3E3A39]"
                >
                  {isAutoPlaying ? (
                    <>
                      <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Auto</span>
                    </>
                  ) : (
                    <>
                      <Play className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Paused</span>
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => onZoom(activeIndex)}
                  aria-label={`Zoom ${activeItem.title}`}
                  className="inline-flex h-10 items-center gap-1.5 border border-[#706C69] bg-[#4C4847] px-3 text-[11px] font-medium tracking-[0.14em] text-[#DDD9CE] uppercase transition-colors hover:border-[#DDD9CE] hover:bg-[#DDD9CE] hover:text-[#3E3A39]"
                >
                  <Expand className="h-3.5 w-3.5" aria-hidden="true" />
                  <span className="hidden sm:inline">Zoom</span>
                </button>
                <Link
                  to={`/collections/${activeItem.brandSlug}`}
                  className="inline-flex h-10 items-center gap-1.5 border border-[#DDD9CE] bg-[#DDD9CE] px-3.5 text-[11px] font-semibold tracking-[0.14em] text-[#3E3A39] uppercase transition-colors hover:bg-[#4C4847] hover:text-[#DDD9CE]"
                >
                  <span>Collection</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>

            {/* Pagination Dots */}
            <div className="mt-3.5 flex flex-col items-start justify-between gap-2.5 border-t border-[#706C69]/40 pt-3 sm:flex-row sm:items-center">
              <p className="text-[11px] tracking-wide text-[#B9B5AC]">
                Click image to scroll through vendor images
              </p>
              <div className="flex flex-wrap items-center gap-1.5" role="tablist" aria-label="Select slide">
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
                      className={`h-1.5 transition-all duration-300 ${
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
        </div>
      </div>
    </section>
  );
}
