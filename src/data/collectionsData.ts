export interface CollectionItem {
  id: string;
  title: string;
  brand: string;
  brandSlug: string;
  category: string;
  doorStyle: string;
  color: string;
  image: string;
}

export interface CollectionPartnerInfo {
  slug: string;
  brandKey: string;
  name: string;
  subtitle: string;
  description: string;
  websiteUrl: string;
  logo?: string;
  logoType?: "dark-original" | "white-to-dark" | "full-color" | "light-plate";
}

export const COLLECTION_PARTNERS_LIST: CollectionPartnerInfo[] = [
  {
    slug: "hacker-kitchens",
    brandKey: "Häcker Kitchens",
    name: "Häcker Kitchens",
    subtitle: "German Luxury Kitchens",
    description: "Innovative German engineering and timeless European elegance.",
    websiteUrl: "https://www.hackerkitchens.us/",
    logo: "/assets/partners/hacker.png",
    logoType: "dark-original",
  },
  {
    slug: "hacker-innovations",
    brandKey: "Häcker Innovations",
    name: "Häcker Innovations",
    subtitle: "Pocket Doors, SLD & Storage",
    description: "Slim Line Drawers, pocket doors, custom closets, laundry, and sideboards.",
    websiteUrl: "https://www.hackerkitchens.us/",
    logo: "/assets/partners/hacker.png",
    logoType: "dark-original",
  },
  {
    slug: "bridgewood-cabinetry",
    brandKey: "Bridgewood",
    name: "Bridgewood Cabinetry",
    subtitle: "American Custom Cabinetry",
    description: "American-crafted custom and semi-custom cabinetry built to specification.",
    websiteUrl: "https://bridgewoodcabinetry.com/",
    logo: "/assets/partners/bridgewood.png",
    logoType: "white-to-dark",
  },
  {
    slug: "canyon-creek",
    brandKey: "Canyon Creek",
    name: "Canyon Creek",
    subtitle: "Millennia & Cornerstone",
    description: "Framed and frameless cabinetry with classic Shaker and modern profiles.",
    websiteUrl: "https://www.canyoncreek.com/",
    logo: "/assets/partners/canyon-creek.png",
    logoType: "white-to-dark",
  },
  {
    slug: "stoll-industries",
    brandKey: "Stoll Industries",
    name: "Stoll Industries",
    subtitle: "Metal Hoods, Curios & Wine",
    description: "Handcrafted metal range hoods, glass wine rooms, and display cabinetry.",
    websiteUrl: "https://www.stollindustries.com/",
    logo: "/assets/partners/stoll.png",
    logoType: "white-to-dark",
  },
  {
    slug: "timberline",
    brandKey: "Timberline",
    name: "Timberline",
    subtitle: "Luxury Bath Vanities",
    description: "Fluted wood vanities, floating basins, and illuminated mirror cabinets.",
    websiteUrl: "https://timberlinebp.com/",
    logo: "/assets/partners/timberline.svg",
    logoType: "dark-original",
  },
  {
    slug: "element-designs",
    brandKey: "Element Designs",
    name: "Element Designs",
    subtitle: "Aluminum & Glass Doors",
    description: "Aluminum-frame glass cabinet doors and modern architectural surfaces.",
    websiteUrl: "https://www.element-designs.com/",
  },
];

