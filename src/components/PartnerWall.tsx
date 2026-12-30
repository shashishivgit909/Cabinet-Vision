import { VENDOR_PARTNERS } from '../data/siteData';

export function PartnerWall() {
  return (
    <section
      aria-labelledby="partners-heading"
      className="bg-[#4C4847] py-14 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-3 md:flex-row md:items-end">
          <h2
            id="partners-heading"
            className="font-serif text-3xl font-light text-[#DDD9CE] sm:text-4xl lg:text-5xl"
          >
            Our Vendor-Partners
          </h2>
          <p className="max-w-md text-xs text-[#B9B5AC] sm:text-sm">
            Click on the logos of each of our partners to learn more about them.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-2 gap-3.5 sm:mt-10 sm:grid-cols-3 sm:gap-5">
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
                className="group flex h-28 items-center justify-center border border-[#706C69]/60 bg-[#433F3E] px-4 py-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#BFB79C] hover:bg-[#555150] hover:shadow-xl hover:shadow-black/25 sm:h-36 sm:px-7 sm:py-7 lg:h-40"
              >
                {isLightPlate ? (
                  <span className="inline-flex items-center justify-center rounded-sm bg-[#DDD9CE] px-3 py-2 shadow-xs transition-transform duration-300 group-hover:scale-105 sm:px-4 sm:py-2.5">
                    <img
                      src={partner.logo}
                      alt={`${partner.name} logo`}
                      loading="lazy"
                      className="max-h-10 max-w-[130px] object-contain sm:max-h-12 sm:max-w-[180px]"
                    />
                  </span>
                ) : (
                  <img
                    src={partner.logo}
                    alt={`${partner.name} logo`}
                    loading="lazy"
                    className={`max-h-12 max-w-[140px] object-contain transition-all duration-300 group-hover:scale-105 sm:max-h-16 sm:max-w-[200px] ${logoFilterClass}`}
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
