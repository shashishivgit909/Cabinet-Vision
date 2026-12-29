export interface NavItem {
  label: string;
  to: string;
}

export interface ShowcaseItem {
  id: string;
  title: string;
  subtitle?: string;
  brand: string;
  category: 'Häcker Modern' | 'Wood & Veneer' | 'Transitional & Classic' | 'Vanity & Specialty';
  image: string;
  description: string;
  featuredInShowroom?: boolean;
}

export interface PartnerItem {
  slug: string;
  name: string;
  category: string;
  url: string;
  logo: string;
  logoType: 'dark-original' | 'white-to-dark' | 'full-color' | 'light-plate';
  summary: string;
}

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  date: string;
  author: string;
  readTime: string;
  views: number;
  likes: number;
  image?: string;
  excerpt: string;
  highlights: string[];
  originalUrl: string;
}

export interface InstagramHighlight {
  id: string;
  title: string;
  tag: string;
  caption: string;
  image: string;
  url: string;
}

export const SITE_INFO = {
  brandName: 'Cabinet Visions Inc',
  shortName: 'Cabinet Visions',
  tagline: 'The Pinnacle of Design',
  addressShort: '1730 Junction Ave #40, San Jose',
  addressFull: '1730 Junction Ave Suite 40, San Jose, CA 95112',
  locationNote: 'Located inside Apex Marble warehouse in the Tile Mile area of San Jose, CA',
  mapsUrl: 'https://maps.app.goo.gl/rZjNFJUpXtZJhdqDA',
  mapsEmbedQuery: '1730+Junction+Ave+%2340,+San+Jose,+CA+95112',
  phoneDisplay: '(408) 707-3000',
  phoneAlt: '408-707-3000',
  phoneHref: 'tel:+14087073000',
  emailDisplay: 'info@cabinetvisions.com',
  emailHref: 'mailto:marketing@cabinetvisions.com',
  hoursShort: 'M–F: 8 AM–5 PM | Sat: 9 AM–5 PM | Sun: Closed',
  hoursNote: 'Appointments & Walk-Ins Welcome',
  contactAvailability:
    'Our availability is Monday through Saturday, 9am to 4:30pm, by appointment only. Closed Sunday.',
  ctaAvailability: 'Available via onsite and Appointment',
  instagramHandle: '@cabinetvisions',
  instagramUrl: 'https://www.instagram.com/cabinetvisions',
  copyright: '© 2025 Cabinet Visions. All Rights Reserved.',
  privacySummary:
    'Your trust matters. We collect only the information needed to provide our services, and we will never sell or share your personal data with third parties. Any information you provide stays private, secure, and in your control.',
  logos: {
    monogram: '/assets/brand/cv-monogram.png',
    wordmark: '/assets/brand/cabinet-visions-wordmark.png',
    tagline: '/assets/brand/pinnacle-of-design.png',
  },
} as const;

export const NAV_ITEMS: NavItem[] = [
  { label: 'Home', to: '/' },
  { label: 'About the Team', to: '/about-the-team' },
  { label: 'Gallery', to: '/gallery' },
  { label: 'Blog', to: '/blog' },
  { label: 'Contact', to: '/contact' },
];

export const ABOUT_HOME_COPY = {
  heading: 'About Us',
  paragraphs: [
    'Cabinet Visions is a leading cabinet showroom located in the Tile Mile area of San Jose, CA, and is known for its visionary approach to cabinet designs. With a passion for creating spaces that reflect individuality, we bring a fresh perspective to every project. At Cabinet Visions, we believe in crafting environments that inspire and elevate the human experience.',
    'In partnership with our sister company Apex Marble, and our amazing vendors, we are dedicated to offering a combination of cabinets, mirrors, stone, and tile for both retail and professional trade clients. Our mission is to provide exceptional products and design solutions that meet the unique needs of our clients, enhancing the way they interact with their surroundings.',
  ],
};

