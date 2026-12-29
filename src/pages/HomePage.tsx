import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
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
import { ShowroomImageSlider } from '../components/ShowroomImageSlider';

export function HomePage() {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  return (
    <>
      {/* Signature Architectural Split Hero (#4C4847 -> #3E3A39) */}
      <section className="relative overflow-hidden border-b border-[#706C69]/55 bg-gradient-to-b from-[#3E3A39] via-[#464241] to-[#4C4847]">
        <div className="mx-auto max-w-7xl px-6 pt-12 pb-12 sm:pt-16 lg:pt-20 lg:pb-16">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            {/* Editorial Copy Column */}
            <div className="lg:col-span-5">
              <div className="inline-flex items-center gap-2.5 border border-[#706C69]/80 bg-[#3E3A39]/90 px-4 py-2">
                <span className="h-1.5 w-1.5 rounded-full bg-[#BFB79C]" aria-hidden="true" />
                <span className="text-[11px] font-medium tracking-[0.2em] text-[#DDD9CE] uppercase">
                  San Jose · Tile Mile Showroom
                </span>
              </div>

              <div className="mt-7">
                <img
                  src={SITE_INFO.logos.tagline}
                  alt="The Pinnacle of Design"
                  width={310}
                  height={14}
                  className="logo-brand-header h-3 w-auto object-contain sm:h-3.5"
                />
              </div>

              <h1 className="mt-4 font-serif text-5xl leading-[1.06] font-light tracking-tight text-white sm:text-6xl">
                Visionary Cabinetry, Crafted to Last a Lifetime
              </h1>

              <p className="mt-6 text-base leading-relaxed text-[#DDD9CE]">
                Your go-to San Jose showroom for kitchen, bath, laundry, office, and custom cabinetry—pairing European engineering, fine American craftsmanship, and curated stone &amp; tile inside Apex Marble.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2.5 border border-[#DDD9CE] bg-[#DDD9CE] px-7 py-3.5 text-xs font-semibold tracking-[0.18em] text-[#3E3A39] uppercase transition-colors hover:bg-[#4C4847] hover:text-[#DDD9CE]"
                >
                  <span>Learn More</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  to="/gallery"
                  className="inline-flex items-center gap-2.5 border border-[#DDD9CE]/75 bg-[#4C4847] px-7 py-3.5 text-xs font-medium tracking-[0.18em] text-[#DDD9CE] uppercase transition-colors hover:bg-[#DDD9CE] hover:text-[#3E3A39]"
                >
                  <span>Explore Gallery</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            {/* Architectural Photography Composition */}
            <div className="relative lg:col-span-7">
              <div className="overflow-hidden border border-[#706C69]/80 bg-[#585452] p-2.5 shadow-2xl shadow-black/30 sm:p-3.5">
                <div className="relative aspect-[16/10] overflow-hidden bg-[#343130]">
                  <img
                    src="/assets/gallery/hacker-elegant-green.jpg"
                    alt="Cabinet Visions luxury architectural kitchen cabinetry in San Jose"
                    fetchPriority="high"
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute right-4 bottom-4 border border-[#DDD9CE]/45 bg-[#3E3A39]/92 px-4 py-2.5 backdrop-blur-sm">
                    <p className="text-[10px] font-semibold tracking-[0.18em] text-[#BFB79C] uppercase">
                      Featured Collection
                    </p>
                    <p className="mt-0.5 font-serif text-lg text-white">
                      Häcker · Elegant Green &amp; Natural Oak
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Showroom Info Strip */}
          <div className="mt-12 grid grid-cols-1 divide-y divide-[#706C69]/55 border border-[#706C69]/70 bg-[#585452] shadow-lg shadow-black/20 md:grid-cols-3 md:divide-x md:divide-y-0">
            <a
              href={SITE_INFO.mapsUrl}
              target="_blank"
              rel="noreferrer noopener"
              className="group flex items-start gap-4 p-5 transition-colors hover:bg-[#4C4847]"
            >
              <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#BFB79C]" aria-hidden="true" />
              <div>
                <p className="text-[10px] font-semibold tracking-[0.2em] text-[#BFB79C] uppercase">
                  Location
                </p>
                <p className="mt-1 text-sm font-medium text-white group-hover:text-[#DDD9CE]">
                  {SITE_INFO.addressShort}
                </p>
                <p className="mt-0.5 text-xs text-[#DDD9CE]/85">Inside Apex Marble · Tile Mile</p>
              </div>
            </a>

            <a
              href={SITE_INFO.phoneHref}
              className="group flex items-start gap-4 p-5 transition-colors hover:bg-[#4C4847]"
            >
              <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#BFB79C]" aria-hidden="true" />
              <div>
                <p className="text-[10px] font-semibold tracking-[0.2em] text-[#BFB79C] uppercase">
                  Connect
                </p>
                <p className="mt-1 text-sm font-medium text-white group-hover:text-[#DDD9CE]">
                  {SITE_INFO.phoneDisplay}
                </p>
                <p className="mt-0.5 text-xs text-[#DDD9CE]/85">{SITE_INFO.emailDisplay}</p>
              </div>
            </a>

            <div className="flex items-start gap-4 p-5">
              <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#BFB79C]" aria-hidden="true" />
              <div>
                <p className="text-[10px] font-semibold tracking-[0.2em] text-[#BFB79C] uppercase">
                  Business Hours
                </p>
                <p className="mt-1 text-sm font-medium text-white">{SITE_INFO.hoursShort}</p>
                <p className="mt-0.5 text-xs font-medium text-[#DDD9CE]">{SITE_INFO.hoursNote}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Automatic + Manual Image Slider (matching cabinetvisions.com slideshow gallery) */}
      <ShowroomImageSlider
        items={SHOWCASE_ITEMS}
        onZoom={setLightboxIndex}
        pausedByModal={lightboxIndex !== null}
      />

      {/* About Us Editorial Split */}
      <section aria-labelledby="about-us-heading" className="border-t border-[#706C69]/45 bg-[#3E3A39] py-20 sm:py-28">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-14 px-6 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="text-[11px] font-semibold tracking-[0.24em] text-[#BFB79C] uppercase">
              San Jose · Santa Clara County
            </p>
            <h2
              id="about-us-heading"
              className="mt-3 font-serif text-4xl font-light text-white sm:text-5xl"
            >
              {ABOUT_HOME_COPY.heading}
            </h2>
            <div className="mt-4 h-[1.5px] w-16 bg-[#BFB79C]" />

            <div className="mt-7 space-y-5 text-base leading-relaxed text-[#DDD9CE]">
              {ABOUT_HOME_COPY.paragraphs.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>

            <div className="mt-9 grid grid-cols-2 gap-4 border-y border-[#706C69]/60 py-6 sm:grid-cols-3">
              <div>
                <p className="font-serif text-3xl font-light text-white">9+</p>
                <p className="mt-1 text-xs tracking-wide text-[#B9B5AC]">Premier Vendor-Partners</p>
              </div>
              <div>
                <p className="font-serif text-3xl font-light text-white">1 Roof</p>
                <p className="mt-1 text-xs tracking-wide text-[#B9B5AC]">Cabinets, Stone &amp; Tile</p>
              </div>
              <div className="col-span-2 sm:col-span-1">
                <p className="font-serif text-3xl font-light text-white">Retail &amp; Trade</p>
                <p className="mt-1 text-xs tracking-wide text-[#B9B5AC]">Homeowners &amp; Designers</p>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                to="/about-the-team"
                className="inline-flex items-center gap-2.5 border border-[#DDD9CE] bg-[#DDD9CE] px-7 py-3.5 text-xs font-semibold tracking-[0.18em] text-[#3E3A39] uppercase transition-colors hover:bg-[#4C4847] hover:text-[#DDD9CE]"
              >
                <span>About the Team</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-3 py-3 text-xs font-medium tracking-[0.16em] text-[#DDD9CE] uppercase transition-colors hover:text-[#BFB79C]"
              >
                <span>Visit Our Showroom</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          {/* Staggered Editorial Imagery */}
          <div className="relative lg:col-span-6">
            <div className="grid grid-cols-12 gap-4">
              <div className="col-span-8 overflow-hidden border border-[#706C69]/70 bg-[#4C4847] p-2 shadow-lg shadow-black/25">
                <img
                  src="/assets/gallery/hacker-eiche-elegant.jpg"
                  alt="Hacker Eiche Elegant fluted oak kitchen cabinetry"
                  loading="lazy"
                  className="aspect-[4/5] w-full object-cover"
                />
              </div>
              <div className="col-span-4 flex flex-col justify-between gap-4">
                <div className="overflow-hidden border border-[#706C69]/70 bg-[#4C4847] p-1.5 shadow-md">
                  <img
                    src="/assets/gallery/timberline-vanity.png"
                    alt="Timberline sage bath vanity in showroom"
                    loading="lazy"
                    className="aspect-square w-full object-cover"
                  />
                </div>
                <div className="flex flex-1 flex-col justify-center border border-[#706C69]/75 bg-[#4C4847] p-5 text-[#DDD9CE]">
                  <img
                    src={SITE_INFO.logos.monogram}
                    alt="Cabinet Visions CV monogram"
                    className="logo-brand-header h-12 w-12 object-contain"
                  />
                  <p className="mt-4 font-serif text-lg leading-snug font-normal text-white">
                    Inside Apex Marble in San Jose’s Tile Mile
                  </p>
                  <p className="mt-2 text-[11px] font-medium text-[#B9B5AC]">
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

      {/* Featured Material Spotlight + Instagram @cabinetvisions */}
      <section aria-labelledby="instagram-heading" className="bg-[#4C4847] py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="text-[11px] font-semibold tracking-[0.24em] text-[#BFB79C] uppercase">
                {FEATURED_SPOTLIGHT.eyebrow}
              </p>
              <h2
                id="instagram-heading"
                className="mt-2.5 font-serif text-4xl font-light text-white sm:text-5xl"
              >
                Material Engineering &amp; Showroom Highlights
              </h2>
            </div>

            <a
              href={SITE_INFO.instagramUrl}
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex items-center gap-2.5 self-start border border-[#DDD9CE]/75 bg-[#3E3A39] px-5 py-3 text-xs font-medium tracking-[0.16em] text-[#DDD9CE] uppercase transition-colors hover:border-[#DDD9CE] hover:bg-[#DDD9CE] hover:text-[#3E3A39] md:self-auto"
            >
              <Instagram className="h-4 w-4 text-[#BFB79C]" aria-hidden="true" />
              <span>Follow {SITE_INFO.instagramHandle}</span>
            </a>
          </div>

          {/* AV-6070 Blackwood Engineering Feature */}
          <div className="mt-12 grid grid-cols-1 overflow-hidden border border-[#706C69]/70 bg-[#3E3A39] shadow-lg shadow-black/25 lg:grid-cols-12">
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
                <span className="text-[11px] font-semibold tracking-[0.2em] text-[#BFB79C] uppercase">
                  Häcker Real Wood Veneer Fronts
                </span>
                <h3 className="mt-2 font-serif text-3xl font-light text-white sm:text-4xl">
                  {FEATURED_SPOTLIGHT.title}
                </h3>

                <dl className="mt-6 grid grid-cols-1 gap-x-6 gap-y-3 border-y border-[#706C69]/60 py-5 sm:grid-cols-2">
                  {FEATURED_SPOTLIGHT.specs.map((spec) => (
                    <div key={spec.label}>
                      <dt className="text-[10px] font-semibold tracking-[0.18em] text-[#BFB79C] uppercase">
                        {spec.label}
                      </dt>
                      <dd className="mt-0.5 text-sm font-medium text-white">{spec.value}</dd>
                    </div>
                  ))}
                </dl>

                <p className="mt-5 text-sm leading-relaxed text-[#DDD9CE]">
                  {FEATURED_SPOTLIGHT.details}
                </p>
              </div>

              <div className="mt-7 flex flex-wrap items-center justify-between gap-4">
                <div className="inline-flex items-center gap-2 text-xs font-medium text-[#DDD9CE]">
                  <CheckCircle2 className="h-4 w-4 text-[#BFB79C]" aria-hidden="true" />
                  <span>Responsibly Sourced Timber</span>
                </div>
                <a
                  href={FEATURED_SPOTLIGHT.instagramPostUrl}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.16em] text-[#DDD9CE] uppercase transition-colors hover:text-[#BFB79C]"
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
                className="group flex flex-col overflow-hidden border border-[#706C69]/65 bg-[#585452] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#BFB79C] hover:shadow-xl hover:shadow-black/25"
              >
                <div className="aspect-[16/10] overflow-hidden bg-[#343130]">
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <p className="text-[10px] font-semibold tracking-[0.18em] text-[#BFB79C] uppercase">
                      {item.tag}
                    </p>
                    <h3 className="mt-2 font-serif text-2xl font-normal text-white group-hover:text-[#DDD9CE]">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-xs leading-relaxed text-[#DDD9CE]/90">{item.caption}</p>
                  </div>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-[0.16em] text-[#DDD9CE] uppercase group-hover:text-[#BFB79C]">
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
