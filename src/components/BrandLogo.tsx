import { SITE_INFO } from '../data/siteData';

interface BrandLogoProps {
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'hero';
  className?: string;
}

/**
 * Renders the official Cabinet Visions three-part logo lockup
 * (CV monogram + "Cabinet Visions" wordmark + full-width "THE PINNACLE OF DESIGN" tagline)
 * in the exact pure white header color used on cabinetvisions.com across all placements.
 */
export function BrandLogo({ size = 'sm', className = '' }: BrandLogoProps) {
  if (size === 'hero') {
    return (
      <span
        className={`inline-flex w-full max-w-[820px] items-center justify-center gap-3.5 sm:gap-6 md:gap-8 lg:gap-9 ${className}`}
      >
        <img
          src={SITE_INFO.logos.monogram}
          alt="Cabinet Visions logo"
          width={197}
          height={197}
          className="logo-brand-header h-16 w-16 shrink-0 object-contain transition-transform duration-300 group-hover:scale-[1.02] sm:h-28 sm:w-28 md:h-36 md:w-36 lg:h-[188px] lg:w-[188px]"
        />
        <span className="flex min-w-0 flex-1 flex-col justify-center gap-2 sm:gap-3.5 md:gap-4 lg:gap-5">
          <img
            src={SITE_INFO.logos.wordmark}
            alt="Cabinet Visions"
            width={602}
            height={81}
            className="logo-brand-header h-auto w-full max-w-[600px] object-contain"
          />
          <img
            src={SITE_INFO.logos.tagline}
            alt="The Pinnacle of Design"
            width={600}
            height={26}
            className="logo-brand-header h-auto w-full max-w-[600px] object-contain"
          />
        </span>
      </span>
    );
  }

  const sizes = {
    xs: {
      wrapper: 'gap-2.5',
      monogram: 'h-8 w-8',
      textCol: 'w-[128px] gap-1',
    },
    sm: {
      wrapper: 'gap-3 sm:gap-4',
      monogram: 'h-10 w-10 sm:h-12 sm:w-12',
      textCol: 'w-[155px] sm:w-[205px] gap-1.5',
    },
    md: {
      wrapper: 'gap-3.5 sm:gap-5',
      monogram: 'h-14 w-14 sm:h-[72px] sm:w-[72px]',
      textCol: 'w-[195px] sm:w-[270px] gap-2',
    },
    lg: {
      wrapper: 'gap-5 sm:gap-6',
      monogram: 'h-20 w-20 sm:h-24 sm:w-24',
      textCol: 'w-[240px] sm:w-[320px] gap-2.5',
    },
  }[size];

  return (
    <span className={`inline-flex max-w-full items-center ${sizes.wrapper} ${className}`}>
      <img
        src={SITE_INFO.logos.monogram}
        alt="Cabinet Visions logo"
        width={197}
        height={197}
        className={`logo-brand-header ${sizes.monogram} shrink-0 object-contain transition-transform duration-300 group-hover:scale-105`}
      />
      <span className={`flex min-w-0 flex-col justify-center ${sizes.textCol}`}>
        <img
          src={SITE_INFO.logos.wordmark}
          alt="Cabinet Visions"
          width={602}
          height={81}
          className="logo-brand-header h-auto w-full object-contain"
        />
        <img
          src={SITE_INFO.logos.tagline}
          alt="The Pinnacle of Design"
          width={600}
          height={26}
          className="logo-brand-header h-auto w-full object-contain"
        />
      </span>
    </span>
  );
}