export const ABOUT_TEAM_COPY = {
  metaSubtitle:
    'Our team has decades of experience in helping clients realize their dreams for their home design.',
  visionHeading: 'Our Vision',
  missionHeading: 'Our Mission',
  missionText:
    'Cabinet Visions, along with our sister company Apex Marble, is committed to transforming spaces with high-quality cabinets, stone, and tile. We believe that great design not only adds aesthetic value but also enhances the functionality of every space. Our mission is to provide inspiring environments that elevate the human experience through exceptional craftsmanship and innovative designs.',
  whatWeDoHeading: 'What We Do',
  whatWeDoParagraphs: [
    'Cabinet Visions will work with you, your designers, your contractors, and other professionals involved with your project, to be sure that your space is transformed in the way you envisioned it. We strive to create true living spaces with you in mind. Bring us your plans, be prepared to walk through your project with us, and let us develop a design that works best for you.',
    'We are open to trade professionals as well, and are very protective of trade practices. We encourage the trade to stop by and talk with us about how we can help your clients achieve their dreams.',
  ],
  availabilityNote: 'We are currently available via onsite and appointment as well.',
  meetTeamHeading: 'Meet the Team',
};

export const SHOWCASE_ITEMS: ShowcaseItem[] = [
  {
    id: 'av-6070-blackwood',
    title: 'AV-6070 Blackwood Doorstyle',
    subtitle: 'Real Wood Veneer & Architectural Marble',
    brand: 'Häcker Kitchens',
    category: 'Wood & Veneer',
    image: '/assets/gallery/av6070-blackwood-hero.jpg',
    description:
      'Real wood veneered fronts on FPY wood composite substrate with 0.75" thickness, color-coordinated interiors, and matte 2-component polyurethane varnish from responsible forestry sources.',
    featuredInShowroom: true,
  },
  {
    id: 'hacker-eiche-elegant',
    title: 'Hacker Eiche Elegant',
    subtitle: 'Fluted Architectural Oak',
    brand: 'Häcker Kitchens',
    category: 'Wood & Veneer',
    image: '/assets/gallery/hacker-eiche-elegant.jpg',
    description:
      'Warm vertical fluted oak cabinetry framed by crisp charcoal architectural surrounds, recessed task lighting, and refined minimalist island proportions.',
  },
  {
    id: 'hacker-nussbaum-elegant',
    title: 'Hacker Nussbaum Elegant',
    subtitle: 'Walnut Wall & Matte Obsidian Island',
    brand: 'Häcker Kitchens',
    category: 'Wood & Veneer',
    image: '/assets/gallery/hacker-nussbaum-elegant.jpg',
    description:
      'Full-height book-matched walnut cabinetry paired with a handleless matte black sculptural island and integrated illuminated glass display shelving.',
  },
  {
    id: 'hacker-bronze-eiche-schwarz',
    title: 'Hacker Bronze & Eiche Schwarz',
    subtitle: 'Dark Oak & Brushed Metallic Bronze',
    brand: 'Häcker Kitchens',
    category: 'Häcker Modern',
    image: '/assets/gallery/hacker-bronze-eiche-schwarz.jpg',
    description:
      'Dramatic black brushed oak cabinetry elevated by luminous bronze accent doors and warm architectural ceiling cove lighting.',
  },
  {
    id: 'hacker-elegant-green',
    title: 'Hacker — Elegant Green',
    subtitle: 'Tailored Classic-Modern Kitchen',
    brand: 'Häcker Kitchens',
    category: 'Transitional & Classic',
    image: '/assets/gallery/hacker-elegant-green.jpg',
    description:
      'Deep botanical green full-height cabinetry and glass uppers balanced by a crisp white stone island and warm natural hardwood floors.',
  },
  {
    id: 'hacker-showcase-kitchen',
    title: 'Hacker Showcase Kitchen',
    subtitle: 'Natural Walnut & Architectural Color Block',
    brand: 'Häcker Kitchens',
    category: 'Häcker Modern',
    image: '/assets/gallery/hacker-showcase-kitchen.jpg',
    description:
      'Expressive horizontal-grain walnut island topped with veined white marble, complemented by architectural shelving and custom tonal wall panels.',
  },
  {
    id: 'hacker-schwarz',
    title: 'Hacker Schwarz',
    subtitle: 'Loft Matte Charcoal & Warm Oak Island',
    brand: 'Häcker Kitchens',
    category: 'Häcker Modern',
    image: '/assets/gallery/hacker-schwarz.jpg',
    description:
      'Double-height loft composition pairing floor-to-ceiling matte charcoal cabinetry, a Calacatta backsplash, illuminated glass vitrine, and a solid oak island.',
  },
  {
    id: 'hacker-black-star',
    title: 'Hacker Black Star',
    subtitle: 'Textured Slate & Metallic Steel',
    brand: 'Häcker Kitchens',
    category: 'Häcker Modern',
    image: '/assets/gallery/hacker-black-star.jpg',
    description:
      'Tactile slate-textured cabinetry paired with brushed stainless fronts and rich walnut wall paneling for an ultra-contemporary culinary studio.',
  },
  {
    id: 'hacker-graphite',
    title: 'Hacker — Graphite',
    subtitle: 'Transitional Slate Cabinetry & Bright Stone',
    brand: 'Häcker Kitchens',
    category: 'Transitional & Classic',
    image: '/assets/gallery/hacker-graphite.jpg',
    description:
      'Soft graphite shaker cabinetry, fluted range hood detailing, and expansive white stone surfaces bathed in natural daylight.',
  },
  {
    id: 'timberline-vanity',
    title: 'Timberline',
    subtitle: 'Timberline — See this in our showroom!',
    brand: 'Timberline',
    category: 'Vanity & Specialty',
    image: '/assets/gallery/timberline-vanity.png',
    description:
      'Furniture-grade sage bath vanity featuring tapered turned legs, full-extension drawers, matte architectural pulls, and crisp stone countertop.',
    featuredInShowroom: true,
  },
];

