import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { ABOUT_TEAM_COPY, SITE_INFO } from '../data/siteData';
import { PartnerWall } from '../components/PartnerWall';
import { LightboxModal, type LightboxImageItem } from '../components/LightboxModal';

const ABOUT_SHOWROOM_PHOTOS: LightboxImageItem[] = [
  {
    id: 'about-1',
    brand: 'Häcker Kitchens',
    title: 'AV 2010 Cement Light & Cement Dark',
    image: '/assets/collections/hacker-kitchens-cv-1.jpg',
  },
  {
    id: 'about-2',
    brand: 'Bridgewood Cabinetry',
    title: 'Classic Transitional Custom Kitchen',
    image: '/assets/collections/bridgewood-cabinetry-cv-2.jpg',
  },
  {
    id: 'about-3',
    brand: 'Timberline',
    title: 'Adelaide 900 Fluted Floating Vanity',
    image: '/assets/collections/timberline-cv-5.webp',
  },
];

export function AboutTeamPage() {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  return (
    <>
      {/* Compact Architectural Header (matching cabinetvisions.com/about-the-team) */}
      <section className="bg-[#4C4847] pt-8 pb-6 sm:pt-12 sm:pb-10">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <p className="text-[11px] font-semibold tracking-[0.24em] text-[#BFB79C] uppercase">
            {ABOUT_TEAM_COPY.visionHeading}
          </p>
          <h1 className="mt-1.5 max-w-3xl font-serif text-3xl font-light text-white sm:text-4xl lg:text-5xl">
            About the Team
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#DDD9CE] sm:text-base">
            {ABOUT_TEAM_COPY.metaSubtitle}
          </p>
        </div>
      </section>

      {/* Our Vision & Our Mission */}
      <section className="bg-[#4C4847] py-10 sm:py-16">
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <p className="text-[11px] font-semibold tracking-[0.24em] text-[#BFB79C] uppercase">
              {ABOUT_TEAM_COPY.visionHeading}
            </p>
            <h2 className="mt-2.5 font-serif text-4xl font-light text-white sm:text-5xl">
              {ABOUT_TEAM_COPY.missionHeading}
            </h2>
            <div className="mt-4 h-[1.5px] w-16 bg-[#BFB79C]" />
            <p className="mt-6 text-base leading-relaxed text-[#DDD9CE]">
              {ABOUT_TEAM_COPY.missionText}
            </p>

            <div className="mt-7 border-l-2 border-[#BFB79C] bg-[#3E3A39] p-5">
              <p className="text-sm font-medium text-white">
                {ABOUT_TEAM_COPY.availabilityNote}
              </p>
              <Link
                to="/contact"
                className="mt-2.5 inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.16em] text-[#DDD9CE] uppercase transition-colors hover:text-[#BFB79C]"
              >
                <span>Schedule an Appointment</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="overflow-hidden border border-[#706C69]/75 bg-[#343130] shadow-xl shadow-black/25">
              <img
                src="/assets/gallery/hacker-nussbaum-elegant.jpg"
                alt="Architectural walnut cabinetry showroom display"
                loading="lazy"
                className="aspect-[16/10] w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Hairline Divider */}
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <div className="h-px w-full bg-[#DDD9CE]/50" />
      </div>

      {/* What We Do + Unobstructed Showroom Photo Trio */}
      <section className="bg-[#4C4847] py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="text-[11px] font-semibold tracking-[0.24em] text-[#BFB79C] uppercase">
                Retail &amp; Trade
              </p>
              <h2 className="mt-2.5 font-serif text-4xl font-light text-white sm:text-5xl">
                {ABOUT_TEAM_COPY.whatWeDoHeading}
              </h2>
              <div className="mt-4 h-[1.5px] w-16 bg-[#BFB79C]" />
            </div>

            <div className="space-y-5 text-base leading-relaxed text-[#DDD9CE] lg:col-span-8">
              {ABOUT_TEAM_COPY.whatWeDoParagraphs.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            {ABOUT_SHOWROOM_PHOTOS.map((photo, idx) => (
              <article
                key={photo.id}
                className="group overflow-hidden border border-[#706C69]/65 bg-[#4C4847] transition-all duration-300 hover:border-[#BFB79C]"
              >
                <button
                  type="button"
                  onClick={() => setLightboxIndex(idx)}
                  aria-label={`Inspect ${photo.title}`}
                  className="block aspect-[16/10] w-full overflow-hidden bg-[#2E2B2A]"
                >
                  <img
                    src={photo.image}
                    alt={`${photo.brand} — ${photo.title}`}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                </button>
                <div className="border-t border-[#706C69]/45 px-4 py-3">
                  <p className="text-[10px] font-semibold tracking-[0.18em] text-[#BFB79C] uppercase">
                    {photo.brand}
                  </p>
                  <p className="mt-0.5 truncate font-serif text-lg text-white">{photo.title}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Hairline Divider */}
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <div className="h-px w-full bg-[#DDD9CE]/50" />
      </div>

      {/* Meet the Team Showroom Crest Section */}
      <section className="bg-[#4C4847] py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 text-center sm:px-6">
          <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full border border-[#706C69] bg-[#3E3A39]">
            <img
              src={SITE_INFO.logos.monogram}
              alt="Cabinet Visions logo"
              className="logo-brand-header h-14 w-14 object-contain"
            />
          </div>
          <h2 className="mt-6 font-serif text-4xl font-light text-white sm:text-5xl">
            {ABOUT_TEAM_COPY.meetTeamHeading}
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm text-[#DDD9CE] sm:text-base">
            Visit our San Jose showroom inside Apex Marble at {SITE_INFO.addressShort}.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 border border-[#DDD9CE] bg-[#DDD9CE] px-8 py-3.5 text-xs font-semibold tracking-[0.18em] text-[#3E3A39] uppercase transition-colors hover:bg-[#4C4847] hover:text-[#DDD9CE]"
            >
              <span>Book a Showroom Visit</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <a
              href={SITE_INFO.phoneHref}
              className="inline-flex items-center gap-2 border border-[#DDD9CE]/75 bg-[#3E3A39] px-7 py-3.5 text-xs font-medium tracking-[0.16em] text-[#DDD9CE] uppercase transition-colors hover:bg-[#DDD9CE] hover:text-[#3E3A39]"
            >
              <span>Call {SITE_INFO.phoneDisplay}</span>
            </a>
          </div>
        </div>
      </section>

      {/* Hairline Divider */}
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <div className="h-px w-full bg-[#DDD9CE]/60" />
      </div>

      <PartnerWall />

      <LightboxModal
        items={ABOUT_SHOWROOM_PHOTOS}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onSelect={setLightboxIndex}
      />
    </>
  );
}
