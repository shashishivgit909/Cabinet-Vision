import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, Clock, Instagram, ArrowUpRight } from 'lucide-react';
import { NAV_ITEMS, SITE_INFO } from '../data/siteData';
import { BrandLogo } from './BrandLogo';

export function Footer() {
  return (
    <footer className="border-t border-[#E4DDD0] bg-[#EFEAE0] text-[#4C453D]">
      {/* Warm Linen Consultation Banner */}
      <div className="border-b border-[#E2DACB] bg-[#F7F3EB]">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-6 py-12 md:flex-row md:items-center">
          <div>
            <p className="text-[11px] font-semibold tracking-[0.22em] text-[#8F6C46] uppercase">
              {SITE_INFO.ctaAvailability}
            </p>
            <h2 className="mt-2 font-serif text-3xl font-light text-[#3A352F] sm:text-4xl">
              Let’s Bring Your Vision to Life
            </h2>
            <p className="mt-2 max-w-xl text-sm text-[#6E675E]">
              Visit our San Jose showroom inside Apex Marble in Tile Mile or book a private design consultation.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3.5">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 bg-[#9C7A54] px-7 py-3.5 text-xs font-medium tracking-[0.18em] text-white uppercase transition-colors hover:bg-[#826341]"
            >
              <span>Get Started</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <a
              href={SITE_INFO.phoneHref}
              className="inline-flex items-center gap-2 border border-[#D4CBB8] bg-white px-6 py-3.5 text-xs font-medium tracking-[0.16em] text-[#3A352F] uppercase transition-colors hover:border-[#9C7A54] hover:text-[#826341]"
            >
              <Phone className="h-3.5 w-3.5 text-[#9C7A54]" aria-hidden="true" />
              <span>{SITE_INFO.phoneAlt}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Footer Grid */}
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-6 py-16 md:grid-cols-2 lg:grid-cols-12">
        {/* Brand Identity Column */}
        <div className="lg:col-span-4">
          <Link to="/" className="group inline-flex" aria-label="Cabinet Visions — Home">
            <BrandLogo size="md" />
          </Link>

          <p className="mt-6 max-w-sm text-sm leading-relaxed text-[#665F56]">
            {SITE_INFO.locationNote}. Crafting kitchen, bath, laundry, office, and bespoke cabinetry spaces designed to last a lifetime.
          </p>

          <a
            href={SITE_INFO.instagramUrl}
            target="_blank"
            rel="noreferrer noopener"
            className="mt-6 inline-flex items-center gap-2.5 border border-[#D8CFC0] bg-[#FCFBF8] px-4 py-2 text-xs tracking-[0.12em] text-[#4C453D] transition-colors hover:border-[#9C7A54] hover:text-[#826341]"
          >
            <Instagram className="h-4 w-4 text-[#9C7A54]" aria-hidden="true" />
            <span>Follow {SITE_INFO.instagramHandle}</span>
          </a>
        </div>

        {/* Navigation Column */}
        <div className="lg:col-span-2">
          <h3 className="font-sans text-[11px] font-semibold tracking-[0.2em] text-[#8F6C46] uppercase">
            Explore
          </h3>
          <ul className="mt-5 space-y-3 text-sm text-[#5C554C]">
            {NAV_ITEMS.map((item) => (
              <li key={item.to}>
                <Link to={item.to} className="transition-colors hover:text-[#826341]">
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <Link to="/privacy-policy" className="transition-colors hover:text-[#826341]">
                Privacy Policy
              </Link>
            </li>
          </ul>
        </div>

        {/* Showroom & Hours Column */}
        <div className="lg:col-span-3">
          <h3 className="font-sans text-[11px] font-semibold tracking-[0.2em] text-[#8F6C46] uppercase">
            Showroom &amp; Contact
          </h3>
          <ul className="mt-5 space-y-3.5 text-sm text-[#5C554C]">
            <li>
              <a
                href={SITE_INFO.mapsUrl}
                target="_blank"
                rel="noreferrer noopener"
                className="flex items-start gap-2.5 transition-colors hover:text-[#826341]"
              >
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#9C7A54]" aria-hidden="true" />
                <span>
                  <span className="font-medium text-[#3A352F]">{SITE_INFO.addressShort}</span>
                  <span className="block text-xs text-[#7A7266]">Inside Apex Marble · Tile Mile</span>
                </span>
              </a>
            </li>
            <li>
              <a
                href={SITE_INFO.phoneHref}
                className="flex items-center gap-2.5 transition-colors hover:text-[#826341]"
              >
                <Phone className="h-4 w-4 shrink-0 text-[#9C7A54]" aria-hidden="true" />
                <span>{SITE_INFO.phoneAlt}</span>
              </a>
            </li>
            <li>
              <a
                href={SITE_INFO.emailHref}
                className="flex items-center gap-2.5 transition-colors hover:text-[#826341]"
              >
                <Mail className="h-4 w-4 shrink-0 text-[#9C7A54]" aria-hidden="true" />
                <span>{SITE_INFO.emailDisplay}</span>
              </a>
            </li>
            <li className="flex items-start gap-2.5">
              <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#9C7A54]" aria-hidden="true" />
              <span>
                <span className="block font-medium text-[#3A352F]">Business Hours</span>
                <span className="block text-xs leading-relaxed text-[#665F56]">
                  {SITE_INFO.hoursShort}
                </span>
                <span className="mt-0.5 block text-xs font-medium text-[#8F6C46]">
                  {SITE_INFO.hoursNote}
                </span>
              </span>
            </li>
          </ul>
        </div>

        {/* Privacy Statement Column */}
        <div className="lg:col-span-3">
          <h3 className="font-sans text-[11px] font-semibold tracking-[0.2em] text-[#8F6C46] uppercase">
            Privacy Policy
          </h3>
          <p className="mt-5 text-xs leading-relaxed text-[#665F56]">
            {SITE_INFO.privacySummary} For full details, see our{' '}
            <Link
              to="/privacy-policy"
              className="font-medium text-[#3A352F] underline decoration-[#9C7A54]/70 underline-offset-4 transition-colors hover:text-[#826341]"
            >
              Privacy Policy
            </Link>
            .
          </p>
        </div>
      </div>

      {/* Bottom Legal Bar */}
      <div className="border-t border-[#E0D8C8] bg-[#E8E2D6]">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-6 py-5 text-xs text-[#6E675E] sm:flex-row">
          <p>{SITE_INFO.copyright}</p>
          <p>San Jose · Santa Clara County · California</p>
        </div>
      </div>
    </footer>
  );
}
