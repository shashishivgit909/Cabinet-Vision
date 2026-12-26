import { SITE_INFO } from '../data/siteData';

interface BrandLogoProps {
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

/**
 * Renders the clean, box-free Cabinet Visions three-part logo lockup
 * (CV monogram + "Cabinet Visions" wordmark + full-width "THE PINNACLE OF DESIGN" tagline)
 * in warm architectural espresso-taupe and champagne-bronze directly on light surfaces.
 */
export function BrandLogo({ size = 'sm', className = '' }: BrandLogoProps) {
  const sizes = {
    sm: {
      wrapper: 'gap-3 sm:gap-4',
      monogram: 'h-12 w-12 sm:h-14 sm:w-14',
      textCol: 'w-[175px] sm:w-[232px] gap-1.5 sm:gap-2',
    },
    md: {
      wrapper: 'gap-4 sm:gap-5',
      monogram: 'h-16 w-16 sm:h-[72px] sm:w-[72px]',
      textCol: 'w-[220px] sm:w-[276px] gap-2',
    },
    lg: {
      wrapper: 'gap-5 sm:gap-6',
      monogram: 'h-20 w-20 sm:h-24 sm:w-24',
      textCol: 'w-[250px] sm:w-[320px] gap-2.5',
    },
  }[size];

  return (
    <span className={`inline-flex items-center ${sizes.wrapper} ${className}`}>
      <img
        src={SITE_INFO.logos.monogram}
        alt="Cabinet Visions logo"
        width={197}
        height={197}
        className={`logo-warm-ink ${sizes.monogram} shrink-0 object-contain transition-transform duration-300 group-hover:scale-105`}
      />
      <span className={`flex flex-col justify-center ${sizes.textCol}`}>
        <img
          src={SITE_INFO.logos.wordmark}
          alt="Cabinet Visions"
          width={602}
          height={81}
          className="logo-warm-ink h-auto w-full object-contain"
        />
        <img
          src={SITE_INFO.logos.tagline}
          alt="The Pinnacle of Design"
          width={600}
          height={26}
          className="logo-warm-bronze h-auto w-full object-contain opacity-90"
        />
      </span>
    </span>
  );
}