export const VENDOR_PARTNERS: PartnerItem[] = [
  {
    slug: 'hacker-kitchens',
    name: 'Häcker Kitchens',
    category: 'German Architectural Cabinetry',
    url: 'https://www.hackerkitchens.us/',
    logo: '/assets/partners/hacker.png',
    logoType: 'dark-original',
    summary: 'Precision-engineered German modern kitchens, real wood veneers, and handleless ART series.',
  },
  {
    slug: 'bridgewood-cabinetry',
    name: 'Bridgewood Cabinetry',
    category: 'Custom & Semi-Custom Cabinetry',
    url: 'https://bridgewoodcabinetry.com/',
    logo: '/assets/partners/bridgewood.png',
    logoType: 'white-to-dark',
    summary: 'American-crafted custom cabinetry designed for kitchens, baths, and bespoke living spaces.',
  },
  {
    slug: 'canyon-creek',
    name: 'Canyon Creek',
    category: 'Cabinetry Collections',
    url: 'https://www.canyoncreek.com/',
    logo: '/assets/partners/canyon-creek.png',
    logoType: 'white-to-dark',
    summary: 'Frameless and framed cabinetry engineered for versatile style, finish depth, and longevity.',
  },
  {
    slug: 'stoll-industries',
    name: 'Stoll Industries',
    category: 'Range Hoods & Metalwork',
    url: 'https://www.stollindustries.com/',
    logo: '/assets/partners/stoll.png',
    logoType: 'white-to-dark',
    summary: 'Handcrafted architectural metal range hoods, shelving, and custom interior accents.',
  },
  {
    slug: 'electric-mirror',
    name: 'Electric Mirror',
    category: 'Lighted Mirrors & Bath Tech',
    url: 'https://electricmirror.com/',
    logo: '/assets/partners/electric-mirror.png',
    logoType: 'white-to-dark',
    summary: 'Luxury illuminated mirrors and bath technology—available to experience in our showroom.',
  },
  {
    slug: 'timberline',
    name: 'Timberline',
    category: 'Bath Vanities & Furniture',
    url: 'https://timberlinebp.com/',
    logo: '/assets/partners/timberline.svg',
    logoType: 'dark-original',
    summary: 'Refined bath vanities and storage craftsmanship—featured live in our San Jose showroom.',
  },
  {
    slug: 'berenson-hardware',
    name: 'Berenson Hardware',
    category: 'Decorative Cabinet Hardware',
    url: 'https://www.berensonhardware.com/',
    logo: '/assets/partners/berenson.png',
    logoType: 'dark-original',
    summary: 'Architectural pulls, knobs, and tactile hardware finishes to complete every cabinetry detail.',
  },
  {
    slug: 'kitchen-cabinet-distributors',
    name: 'Kitchen Cabinet Distributors',
    category: 'KCD Cabinetry',
    url: 'https://www.kcdus.com/',
    logo: '/assets/partners/kcd.svg',
    logoType: 'light-plate',
    summary: 'Dependable, stylish kitchen and bath cabinetry lines crafted for streamlined residential projects.',
  },
  {
    slug: 'apex-marble',
    name: 'Apex Marble, Inc.',
    category: 'Sister Company · Stone & Tile',
    url: 'https://apexmarbleinc.com/',
    logo: '/assets/partners/apex-marble.jpg',
    logoType: 'full-color',
    summary: 'Our sister company sharing 1730 Junction Ave—curating fine natural stone, quartz, and tile.',
  },
];

