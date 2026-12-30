import { useEffect, useRef } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';

export interface LightboxImageItem {
  id: string;
  title: string;
  brand: string;
  category?: string;
  image: string;
}

interface LightboxModalProps {
  items: LightboxImageItem[];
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
      className="cv-lightbox m-auto max-h-[94vh] w-[min(95vw,1200px)] overflow-visible bg-transparent p-0 text-[#DDD9CE] focus:outline-none"
    >
      {current && activeIndex !== null && (
        <div className="relative flex flex-col overflow-hidden border border-[#706C69] bg-[#3E3A39] shadow-2xl shadow-black/60">
          {/* Top Bar (strictly above image) */}
          <div className="flex items-center justify-between border-b border-[#706C69]/55 bg-[#3E3A39] px-5 py-3 sm:px-6">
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

            <div className="flex items-center gap-2">
              {items.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() => onSelect((activeIndex - 1 + items.length) % items.length)}
                    aria-label="Previous image"
                    className="inline-flex h-9 w-9 items-center justify-center border border-[#706C69] bg-[#4C4847] text-[#DDD9CE] transition-colors hover:border-[#DDD9CE] hover:bg-[#DDD9CE] hover:text-[#3E3A39]"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onSelect((activeIndex + 1) % items.length)}
                    aria-label="Next image"
                    className="inline-flex h-9 w-9 items-center justify-center border border-[#706C69] bg-[#4C4847] text-[#DDD9CE] transition-colors hover:border-[#DDD9CE] hover:bg-[#DDD9CE] hover:text-[#3E3A39]"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </>
              )}
              <button
                type="button"
                onClick={onClose}
                aria-label="Close lightbox"
                className="inline-flex h-9 w-9 items-center justify-center border border-[#706C69] bg-[#4C4847] text-[#DDD9CE] transition-colors hover:border-[#DDD9CE] hover:bg-[#DDD9CE] hover:text-[#3E3A39]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* 100% Unobstructed Image Stage */}
          <div className="flex items-center justify-center bg-[#2E2B2A] p-2 sm:p-4">
            <img
              src={current.image}
              alt={current.title}
              className="max-h-[74vh] w-full object-contain"
            />
          </div>

          {/* Clean Minimal Caption Bar (strictly below image) */}
          <div className="flex flex-col gap-1 border-t border-[#706C69]/55 bg-[#4C4847] px-6 py-3.5 sm:flex-row sm:items-center sm:justify-between">
            <h3 className="font-serif text-xl font-normal text-white sm:text-2xl">
              {current.title}
            </h3>
            {current.category && (
              <span className="text-[11px] font-medium tracking-[0.16em] text-[#B9B5AC] uppercase">
                {current.category}
              </span>
            )}
          </div>
        </div>
      )}
    </dialog>
  );
}
