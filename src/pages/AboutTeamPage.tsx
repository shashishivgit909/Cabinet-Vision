import { Link } from 'react-router-dom';
import { ArrowUpRight, Compass, Layers, ShieldCheck, Users } from 'lucide-react';
import { ABOUT_TEAM_COPY, SITE_INFO } from '../data/siteData';
import { PartnerWall } from '../components/PartnerWall';

const PILLARS = [
  {
    icon: Compass,
    title: 'Walk Through Your Plans',
    description:
      'Bring us your architectural plans or remodel ideas and walk through your project step-by-step with our showroom specialists.',
  },
  {
    icon: Layers,
    title: 'Cabinets, Stone & Tile Together',
    description:
      'Together with our sister company Apex Marble in the same San Jose Tile Mile facility, coordinate cabinetry finishes directly alongside stone and tile.',
  },
  {
    icon: ShieldCheck,
    title: 'Trade-Protective Practices',
    description:
      'We welcome interior designers, architects, and contractors—and remain deeply protective of professional trade practices.',
  },
  {
    icon: Users,
    title: 'Decades of Design Experience',
    description:
      'Our experienced team helps both homeowners and trade clients craft beautifully functional living spaces built to endure.',
  },
];

export function AboutTeamPage() {
  return (
    <>
      {/* Architectural Taupe Header */}
      <section className="border-b border-[#706C69]/55 bg-gradient-to-b from-[#3E3A39] to-[#4C4847] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-6">
          <p className="text-[11px] font-semibold tracking-[0.24em] text-[#BFB79C] uppercase">
            {ABOUT_TEAM_COPY.visionHeading}
          </p>
          <h1 className="mt-3 max-w-3xl font-serif text-5xl font-light text-white sm:text-6xl">
            About the Team
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#DDD9CE] sm:text-lg">
            {ABOUT_TEAM_COPY.metaSubtitle}
          </p>
        </div>
      </section>

      {/* Our Vision & Our Mission */}
      <section className="bg-[#4C4847] py-20 sm:py-24">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-14 px-6 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="text-[11px] font-semibold tracking-[0.24em] text-[#BFB79C] uppercase">
              {ABOUT_TEAM_COPY.visionHeading}
            </p>
            <h2 className="mt-3 font-serif text-4xl font-light text-white sm:text-5xl">
              {ABOUT_TEAM_COPY.missionHeading}
            </h2>
            <div className="mt-4 h-[1.5px] w-16 bg-[#BFB79C]" />
            <p className="mt-7 text-base leading-relaxed text-[#DDD9CE] sm:text-lg">
              {ABOUT_TEAM_COPY.missionText}
            </p>

            <div className="mt-8 border-l-2 border-[#BFB79C] bg-[#3E3A39] p-6">
              <p className="text-sm font-medium text-white">
                {ABOUT_TEAM_COPY.availabilityNote}
              </p>
              <Link
                to="/contact"
                className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.16em] text-[#DDD9CE] uppercase transition-colors hover:text-[#BFB79C]"
              >
                <span>Schedule an Appointment</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="overflow-hidden border border-[#706C69]/75 bg-[#585452] p-2.5 shadow-xl shadow-black/25">
              <img
                src="/assets/gallery/hacker-nussbaum-elegant.jpg"
                alt="Architectural walnut cabinetry showroom display"
                loading="lazy"
                className="aspect-[16/11] w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* What We Do */}
      <section className="border-t border-[#706C69]/50 bg-[#3E3A39] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="text-[11px] font-semibold tracking-[0.24em] text-[#BFB79C] uppercase">
                Retail &amp; Trade Collaboration
              </p>
              <h2 className="mt-3 font-serif text-4xl font-light text-white sm:text-5xl">
                {ABOUT_TEAM_COPY.whatWeDoHeading}
              </h2>
              <div className="mt-4 h-[1.5px] w-16 bg-[#BFB79C]" />
            </div>

            <div className="space-y-6 text-base leading-relaxed text-[#DDD9CE] lg:col-span-7">
              {ABOUT_TEAM_COPY.whatWeDoParagraphs.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="border border-[#706C69]/65 bg-[#4C4847] p-7 transition-colors hover:border-[#BFB79C]"
                >
                  <div className="inline-flex h-11 w-11 items-center justify-center border border-[#706C69] bg-[#3E3A39] text-[#BFB79C]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-5 font-serif text-2xl font-normal text-white">
                    {pillar.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#DDD9CE]/90">
                    {pillar.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Meet the Team Showroom Crest Section */}
      <section className="border-t border-[#706C69]/50 bg-[#4C4847] py-20 sm:py-24">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <div className="mx-auto flex h-28 w-28 items-center justify-center rounded-full border border-[#706C69] bg-[#3E3A39]">
            <img
              src={SITE_INFO.logos.monogram}
              alt="Cabinet Visions logo"
              className="logo-brand-header h-16 w-16 object-contain"
            />
          </div>
          <p className="mt-6 text-[11px] font-semibold tracking-[0.24em] text-[#BFB79C] uppercase">
            San Jose Showroom Specialists
          </p>
          <h2 className="mt-2.5 font-serif text-4xl font-light text-white sm:text-5xl">
            {ABOUT_TEAM_COPY.meetTeamHeading}
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-sm leading-relaxed text-[#DDD9CE] sm:text-base">
            Visit us in person inside the Apex Marble warehouse at {SITE_INFO.addressFull} to meet our design team, explore full-scale cabinetry displays from Häcker, Timberline, Electric Mirror, Bridgewood, and Canyon Creek, and bring your plans to life.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 border border-[#DDD9CE] bg-[#DDD9CE] px-8 py-4 text-xs font-semibold tracking-[0.18em] text-[#3E3A39] uppercase transition-colors hover:bg-[#4C4847] hover:text-[#DDD9CE]"
            >
              <span>Book a Showroom Visit</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <a
              href={SITE_INFO.phoneHref}
              className="inline-flex items-center gap-2 border border-[#DDD9CE]/75 bg-[#3E3A39] px-7 py-4 text-xs font-medium tracking-[0.16em] text-[#DDD9CE] uppercase transition-colors hover:bg-[#DDD9CE] hover:text-[#3E3A39]"
            >
              <span>Call {SITE_INFO.phoneDisplay}</span>
            </a>
          </div>
        </div>
      </section>

      <PartnerWall />
    </>
  );
}