export const COLLECTION_PARTNERS = VENDOR_PARTNERS.filter((partner) =>
  SHOWCASE_ITEMS.some((item) => item.brand === partner.name)
);

export function getPartnerByBrand(brand: string): PartnerItem | undefined {
  return VENDOR_PARTNERS.find((partner) => partner.name === brand);
}

export function getPartnerCollectionItems(partnerName: string): ShowcaseItem[] {
  return SHOWCASE_ITEMS.filter((item) => item.brand === partnerName);
}

export const FEATURED_SPOTLIGHT = {
  eyebrow: 'Showroom Material Spotlight · @cabinetvisions',
  title: 'AV-6070 Blackwood Doorstyle',
  image: '/assets/gallery/av6070-blackwood-hero.jpg',
  specs: [
    { label: 'Surface', value: 'Real wood veneered' },
    { label: 'Substrate', value: 'Substrate wood composite board (FPY)' },
    { label: 'Rear Side', value: 'Color-coordinated' },
    { label: 'Edging Material', value: 'Veneer edges on all sides' },
    { label: 'Door Thickness', value: '0.75"' },
  ],
  details:
    'The fronts are varnished on both sides of the door with a mat 2 component varnish (varnish mixes a resin base with a catalyst/hardener right before application to cure into a tough, chemical- and moisture-resistant flat finish.) Only waterproof dispersion adhesives are used. Stains are used to achieve the desired surface colour. Polyurethane-based varnish is applied to seal the surfaces. Hacker only use wood products, especially the real wood veneered materials from responsible sources. It is ensured that their products do not include wood from illegal felling.',
  instagramPostUrl: 'https://www.instagram.com/p/DhRH0JYmVIn/',
};

