import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Expand } from 'lucide-react';
import { SHOWCASE_ITEMS, type ShowcaseItem } from '../data/siteData';
import { LightboxModal } from '../components/LightboxModal';

const CATEGORIES: Array<'All' | ShowcaseItem['category']> = [
  'All',
  'Häcker Modern',
  'Wood & Veneer',
  'Transitional & Classic',
  'Vanity & Specialty',
];

export function GalleryPage() {
  const [selectedCategory, setSelectedCategory] = useState<'All' | ShowcaseItem['category']>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredItems = useMemo(
    () =>
      selectedCategory === 'All'
        ? SHOWCASE_ITEMS
        : SHOWCASE_ITEMS.filter((item) => item.category === selectedCategory),
    [selectedCategory]
  );

  return (
    <>
      {/* Light Gallery Header */}
      <section className="border-b border-[#E6DFD2] bg-gradient-to-b from-[#F3EEE4] to-[#FAF7F1] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-6">
          <p className="text-[11px] font-semibold tracking-[0.24em] text-[#8F6C46] uppercase">
            Cabinet Visions Lookbook
          </p>
          <h1 className="mt-3 font-serif text-5xl font-light text-[#3A352F] sm:text-6xl">Gallery</h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#665F56]">
            Explore architectural kitchen cabinetry, natural wood veneers, modern handleless designs, and showroom bath vanities from our premier vendor-partners. Click any design to inspect in full detail.
          </p>
        </div>
      </section>

      {/* Filter Tabs + Gallery Grid */}
      <section className="bg-[#FCFBF8] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E6DFD2] pb-6">
            <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter gallery by style">
              {CATEGORIES.map((category) => {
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
                        ? 'bg-[#9C7A54] text-white'
                        : 'border border-[#DDD5C7] bg-white text-[#5C554C] hover:border-[#9C7A54] hover:text-[#3A352F]'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>

            <p className="text-xs tracking-wide text-[#6E675E]">
              Showing <span className="font-semibold text-[#3A352F]">{filteredItems.length}</span>{' '}
              {filteredItems.length === 1 ? 'design' : 'designs'}
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
            {filteredItems.map((item, idx) => (
              <article
                key={item.id}
                className="group flex flex-col overflow-hidden border border-[#E4DDD0] bg-white transition-all duration-300 hover:-translate-y-1 hover:border-[#B8966E] hover:shadow-xl hover:shadow-[#6E604C]/10"
              >
                <button
                  type="button"
                  onClick={() => setLightboxIndex(idx)}
                  aria-label={`Inspect ${item.title} in full screen`}
                  className="relative aspect-[16/11] w-full overflow-hidden bg-[#EFEAE0] text-left focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-[#9C7A54]"
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <span className="absolute right-3.5 bottom-3.5 inline-flex items-center gap-1.5 border border-[#E4DDD0] bg-[#FCFBF8]/92 px-3 py-1.5 text-[10px] font-medium tracking-[0.16em] text-[#3A352F] uppercase opacity-0 backdrop-blur-sm transition-opacity duration-300 group-hover:opacity-100">
                    <Expand className="h-3 w-3 text-[#9C7A54]" aria-hidden="true" />
                    <span>Zoom</span>
                  </span>
                  {item.featuredInShowroom && (
                    <span className="absolute top-3.5 left-3.5 bg-[#9C7A54] px-2.5 py-1 text-[10px] font-semibold tracking-[0.14em] text-white uppercase">
                      In Showroom
                    </span>
                  )}
                </button>

                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <div className="flex items-center justify-between gap-2 text-[10px] font-semibold tracking-[0.18em] text-[#8F6C46] uppercase">
                      <span>{item.brand}</span>
                      <span className="text-[#958D81]">{item.category}</span>
                    </div>
                    <h2 className="mt-2 font-serif text-2xl font-normal text-[#3A352F]">
                      {item.title}
                    </h2>
                    <p className="mt-2 text-xs leading-relaxed text-[#665F56]">{item.description}</p>
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-[#F0EAE0] pt-4">
                    <button
                      type="button"
                      onClick={() => setLightboxIndex(idx)}
                      className="text-[11px] font-semibold tracking-[0.16em] text-[#3A352F] uppercase transition-colors hover:text-[#826341]"
                    >
                      Inspect Details
                    </button>
                    <Link
                      to="/contact"
                      className="inline-flex items-center gap-1 text-[11px] font-semibold tracking-[0.14em] text-[#8F6C46] uppercase transition-colors hover:text-[#3A352F]"
                    >
                      <span>Request Design</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <LightboxModal
        items={filteredItems}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onSelect={setLightboxIndex}
      />
    </>
  );
}
