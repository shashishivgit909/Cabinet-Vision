import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface AutoScrollFilterStripProps {
  children: ReactNode;
  ariaLabel: string;
  /** Pixels per second for gentle automatic horizontal gliding */
  speedPxPerSec?: number;
  className?: string;
}

const TRACK_GAP_PX = 8; // matches gap-2

/**
 * Seamless automatic + manual horizontal filter strip:
 * - Continuously and smoothly glides filter buttons horizontally on BOTH desktop and mobile
 * - Immediately pauses on hover or keyboard focus so clicking any button is effortless
 * - Full manual control via Left/Right arrows, touch swipe, or trackpad/mouse wheel
 */
export function AutoScrollFilterStrip({
  children,
  ariaLabel,
  speedPxPerSec = 28,
  className = '',
}: AutoScrollFilterStripProps) {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const loopWidthRef = useRef<number>(0);
  const pauseUntilRef = useRef<number>(0);
  const isHoveringRef = useRef<boolean>(false);

  const [cloneCount, setCloneCount] = useState<number>(2);

  const pauseTemporarily = useCallback((ms = 3200) => {
    pauseUntilRef.current = performance.now() + ms;
  }, []);

  // Measure single track width and ensure enough seamless copies fill wide screens
  const measure = useCallback(() => {
    const scroller = scrollerRef.current;
    const track = trackRef.current;
    if (!scroller || !track) return;

    const singleW = track.offsetWidth;
    if (singleW <= 0) return;

    loopWidthRef.current = singleW + TRACK_GAP_PX;
    const neededCopies = Math.min(6, Math.max(2, Math.ceil((scroller.clientWidth * 2) / singleW) + 1));
    setCloneCount((prev) => (prev === neededCopies ? prev : neededCopies));
  }, []);

  useEffect(() => {
    measure();
    const scroller = scrollerRef.current;
    const track = trackRef.current;
    if (!scroller || !track) return;

    const ro = new ResizeObserver(measure);
    ro.observe(scroller);
    ro.observe(track);
    window.addEventListener('resize', measure);

    return () => {
      ro.disconnect();
      window.removeEventListener('resize', measure);
    };
  }, [measure, children]);

  // Continuous seamless auto-scroll loop
  useEffect(() => {
    const scroller = scrollerRef.current;
    if (!scroller) return;

    let rafId = 0;
    let lastTime = performance.now();
    let carry = 0;

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      const loopW = loopWidthRef.current;
      if (loopW > 20 && !isHoveringRef.current && now >= pauseUntilRef.current) {
        carry += speedPxPerSec * dt;
        if (carry >= 1) {
          const step = Math.trunc(carry);
          carry -= step;
          scroller.scrollLeft += step;
          if (scroller.scrollLeft >= loopW) {
            scroller.scrollLeft -= loopW;
          }
        }
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [speedPxPerSec]);

  const handleManualScroll = (direction: -1 | 1) => {
    const scroller = scrollerRef.current;
    const loopW = loopWidthRef.current;
    if (!scroller) return;

    pauseTemporarily(3600);
    const amount = 220;

    if (direction === -1 && loopW > 0 && scroller.scrollLeft < amount) {
      scroller.scrollLeft += loopW;
    } else if (direction === 1 && loopW > 0 && scroller.scrollLeft >= loopW) {
      scroller.scrollLeft -= loopW;
    }

    scroller.scrollBy({ left: direction * amount, behavior: 'smooth' });
  };

  return (
    <div className={`relative flex items-center gap-1.5 ${className}`}>
      <button
        type="button"
        onClick={() => handleManualScroll(-1)}
        aria-label={`Scroll ${ariaLabel} left`}
        className="inline-flex h-8 w-8 shrink-0 items-center justify-center border border-[#706C69] bg-[#3E3A39] text-[#DDD9CE] transition-colors hover:border-[#DDD9CE] hover:bg-[#DDD9CE] hover:text-[#3E3A39]"
      >
        <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
      </button>

      <div
        ref={scrollerRef}
        role="region"
        aria-label={ariaLabel}
        onMouseEnter={() => {
          isHoveringRef.current = true;
        }}
        onMouseLeave={() => {
          isHoveringRef.current = false;
        }}
        onFocus={() => {
          isHoveringRef.current = true;
        }}
        onBlur={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget)) {
            isHoveringRef.current = false;
          }
        }}
        onTouchStart={() => pauseTemporarily(4000)}
        onPointerDown={() => pauseTemporarily(3500)}
        onWheel={() => pauseTemporarily(3200)}
        className="no-scrollbar min-w-0 flex-1 overflow-x-auto"
      >
        <div className="inline-flex w-max items-center gap-2 py-0.5">
          {/* Primary track */}
          <div ref={trackRef} className="inline-flex shrink-0 items-center gap-2">
            {children}
          </div>

          {/* Seamless loop clones for continuous auto-movement on both desktop and mobile */}
          {Array.from({ length: Math.max(1, cloneCount - 1) }, (_, idx) => (
            <div
              key={idx}
              aria-hidden="true"
              className="inline-flex shrink-0 items-center gap-2"
            >
              {children}
            </div>
          ))}
        </div>
      </div>

      <button
        type="button"
        onClick={() => handleManualScroll(1)}
        aria-label={`Scroll ${ariaLabel} right`}
        className="inline-flex h-8 w-8 shrink-0 items-center justify-center border border-[#706C69] bg-[#3E3A39] text-[#DDD9CE] transition-colors hover:border-[#DDD9CE] hover:bg-[#DDD9CE] hover:text-[#3E3A39]"
      >
        <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
      </button>
    </div>
  );
}