export const SHOWROOM_COLLECTIONS_HIGHLIGHTS: InstagramHighlight[] = [
  {
    id: 'art-polymer-glass',
    title: 'Häcker ART Polymer Glass (AV 5015-GL)',
    tag: 'Newest Showroom Arrival · Metallic Brown',
    caption:
      'Handleless minimalist series available in 8 colors including Crystal White, Misty Grey, Sand Beige, Metallic Sand Grey, Metallic Olive Green, Metallic Brown (Newest Arrival), Metallic Stone Grey, and Metallic Carbon.',
    image: '/assets/gallery/hacker-bronze-eiche-schwarz.jpg',
    url: 'https://www.instagram.com/cabinetvisions',
  },
  {
    id: 'satin-lacquer',
    title: 'New Häcker Satin Lacquer Door Styles',
    tag: 'Gentian Blue · Oxide Red · Caramel',
    caption:
      'Solvent-free, UV-resistant satin lacquer finish with Anti-Fingerprint microsurface technology, PUResist moisture protection, and formaldehyde-free water-soluble lacquers.',
    image: '/assets/gallery/hacker-showcase-kitchen.jpg',
    url: 'https://www.instagram.com/cabinetvisions',
  },
  {
    id: 'blackwood-veneer',
    title: 'AV-6070 Blackwood Real Wood Veneer',
    tag: 'Responsible Forestry · 0.75" Fronts',
    caption:
      'Sealed with polyurethane-based matte two-component varnish and waterproof dispersion adhesives for lasting chemical and moisture resistance.',
    image: '/assets/gallery/av6070-blackwood-hero.jpg',
    url: 'https://www.instagram.com/p/DhRH0JYmVIn/',
  },
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: 'tariffs-good-news',
    slug: 'a-note-about-tariffs-and-some-good-news-for-our-clients',
    title: 'A Note About Tariffs — and Some Good News for Our Clients',
    date: 'Oct 28, 2025',
    author: 'Staff',
    readTime: '2 min read',
    views: 23,
    likes: 1,
    image: '/assets/gallery/hacker-nussbaum-elegant.jpg',
    excerpt:
      'If you’ve been watching cabinet and hardware prices climb lately, you’re not alone. We feel it, too. Across the building and remodeling industry, tariffs have added new layers of cost and complexity — making some homeowners pause and wonder if now is really the right time to move forward with their projects. At Cabinet Visions, we completely understand that hesitation. That’s why we took the time to reach out to each of our vendors to find out exactly how they’re responding to these changes.',
    highlights: [
      'Direct communication with our cabinetry and hardware vendor-partners to provide transparent pricing guidance.',
      'Flexible domestic and European options—from American-made lines like Bridgewood and Canyon Creek to German-engineered Häcker Kitchens.',
      'Visit our San Jose showroom inside Apex Marble to review lead times, options, and current vendor updates for your project.',
    ],
    originalUrl:
      'https://www.cabinetvisions.com/post/a-note-about-tariffs-and-some-good-news-for-our-clients',
  },
  {
    id: 'choosing-your-countertop',
    slug: 'choosing-your-countertop',
    title: 'Choosing Your Countertop',
    date: 'Oct 23, 2025',
    author: 'Staff',
    readTime: '2 min read',
    views: 158,
    likes: 2,
    image: '/assets/blog/choosing-your-countertop.webp',
    excerpt:
      'We recently had a few clients ask us about Silicosis as a hazard with Quartz countertops, as articles are making the rounds lately, but they are not telling a complete story. Since our sister company, Apex Marble, sells various countertop materials, we thought we should address these growing concerns.',
    highlights: [
      'Understanding silica hazards from quartz and natural stone countertops—distinguishing fabrication dust exposure for workers from everyday installed use.',
      'Low exposure risk for homeowners once countertops are fabricated and installed in your kitchen or bath.',
      'Together with our sister company Apex Marble right in the same San Jose location, our team helps you compare quartz, natural stone, and porcelain surfaces with confidence.',
    ],
    originalUrl: 'https://www.cabinetvisions.com/post/choosing-your-countertop',
  },
];

export const PROJECT_TYPES = ['Kitchen', 'Bath', 'Laundry', 'Office', 'Mudroom', 'Other'] as const;

export const HEAR_ABOUT_OPTIONS = [
  'Online search',
  'Social Media',
  'Referral',
  'Driving By',
  'Other',
] as const;

