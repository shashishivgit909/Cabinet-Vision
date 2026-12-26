import { ArrowUpRight } from 'lucide-react';
import { VENDOR_PARTNERS } from '../data/siteData';

export function PartnerWall() {
  return (
    <section
      aria-labelledby="partners-heading"
      className="border-y border-[#E6DFD2] bg-[#F4EFE6] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="text-[11px] font-semibold tracking-[0.24em] text-[#8F6C46] uppercase">
              Curated Manufacturers &amp; Sister Company
            </p>
            <h2
              id="partners-heading"
              className="mt-2.5 font-serif text-4xl font-light text-[#3A352F] sm:text-5xl"
            >
              Our Vendor-Partners
            </h2>
          </div>
          <p className="max-w-md text-sm text-[#6E675E]">
            Click on the logos of each of our partners to learn more about them.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {VENDOR_PARTNERS.map((partner) => {
            const logoFilterClass =
              partner.logoType === 'white-to-dark'
                ? 'logo-warm-ink opacity-85 group-hover:opacity-100'
                : partner.logoType === 'full-color'
                  ? 'rounded-sm shadow-xs'
                  : 'opacity-85 group-hover:opacity-100';

            return (
              <a
                key={partner.name}
                href={partner.url}
                target="_blank"
                rel="noreferrer noopener"
                className="group relative flex flex-col justify-between border border-[#E6DFD2] bg-white p-7 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#B8966E] hover:shadow-xl hover:shadow-[#5E5343]/8"
              >
                <div className="flex items-start justify-between gap-3">
                  <span className="text-[10px] font-semibold tracking-[0.18em] text-[#8F6C46] uppercase">
                    {partner.category}
                  </span>
                  <ArrowUpRight
                    className="h-4 w-4 text-[#A49B8E] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#9C7A54]"
                    aria-hidden="true"
                  />
                </div>

                <div className="my-7 flex h-20 items-center justify-center">
                  <img
                    src={partner.logo}
                    alt={`${partner.name} logo`}
                    loading="lazy"
                    className={`max-h-16 max-w-[200px] object-contain transition-all duration-300 ${logoFilterClass}`}
                  />
                </div>

                <div className="border-t border-[#F0EAE0] pt-4">
                  <p className="text-sm font-medium text-[#3A352F]">{partner.name}</p>
                  <p className="mt-1 text-xs leading-relaxed text-[#6E675E]">{partner.summary}</p>
                </div>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