export const COLLECTION_ITEMS: CollectionItem[] = [
  {
    "id": "cv-1",
    "title": "AV 2010 Cement Light & Cement Dark",
    "brand": "Häcker Kitchens",
    "brandSlug": "hacker-kitchens",
    "category": "Full Kitchens & Suites",
    "doorStyle": "Handleless Modern Slab",
    "color": "Greige & Sand",
    "image": "/assets/collections/hacker-kitchens-cv-1.jpg"
  },
  {
    "id": "cv-2",
    "title": "Classic Transitional Custom Kitchen",
    "brand": "Bridgewood",
    "brandSlug": "bridgewood-cabinetry",
    "category": "Full Kitchens & Suites",
    "doorStyle": "Framed & Transitional",
    "color": "White",
    "image": "/assets/collections/bridgewood-cabinetry-cv-2.jpg"
  },
  {
    "id": "cv-3",
    "title": "Caravel Door Style Showcase",
    "brand": "Canyon Creek",
    "brandSlug": "canyon-creek",
    "category": "Full Kitchens & Suites",
    "doorStyle": "Framed & Transitional",
    "color": "Emerald & Olive",
    "image": "/assets/collections/canyon-creek-cv-3.jpg"
  },
  {
    "id": "cv-4",
    "title": "Custom Metal Curio Cabinet (Study)",
    "brand": "Stoll Industries",
    "brandSlug": "stoll-industries",
    "category": "Metal & Glass Curios",
    "doorStyle": "Aluminum & Glass Frame",
    "color": "Black & Graphite",
    "image": "/assets/collections/stoll-industries-cv-4.jpg"
  },
  {
    "id": "cv-5",
    "title": "Adelaide 900 Fluted Floating Vanity",
    "brand": "Timberline",
    "brandSlug": "timberline",
    "category": "Bath Vanities & Mirrors",
    "doorStyle": "Fluted & Textured Wood",
    "color": "White",
    "image": "/assets/collections/timberline-cv-5.webp"
  },
  {
    "id": "cv-6",
    "title": "Architectural Aluminum & Glass Garage Suite",
    "brand": "Element Designs",
    "brandSlug": "element-designs",
    "category": "Metal & Glass Curios",
    "doorStyle": "Aluminum & Glass Frame",
    "color": "Blue & Navy",
    "image": "/assets/collections/element-designs-cv-6.jpg"
  },
  {
    "id": "cv-7",
    "title": "AV 2130 High-Gloss & Satin White Suite",
    "brand": "Häcker Kitchens",
    "brandSlug": "hacker-kitchens",
    "category": "Full Kitchens & Suites",
    "doorStyle": "Handleless Modern Slab",
    "color": "White",
    "image": "/assets/collections/hacker-kitchens-cv-7.jpg"
  },
  {
    "id": "cv-8",
    "title": "Cologne Door in Maple Cashew",
    "brand": "Bridgewood",
    "brandSlug": "bridgewood-cabinetry",
    "category": "Full Kitchens & Suites",
    "doorStyle": "Framed & Transitional",
    "color": "Natural Oak",
    "image": "/assets/collections/bridgewood-cabinetry-cv-8.png"
  },
  {
    "id": "cv-9",
    "title": "Carlsbad Coastal Shaker Kitchen",
    "brand": "Canyon Creek",
    "brandSlug": "canyon-creek",
    "category": "Full Kitchens & Suites",
    "doorStyle": "Classic & Modern Shaker",
    "color": "Emerald & Olive",
    "image": "/assets/collections/canyon-creek-cv-9.jpg"
  },
  {
    "id": "cv-10",
    "title": "Glass Reface Modern Kitchen",
    "brand": "Stoll Industries",
    "brandSlug": "stoll-industries",
    "category": "Full Kitchens & Suites",
    "doorStyle": "Aluminum & Glass Frame",
    "color": "Natural Oak",
    "image": "/assets/collections/stoll-industries-cv-10.jpg"
  },
  {
    "id": "cv-11",
    "title": "Armidale Natural Oak Freestanding Vanity",
    "brand": "Timberline",
    "brandSlug": "timberline",
    "category": "Bath Vanities & Mirrors",
    "doorStyle": "Handleless Modern Slab",
    "color": "Natural Oak",
    "image": "/assets/collections/timberline-cv-11.webp"
  },
  {
    "id": "cv-12",
    "title": "AV 6000 NCS Terracotta & Crystal White",
    "brand": "Häcker Innovations",
    "brandSlug": "hacker-innovations",
    "category": "Storage, Closets & Laundry",
    "doorStyle": "Handleless Modern Slab",
    "color": "Terracotta",
    "image": "/assets/collections/hacker-innovations-cv-12.jpg"
  },
  {
    "id": "cv-13",
    "title": "Architectural Aluminum & Glass Door Suite 10",
    "brand": "Element Designs",
    "brandSlug": "element-designs",
    "category": "Metal & Glass Curios",
    "doorStyle": "Aluminum & Glass Frame",
    "color": "White",
    "image": "/assets/collections/element-designs-cv-13.png"
  },
  {
    "id": "cv-14",
    "title": "AV 6055-GL Ultra-Matte Graphite",
    "brand": "Häcker Kitchens",
    "brandSlug": "hacker-kitchens",
    "category": "Full Kitchens & Suites",
    "doorStyle": "Handleless Modern Slab",
    "color": "Black & Graphite",
    "image": "/assets/collections/hacker-kitchens-cv-14.jpg"
  },
  {
    "id": "cv-15",
    "title": "Custom Wood & White Island Kitchen",
    "brand": "Bridgewood",
    "brandSlug": "bridgewood-cabinetry",
    "category": "Full Kitchens & Suites",
    "doorStyle": "Framed & Transitional",
    "color": "Walnut & Dark Wood",
    "image": "/assets/collections/bridgewood-cabinetry-cv-15.png"
  },
  {
    "id": "cv-16",
    "title": "Classic Solid Shaker - White & Navy",
    "brand": "Canyon Creek",
    "brandSlug": "canyon-creek",
    "category": "Full Kitchens & Suites",
    "doorStyle": "Classic & Modern Shaker",
    "color": "Blue & Navy",
    "image": "/assets/collections/canyon-creek-cv-16.jpg"
  },
  {
    "id": "cv-17",
    "title": "Living Room Built-In Display Cabinetry",
    "brand": "Stoll Industries",
    "brandSlug": "stoll-industries",
    "category": "Metal & Glass Curios",
    "doorStyle": "Aluminum & Glass Frame",
    "color": "Black & Graphite",
    "image": "/assets/collections/stoll-industries-cv-17.jpg"
  },
  {
    "id": "cv-19",
    "title": "Custom Walk-In Closet & Wardrobe System",
    "brand": "Häcker Innovations",
    "brandSlug": "hacker-innovations",
    "category": "Storage, Closets & Laundry",
    "doorStyle": "Handleless Modern Slab",
    "color": "Natural Oak",
    "image": "/assets/collections/hacker-innovations-cv-19.jpg"
  },
  {
    "id": "cv-20",
    "title": "AV 7030 Black Star & Carbon Metallic",
    "brand": "Häcker Kitchens",
    "brandSlug": "hacker-kitchens",
    "category": "Full Kitchens & Suites",
    "doorStyle": "Handleless Modern Slab",
    "color": "Black & Graphite",
    "image": "/assets/collections/hacker-kitchens-cv-20.jpg"
  },
  {
    "id": "cv-21",
    "title": "Deep Shaker in Maple Snow",
    "brand": "Bridgewood",
    "brandSlug": "bridgewood-cabinetry",
    "category": "Full Kitchens & Suites",
    "doorStyle": "Classic & Modern Shaker",
    "color": "White",
    "image": "/assets/collections/bridgewood-cabinetry-cv-21.jpg"
  },
  {
    "id": "cv-22",
    "title": "Cornerstone Shaker - Quincy Finish",
    "brand": "Canyon Creek",
    "brandSlug": "canyon-creek",
    "category": "Full Kitchens & Suites",
    "doorStyle": "Classic & Modern Shaker",
    "color": "Natural Oak",
    "image": "/assets/collections/canyon-creek-cv-22.jpg"
  },
  {
    "id": "cv-23",
    "title": "Metal Curio Dining Room Display",
    "brand": "Stoll Industries",
    "brandSlug": "stoll-industries",
    "category": "Metal & Glass Curios",
    "doorStyle": "Aluminum & Glass Frame",
    "color": "Black & Graphite",
    "image": "/assets/collections/stoll-industries-cv-23.jpg"
  },
  {
    "id": "cv-24",
    "title": "Bedford Bathroom Vanity & Mirror Suite",
    "brand": "Timberline",
    "brandSlug": "timberline",
    "category": "Bath Vanities & Mirrors",
    "doorStyle": "Classic & Modern Shaker",
    "color": "Greige & Sand",
    "image": "/assets/collections/timberline-cv-24.webp"
  },
  {
    "id": "cv-25",
    "title": "Velvet Blue Custom Storage Suite",
    "brand": "Häcker Innovations",
    "brandSlug": "hacker-innovations",
    "category": "Storage, Closets & Laundry",
    "doorStyle": "Handleless Modern Slab",
    "color": "Blue & Navy",
    "image": "/assets/collections/hacker-innovations-cv-25.jpg"
  },
  {
    "id": "cv-26",
    "title": "AV 7080 Matte Black",
    "brand": "Häcker Kitchens",
    "brandSlug": "hacker-kitchens",
    "category": "Full Kitchens & Suites",
    "doorStyle": "Handleless Modern Slab",
    "color": "Black & Graphite",
    "image": "/assets/collections/hacker-kitchens-cv-26.jpg"
  },
  {
    "id": "cv-27",
    "title": "Mission Style Range & Custom Hood in Alabaster",
    "brand": "Bridgewood",
    "brandSlug": "bridgewood-cabinetry",
    "category": "Full Kitchens & Suites",
    "doorStyle": "Classic & Modern Shaker",
    "color": "White",
    "image": "/assets/collections/bridgewood-cabinetry-cv-27.png"
  },
  {
    "id": "cv-28",
    "title": "Millennia Aberdeen - Dune Finish",
    "brand": "Canyon Creek",
    "brandSlug": "canyon-creek",
    "category": "Full Kitchens & Suites",
    "doorStyle": "Framed & Transitional",
    "color": "Walnut & Dark Wood",
    "image": "/assets/collections/canyon-creek-cv-28.jpg"
  },
  {
    "id": "cv-29",
    "title": "Metal Curio Living Room Showcase",
    "brand": "Stoll Industries",
    "brandSlug": "stoll-industries",
    "category": "Metal & Glass Curios",
    "doorStyle": "Aluminum & Glass Frame",
    "color": "Black & Graphite",
    "image": "/assets/collections/stoll-industries-cv-29.jpg"
  },
  {
    "id": "cv-30",
    "title": "Byron Mirrored Shaving Cabinet (Open View)",
    "brand": "Timberline",
    "brandSlug": "timberline",
    "category": "Bath Vanities & Mirrors",
    "doorStyle": "Handleless Modern Slab",
    "color": "White",
    "image": "/assets/collections/timberline-cv-30.webp"
  },
  {
    "id": "cv-31",
    "title": "Velvet Blue Architectural Tall Pantry",
    "brand": "Häcker Innovations",
    "brandSlug": "hacker-innovations",
    "category": "Storage, Closets & Laundry",
    "doorStyle": "Handleless Modern Slab",
    "color": "Blue & Navy",
    "image": "/assets/collections/hacker-innovations-cv-31.jpg"
  },
  {
    "id": "cv-32",
    "title": "AV 7080 Velvet-Matte Smoky Blue",
    "brand": "Häcker Kitchens",
    "brandSlug": "hacker-kitchens",
    "category": "Full Kitchens & Suites",
    "doorStyle": "Handleless Modern Slab",
    "color": "Blue & Navy",
    "image": "/assets/collections/hacker-kitchens-cv-32.jpg"
  },
  {
    "id": "cv-33",
    "title": "Portland Door in Snow Paint",
    "brand": "Bridgewood",
    "brandSlug": "bridgewood-cabinetry",
    "category": "Full Kitchens & Suites",
    "doorStyle": "Classic & Modern Shaker",
    "color": "White",
    "image": "/assets/collections/bridgewood-cabinetry-cv-33.png"
  },
  {
    "id": "cv-34",
    "title": "Millennia Benson Collection",
    "brand": "Canyon Creek",
    "brandSlug": "canyon-creek",
    "category": "Full Kitchens & Suites",
    "doorStyle": "Framed & Transitional",
    "color": "Natural Oak",
    "image": "/assets/collections/canyon-creek-cv-34.jpg"
  },
  {
    "id": "cv-35",
    "title": "Precision Steel Cabinet Door Detail",
    "brand": "Stoll Industries",
    "brandSlug": "stoll-industries",
    "category": "Metal & Glass Curios",
    "doorStyle": "Aluminum & Glass Frame",
    "color": "Black & Graphite",
    "image": "/assets/collections/stoll-industries-cv-35.jpg"
  },
  {
    "id": "cv-36",
    "title": "Roxbury Double Master Bath Vanity",
    "brand": "Timberline",
    "brandSlug": "timberline",
    "category": "Bath Vanities & Mirrors",
    "doorStyle": "Classic & Modern Shaker",
    "color": "Black & Graphite",
    "image": "/assets/collections/timberline-cv-36.webp"
  },
  {
    "id": "cv-37",
    "title": "Black Star with Industrial Steel",
    "brand": "Häcker Kitchens",
    "brandSlug": "hacker-kitchens",
    "category": "Full Kitchens & Suites",
    "doorStyle": "Handleless Modern Slab",
    "color": "Black & Graphite",
    "image": "/assets/collections/hacker-kitchens-cv-37.jpg"
  },
  {
    "id": "cv-38",
    "title": "Signature Custom Double Bath Vanity",
    "brand": "Bridgewood",
    "brandSlug": "bridgewood-cabinetry",
    "category": "Full Kitchens & Suites",
    "doorStyle": "Framed & Transitional",
    "color": "Greige & Sand",
    "image": "/assets/collections/bridgewood-cabinetry-cv-38.jpg"
  },
  {
    "id": "cv-40",
    "title": "Millennia Concord Collection",
    "brand": "Canyon Creek",
    "brandSlug": "canyon-creek",
    "category": "Full Kitchens & Suites",
    "doorStyle": "Framed & Transitional",
    "color": "Natural Oak",
    "image": "/assets/collections/canyon-creek-cv-40.jpg"
  },
  {
    "id": "cv-41",
    "title": "Signature Metal & Glass Cabinet",
    "brand": "Stoll Industries",
    "brandSlug": "stoll-industries",
    "category": "Metal & Glass Curios",
    "doorStyle": "Aluminum & Glass Frame",
    "color": "Black & Graphite",
    "image": "/assets/collections/stoll-industries-cv-41.jpg"
  },
  {
    "id": "cv-42",
    "title": "Roxbury Freestanding Console Vanity",
    "brand": "Timberline",
    "brandSlug": "timberline",
    "category": "Bath Vanities & Mirrors",
    "doorStyle": "Classic & Modern Shaker",
    "color": "Emerald & Olive",
    "image": "/assets/collections/timberline-cv-42.webp"
  },
  {
    "id": "cv-43",
    "title": "Bristol Selection Umbra Natural",
    "brand": "Häcker Kitchens",
    "brandSlug": "hacker-kitchens",
    "category": "Full Kitchens & Suites",
    "doorStyle": "Classic & Modern Shaker",
    "color": "Greige & Sand",
    "image": "/assets/collections/hacker-kitchens-cv-43.jpg"
  },
  {
    "id": "cv-44",
    "title": "Warm Wood Custom Cabinetry Suite",
    "brand": "Bridgewood",
    "brandSlug": "bridgewood-cabinetry",
    "category": "Full Kitchens & Suites",
    "doorStyle": "Framed & Transitional",
    "color": "Natural Oak",
    "image": "/assets/collections/bridgewood-cabinetry-cv-44.jpg"
  },
  {
    "id": "cv-45",
    "title": "Millennia Contemporary Shaker",
    "brand": "Canyon Creek",
    "brandSlug": "canyon-creek",
    "category": "Full Kitchens & Suites",
    "doorStyle": "Classic & Modern Shaker",
    "color": "Emerald & Olive",
    "image": "/assets/collections/canyon-creek-cv-45.jpg"
  },
  {
    "id": "cv-47",
    "title": "Stamford Classic Bath Vanity Suite",
    "brand": "Timberline",
    "brandSlug": "timberline",
    "category": "Bath Vanities & Mirrors",
    "doorStyle": "Classic & Modern Shaker",
    "color": "Walnut & Dark Wood",
    "image": "/assets/collections/timberline-cv-47.webp"
  },
  {
    "id": "cv-48",
    "title": "Elegant Oak Architectural Wall",
    "brand": "Häcker Kitchens",
    "brandSlug": "hacker-kitchens",
    "category": "Full Kitchens & Suites",
    "doorStyle": "Handleless Modern Slab",
    "color": "Natural Oak",
    "image": "/assets/collections/hacker-kitchens-cv-48.jpg"
  },
  {
    "id": "cv-49",
    "title": "Millennia Corsica - Copenhagen",
    "brand": "Canyon Creek",
    "brandSlug": "canyon-creek",
    "category": "Full Kitchens & Suites",
    "doorStyle": "Framed & Transitional",
    "color": "Natural Oak",
    "image": "/assets/collections/canyon-creek-cv-49.jpg"
  },
  {
    "id": "cv-50",
    "title": "V-Groove Wall & Metal Glass System",
    "brand": "Stoll Industries",
    "brandSlug": "stoll-industries",
    "category": "Metal & Glass Curios",
    "doorStyle": "Aluminum & Glass Frame",
    "color": "Black & Graphite",
    "image": "/assets/collections/stoll-industries-cv-50.jpg"
  },
  {
    "id": "cv-51",
    "title": "Whitehaven 750 Compact Bath Vanity",
    "brand": "Timberline",
    "brandSlug": "timberline",
    "category": "Bath Vanities & Mirrors",
    "doorStyle": "Handleless Modern Slab",
    "color": "Natural Oak",
    "image": "/assets/collections/timberline-cv-51.webp"
  },
  {
    "id": "cv-52",
    "title": "Häcker Slim Line Drawer (SLD) Motion Reel",
    "brand": "Häcker Innovations",
    "brandSlug": "hacker-innovations",
    "category": "Motion Video Reels",
    "doorStyle": "Handleless Modern Slab",
    "color": "Greige & Sand",
    "image": "/assets/collections/hacker-innovations-cv-52.jpg"
  },
  {
    "id": "cv-53",
    "title": "Elegant Oak Island Suite",
    "brand": "Häcker Kitchens",
    "brandSlug": "hacker-kitchens",
    "category": "Full Kitchens & Suites",
    "doorStyle": "Handleless Modern Slab",
    "color": "Natural Oak",
    "image": "/assets/collections/hacker-kitchens-cv-53.jpg"
  },
  {
    "id": "cv-54",
    "title": "Architectural Aluminum & Glass Door Suite 3",
    "brand": "Element Designs",
    "brandSlug": "element-designs",
    "category": "Metal & Glass Curios",
    "doorStyle": "Aluminum & Glass Frame",
    "color": "Walnut & Dark Wood",
    "image": "/assets/collections/element-designs-cv-54.jpg"
  },
  {
    "id": "cv-55",
    "title": "Millennia Corson - Copenhagen",
    "brand": "Canyon Creek",
    "brandSlug": "canyon-creek",
    "category": "Full Kitchens & Suites",
    "doorStyle": "Framed & Transitional",
    "color": "Natural Oak",
    "image": "/assets/collections/canyon-creek-cv-55.jpg"
  },
  {
    "id": "cv-56",
    "title": "Architectural Glass Cabinet Detail",
    "brand": "Stoll Industries",
    "brandSlug": "stoll-industries",
    "category": "Metal & Glass Curios",
    "doorStyle": "Aluminum & Glass Frame",
    "color": "Black & Graphite",
    "image": "/assets/collections/stoll-industries-cv-56.jpg"
  },
  {
    "id": "cv-57",
    "title": "Häcker Classic Framed Kitchen Motion Reel",
    "brand": "Häcker Innovations",
    "brandSlug": "hacker-innovations",
    "category": "Motion Video Reels",
    "doorStyle": "Handleless Modern Slab",
    "color": "Emerald & Olive",
    "image": "/assets/collections/hacker-innovations-cv-57.jpg"
  },
  {
    "id": "cv-58",
    "title": "Elegant Oak with Graphite Contrast",
    "brand": "Häcker Kitchens",
    "brandSlug": "hacker-kitchens",
    "category": "Full Kitchens & Suites",
    "doorStyle": "Handleless Modern Slab",
    "color": "Natural Oak",
    "image": "/assets/collections/hacker-kitchens-cv-58.jpg"
  },
  {
    "id": "cv-59",
    "title": "Millennia Cortina Collection",
    "brand": "Canyon Creek",
    "brandSlug": "canyon-creek",
    "category": "Full Kitchens & Suites",
    "doorStyle": "Framed & Transitional",
    "color": "Natural Oak",
    "image": "/assets/collections/canyon-creek-cv-59.jpg"
  },
  {
    "id": "cv-60",
    "title": "Custom Frame & Glass Door Detail",
    "brand": "Stoll Industries",
    "brandSlug": "stoll-industries",
    "category": "Metal & Glass Curios",
    "doorStyle": "Aluminum & Glass Frame",
    "color": "Black & Graphite",
    "image": "/assets/collections/stoll-industries-cv-60.jpg"
  },
  {
    "id": "cv-61",
    "title": "Custom European Laundry Room Suite",
    "brand": "Häcker Innovations",
    "brandSlug": "hacker-innovations",
    "category": "Storage, Closets & Laundry",
    "doorStyle": "Handleless Modern Slab",
    "color": "White",
    "image": "/assets/collections/hacker-innovations-cv-61.jpg"
  },
  {
    "id": "cv-62",
    "title": "Elegant Walnut Bookmatched Suite II",
    "brand": "Häcker Kitchens",
    "brandSlug": "hacker-kitchens",
    "category": "Full Kitchens & Suites",
    "doorStyle": "Handleless Modern Slab",
    "color": "Walnut & Dark Wood",
    "image": "/assets/collections/hacker-kitchens-cv-62.jpg"
  },
  {
    "id": "cv-63",
    "title": "Millennia Davis Collection",
    "brand": "Canyon Creek",
    "brandSlug": "canyon-creek",
    "category": "Full Kitchens & Suites",
    "doorStyle": "Framed & Transitional",
    "color": "Greige & Sand",
    "image": "/assets/collections/canyon-creek-cv-63.jpg"
  },
  {
    "id": "cv-64",
    "title": "Custom Glass Cabinet Showcase",
    "brand": "Stoll Industries",
    "brandSlug": "stoll-industries",
    "category": "Metal & Glass Curios",
    "doorStyle": "Aluminum & Glass Frame",
    "color": "Walnut & Dark Wood",
    "image": "/assets/collections/stoll-industries-cv-64.jpg"
  },
  {
    "id": "cv-65",
    "title": "Metallic Olive Green Living & Utility Suite",
    "brand": "Häcker Innovations",
    "brandSlug": "hacker-innovations",
    "category": "Storage, Closets & Laundry",
    "doorStyle": "Handleless Modern Slab",
    "color": "Emerald & Olive",
    "image": "/assets/collections/hacker-innovations-cv-65.jpg"
  },
  {
    "id": "cv-66",
    "title": "Elegant Walnut Handleless Suite I",
    "brand": "Häcker Kitchens",
    "brandSlug": "hacker-kitchens",
    "category": "Full Kitchens & Suites",
    "doorStyle": "Handleless Modern Slab",
    "color": "Walnut & Dark Wood",
    "image": "/assets/collections/hacker-kitchens-cv-66.jpg"
  },
  {
    "id": "cv-67",
    "title": "Millennia Parker & Benson Suite",
    "brand": "Canyon Creek",
    "brandSlug": "canyon-creek",
    "category": "Full Kitchens & Suites",
    "doorStyle": "Framed & Transitional",
    "color": "Black & Graphite",
    "image": "/assets/collections/canyon-creek-cv-67.jpg"
  },
  {
    "id": "cv-68",
    "title": "Glass Reface Wardrobe & Bedroom Storage",
    "brand": "Stoll Industries",
    "brandSlug": "stoll-industries",
    "category": "Metal & Glass Curios",
    "doorStyle": "Aluminum & Glass Frame",
    "color": "Walnut & Dark Wood",
    "image": "/assets/collections/stoll-industries-cv-68.jpg"
  },
  {
    "id": "cv-69",
    "title": "Illuminated Open Shelving & Display System",
    "brand": "Häcker Innovations",
    "brandSlug": "hacker-innovations",
    "category": "Storage, Closets & Laundry",
    "doorStyle": "Handleless Modern Slab",
    "color": "Emerald & Olive",
    "image": "/assets/collections/hacker-innovations-cv-69.jpg"
  },
  {
    "id": "cv-70",
    "title": "Architectural Aluminum & Glass Door Suite 4",
    "brand": "Element Designs",
    "brandSlug": "element-designs",
    "category": "Metal & Glass Curios",
    "doorStyle": "Aluminum & Glass Frame",
    "color": "Black & Graphite",
    "image": "/assets/collections/element-designs-cv-70.png"
  },
  {
    "id": "cv-71",
    "title": "Elegant Walnut with Matte Black",
    "brand": "Häcker Kitchens",
    "brandSlug": "hacker-kitchens",
    "category": "Full Kitchens & Suites",
    "doorStyle": "Handleless Modern Slab",
    "color": "Walnut & Dark Wood",
    "image": "/assets/collections/hacker-kitchens-cv-71.jpg"
  },
  {
    "id": "cv-72",
    "title": "Metal & Glass Kitchen Wall Cabinets",
    "brand": "Stoll Industries",
    "brandSlug": "stoll-industries",
    "category": "Metal & Glass Curios",
    "doorStyle": "Aluminum & Glass Frame",
    "color": "Black & Graphite",
    "image": "/assets/collections/stoll-industries-cv-72.jpg"
  },
  {
    "id": "cv-73",
    "title": "Brockton 30 Inch Bath Vanity",
    "brand": "Timberline",
    "brandSlug": "timberline",
    "category": "Bath Vanities & Mirrors",
    "doorStyle": "Handleless Modern Slab",
    "color": "Emerald & Olive",
    "image": "/assets/collections/timberline-cv-73.webp"
  },
  {
    "id": "cv-74",
    "title": "Retractable Pocket Door Tall Appliance Garage",
    "brand": "Häcker Innovations",
    "brandSlug": "hacker-innovations",
    "category": "Storage, Closets & Laundry",
    "doorStyle": "Handleless Modern Slab",
    "color": "Black & Graphite",
    "image": "/assets/collections/hacker-innovations-cv-74.jpg"
  },
  {
    "id": "cv-75",
    "title": "Hampton GL Selection Azure",
    "brand": "Häcker Kitchens",
    "brandSlug": "hacker-kitchens",
    "category": "Full Kitchens & Suites",
    "doorStyle": "Classic & Modern Shaker",
    "color": "Blue & Navy",
    "image": "/assets/collections/hacker-kitchens-cv-75.jpg"
  },
  {
    "id": "cv-76",
    "title": "Modern Metal & Glass Kitchen Suite",
    "brand": "Stoll Industries",
    "brandSlug": "stoll-industries",
    "category": "Metal & Glass Curios",
    "doorStyle": "Aluminum & Glass Frame",
    "color": "White",
    "image": "/assets/collections/stoll-industries-cv-76.jpg"
  },
  {
    "id": "cv-77",
    "title": "Brockton Bathroom Showcase",
    "brand": "Timberline",
    "brandSlug": "timberline",
    "category": "Bath Vanities & Mirrors",
    "doorStyle": "Handleless Modern Slab",
    "color": "White",
    "image": "/assets/collections/timberline-cv-77.webp"
  },
  {
    "id": "cv-78",
    "title": "Floating Architectural Sideboard & Media Console I",
    "brand": "Häcker Innovations",
    "brandSlug": "hacker-innovations",
    "category": "Storage, Closets & Laundry",
    "doorStyle": "Handleless Modern Slab",
    "color": "White",
    "image": "/assets/collections/hacker-innovations-cv-78.jpg"
  },
  {
    "id": "cv-79",
    "title": "Linea Natural Oak & Scala Baltic Blue",
    "brand": "Häcker Kitchens",
    "brandSlug": "hacker-kitchens",
    "category": "Full Kitchens & Suites",
    "doorStyle": "Fluted & Textured Wood",
    "color": "Blue & Navy",
    "image": "/assets/collections/hacker-kitchens-cv-79.jpg"
  },
  {
    "id": "cv-80",
    "title": "Precision Metal & Glass Frame Detail",
    "brand": "Stoll Industries",
    "brandSlug": "stoll-industries",
    "category": "Metal & Glass Curios",
    "doorStyle": "Aluminum & Glass Frame",
    "color": "Black & Graphite",
    "image": "/assets/collections/stoll-industries-cv-80.jpg"
  },
  {
    "id": "cv-81",
    "title": "Brockton Freestanding Vanity",
    "brand": "Timberline",
    "brandSlug": "timberline",
    "category": "Bath Vanities & Mirrors",
    "doorStyle": "Handleless Modern Slab",
    "color": "Natural Oak",
    "image": "/assets/collections/timberline-cv-81.webp"
  },
  {
    "id": "cv-82",
    "title": "Floating Architectural Sideboard & Media Console II",
    "brand": "Häcker Innovations",
    "brandSlug": "hacker-innovations",
    "category": "Storage, Closets & Laundry",
    "doorStyle": "Handleless Modern Slab",
    "color": "Greige & Sand",
    "image": "/assets/collections/hacker-innovations-cv-82.jpg"
  },
  {
    "id": "cv-83",
    "title": "Montreal Fine Oak & Top Soft Graphite",
    "brand": "Häcker Kitchens",
    "brandSlug": "hacker-kitchens",
    "category": "Full Kitchens & Suites",
    "doorStyle": "Handleless Modern Slab",
    "color": "Natural Oak",
    "image": "/assets/collections/hacker-kitchens-cv-83.jpg"
  },
  {
    "id": "cv-84",
    "title": "Brockton Freestanding with Linen Cabinet",
    "brand": "Timberline",
    "brandSlug": "timberline",
    "category": "Bath Vanities & Mirrors",
    "doorStyle": "Handleless Modern Slab",
    "color": "Walnut & Dark Wood",
    "image": "/assets/collections/timberline-cv-84.webp"
  },
  {
    "id": "cv-85",
    "title": "Floating Architectural Sideboard & Living Suite III",
    "brand": "Häcker Innovations",
    "brandSlug": "hacker-innovations",
    "category": "Storage, Closets & Laundry",
    "doorStyle": "Handleless Modern Slab",
    "color": "Walnut & Dark Wood",
    "image": "/assets/collections/hacker-innovations-cv-85.jpg"
  },
  {
    "id": "cv-86",
    "title": "Architectural Aluminum & Glass Door Suite 5",
    "brand": "Element Designs",
    "brandSlug": "element-designs",
    "category": "Metal & Glass Curios",
    "doorStyle": "Aluminum & Glass Frame",
    "color": "White",
    "image": "/assets/collections/element-designs-cv-86.png"
  },
  {
    "id": "cv-87",
    "title": "Porto Selection Azure",
    "brand": "Häcker Kitchens",
    "brandSlug": "hacker-kitchens",
    "category": "Full Kitchens & Suites",
    "doorStyle": "Classic & Modern Shaker",
    "color": "Blue & Navy",
    "image": "/assets/collections/hacker-kitchens-cv-87.jpg"
  },
  {
    "id": "cv-88",
    "title": "Brockton Linen Tower Cabinet (Dark Grey)",
    "brand": "Timberline",
    "brandSlug": "timberline",
    "category": "Bath Vanities & Mirrors",
    "doorStyle": "Handleless Modern Slab",
    "color": "Black & Graphite",
    "image": "/assets/collections/timberline-cv-88.webp"
  },
  {
    "id": "cv-89",
    "title": "Porto Selection Emerald Green",
    "brand": "Häcker Kitchens",
    "brandSlug": "hacker-kitchens",
    "category": "Full Kitchens & Suites",
    "doorStyle": "Classic & Modern Shaker",
    "color": "Emerald & Olive",
    "image": "/assets/collections/hacker-kitchens-cv-89.jpg"
  },
  {
    "id": "cv-90",
    "title": "Brockton Sage Green Vanity & Linen Tower",
    "brand": "Timberline",
    "brandSlug": "timberline",
    "category": "Bath Vanities & Mirrors",
    "doorStyle": "Handleless Modern Slab",
    "color": "Emerald & Olive",
    "image": "/assets/collections/timberline-cv-90.webp"
  },
  {
    "id": "cv-91",
    "title": "Ravenna Pearl Grey Framed Suite",
    "brand": "Häcker Kitchens",
    "brandSlug": "hacker-kitchens",
    "category": "Full Kitchens & Suites",
    "doorStyle": "Classic & Modern Shaker",
    "color": "Greige & Sand",
    "image": "/assets/collections/hacker-kitchens-cv-91.jpg"
  },
  {
    "id": "cv-92",
    "title": "Brockton Vanity on Legs",
    "brand": "Timberline",
    "brandSlug": "timberline",
    "category": "Bath Vanities & Mirrors",
    "doorStyle": "Handleless Modern Slab",
    "color": "Natural Oak",
    "image": "/assets/collections/timberline-cv-92.webp"
  },
  {
    "id": "cv-93",
    "title": "Scala Amaranth & Scala Greige",
    "brand": "Häcker Kitchens",
    "brandSlug": "hacker-kitchens",
    "category": "Full Kitchens & Suites",
    "doorStyle": "Handleless Modern Slab",
    "color": "Terracotta",
    "image": "/assets/collections/hacker-kitchens-cv-93.jpg"
  },
  {
    "id": "cv-94",
    "title": "Brockton Wall Hung with Linen Cabinet",
    "brand": "Timberline",
    "brandSlug": "timberline",
    "category": "Bath Vanities & Mirrors",
    "doorStyle": "Handleless Modern Slab",
    "color": "Natural Oak",
    "image": "/assets/collections/timberline-cv-94.webp"
  },
  {
    "id": "cv-95",
    "title": "Scala-GL Greige & Perfect Soft Black",
    "brand": "Häcker Kitchens",
    "brandSlug": "hacker-kitchens",
    "category": "Full Kitchens & Suites",
    "doorStyle": "Handleless Modern Slab",
    "color": "Greige & Sand",
    "image": "/assets/collections/hacker-kitchens-cv-95.jpg"
  },
  {
    "id": "cv-96",
    "title": "Top Soft White & Summer Oak Light",
    "brand": "Häcker Kitchens",
    "brandSlug": "hacker-kitchens",
    "category": "Full Kitchens & Suites",
    "doorStyle": "Handleless Modern Slab",
    "color": "White",
    "image": "/assets/collections/hacker-kitchens-cv-96.jpg"
  },
  {
    "id": "cv-97",
    "title": "Byron Bathroom Showcase",
    "brand": "Timberline",
    "brandSlug": "timberline",
    "category": "Bath Vanities & Mirrors",
    "doorStyle": "Handleless Modern Slab",
    "color": "Walnut & Dark Wood",
    "image": "/assets/collections/timberline-cv-97.webp"
  },
  {
    "id": "cv-98",
    "title": "Architectural Aluminum & Glass Door Suite 6",
    "brand": "Element Designs",
    "brandSlug": "element-designs",
    "category": "Metal & Glass Curios",
    "doorStyle": "Aluminum & Glass Frame",
    "color": "Natural Oak",
    "image": "/assets/collections/element-designs-cv-98.png"
  },
  {
    "id": "cv-99",
    "title": "Top Soft White Velvet-Matte",
    "brand": "Häcker Kitchens",
    "brandSlug": "hacker-kitchens",
    "category": "Full Kitchens & Suites",
    "doorStyle": "Handleless Modern Slab",
    "color": "White",
    "image": "/assets/collections/hacker-kitchens-cv-99.jpg"
  },
  {
    "id": "cv-100",
    "title": "UNO White & Vancouver Old Oak Natural",
    "brand": "Häcker Kitchens",
    "brandSlug": "hacker-kitchens",
    "category": "Full Kitchens & Suites",
    "doorStyle": "Handleless Modern Slab",
    "color": "White",
    "image": "/assets/collections/hacker-kitchens-cv-100.jpg"
  },
  {
    "id": "cv-101",
    "title": "Chester Bathroom Showcase",
    "brand": "Timberline",
    "brandSlug": "timberline",
    "category": "Bath Vanities & Mirrors",
    "doorStyle": "Handleless Modern Slab",
    "color": "White",
    "image": "/assets/collections/timberline-cv-101.webp"
  },
  {
    "id": "cv-102",
    "title": "Vegas Blue Metallic",
    "brand": "Häcker Kitchens",
    "brandSlug": "hacker-kitchens",
    "category": "Full Kitchens & Suites",
    "doorStyle": "Handleless Modern Slab",
    "color": "Blue & Navy",
    "image": "/assets/collections/hacker-kitchens-cv-102.jpg"
  },
  {
    "id": "cv-103",
    "title": "Dover Bathroom Showcase",
    "brand": "Timberline",
    "brandSlug": "timberline",
    "category": "Bath Vanities & Mirrors",
    "doorStyle": "Handleless Modern Slab",
    "color": "Natural Oak",
    "image": "/assets/collections/timberline-cv-103.webp"
  },
  {
    "id": "cv-104",
    "title": "Walnut with RAL Accent",
    "brand": "Häcker Kitchens",
    "brandSlug": "hacker-kitchens",
    "category": "Full Kitchens & Suites",
    "doorStyle": "Handleless Modern Slab",
    "color": "Walnut & Dark Wood",
    "image": "/assets/collections/hacker-kitchens-cv-104.jpg"
  },
  {
    "id": "cv-105",
    "title": "Natick Freestanding Vanity",
    "brand": "Timberline",
    "brandSlug": "timberline",
    "category": "Bath Vanities & Mirrors",
    "doorStyle": "Handleless Modern Slab",
    "color": "White",
    "image": "/assets/collections/timberline-cv-105.webp"
  },
  {
    "id": "cv-106",
    "title": "AV 5015 Metallic Olive Green (Video Reel)",
    "brand": "Häcker Kitchens",
    "brandSlug": "hacker-kitchens",
    "category": "Motion Video Reels",
    "doorStyle": "Handleless Modern Slab",
    "color": "Emerald & Olive",
    "image": "/assets/collections/hacker-kitchens-cv-106.jpg"
  },
  {
    "id": "cv-107",
    "title": "Natick Vanity on Legs",
    "brand": "Timberline",
    "brandSlug": "timberline",
    "category": "Bath Vanities & Mirrors",
    "doorStyle": "Handleless Modern Slab",
    "color": "Black & Graphite",
    "image": "/assets/collections/timberline-cv-107.webp"
  },
  {
    "id": "cv-108",
    "title": "Natick Vanity with Linen Tower",
    "brand": "Timberline",
    "brandSlug": "timberline",
    "category": "Bath Vanities & Mirrors",
    "doorStyle": "Handleless Modern Slab",
    "color": "Emerald & Olive",
    "image": "/assets/collections/timberline-cv-108.webp"
  },
  {
    "id": "cv-109",
    "title": "Natick Wall Hung Vanity",
    "brand": "Timberline",
    "brandSlug": "timberline",
    "category": "Bath Vanities & Mirrors",
    "doorStyle": "Handleless Modern Slab",
    "color": "Blue & Navy",
    "image": "/assets/collections/timberline-cv-109.webp"
  },
  {
    "id": "cv-110",
    "title": "Roxbury Vanity on Legs",
    "brand": "Timberline",
    "brandSlug": "timberline",
    "category": "Bath Vanities & Mirrors",
    "doorStyle": "Classic & Modern Shaker",
    "color": "White",
    "image": "/assets/collections/timberline-cv-110.webp"
  },
  {
    "id": "cv-111",
    "title": "Architectural Aluminum & Glass Door Suite 7",
    "brand": "Element Designs",
    "brandSlug": "element-designs",
    "category": "Metal & Glass Curios",
    "doorStyle": "Aluminum & Glass Frame",
    "color": "Black & Graphite",
    "image": "/assets/collections/element-designs-cv-111.png"
  },
  {
    "id": "cv-112",
    "title": "Roxbury Wall Hung Vanity",
    "brand": "Timberline",
    "brandSlug": "timberline",
    "category": "Bath Vanities & Mirrors",
    "doorStyle": "Classic & Modern Shaker",
    "color": "White",
    "image": "/assets/collections/timberline-cv-112.webp"
  },
  {
    "id": "cv-113",
    "title": "Sydney Contemporary Bath Vanity Suite",
    "brand": "Timberline",
    "brandSlug": "timberline",
    "category": "Bath Vanities & Mirrors",
    "doorStyle": "Handleless Modern Slab",
    "color": "White",
    "image": "/assets/collections/timberline-cv-113.webp"
  },
  {
    "id": "cv-114",
    "title": "Kingston Dark Walnut Kitchen Suite",
    "brand": "Häcker Kitchens",
    "brandSlug": "hacker-kitchens",
    "category": "Full Kitchens & Suites",
    "doorStyle": "Handleless Modern Slab",
    "color": "Walnut & Dark Wood",
    "image": "/assets/collections/hacker-kitchens-cv-114.jpg"
  },
  {
    "id": "cv-115",
    "title": "Whitehaven 1200 Bath Vanity",
    "brand": "Timberline",
    "brandSlug": "timberline",
    "category": "Bath Vanities & Mirrors",
    "doorStyle": "Handleless Modern Slab",
    "color": "Walnut & Dark Wood",
    "image": "/assets/collections/timberline-cv-115.webp"
  },
  {
    "id": "cv-116",
    "title": "Kingston Dark Walnut (Video Reel)",
    "brand": "Häcker Kitchens",
    "brandSlug": "hacker-kitchens",
    "category": "Motion Video Reels",
    "doorStyle": "Handleless Modern Slab",
    "color": "Walnut & Dark Wood",
    "image": "/assets/collections/hacker-kitchens-cv-116.jpg"
  },
  {
    "id": "cv-117",
    "title": "Montreal Light Fine Oak (Video Reel)",
    "brand": "Häcker Kitchens",
    "brandSlug": "hacker-kitchens",
    "category": "Motion Video Reels",
    "doorStyle": "Handleless Modern Slab",
    "color": "Natural Oak",
    "image": "/assets/collections/hacker-kitchens-cv-117.jpg"
  },
  {
    "id": "cv-118",
    "title": "Perfect Soft Matte Black & Scala Amaranth",
    "brand": "Häcker Kitchens",
    "brandSlug": "hacker-kitchens",
    "category": "Full Kitchens & Suites",
    "doorStyle": "Handleless Modern Slab",
    "color": "Terracotta",
    "image": "/assets/collections/hacker-kitchens-cv-118.jpg"
  },
  {
    "id": "cv-119",
    "title": "Porto Sand Grey & Montreal Oak (Video Reel)",
    "brand": "Häcker Kitchens",
    "brandSlug": "hacker-kitchens",
    "category": "Motion Video Reels",
    "doorStyle": "Classic & Modern Shaker",
    "color": "Greige & Sand",
    "image": "/assets/collections/hacker-kitchens-cv-119.jpg"
  },
  {
    "id": "cv-120",
    "title": "Architectural Aluminum & Glass Door Suite 8",
    "brand": "Element Designs",
    "brandSlug": "element-designs",
    "category": "Metal & Glass Curios",
    "doorStyle": "Aluminum & Glass Frame",
    "color": "Greige & Sand",
    "image": "/assets/collections/element-designs-cv-120.png"
  },
  {
    "id": "cv-121",
    "title": "Rounded Architectural Island End in Sand Grey",
    "brand": "Häcker Kitchens",
    "brandSlug": "hacker-kitchens",
    "category": "Full Kitchens & Suites",
    "doorStyle": "Handleless Modern Slab",
    "color": "Greige & Sand",
    "image": "/assets/collections/hacker-kitchens-cv-121.jpg"
  },
  {
    "id": "cv-122",
    "title": "Scala Amaranth & Greige (Video Reel)",
    "brand": "Häcker Kitchens",
    "brandSlug": "hacker-kitchens",
    "category": "Motion Video Reels",
    "doorStyle": "Handleless Modern Slab",
    "color": "Terracotta",
    "image": "/assets/collections/hacker-kitchens-cv-122.jpg"
  },
  {
    "id": "cv-123",
    "title": "Scala Eucalyptus & Crystal White Suite",
    "brand": "Häcker Kitchens",
    "brandSlug": "hacker-kitchens",
    "category": "Full Kitchens & Suites",
    "doorStyle": "Handleless Modern Slab",
    "color": "Emerald & Olive",
    "image": "/assets/collections/hacker-kitchens-cv-123.jpg"
  },
  {
    "id": "cv-124",
    "title": "Scala Eucalyptus & Crystal White (Video Reel)",
    "brand": "Häcker Kitchens",
    "brandSlug": "hacker-kitchens",
    "category": "Motion Video Reels",
    "doorStyle": "Handleless Modern Slab",
    "color": "Emerald & Olive",
    "image": "/assets/collections/hacker-kitchens-cv-124.jpg"
  },
  {
    "id": "cv-126",
    "title": "Scala Olive Green (Video Reel)",
    "brand": "Häcker Kitchens",
    "brandSlug": "hacker-kitchens",
    "category": "Motion Video Reels",
    "doorStyle": "Handleless Modern Slab",
    "color": "Emerald & Olive",
    "image": "/assets/collections/hacker-kitchens-cv-126.jpg"
  },
  {
    "id": "cv-127",
    "title": "Vegas Metallic Brown & Montreal Oak (Video Reel)",
    "brand": "Häcker Kitchens",
    "brandSlug": "hacker-kitchens",
    "category": "Motion Video Reels",
    "doorStyle": "Handleless Modern Slab",
    "color": "Walnut & Dark Wood",
    "image": "/assets/collections/hacker-kitchens-cv-127.jpg"
  },
  {
    "id": "cv-128",
    "title": "Architectural Aluminum & Glass Door Suite 9",
    "brand": "Element Designs",
    "brandSlug": "element-designs",
    "category": "Metal & Glass Curios",
    "doorStyle": "Aluminum & Glass Frame",
    "color": "Greige & Sand",
    "image": "/assets/collections/element-designs-cv-128.png"
  }
];

