import { useEffect, useRef } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import type { ShowcaseItem } from '../data/siteData';

interface LightboxModalProps {
  items: ShowcaseItem[];
  activeIndex: number | null;
  onClose: () => void;
  onSelect: (index: number) => void;
}

export function LightboxModal({ items, activeIndex, onClose, onSelect }: LightboxModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (activeIndex !== null) {
      if (!dialog.open) {
        dialog.showModal();
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [activeIndex]);

  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        onSelect((activeIndex + 1) % items.length);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        onSelect((activeIndex - 1 + items.length) % items.length);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeIndex, items.length, onSelect]);

  const current = activeIndex !== null ? items[activeIndex] : null;

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      onClick={(e) => {
        if (e.target === dialogRef.current) onClose();
      }}
      aria-label={current ? `Gallery preview: ${current.title}` : 'Gallery preview'}
      className="cv-lightbox m-auto max-h-[94vh] w-[min(94vw,1120px)] overflow-visible bg-transparent p-0 text-[#DDD9CE] focus:outline-none"
    >
      {current && activeIndex !== null && (
        <div className="relative flex flex-col overflow-hidden border border-[#706C69] bg-[#4C4847] shadow-2xl shadow-black/50">
          {/* Top Bar */}
          <div className="flex items-center justify-between border-b border-[#706C69]/60 bg-[#3E3A39] px-5 py-3.5 sm:px-6">
            <div className="flex items-center gap-3">
              <span className="text-[11px] font-semibold tracking-[0.2em] text-[#BFB79C] uppercase">
                {current.brand}
              </span>
              <span className="text-[#706C69]" aria-hidden="true">
                /
              </span>
              <span className="text-xs text-[#B9B5AC]">
                {activeIndex + 1} / {items.length}
              </span>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close lightbox"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#706C69] bg-[#4C4847] text-[#DDD9CE] transition-colors hover:border-[#DDD9CE] hover:bg-[#DDD9CE] hover:text-[#3E3A39]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Image Stage */}
          <div className="relative flex items-center justify-center bg-[#343130]">
            <img
              src={current.image}
              alt={current.title}
              className="max-h-[68vh] w-full object-contain"
            />

            {items.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={() => onSelect((activeIndex - 1 + items.length) % items.length)}
                  aria-label="Previous image"
                  className="absolute left-3 inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#DDD9CE]/50 bg-[#3E3A39]/90 text-[#DDD9CE] shadow-md backdrop-blur-sm transition-all hover:border-[#DDD9CE] hover:bg-[#DDD9CE] hover:text-[#3E3A39] sm:left-5"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={() => onSelect((activeIndex + 1) % items.length)}
                  aria-label="Next image"
                  className="absolute right-3 inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#DDD9CE]/50 bg-[#3E3A39]/90 text-[#DDD9CE] shadow-md backdrop-blur-sm transition-all hover:border-[#DDD9CE] hover:bg-[#DDD9CE] hover:text-[#3E3A39] sm:right-5"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </>
            )}
          </div>

          {/* Caption Bar */}
          <div className="flex flex-col gap-1.5 border-t border-[#706C69]/60 bg-[#4C4847] px-6 py-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h3 className="font-serif text-2xl font-normal text-white">{current.title}</h3>
              <p className="mt-0.5 max-w-2xl text-xs leading-relaxed text-[#B9B5AC]">
                {current.description}
              </p>
            </div>
            {current.featuredInShowroom && (
              <span className="mt-2 inline-flex shrink-0 self-start border border-[#BFB79C]/60 bg-[#3E3A39] px-3 py-1 text-[10px] font-semibold tracking-[0.16em] text-[#DDD9CE] uppercase sm:mt-0 sm:self-center">
                See in our showroom
              </span>
            )}
          </div>
        </div>
      )}
    </dialog>
  );
}
