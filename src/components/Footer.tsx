import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, Clock, Instagram, ArrowUpRight } from 'lucide-react';
import { NAV_ITEMS, SITE_INFO } from '../data/siteData';
import { BrandLogo } from './BrandLogo';

export function Footer() {
  return (
    <footer className="border-t border-[#95918B]/40 bg-[#706C69] text-[#F2EFE7]">
      {/* Elevated Taupe Consultation Banner */}
      <div className="border-b border-[#95918B]/40 bg-[#585452]">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-6 py-12 md:flex-row md:items-center">
          <div>
            <p className="text-[11px] font-semibold tracking-[0.22em] text-[#BFB79C] uppercase">
              {SITE_INFO.ctaAvailability}
            </p>
            <h2 className="mt-2 font-serif text-3xl font-light text-white sm:text-4xl">
              Let’s Bring Your Vision to Life
            </h2>
            <p className="mt-2 max-w-xl text-sm text-[#DDD9CE]">
              Visit our San Jose showroom inside Apex Marble in Tile Mile or book a private design consultation.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3.5">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 border border-[#DDD9CE] bg-[#DDD9CE] px-7 py-3.5 text-xs font-semibold tracking-[0.18em] text-[#3E3A39] uppercase transition-colors hover:bg-[#4C4847] hover:text-[#DDD9CE]"
            >
              <span>Get Started</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <a
              href={SITE_INFO.phoneHref}
              className="inline-flex items-center gap-2 border border-[#DDD9CE]/75 bg-[#4C4847] px-6 py-3.5 text-xs font-medium tracking-[0.16em] text-[#DDD9CE] uppercase transition-colors hover:bg-[#DDD9CE] hover:text-[#3E3A39]"
            >
              <Phone className="h-3.5 w-3.5 text-[#BFB79C]" aria-hidden="true" />
              <span>{SITE_INFO.phoneAlt}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Footer Grid (matching #SITE_FOOTER #706C69 on cabinetvisions.com) */}
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-6 py-16 md:grid-cols-2 lg:grid-cols-12">
        {/* Brand Identity Column */}
        <div className="lg:col-span-4">
          <Link to="/" className="group inline-flex" aria-label="Cabinet Visions — Home">
            <BrandLogo size="md" />
          </Link>

          <p className="mt-6 max-w-sm text-sm leading-relaxed text-[#F2EFE7]">
            {SITE_INFO.locationNote}. Crafting kitchen, bath, laundry, office, and bespoke cabinetry spaces designed to last a lifetime.
          </p>

          <a
            href={SITE_INFO.instagramUrl}
            target="_blank"
            rel="noreferrer noopener"
            className="mt-6 inline-flex items-center gap-2.5 border border-[#DDD9CE]/70 bg-[#4C4847] px-4 py-2 text-xs tracking-[0.12em] text-[#DDD9CE] transition-colors hover:bg-[#DDD9CE] hover:text-[#3E3A39]"
          >
            <Instagram className="h-4 w-4 text-[#BFB79C]" aria-hidden="true" />
            <span>Follow {SITE_INFO.instagramHandle}</span>
          </a>
        </div>

        {/* Navigation Column */}
        <div className="lg:col-span-2">
          <h3 className="font-sans text-[11px] font-semibold tracking-[0.2em] text-white uppercase">
            Explore
          </h3>
          <ul className="mt-5 space-y-3 text-sm text-[#F2EFE7]">
            {NAV_ITEMS.map((item) => (
              <li key={item.to}>
                <Link to={item.to} className="transition-colors hover:text-white hover:underline underline-offset-4">
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <Link to="/privacy-policy" className="transition-colors hover:text-white hover:underline underline-offset-4">
                Privacy Policy
              </Link>
            </li>
          </ul>
        </div>

        {/* Showroom & Hours Column */}
        <div className="lg:col-span-3">
          <h3 className="font-sans text-[11px] font-semibold tracking-[0.2em] text-white uppercase">
            Showroom &amp; Contact
          </h3>
          <ul className="mt-5 space-y-3.5 text-sm text-[#F2EFE7]">
            <li>
              <a
                href={SITE_INFO.mapsUrl}
                target="_blank"
                rel="noreferrer noopener"
                className="flex items-start gap-2.5 transition-colors hover:text-white"
              >
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#DDD9CE]" aria-hidden="true" />
                <span>
                  <span className="font-medium text-white">{SITE_INFO.addressShort}</span>
                  <span className="block text-xs text-[#EAE6DC]">Inside Apex Marble · Tile Mile</span>
                </span>
              </a>
            </li>
            <li>
              <a
                href={SITE_INFO.phoneHref}
                className="flex items-center gap-2.5 transition-colors hover:text-white"
              >
                <Phone className="h-4 w-4 shrink-0 text-[#DDD9CE]" aria-hidden="true" />
                <span>{SITE_INFO.phoneAlt}</span>
              </a>
            </li>
            <li>
              <a
                href={SITE_INFO.emailHref}
                className="flex items-center gap-2.5 transition-colors hover:text-white"
              >
                <Mail className="h-4 w-4 shrink-0 text-[#DDD9CE]" aria-hidden="true" />
                <span>{SITE_INFO.emailDisplay}</span>
              </a>
            </li>
            <li className="flex items-start gap-2.5">
              <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#DDD9CE]" aria-hidden="true" />
              <span>
                <span className="block font-medium text-white">Business Hours</span>
                <span className="block text-xs leading-relaxed text-[#F2EFE7]">
                  {SITE_INFO.hoursShort}
                </span>
                <span className="mt-0.5 block text-xs font-medium text-white">
                  {SITE_INFO.hoursNote}
                </span>
              </span>
            </li>
          </ul>
        </div>

        {/* Privacy Statement Column */}
        <div className="lg:col-span-3">
          <h3 className="font-sans text-[11px] font-semibold tracking-[0.2em] text-white uppercase">
            Privacy Policy
          </h3>
          <p className="mt-5 text-xs leading-relaxed text-[#F2EFE7]">
            {SITE_INFO.privacySummary} For full details, see our{' '}
            <Link
              to="/privacy-policy"
              className="font-medium text-white underline decoration-[#DDD9CE] underline-offset-4 transition-colors hover:text-[#DDD9CE]"
            >
              Privacy Policy
            </Link>
            .
          </p>
        </div>
      </div>

      {/* Bottom Legal Bar */}
      <div className="border-t border-[#95918B]/35 bg-[#3E3A39]">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-6 py-5 text-xs text-[#B9B5AC] sm:flex-row">
          <p>{SITE_INFO.copyright}</p>
          <p>San Jose · Santa Clara County · California</p>
        </div>
      </div>
    </footer>
  );
}