// Curated flagship slides for the homepage automatic/manual image slider (2 per signature brand)
export const HOME_SLIDER_ITEMS: CollectionItem[] = (() => {
  const picks: CollectionItem[] = [];
  const perBrandLimit = 2;
  const counts: Record<string, number> = {};
  for (const item of COLLECTION_ITEMS) {
    const n = counts[item.brandSlug] ?? 0;
    if (n < perBrandLimit) {
      picks.push(item);
      counts[item.brandSlug] = n + 1;
    }
  }
  return picks;
})();

export interface ColorSwatch {
  key: string;
  label: string;
  hex: string;
}

export const COLOR_SWATCHES: ColorSwatch[] = [
  { key: 'All', label: 'All Colors', hex: 'linear-gradient(135deg, #F5F3EE 0%, #C8A276 50%, #2B2928 100%)' },
  { key: 'White', label: 'White', hex: '#F5F3EE' },
  { key: 'Natural Oak', label: 'Natural Oak', hex: '#C8A276' },
  { key: 'Walnut & Dark Wood', label: 'Walnut & Dark Wood', hex: '#593E2E' },
  { key: 'Greige & Sand', label: 'Greige & Sand', hex: '#BFB8AC' },
  { key: 'Black & Graphite', label: 'Black & Graphite', hex: '#2B2928' },
  { key: 'Blue & Navy', label: 'Blue & Navy', hex: '#2E526B' },
  { key: 'Emerald & Olive', label: 'Emerald & Olive', hex: '#43644B' },
  { key: 'Terracotta', label: 'Terracotta', hex: '#9E4632' },
];

