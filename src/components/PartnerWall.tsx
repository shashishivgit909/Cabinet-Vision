import { VENDOR_PARTNERS } from '../data/siteData';

export function PartnerWall() {
  return (
    <section
      aria-labelledby="partners-heading"
      className="border-y border-[#706C69]/55 bg-[#433F3E] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="text-[11px] font-semibold tracking-[0.24em] text-[#BFB79C] uppercase">
              Curated Manufacturers &amp; Sister Company
            </p>
            <h2
              id="partners-heading"
              className="mt-2.5 font-serif text-4xl font-light text-[#DDD9CE] sm:text-5xl"
            >
              Our Vendor-Partners
            </h2>
          </div>
          <p className="max-w-md text-sm text-[#B9B5AC]">
            Click on the logos of each of our partners to learn more about them.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-2 gap-5 sm:grid-cols-3">
          {VENDOR_PARTNERS.map((partner) => {
            const isLightPlate = partner.logoType === 'light-plate';
            const logoFilterClass =
              partner.logoType === 'dark-original'
                ? 'partner-logo-invert opacity-90 group-hover:opacity-100'
                : partner.logoType === 'full-color'
                  ? 'rounded-sm shadow-sm'
                  : 'opacity-90 group-hover:opacity-100';

            return (
              <a
                key={partner.slug}
                href={partner.url}
                target="_blank"
                rel="noreferrer noopener"
                aria-label={`Visit ${partner.name} website`}
                title={partner.name}
                className="group flex h-36 items-center justify-center border border-[#706C69]/60 bg-[#4C4847] px-6 py-8 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#BFB79C] hover:bg-[#555150] hover:shadow-xl hover:shadow-black/25 sm:h-40 sm:px-8"
              >
                {isLightPlate ? (
                  <span className="inline-flex items-center justify-center rounded-sm bg-[#DDD9CE] px-4 py-2.5 shadow-xs transition-transform duration-300 group-hover:scale-105">
                    <img
                      src={partner.logo}
                      alt={`${partner.name} logo`}
                      loading="lazy"
                      className="max-h-12 max-w-[180px] object-contain"
                    />
                  </span>
                ) : (
                  <img
                    src={partner.logo}
                    alt={`${partner.name} logo`}
                    loading="lazy"
                    className={`max-h-16 max-w-[200px] object-contain transition-all duration-300 group-hover:scale-105 ${logoFilterClass}`}
                  />
                )}
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
