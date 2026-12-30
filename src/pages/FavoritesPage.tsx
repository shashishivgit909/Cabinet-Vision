import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Check, Copy, Heart, Trash2 } from 'lucide-react';
import { useFavorites } from '../context/FavoritesContext';
import { DesignCard } from '../components/DesignCard';

export function FavoritesPage() {
  const { savedItems, clearFavorites } = useFavorites();
  const [copied, setCopied] = useState(false);
  const navigate = useNavigate();

  const summaryList = savedItems.map((item) => `${item.brand} — ${item.title}`).join(', ');

  const handleCopyList = async () => {
    if (!summaryList) return;
    try {
      await navigator.clipboard.writeText(summaryList);
    } catch {
      // ignore
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2200);
  };

  const handleBookWithSaved = async () => {
    if (summaryList) {
      try {
        await navigator.clipboard.writeText(summaryList);
      } catch {
        // ignore
      }
      navigate(`/contact?design=${encodeURIComponent(summaryList)}`);
    } else {
      navigate('/contact');
    }
  };

  return (
    <>
      <section className="bg-[#4C4847] pt-8 pb-6 sm:pt-12 sm:pb-8">
        <div className="mx-auto flex max-w-6xl flex-col justify-between gap-4 px-4 sm:px-6 md:flex-row md:items-end">
          <div>
            <p className="text-[11px] font-semibold tracking-[0.22em] text-[#BFB79C] uppercase">
              Personal Project Selection
            </p>
            <h1 className="mt-1.5 font-serif text-3xl font-light text-white sm:text-4xl lg:text-5xl">
              Saved Favorites ({savedItems.length})
            </h1>
          </div>

          {savedItems.length > 0 && (
            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={handleBookWithSaved}
                className="inline-flex items-center gap-2 border border-[#DDD9CE] bg-[#DDD9CE] px-5 py-2.5 text-xs font-semibold tracking-[0.16em] text-[#3E3A39] uppercase transition-colors hover:bg-[#4C4847] hover:text-[#DDD9CE]"
              >
                <span>Inquire About Saved</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={handleCopyList}
                className="inline-flex items-center gap-1.5 border border-[#706C69] bg-[#3E3A39] px-4 py-2.5 text-xs font-medium tracking-[0.14em] text-[#DDD9CE] uppercase transition-colors hover:border-[#DDD9CE] hover:text-white"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[#BFB79C]" aria-hidden="true" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Copy List</span>
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={clearFavorites}
                className="inline-flex items-center gap-1.5 border border-[#706C69] bg-[#3E3A39] px-4 py-2.5 text-xs font-medium tracking-[0.14em] text-[#B9B5AC] uppercase transition-colors hover:border-[#DDD9CE] hover:text-white"
              >
                <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Clear</span>
              </button>
            </div>
          )}
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <div className="h-px w-full bg-[#DDD9CE]/50" />
      </div>

      <section className="bg-[#4C4847] py-12 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          {savedItems.length === 0 ? (
            <div className="border border-[#706C69]/65 bg-[#433F3E] p-12 text-center">
              <Heart className="mx-auto h-8 w-8 text-[#BFB79C]" aria-hidden="true" />
              <h2 className="mt-4 font-serif text-3xl font-light text-white">
                No Saved Designs Yet
              </h2>
              <p className="mx-auto mt-2 max-w-md text-sm text-[#DDD9CE]">
                Tap the heart icon on any design to build your personal showroom board.
              </p>
              <Link
                to="/gallery"
                className="mt-6 inline-flex items-center gap-2 border border-[#DDD9CE] bg-[#DDD9CE] px-6 py-3 text-xs font-semibold tracking-[0.16em] text-[#3E3A39] uppercase transition-colors hover:bg-[#4C4847] hover:text-[#DDD9CE]"
              >
                <span>Explore Gallery</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3 lg:gap-7">
              {savedItems.map((item) => (
                <DesignCard key={item.id} item={item} />
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}

