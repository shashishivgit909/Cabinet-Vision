import { Link } from 'react-router-dom';
import { Heart } from 'lucide-react';
import { getColorHex, type CollectionItem } from '../data/collectionsData';
import { useFavorites } from '../context/FavoritesContext';

interface DesignCardProps {
  item: CollectionItem;
  showMetaTags?: boolean;
}

/**
 * Image-first design card:
 * - 100% unobstructed photograph (zero text, badges, or buttons over the image)
 * - Clean brand, title, optional color dot & door style, and Save Favorite heart strictly below the image
 * - Clicking the photo or title opens the dedicated /design/:id showcase page
 */
export function DesignCard({ item, showMetaTags = true }: DesignCardProps) {
  const { isSaved, toggleFavorite } = useFavorites();
  const saved = isSaved(item.id);
  const swatchHex = getColorHex(item.color);

  return (
    <article className="group flex flex-col overflow-hidden border border-[#706C69]/60 bg-[#433F3E] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#BFB79C] hover:shadow-xl hover:shadow-black/25">
      {/* 100% Unobstructed Photograph */}
      <Link
        to={`/design/${item.id}`}
        aria-label={`View ${item.brand} — ${item.title}`}
        className="block aspect-[16/10] w-full overflow-hidden bg-[#2E2B2A] focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-[#DDD9CE]"
      >
        <img
          src={item.image}
          alt={`${item.brand} — ${item.title}`}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
        />
      </Link>

      {/* Clean Compact Metadata Bar Strictly Below Image */}
      <div className="flex flex-1 flex-col justify-between gap-2.5 border-t border-[#706C69]/45 px-4 py-3.5 sm:px-5">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <Link
              to={`/collections/${item.brandSlug}`}
              className="block text-[10px] font-semibold tracking-[0.18em] text-[#BFB79C] uppercase transition-colors hover:text-white"
            >
              {item.brand}
            </Link>
            <Link
              to={`/design/${item.id}`}
              className="mt-0.5 block truncate font-serif text-lg font-normal text-white transition-colors hover:text-[#DDD9CE]"
            >
              {item.title}
            </Link>
          </div>

          <button
            type="button"
            onClick={() => toggleFavorite(item.id)}
            aria-pressed={saved}
            aria-label={saved ? `Remove ${item.title} from favorites` : `Save ${item.title} to favorites`}
            title={saved ? 'Saved to Favorites' : 'Save to Favorites'}
            className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-colors ${
              saved
                ? 'border-[#DDD9CE] bg-[#DDD9CE] text-[#3E3A39]'
                : 'border-[#706C69] bg-[#3E3A39] text-[#DDD9CE] hover:border-[#DDD9CE] hover:text-white'
            }`}
          >
            <Heart className={`h-3.5 w-3.5 ${saved ? 'fill-current' : ''}`} aria-hidden="true" />
          </button>
        </div>

        {showMetaTags && (item.color || item.doorStyle) && (
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-[#B9B5AC]">
            {item.color && (
              <span className="inline-flex items-center gap-1.5">
                <span
                  aria-hidden="true"
                  className="inline-block h-2.5 w-2.5 rounded-full border border-white/30"
                  style={{ background: swatchHex }}
                />
                <span>{item.color}</span>
              </span>
            )}
            {item.doorStyle && (
              <>
                <span className="text-[#706C69]" aria-hidden="true">
                  ·
                </span>
                <span className="truncate">{item.doorStyle}</span>
              </>
            )}
          </div>
        )}
      </div>
    </article>
  );
}

