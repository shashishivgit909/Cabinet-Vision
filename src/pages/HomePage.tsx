import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Expand,
  Instagram,
  MapPin,
  Phone,
  Clock,
  CheckCircle2,
} from 'lucide-react';
import {
  ABOUT_HOME_COPY,
  FEATURED_SPOTLIGHT,
  SHOWCASE_ITEMS,
  SHOWROOM_COLLECTIONS_HIGHLIGHTS,
  SITE_INFO,
} from '../data/siteData';
import { PartnerWall } from '../components/PartnerWall';
import { LightboxModal } from '../components/LightboxModal';

export function HomePage() {
  const [slideIndex, setSlideIndex] = useState(0);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const activeSlide = SHOWCASE_ITEMS[slideIndex];

  const handlePrev = () => {
    setSlideIndex((prev) => (prev - 1 + SHOWCASE_ITEMS.length) % SHOWCASE_ITEMS.length);
  };

  const handleNext = () => {
    setSlideIndex((prev) => (prev + 1) % SHOWCASE_ITEMS.length);
  };

  return (
    <>
      {/* Luminous Architectural Split Hero */}
      <section className="relative overflow-hidden border-b border-[#E6DFD2] bg-gradient-to-b from-[#F7F3EB] via-[#FAF8F3] to-[#FCFBF8]">
        <div className="mx-auto max-w-7xl px-6 pt-12 pb-12 sm:pt-16 lg:pt-20 lg:pb-16">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            {/* Editorial Copy Column */}
            <div className="lg:col-span-5">
              <div className="inline-flex items-center gap-2.5 border border-[#E2D8C7] bg-white px-4 py-2 shadow-xs">
                <span className="h-1.5 w-1.5 rounded-full bg-[#9C7A54]" aria-hidden="true" />
                <span className="text-[11px] font-medium tracking-[0.2em] text-[#7A5E3E] uppercase">
                  San Jose · Tile Mile Showroom
                </span>
              </div>

              <div className="mt-7">
                <img
                  src={SITE_INFO.logos.tagline}
                  alt="The Pinnacle of Design"
                  width={310}
                  height={14}
                  className="logo-warm-bronze h-3 w-auto object-contain sm:h-3.5"
                />
              </div>

              <h1 className="mt-4 font-serif text-5xl leading-[1.06] font-light tracking-tight text-[#3A352F] sm:text-6xl">
                Visionary Cabinetry, Crafted to Last a Lifetime
              </h1>

              <p className="mt-6 text-base leading-relaxed text-[#665F56]">
                Your go-to San Jose showroom for kitchen, bath, laundry, office, and custom cabinetry—pairing European engineering, fine American craftsmanship, and curated stone &amp; tile inside Apex Marble.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2.5 bg-[#9C7A54] px-7 py-3.5 text-xs font-medium tracking-[0.18em] text-white uppercase transition-colors hover:bg-[#826341]"
                >
                  <span>Learn More</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  to="/gallery"
                  className="inline-flex items-center gap-2.5 border border-[#D4CBB8] bg-white px-7 py-3.5 text-xs font-medium tracking-[0.18em] text-[#3A352F] uppercase transition-colors hover:border-[#9C7A54] hover:text-[#826341]"
                >
                  <span>Explore Gallery</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            {/* Sunlit Architectural Photography Composition */}
            <div className="relative lg:col-span-7">
              <div className="overflow-hidden border border-[#E4DDD0] bg-white p-2.5 shadow-xl shadow-[#6E604C]/10 sm:p-3.5">
                <div className="relative aspect-[16/10] overflow-hidden bg-[#EFEAE0]">
                  <img
                    src="/assets/gallery/hacker-elegant-green.jpg"
                    alt="Cabinet Visions luxury architectural kitchen cabinetry in San Jose"
                    fetchPriority="high"
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute right-4 bottom-4 border border-[#E6DFD2] bg-[#FCFBF8]/92 px-4 py-2.5 backdrop-blur-sm">
                    <p className="text-[10px] font-semibold tracking-[0.18em] text-[#8F6C46] uppercase">
                      Featured Collection
                    </p>
                    <p className="mt-0.5 font-serif text-lg text-[#3A352F]">
                      Häcker · Elegant Green &amp; Natural Oak
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Warm Porcelain Showroom Info Strip */}
          <div className="mt-12 grid grid-cols-1 divide-y divide-[#EAE4D8] border border-[#E4DDD0] bg-white shadow-sm md:grid-cols-3 md:divide-x md:divide-y-0">
            <a
              href={SITE_INFO.mapsUrl}
              target="_blank"
              rel="noreferrer noopener"
              className="group flex items-start gap-4 p-5 transition-colors hover:bg-[#FAF7F1]"
            >
              <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#9C7A54]" aria-hidden="true" />
              <div>
                <p className="text-[10px] font-semibold tracking-[0.2em] text-[#8F6C46] uppercase">
                  Location
                </p>
                <p className="mt-1 text-sm font-medium text-[#3A352F] group-hover:text-[#826341]">
                  {SITE_INFO.addressShort}
                </p>
                <p className="mt-0.5 text-xs text-[#7A7266]">Inside Apex Marble · Tile Mile</p>
              </div>
            </a>

            <a
              href={SITE_INFO.phoneHref}
              className="group flex items-start gap-4 p-5 transition-colors hover:bg-[#FAF7F1]"
            >
              <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#9C7A54]" aria-hidden="true" />
              <div>
                <p className="text-[10px] font-semibold tracking-[0.2em] text-[#8F6C46] uppercase">
                  Connect
                </p>
                <p className="mt-1 text-sm font-medium text-[#3A352F] group-hover:text-[#826341]">
                  {SITE_INFO.phoneDisplay}
                </p>
                <p className="mt-0.5 text-xs text-[#7A7266]">{SITE_INFO.emailDisplay}</p>
              </div>
            </a>

            <div className="flex items-start gap-4 p-5">
              <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#9C7A54]" aria-hidden="true" />
              <div>
                <p className="text-[10px] font-semibold tracking-[0.2em] text-[#8F6C46] uppercase">
                  Business Hours
                </p>
                <p className="mt-1 text-sm font-medium text-[#3A352F]">{SITE_INFO.hoursShort}</p>
                <p className="mt-0.5 text-xs font-medium text-[#8F6C46]">{SITE_INFO.hoursNote}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Showroom & Vendor Showcase Carousel */}
      <section aria-labelledby="showcase-heading" className="bg-[#FCFBF8] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="text-[11px] font-semibold tracking-[0.24em] text-[#8F6C46] uppercase">
                Showroom &amp; Vendor Collections
              </p>
              <h2
                id="showcase-heading"
                className="mt-2.5 font-serif text-4xl font-light text-[#3A352F] sm:text-5xl"
              >
                Designed Spaces That Inspire
              </h2>
            </div>

            <div className="flex items-center gap-4">
              <p className="text-xs text-[#6E675E]">Click image to zoom or browse vendor designs</p>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous showcase image"
                  className="inline-flex h-10 w-10 items-center justify-center border border-[#DDD5C7] bg-white text-[#3A352F] transition-colors hover:border-[#9C7A54] hover:bg-[#9C7A54] hover:text-white"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next showcase image"
                  className="inline-flex h-10 w-10 items-center justify-center border border-[#DDD5C7] bg-white text-[#3A352F] transition-colors hover:border-[#9C7A54] hover:bg-[#9C7A54] hover:text-white"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Primary Feature Stage */}
          <div className="mt-10 grid grid-cols-1 overflow-hidden border border-[#E4DDD0] bg-white shadow-xl shadow-[#6E604C]/7 lg:grid-cols-12">
            <div className="group relative aspect-[16/10] overflow-hidden bg-[#EFEAE0] lg:col-span-8 lg:aspect-auto lg:min-h-[480px]">
              <img
                src={activeSlide.image}
                alt={activeSlide.title}
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.02]"
              />
              <button
                type="button"
                onClick={() => setLightboxIndex(slideIndex)}
                aria-label={`Zoom ${activeSlide.title}`}
                className="absolute inset-0 flex items-end justify-end p-5 focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-[#9C7A54]"
              >
                <span className="inline-flex items-center gap-2 border border-[#E4DDD0] bg-[#FCFBF8]/92 px-4 py-2 text-[11px] font-medium tracking-[0.16em] text-[#3A352F] uppercase backdrop-blur-sm transition-colors group-hover:border-[#9C7A54] group-hover:bg-[#9C7A54] group-hover:text-white">
                  <Expand className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Press to Zoom</span>
                </span>
              </button>
              <div className="pointer-events-none absolute top-4 left-4 border border-[#E4DDD0] bg-[#FCFBF8]/90 px-3.5 py-1.5 text-[11px] font-medium tracking-[0.16em] text-[#4C453D] backdrop-blur-sm">
                {slideIndex + 1} / {SHOWCASE_ITEMS.length}
              </div>
            </div>

            <div className="flex flex-col justify-between bg-[#FCFBF8] p-8 sm:p-10 lg:col-span-4">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-[11px] font-semibold tracking-[0.2em] text-[#8F6C46] uppercase">
                    {activeSlide.brand}
                  </span>
                  {activeSlide.featuredInShowroom && (
                    <span className="border border-[#DFD1BC] bg-[#F5EDE1] px-2.5 py-0.5 text-[10px] font-semibold tracking-[0.12em] text-[#7D5E3C] uppercase">
                      In Our Showroom
                    </span>
                  )}
                </div>

                <h3 className="mt-3 font-serif text-3xl font-light text-[#3A352F] sm:text-4xl">
                  {activeSlide.title}
                </h3>
                {activeSlide.subtitle && (
                  <p className="mt-1 text-sm font-medium text-[#8F6C46]">{activeSlide.subtitle}</p>
                )}

                <p className="mt-5 text-sm leading-relaxed text-[#665F56]">
                  {activeSlide.description}
                </p>
              </div>

              <div className="mt-8 space-y-4 border-t border-[#EAE4D8] pt-6">
                <div className="flex items-center justify-between text-xs text-[#6E675E]">
                  <span>Collection</span>
                  <span className="font-medium text-[#3A352F]">{activeSlide.category}</span>
                </div>
                <div className="flex flex-wrap gap-3">
                  <Link
                    to="/gallery"
                    className="inline-flex flex-1 items-center justify-center gap-2 bg-[#9C7A54] px-5 py-3 text-[11px] font-medium tracking-[0.18em] text-white uppercase transition-colors hover:bg-[#826341]"
                  >
                    <span>Full Gallery</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                  <Link
                    to="/contact"
                    className="inline-flex items-center justify-center border border-[#D8CFC0] bg-white px-4 py-3 text-[11px] font-medium tracking-[0.16em] text-[#3A352F] uppercase transition-colors hover:border-[#9C7A54] hover:text-[#826341]"
                  >
                    Inquire
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* Filmstrip Thumbnails */}
          <div className="mt-5 grid grid-cols-5 gap-2.5 sm:grid-cols-10">
            {SHOWCASE_ITEMS.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setSlideIndex(idx)}
                aria-label={`View ${item.title}`}
                aria-current={idx === slideIndex ? 'true' : undefined}
                className={`group relative aspect-[4/3] overflow-hidden border-2 transition-all ${
                  idx === slideIndex
                    ? 'border-[#9C7A54] ring-2 ring-[#9C7A54]/25'
                    : 'border-transparent opacity-65 hover:opacity-100'
                }`}
              >
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* About Us Editorial Split */}
      <section aria-labelledby="about-us-heading" className="bg-[#FAF7F1] py-20 sm:py-28">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-14 px-6 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="text-[11px] font-semibold tracking-[0.24em] text-[#8F6C46] uppercase">
              San Jose · Santa Clara County
            </p>
            <h2
              id="about-us-heading"
              className="mt-3 font-serif text-4xl font-light text-[#3A352F] sm:text-5xl"
            >
              {ABOUT_HOME_COPY.heading}
            </h2>
            <div className="mt-4 h-[1.5px] w-16 bg-[#B8966E]" />

            <div className="mt-7 space-y-5 text-base leading-relaxed text-[#5E574E]">
              {ABOUT_HOME_COPY.paragraphs.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>

            <div className="mt-9 grid grid-cols-2 gap-4 border-y border-[#E5DEC9] py-6 sm:grid-cols-3">
              <div>
                <p className="font-serif text-3xl font-light text-[#3A352F]">9+</p>
                <p className="mt-1 text-xs tracking-wide text-[#6E675E]">Premier Vendor-Partners</p>
              </div>
              <div>
                <p className="font-serif text-3xl font-light text-[#3A352F]">1 Roof</p>
                <p className="mt-1 text-xs tracking-wide text-[#6E675E]">Cabinets, Stone &amp; Tile</p>
              </div>
              <div className="col-span-2 sm:col-span-1">
                <p className="font-serif text-3xl font-light text-[#3A352F]">Retail &amp; Trade</p>
                <p className="mt-1 text-xs tracking-wide text-[#6E675E]">Homeowners &amp; Designers</p>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                to="/about-the-team"
                className="inline-flex items-center gap-2.5 bg-[#9C7A54] px-7 py-3.5 text-xs font-medium tracking-[0.18em] text-white uppercase transition-colors hover:bg-[#826341]"
              >
                <span>About the Team</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-3 py-3 text-xs font-medium tracking-[0.16em] text-[#826341] uppercase transition-colors hover:text-[#3A352F]"
              >
                <span>Visit Our Showroom</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          {/* Staggered Editorial Imagery */}
          <div className="relative lg:col-span-6">
            <div className="grid grid-cols-12 gap-4">
              <div className="col-span-8 overflow-hidden border border-[#E4DDD0] bg-white p-2 shadow-md">
                <img
                  src="/assets/gallery/hacker-eiche-elegant.jpg"
                  alt="Hacker Eiche Elegant fluted oak kitchen cabinetry"
                  loading="lazy"
                  className="aspect-[4/5] w-full object-cover"
                />
              </div>
              <div className="col-span-4 flex flex-col justify-between gap-4">
                <div className="overflow-hidden border border-[#E4DDD0] bg-white p-1.5 shadow-sm">
                  <img
                    src="/assets/gallery/timberline-vanity.png"
                    alt="Timberline sage bath vanity in showroom"
                    loading="lazy"
                    className="aspect-square w-full object-cover"
                  />
                </div>
                <div className="flex flex-1 flex-col justify-center border border-[#E2D8C7] bg-[#EFEAE0] p-5 text-[#3A352F]">
                  <img
                    src={SITE_INFO.logos.monogram}
                    alt="Cabinet Visions CV monogram"
                    className="logo-warm-bronze h-12 w-12 object-contain"
                  />
                  <p className="mt-4 font-serif text-lg leading-snug font-normal text-[#3A352F]">
                    Inside Apex Marble in San Jose’s Tile Mile
                  </p>
                  <p className="mt-2 text-[11px] font-medium text-[#7A7266]">
                    1730 Junction Ave #40
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Vendor-Partners Architectural Wall */}
      <PartnerWall />

      {/* Featured Material Spotlight + Instagram @cabinetvisions (Light Warm Ivory & Linen) */}
      <section aria-labelledby="instagram-heading" className="bg-[#FCFBF8] py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="text-[11px] font-semibold tracking-[0.24em] text-[#8F6C46] uppercase">
                {FEATURED_SPOTLIGHT.eyebrow}
              </p>
              <h2
                id="instagram-heading"
                className="mt-2.5 font-serif text-4xl font-light text-[#3A352F] sm:text-5xl"
              >
                Material Engineering &amp; Showroom Highlights
              </h2>
            </div>

            <a
              href={SITE_INFO.instagramUrl}
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex items-center gap-2.5 self-start border border-[#D4CBB8] bg-white px-5 py-3 text-xs font-medium tracking-[0.16em] text-[#3A352F] uppercase transition-colors hover:border-[#9C7A54] hover:bg-[#9C7A54] hover:text-white md:self-auto"
            >
              <Instagram className="h-4 w-4 text-[#9C7A54]" aria-hidden="true" />
              <span>Follow {SITE_INFO.instagramHandle}</span>
            </a>
          </div>

          {/* AV-6070 Blackwood Engineering Feature */}
          <div className="mt-12 grid grid-cols-1 overflow-hidden border border-[#E4DDD0] bg-[#FAF7F1] shadow-sm lg:grid-cols-12">
            <div className="relative aspect-[16/10] overflow-hidden lg:col-span-6 lg:aspect-auto">
              <img
                src={FEATURED_SPOTLIGHT.image}
                alt={FEATURED_SPOTLIGHT.title}
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </div>

            <div className="flex flex-col justify-between p-8 sm:p-10 lg:col-span-6">
              <div>
                <span className="text-[11px] font-semibold tracking-[0.2em] text-[#8F6C46] uppercase">
                  Häcker Real Wood Veneer Fronts
                </span>
                <h3 className="mt-2 font-serif text-3xl font-light text-[#3A352F] sm:text-4xl">
                  {FEATURED_SPOTLIGHT.title}
                </h3>

                <dl className="mt-6 grid grid-cols-1 gap-x-6 gap-y-3 border-y border-[#E5DEC9] py-5 sm:grid-cols-2">
                  {FEATURED_SPOTLIGHT.specs.map((spec) => (
                    <div key={spec.label}>
                      <dt className="text-[10px] font-semibold tracking-[0.18em] text-[#8F6C46] uppercase">
                        {spec.label}
                      </dt>
                      <dd className="mt-0.5 text-sm font-medium text-[#3A352F]">{spec.value}</dd>
                    </div>
                  ))}
                </dl>

                <p className="mt-5 text-sm leading-relaxed text-[#5E574E]">
                  {FEATURED_SPOTLIGHT.details}
                </p>
              </div>

              <div className="mt-7 flex flex-wrap items-center justify-between gap-4">
                <div className="inline-flex items-center gap-2 text-xs font-medium text-[#7D5E3C]">
                  <CheckCircle2 className="h-4 w-4 text-[#9C7A54]" aria-hidden="true" />
                  <span>Responsibly Sourced Timber</span>
                </div>
                <a
                  href={FEATURED_SPOTLIGHT.instagramPostUrl}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.16em] text-[#826341] uppercase transition-colors hover:text-[#3A352F]"
                >
                  <span>View Post on Instagram</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          {/* Latest Instagram Showroom Highlights Grid */}
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {SHOWROOM_COLLECTIONS_HIGHLIGHTS.map((item) => (
              <a
                key={item.id}
                href={item.url}
                target="_blank"
                rel="noreferrer noopener"
                className="group flex flex-col overflow-hidden border border-[#E4DDD0] bg-white transition-all duration-300 hover:-translate-y-0.5 hover:border-[#B8966E] hover:shadow-lg hover:shadow-[#6E604C]/8"
              >
                <div className="aspect-[16/10] overflow-hidden bg-[#EFEAE0]">
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <p className="text-[10px] font-semibold tracking-[0.18em] text-[#8F6C46] uppercase">
                      {item.tag}
                    </p>
                    <h3 className="mt-2 font-serif text-2xl font-normal text-[#3A352F] group-hover:text-[#826341]">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-xs leading-relaxed text-[#665F56]">{item.caption}</p>
                  </div>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-[0.16em] text-[#826341] uppercase">
                    <span>Explore on Instagram</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      <LightboxModal
        items={SHOWCASE_ITEMS}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onSelect={setLightboxIndex}
      />
    </>
  );
}
