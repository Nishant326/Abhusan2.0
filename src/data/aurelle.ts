export interface CollectionItem {
  id: string;
  roman: string;
  title: string;
  subtitle: string;
  description: string;
  piecesCount: string;
  image: string;
  alt: string;
  accentOffset: string;
}

export interface JewelleryPiece {
  id: string;
  name: string;
  category: string;
  metal: string;
  carat: string;
  description: string;
  price: string;
  priceValue: number;
  hallmark: string;
  sizes: string[];
  image: string;
  alt: string;
  edition?: string;
}

export interface BagEntry {
  piece: JewelleryPiece;
  size: string;
  purity: string;
  quantity: number;
}

export interface CraftPillar {
  number: string;
  title: string;
  lead: string;
  detail: string;
  metric: string;
  metricLabel: string;
}

export interface GiftingCategory {
  id: string;
  title: string;
  eyebrow: string;
  description: string;
  image: string;
  alt: string;
}

export const FRAME_COUNT_TOTAL = 240;
export const SCRUB_START_FRAME = 55;
export const SCRUB_END_FRAME = 224;
export const HERO_FRAME_PATH = "/frames/ezgif-frame-180.jpg";
export const SILK_TEXTURE_PATH = "/frames/ezgif-frame-070.jpg";

export const PURITY_OPTIONS = ["18K Champagne Gold", "22K Heritage Gold", "18K Rose Gold"] as const;

export function getFrameUrl(frameNumber: number): string {
  const padded = String(Math.min(Math.max(frameNumber, 1), FRAME_COUNT_TOTAL)).padStart(3, "0");
  return `/frames/ezgif-frame-${padded}.jpg`;
}

export function formatINR(amount: number): string {
  return `₹${amount.toLocaleString("en-IN")}`;
}

export const NAV_LINKS = [
  { label: "Collections", href: "#collections" },
  { label: "Fine Jewellery", href: "#signature" },
  { label: "Our Story", href: "#craftsmanship" },
  { label: "Buy", href: "#buy" },
  { label: "Journal", href: "#campaign" },
] as const;

export const COLLECTIONS: CollectionItem[] = [
  {
    id: "eternal-rings",
    roman: "I",
    title: "The Eternal Rings",
    subtitle: "Vows Forged in Champagne Gold",
    description:
      "Architectural solitaires and whisper-thin pavé bands handcrafted by Jaipur karigars to catch every quiet angle of the light.",
    piecesCount: "18 Creations",
    image: "/images/collection-rings.jpg",
    alt: "Two sculptural 18k champagne gold diamond rings draped on warm ivory silk",
    accentOffset: "lg:mt-0",
  },
  {
    id: "celestial-necklaces",
    roman: "II",
    title: "Celestial Necklaces",
    subtitle: "Suspended Radiance",
    description:
      "Pear and marquise-cut diamonds articulated along liquid BIS-hallmarked gold chains that drape like Banarasi silk.",
    piecesCount: "14 Creations",
    image: "/images/collection-necklaces.jpg",
    alt: "Layered 18k champagne gold and diamond necklace over ivory satin folds",
    accentOffset: "lg:mt-16",
  },
  {
    id: "signature-earrings",
    roman: "III",
    title: "Signature Earrings",
    subtitle: "Luminous Poise",
    description:
      "Balanced pear-drop silhouettes inspired by heritage chandbalis, framing the face with warm festive fire.",
    piecesCount: "16 Creations",
    image: "/images/collection-earrings.jpg",
    alt: "Pear-cut diamond and champagne gold drop earrings suspended over ivory silk",
    accentOffset: "lg:mt-8",
  },
];