export function getColorHex(colorName: string): string {
  const found = COLOR_SWATCHES.find((c) => c.key === colorName);
  return found ? found.hex : '#B9B5AC';
}

export function getCollectionPartnerBySlug(slug?: string): CollectionPartnerInfo | undefined {
  return COLLECTION_PARTNERS_LIST.find((p) => p.slug === slug);
}

export function getCollectionItemsBySlug(slug: string): CollectionItem[] {
  return COLLECTION_ITEMS.filter((item) => item.brandSlug === slug);
}

export function getCollectionItemById(id?: string): CollectionItem | undefined {
  return COLLECTION_ITEMS.find((item) => item.id === id);
}

export const ALL_DOOR_STYLES: string[] = Array.from(
  new Set(COLLECTION_ITEMS.map((item) => item.doorStyle).filter(Boolean))
).sort();

/**
 * Finds up to `limit` similar designs from OTHER brands matching color or door style,
 * mirroring the cross-brand comparison feature from cabinetvisions.com/copy-of-changes.
 */
export function getSimilarAcrossBrands(current: CollectionItem, limit = 6): CollectionItem[] {
  const otherSlugs = COLLECTION_PARTNERS_LIST.map((p) => p.slug).filter(
    (slug) => slug !== current.brandSlug
  );
  const picked: CollectionItem[] = [];
  const used = new Set<string>([current.id]);

  // Pass 1: one matching design from each other brand
  for (const slug of otherSlugs) {
    if (picked.length >= limit) break;
    const match = COLLECTION_ITEMS.find(
      (item) =>
        item.brandSlug === slug &&
        !used.has(item.id) &&
        (item.color === current.color || item.doorStyle === current.doorStyle)
    );
    if (match) {
      picked.push(match);
      used.add(match.id);
    }
  }

  // Pass 2: fill remaining slots with other matching designs
  if (picked.length < limit) {
    for (const item of COLLECTION_ITEMS) {
      if (picked.length >= limit) break;
      if (
        !used.has(item.id) &&
        (item.color === current.color || item.doorStyle === current.doorStyle)
      ) {
        picked.push(item);
        used.add(item.id);
      }
    }
  }

  return picked;
}

/**
 * Returns one highlight card from each remaining showroom brand for cross-brand discovery.
 */
export function getCrossBrandHighlights(
  current: CollectionItem,
  excludeIds: Set<string>
): CollectionItem[] {
  const highlights: CollectionItem[] = [];
  for (const partner of COLLECTION_PARTNERS_LIST) {
    if (partner.slug === current.brandSlug) continue;
    const pick =
      COLLECTION_ITEMS.find(
        (item) => item.brandSlug === partner.slug && !excludeIds.has(item.id)
      ) ?? COLLECTION_ITEMS.find((item) => item.brandSlug === partner.slug);
    if (pick) {
      highlights.push(pick);
    }
  }
  return highlights;
}
