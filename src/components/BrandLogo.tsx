import { SITE_INFO } from '../data/siteData';

interface BrandLogoProps {
  /**
   * - 'hero': Matches cabinetvisions.com exactly — vertical centered stack on mobile
   *           (CV monogram on top, wordmark & tagline centered below) and horizontal
   *           197:602 proportions on tablet/desktop. Identical across every page.
   * - 'footer': Same responsive vertical-mobile / horizontal-desktop lockup scaled for the footer.
   * - 'compact': Slim horizontal lockup for the scrolled sticky bar.
   */
  size?: 'compact' | 'footer' | 'hero';
  className?: string;
}

/**
 * Renders the official Cabinet Visions three-part logo lockup
 * (CV monogram + "Cabinet Visions" wordmark + full-width "THE PINNACLE OF DESIGN" tagline)
 * in pure white matching cabinetvisions.com across all pages and viewports.
 */
export function BrandLogo({ size = 'hero', className = '' }: BrandLogoProps) {
  if (size === 'compact') {
    return (
      <span
        className={`inline-flex w-full max-w-[168px] items-center gap-[3.2%] select-none sm:max-w-[190px] ${className}`}
      >
        <img
          src={SITE_INFO.logos.monogram}
          alt="Cabinet Visions logo"
          width={197}
          height={197}
          className="logo-brand-header aspect-square w-[23.9%] shrink-0 object-contain"
        />
        <span className="flex w-[73%] min-w-0 flex-col justify-center gap-1">
          <img
            src={SITE_INFO.logos.wordmark}
            alt="Cabinet Visions"
            width={602}
            height={81}
            className="logo-brand-header block h-auto w-full object-contain"
          />
          <img
            src={SITE_INFO.logos.tagline}
            alt="The Pinnacle of Design"
            width={600}
            height={26}
            className="logo-brand-header block h-auto w-full object-contain"
          />
        </span>
      </span>
    );
  }

  const isHero = size === 'hero';
  const containerMax = isHero
    ? 'sm:max-w-[560px] md:max-w-[700px] lg:max-w-[824px]'
    : 'sm:max-w-[540px] lg:max-w-[660px]';
  const mobileMonogramSize = isHero ? 'h-[168px] w-[168px]' : 'h-[124px] w-[124px]';

  return (
    <span
      className={`inline-flex w-full max-w-[300px] flex-col items-center gap-3 select-none sm:flex-row sm:gap-[3.2%] ${containerMax} ${className}`}
    >
      {/* Mobile: centered CV monogram on top (matching 190px in 320px canvas); Tablet/Desktop: 23.9% left */}
      <img
        src={SITE_INFO.logos.monogram}
        alt="Cabinet Visions logo"
        width={197}
        height={197}
        className={`logo-brand-header ${mobileMonogramSize} shrink-0 object-contain transition-transform duration-300 group-hover:scale-[1.02] sm:aspect-square sm:h-auto sm:w-[23.9%]`}
      />

      {/* Mobile: centered 280px wordmark + tagline stacked below; Tablet/Desktop: 73% right column */}
      <span className="flex w-full max-w-[280px] min-w-0 flex-col items-center justify-center gap-2.5 sm:w-[73%] sm:max-w-none sm:gap-[12px] lg:gap-[16px]">
        <img
          src={SITE_INFO.logos.wordmark}
          alt="Cabinet Visions"
          width={602}
          height={81}
          className="logo-brand-header block h-auto w-full object-contain"
        />
        <img
          src={SITE_INFO.logos.tagline}
          alt="The Pinnacle of Design"
          width={600}
          height={26}
          className="logo-brand-header block h-auto w-full object-contain"
        />
      </span>
    </span>
  );
}