export const SIGNATURE_PIECES: JewelleryPiece[] = [
  {
    id: "noor-pear-pendant",
    name: "Noor Pear Pendant",
    category: "Necklaces",
    metal: "18K Champagne Gold",
    carat: "2.40 ct Pear Solitaire",
    description:
      "Our house signature halo pendant, hand-set with 28 micro-pavé diamonds on a silk-fine Jaipur chain.",
    price: "₹6,95,000",
    priceValue: 695000,
    hallmark: "BIS 750 · IGI Certified",
    sizes: ["16 in", "18 in", "20 in"],
    image: "/frames/ezgif-frame-180.jpg",
    alt: "Noor pear-cut diamond halo pendant necklace resting on luminous champagne silk",
    edition: "House Icon",
  },
  {
    id: "surya-oval-ring",
    name: "Surya Oval Solitaire",
    category: "Rings",
    metal: "18K Champagne Gold",
    carat: "1.95 ct E-VVS1 Oval",
    description:
      "A floating cathedral mount elevating an elongated oval diamond above a tapered satin-brushed shank.",
    price: "₹8,10,000",
    priceValue: 810000,
    hallmark: "BIS 750 · GIA Certified",
    sizes: ["10", "12", "14", "16"],
    image: "/images/piece-ring-solitaire.jpg",
    alt: "Surya oval-cut diamond solitaire ring in 18k champagne gold on alabaster stone",
    edition: "Jaipur Reserve",
  },
  {
    id: "tara-drop-earrings",
    name: "Tara Drop Earrings",
    category: "Earrings",
    metal: "18K Warm Gold",
    carat: "3.10 ctw Matched Pears",
    description:
      "Matched pear-cut drops framed in delicate knife-edge gold that catch diya and candlelight with every turn.",
    price: "₹5,75,000",
    priceValue: 575000,
    hallmark: "BIS 750 · IGI Certified",
    sizes: ["Standard Drop", "Petite Drop"],
    image: "/images/piece-earrings-drop.jpg",
    alt: "Tara pear-cut diamond halo drop earrings on warm travertine marble",
  },
  {
    id: "chandra-lariat",
    name: "Chandra Marquise Lariat",
    category: "Necklaces",
    metal: "18K Champagne Gold",
    carat: "1.45 ctw Marquise",
    description:
      "Fluid floating diamond stations cascading down a graceful collar drop, crafted for weightless bridal elegance.",
    price: "₹4,65,000",
    priceValue: 465000,
    hallmark: "BIS 750 · IGI Certified",
    sizes: ["16 in", "18 in"],
    image: "/images/piece-necklace-lariat.jpg",
    alt: "Chandra champagne gold lariat necklace with floating marquise diamonds on ivory linen",
  },
  {
    id: "kiran-hinged-kada",
    name: "Kiran Diamond Kada",
    category: "Bracelets",
    metal: "18K Sculpted Gold",
    carat: "2.80 ctw Pavé Line",
    description:
      "A contemporary heirloom oval kada wrapped in a seamless ribbon of calibrated diamonds with a concealed clasp.",
    price: "₹9,25,000",
    priceValue: 925000,
    hallmark: "BIS 750 · GIA Certified",
    sizes: ["2.2", "2.4", "2.6"],
    image: "/images/piece-bracelet-cuff.jpg",
    alt: "Sculptural hinged champagne gold diamond kada on warm travertine pedestal",
    edition: "Limited Series",
  },
  {
    id: "ananta-eternity",
    name: "Ananta Eternity Band",
    category: "Rings",
    metal: "18K Champagne Gold",
    carat: "3.60 ctw Emerald-Cut",
    description:
      "Step-cut architectural clarity forming an unbroken circle of mirror-like reflection around the hand.",
    price: "₹6,15,000",
    priceValue: 615000,
    hallmark: "BIS 750 · IGI Certified",
    sizes: ["10", "12", "14", "16"],
    image: "/images/piece-ring-eternity.jpg",
    alt: "Emerald-cut diamond eternity band in warm 18k gold on soft ivory stone",
  },
];

export const CRAFT_PILLARS: CraftPillar[] = [
  {
    number: "01",
    title: "Gold Alchemy",
    lead: "BIS-hallmarked gold alloyed in our signature champagne tone.",
    detail:
      "Blending warm Indian goldsmithing tradition with antique softness, Abhusan champagne gold flatters every skin tone from daylight rituals to evening celebrations.",
    metric: "18K · 22K",
    metricLabel: "BIS Hallmarked Purity",
  },
  {
    number: "02",
    title: "Diamond Selection",
    lead: "Less than one percent of stones pass our Jaipur loupe.",
    detail:
      "Every natural diamond is individually inspected under north daylight for fire, symmetry, and optical harmony before joining a sketch from Johari Bazaar.",
    metric: "0.8%",
    metricLabel: "Acceptance Rate",
  },
  {
    number: "03",
    title: "Karigar Setting",
    lead: "Hand-finished micro-pavé sculpted under 40× magnification.",
    detail:
      "Third-generation master karigars shape prongs finer than a silk thread, allowing light to enter every pavilion uninterrupted while keeping each creation heirloom-strong.",
    metric: "120+",
    metricLabel: "Karigar Hours Per Piece",
  },
  {
    number: "04",
    title: "Timeless Virasat",
    lead: "Designed not for a season, but to be passed forward.",
    detail:
      "Every silhouette balances Indian heirloom poise with modern restraint—crafted so a wedding necklace or daily solitaire grows richer in memory with each generation.",
    metric: "∞",
    metricLabel: "Lifetime Care Promise",
  },
];

export const GIFTING_CATEGORIES: GiftingCategory[] = [
  {
    id: "anniversary",
    title: "Anniversary",
    eyebrow: "Chapter of Devotion",
    description:
      "Eternal solitaires and luminous pavé bands presented in deep burgundy velvet with bespoke calligraphy.",
    image: "/images/gifting-anniversary.jpg",
    alt: "Champagne gold gift packaging with silk ribbon, ivory rose petal and ring box",
  },
  {
    id: "celebration",
    title: "Celebration & Bridal",
    eyebrow: "Milestones Marked in Light",
    description:
      "Curated shaadi, Diwali, and milestone jewellery coffrets wrapped in hand-pressed champagne satin ribbon.",
    image: "/images/collection-necklaces.jpg",
    alt: "Layered champagne gold and diamond necklace draped softly over luminous ivory silk",
  },
  {
    id: "timeless-gifts",
    title: "Timeless Gifts",
    eyebrow: "Keepsakes Beyond Seasons",
    description:
      "Signature icons chosen to be worn daily and passed forward, accompanied by a numbered BIS & GIA certificate.",
    image: "/images/gifting-box.jpg",
    alt: "Open deep burgundy velvet jewellery box tied with champagne gold ribbon glowing by candlelight",
  },
];

export const STORY_BEATS = [
  {
    roman: "I",
    eyebrow: "The Awakening",
    headline: "Born in quiet light.",
    body: "Before form, there is warmth—raw silk and gold from our Jaipur foundry waiting to catch the first whisper of morning.",
  },
  {
    roman: "II",
    eyebrow: "The Karigari",
    headline: "Shaped by patient hands.",
    body: "Facet by facet, a pear-cut solitaire emerges from shadow, calibrated by master Indian artisans to mirror stillness and grace.",
  },
  {
    roman: "III",
    eyebrow: "The Heritage",
    headline: "Cast in eternal brilliance.",
    body: "Twenty-eight halo diamonds ignite in golden unison—an heirloom sculpted to outlive every fleeting moment.",
  },
];
