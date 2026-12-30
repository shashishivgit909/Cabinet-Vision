import { Link } from 'react-router-dom';
import { MapPin } from 'lucide-react';
import { SITE_INFO } from '../data/siteData';

/**
 * Exact Cabinet Visions footer matching cabinetvisions.com (#SITE_FOOTER / Footer Embed):
 * - Signature #67635E warm slate-taupe canvas
 * - Centered pure-white CV monogram + Cabinet Visions wordmark + THE PINNACLE OF DESIGN tagline
 * - "Available via onsite and Appointment" + pill "Get Started" CTA
 * - 3-column info grid: Phone & Email | Location & Socials (YouTube, Instagram, Facebook) | Copyright & Business Hours
 * - Bottom Privacy Policy bar
 */
export function Footer() {
  return (
    <footer
      role="contentinfo"
      className="w-full border-t border-white/15 bg-[#67635E] text-[#F6F3EC]"
    >
      <div className="mx-auto flex max-w-6xl flex-col gap-9 px-5 pt-10 pb-8 sm:gap-10 sm:px-6 sm:pt-12 sm:pb-9">
        {/* Top Brand Banner (pure white header logo color kept identical everywhere) */}
        <div className="flex flex-col items-center justify-center gap-5 text-center sm:flex-row sm:gap-9 lg:gap-11">
          <Link
            to="/"
            aria-label="Cabinet Visions — Home"
            className="group inline-flex shrink-0 items-center justify-center transition-transform duration-200 hover:-translate-y-0.5"
          >
            <img
              src={SITE_INFO.logos.monogram}
              alt="Cabinet Visions logo"
              width={197}
              height={197}
              className="logo-brand-header h-24 w-24 object-contain sm:h-32 sm:w-32 lg:h-40 lg:w-40"
            />
          </Link>

          <div className="flex max-w-[620px] flex-col items-center text-center">
            <Link
              to="/"
              aria-label="Cabinet Visions"
              className="flex w-full flex-col items-center gap-2.5 sm:gap-3"
            >
              <img
                src={SITE_INFO.logos.wordmark}
                alt="Cabinet Visions"
                width={602}
                height={81}
                className="logo-brand-header h-auto w-full max-w-[300px] object-contain sm:max-w-[440px] lg:max-w-[540px]"
              />
              <img
                src={SITE_INFO.logos.tagline}
                alt="The Pinnacle of Design"
                width={600}
                height={26}
                className="logo-brand-header h-auto w-full max-w-[280px] object-contain sm:max-w-[420px] lg:max-w-[520px]"
              />
            </Link>

            <div className="mt-5 flex flex-col items-center justify-center gap-3 sm:mt-6 sm:flex-row sm:flex-wrap sm:gap-6">
              <span className="text-sm font-semibold tracking-wide text-[#F4EFE6] sm:text-base">
                {SITE_INFO.ctaAvailability}
              </span>
              <Link
                to="/contact"
                className="inline-flex items-center justify-center rounded-full border border-[#E6E0D5] bg-[#46433F] px-7 py-2.5 text-sm font-semibold text-[#F4EFE6] shadow-md shadow-black/20 transition-all hover:-translate-y-0.5 hover:border-white hover:bg-white hover:text-[#2B2927]"
              >
                Get Started
              </Link>
            </div>
          </div>
        </div>

        {/* Middle 3-Column Info Grid */}
        <div className="grid grid-cols-1 items-start gap-7 pt-2 text-center sm:grid-cols-2 sm:text-left lg:grid-cols-12 lg:gap-8">
          {/* Column 1: Phone & Email */}
          <div className="flex flex-col items-center gap-2.5 font-serif text-xl leading-snug sm:items-start lg:col-span-3">
            <a
              href={SITE_INFO.phoneHref}
              className="text-white underline decoration-1 underline-offset-4 transition-colors hover:text-[#E5D3B3]"
            >
              {SITE_INFO.phoneAlt}
            </a>
            <a
              href={SITE_INFO.emailHref}
              className="text-white underline decoration-1 underline-offset-4 transition-colors hover:text-[#E5D3B3]"
            >
              {SITE_INFO.emailDisplay}
            </a>
          </div>

          {/* Column 2: Location & Social Icons */}
          <div className="flex flex-col items-center gap-5 sm:items-start lg:col-span-5">
            <a
              href={SITE_INFO.mapsUrl}
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex items-center gap-3 text-sm font-semibold text-[#F4EFE6] underline underline-offset-4 transition-colors hover:text-[#E5D3B3] sm:text-base"
            >
              <span
                aria-hidden="true"
                className="inline-flex h-9 w-10 shrink-0 items-center justify-center rounded-lg bg-[#F4F1EA] text-[#232323] shadow-sm"
              >
                <MapPin className="h-5 w-5" />
              </span>
              <span>{SITE_INFO.addressShort}</span>
            </a>

            <div className="flex items-center gap-4 sm:pl-12">
              {/* YouTube */}
              <a
                href="https://www.youtube.com/@CabinetVisions/shorts"
                target="_blank"
                rel="noreferrer noopener"
                aria-label="Cabinet Visions on YouTube"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#FF0000] text-white shadow-md shadow-black/25 transition-transform hover:-translate-y-0.5 hover:scale-105"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                </svg>
              </a>

              {/* Instagram */}
              <a
                href={SITE_INFO.instagramUrl}
                target="_blank"
                rel="noreferrer noopener"
                aria-label="Cabinet Visions on Instagram"
                style={{
                  background:
                    'radial-gradient(circle at 30% 107%, #fdf497 0%, #fdf497 5%, #fd5949 45%, #d6249f 60%, #285AEB 90%)',
                }}
                className="inline-flex h-11 w-11 items-center justify-center rounded-full text-white shadow-md shadow-black/25 transition-transform hover:-translate-y-0.5 hover:scale-105"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                </svg>
              </a>

              {/* Facebook */}
              <a
                href="https://www.facebook.com/people/Cabinet-Visions/61588783948554/"
                target="_blank"
                rel="noreferrer noopener"
                aria-label="Cabinet Visions on Facebook"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#1877F2] text-white shadow-md shadow-black/25 transition-transform hover:-translate-y-0.5 hover:scale-105"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Column 3: Copyright & Business Hours */}
          <div className="flex flex-col items-center gap-1 font-serif text-lg leading-snug text-[#EAE5DC] sm:col-span-2 sm:border-t sm:border-white/10 sm:pt-4 sm:text-center lg:col-span-4 lg:items-start lg:border-t-0 lg:pt-0 lg:text-left">
            <p>{SITE_INFO.copyright}</p>
            <p className="font-semibold text-white">Business Hours</p>
            <p>{SITE_INFO.hoursShort}</p>
            <p>{SITE_INFO.hoursNote}</p>
          </div>
        </div>

        {/* Bottom Privacy Policy Bar */}
        <div className="border-t border-white/15 pt-4 text-center font-serif text-base leading-relaxed text-[#F2EFE9] sm:text-left sm:text-lg">
          <div>
            <Link
              to="/privacy-policy"
              className="text-white underline underline-offset-4 transition-colors hover:text-[#E5D3B3]"
            >
              Privacy Policy:
            </Link>
          </div>
          <p className="mt-1">
            {SITE_INFO.privacySummary} For full details, see our{' '}
            <Link
              to="/privacy-policy"
              className="text-white underline underline-offset-4 transition-colors hover:text-[#E5D3B3]"
            >
              Privacy Policy
            </Link>
            .
          </p>
        </div>
      </div>
    </footer>
  );
}
