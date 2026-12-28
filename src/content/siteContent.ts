import type { CategoryMeta, ProductCategory } from '../types';

export const BRAND = {
  name: 'Authentic Singing Bowl Nepal',
  shortName: 'Authentic Singing Bowl',
  location: 'Nepal',
  whatsappNumber: '+977 9860598458',
  whatsappDigits: '9779860598458',
  instagramHandle: '@authenticsingingbowlnepal',
  instagramUrl: 'https://www.instagram.com/authenticsingingbowlnepal/',
  businessType: 'Singing Bowl Manufacturer, Wholesale Supplier & Exporter',
};

export function buildWhatsAppLink(message?: string): string {
  const defaultMsg =
    'Hello Authentic Singing Bowl Nepal, I would like to inquire about wholesale singing bowls and custom manufacturing options.';
  return `https://wa.me/${BRAND.whatsappDigits}?text=${encodeURIComponent(message || defaultMsg)}`;
}

export const MEDIA = {
  hero: '/src/assets/images/hero_singing_bowls_1798448504074.jpg',
  handmade: '/src/assets/images/artisan_handmade_workshop_1798448505882.jpg',
  handmadeGallery: '/src/assets/images/handmade_bowls_gallery_1798449064883.jpg',
  machine: '/src/assets/images/machine_made_production_1798448507189.jpg',
  machineGallery: '/src/assets/images/machine_bowls_gallery_1798449065368.jpg',
  customArt: '/src/assets/images/custom_artwork_bowl_1798448507038.jpg',
  artistSketch: '/src/assets/images/artwork_portfolio_sketch_1798449065783.jpg',
  artworkMountain: '/src/assets/images/artwork_portfolio_detail_1798449065866.jpg',
  engraving: '/src/assets/images/laser_engraving_process_1798448507223.jpg',
  engravingLogo: '/src/assets/images/engraving_finished_logo_1798449065780.jpg',
  chakraGong: '/src/assets/images/chakra_gong_collection_1798448508193.jpg',
  specialtyBowl: '/src/assets/images/specialty_large_bowl_pack_1798449066704.jpg',
};

export function isSpecialtyCropImage(src: string): boolean {
  return src === MEDIA.specialtyBowl;
}

export const CATEGORIES: CategoryMeta[] = [
  {
    slug: 'handmade-singing-bowls',
    title: 'Handmade Singing Bowls',
    shortTitle: 'Handmade',
    description:
      'Individually shaped and hand-finished in Nepal using traditional hammering methods, suited for practitioners, studios, and discerning wholesale buyers.',
    manufacturingNote: 'Traditional Forging & Hand-Finishing',
    coverImage: MEDIA.handmadeGallery,
    coverAlt: 'Three traditional hand-hammered singing bowls in antique bronze, burnished brass, and dark patina',
  },
  {
    slug: 'machine-made-singing-bowls',
    title: 'Machine-Made Singing Bowls',
    shortTitle: 'Machine-Made',
    description:
      'Uniform, precision-finished bowls engineered for consistent profiles, scalable bulk orders, and private-label retail lines.',
    manufacturingNote: 'Consistent Machine Production',
    coverImage: MEDIA.machineGallery,
    coverAlt: 'Uniform machine-spun brass singing bowls in mirror gold, satin brass, and champagne finish',
  },
  {
    slug: 'engraved-singing-bowls',
    title: 'Engraved Singing Bowls',
    shortTitle: 'Engraved',
    description:
      'Clean in-house machine engraving for business logos, geometric borders, personalized names, and custom decorative emblems.',
    manufacturingNote: 'In-House Machine Engraving',
    coverImage: MEDIA.engravingLogo,
    coverAlt: 'Minimalist geometric emblem engraved onto the exterior wall of a satin brass singing bowl',
  },
  {
    slug: 'custom-artwork-singing-bowls',
    title: 'Custom Artwork Singing Bowls',
    shortTitle: 'Custom Artwork',
    description:
      'Individual commissions and bulk custom designs developed by our dedicated in-house artist from your ideas, sketches, or reference images.',
    manufacturingNote: 'In-House Artist Studio',
    coverImage: MEDIA.artworkMountain,
    coverAlt: 'Interior basin of a custom brass singing bowl featuring Himalayan mountain and deep navy artwork',
  },
  {
    slug: 'chakra-singing-bowl-sets',
    title: 'Chakra Singing Bowl Sets',
    shortTitle: 'Chakra Sets',
    description:
      'Graduated multi-bowl sets assembled for sound healing centers, yoga studios, and international wellness importers.',
    manufacturingNote: 'Matched Multi-Bowl Sets',
    coverImage: MEDIA.chakraGong,
    coverAlt: 'Graduated set of seven brass singing bowls beside a suspended bronze gong and suede mallets',
  },
  {
    slug: 'specialty-singing-bowls',
    title: 'Specialty Singing Bowls',
    shortTitle: 'Specialty Bowls',
    description:
      'Large-format and statement singing bowls crafted to order for sound bath spaces, specialty retailers, and architectural interiors.',
    manufacturingNote: 'Made-to-Order Formats',
    coverImage: MEDIA.specialtyBowl,
    coverAlt: 'Oversized hand-hammered antique bronze singing bowl resting on a deep navy cushion',
  },
  {
    slug: 'gongs-and-other-instruments',
    title: 'Gongs and Other Instruments',
    shortTitle: 'Gongs & Instruments',
    description:
      'Hand-finished bronze gongs, rosewood mallets, and companion sound instruments available to bundle with wholesale singing bowl shipments.',
    manufacturingNote: 'Companion Acoustic Instruments',
    coverImage: MEDIA.chakraGong,
    coverAlt: 'Hand-finished bronze gong suspended on a walnut stand with suede mallets',
  },
];

export function getCategoryBySlug(slug: string): CategoryMeta | undefined {
  return CATEGORIES.find((c) => c.slug === slug);
}

export const CATEGORY_OPTIONS: Array<{ value: ProductCategory | 'other'; label: string }> = [
  ...CATEGORIES.map((c) => ({ value: c.slug, label: c.title })),
  { value: 'other', label: 'OEM / Private Label / Mixed Wholesale Order' },
];

export interface ArtworkStudy {
  id: string;
  title: string;
  discipline: string;
  placement: string;
  finishPairing: string;
  summary: string;
  image: string;
  alt: string;
}

export const ARTWORK_PORTFOLIO: ArtworkStudy[] = [
  {
    id: 'study-sketch',
    title: 'Original Mandala Study on Cotton Paper',
    discipline: 'In-House Artist Concept Drafting',
    placement: 'Pre-production proportion study for curved basins',
    finishPairing: 'Adapted to handmade or machine-made brass',
    summary:
      'Every bespoke commission begins with our in-house artist translating client concepts, sketches, or reference images into balanced radial artwork tailored to the diameter and wall curve of the bowl.',
    image: MEDIA.artistSketch,
    alt: 'In-house artist drawing a fine mandala illustration on cream paper beside a brass singing bowl in Nepal',
  },
  {
    id: 'study-mountain',
    title: 'Himalayan Basin & Deep Navy Infill',
    discipline: 'Bespoke Interior Artwork',
    placement: 'Full interior basin with bordered inner rim',
    finishPairing: 'Antique brushed brass with matte navy accent',
    summary:
      'Layered mountain silhouettes, sacred geometry, and lotus petal borders carved into the inner basin for statement bowls, private-label flagship pieces, and collector editions.',
    image: MEDIA.artworkMountain,
    alt: 'Top-down view of a custom brass singing bowl interior showing etched Himalayan peaks and deep navy enamel',
  },
  {
    id: 'study-lotus',
    title: 'Botanical Lotus & Radial Rim Engraving',
    discipline: 'Custom Decorative Composition',
    placement: 'Matched exterior wall and interior basin',
    finishPairing: 'Hand-shaded antique gold and dark charcoal contrast',
    summary:
      'Cohesive floral and mandala relief artwork spanning both the outer silhouette and interior curve—available for wholesale series and custom orders arranged in advance.',
    image: MEDIA.customArt,
    alt: 'Close-up of intricately carved botanical lotus artwork along the rim and interior of a brass singing bowl',
  },
  {
    id: 'study-emblem',
    title: 'Private-Label Geometric Crest',
    discipline: 'In-House Machine Engraving',
    placement: 'Exterior side wall with fine double rim lines',
    finishPairing: 'Satin brushed brass or mirror gold surface',
    summary:
      'Clean, durable crest engraving for yoga studios, retreat centers, and international brands looking to apply consistent emblems, logos, names, or meaningful inscriptions.',
    image: MEDIA.engravingLogo,
    alt: 'Minimalist circular geometric crest engraved onto the curved side wall of a satin brass singing bowl',
  },
];

export const CUSTOM_ARTWORK_CAPABILITIES = [
  {
    title: 'Personalized Artistic Designs',
    description: 'Bespoke motifs shaped around individual client concepts, retreats, or commemorative editions.',
  },
  {
    title: 'Custom Illustrations',
    description: 'Original line art and decorative compositions drafted directly by our in-house artist.',
  },
  {
    title: 'Traditional Patterns',
    description: 'Classic Himalayan border ornament, lotus petals, and timeless decorative geometry.',
  },
  {
    title: 'Mandala Artwork',
    description: 'Balanced radial compositions tailored to interior basins and exterior bowl rims.',
  },
  {
    title: 'Spiritual Symbols',
    description: 'Sacred iconography and contemplative motifs executed with crisp artistic restraint.',
  },
  {
    title: 'Names & Meaningful Messages',
    description: 'Personal inscriptions, dedications, dates, or studio phrases integrated cleanly into the design.',
  },
  {
    title: 'Personalized Decorative Artwork',
    description: 'One-off artistic pieces crafted for collectors, gift programs, and boutique showcases.',
  },
  {
    title: 'Customer-Provided Designs',
    description: 'Share your vector files, sketches, or reference photos for faithful translation onto brass.',
  },
  {
    title: 'Business & Brand Artwork',
    description: 'Signature visual motifs created exclusively for your wellness brand, studio, or retail line.',
  },
];

export const ARTWORK_PROCESS = [
  {
    step: '01',
    title: 'Share Your Idea',
    description:
      'Send your concept, preferred bowl finish, placement, or reference images through our inquiry form or WhatsApp.',
  },
  {
    step: '02',
    title: 'Our Artist Develops the Design',
    description:
      'Our in-house artist drafts a tailored layout proportioned cleanly to your chosen bowl silhouette.',
  },
  {
    step: '03',
    title: 'Approval & Refinement',
    description:
      'Review the design concept closely and approve every line, motif, and inscription before production begins.',
  },
  {
    step: '04',
    title: 'Production & Inspection',
    description:
      'We execute your wholesale or prior-arranged custom order, followed by surface finishing and final inspection.',
  },
];

export const MANUFACTURING_STAGES = [
  {
    number: '01',
    title: 'Product Design',
    description:
      'Bowl silhouette, target finish, and any engraving or artwork placement are agreed directly with each buyer before production begins.',
    image: MEDIA.artistSketch,
    imageAlt: 'Design preparation and mandala illustration beside a brass singing bowl',
  },
  {
    number: '02',
    title: 'Material Preparation',
    description:
      'Metal blanks and sheets are inspected and prepared according to whether the order enters traditional handmade forging or machine-made spinning.',
    image: MEDIA.handmade,
    imageAlt: 'Artisan preparing and hand-forging a brass singing bowl inside a Nepal workshop',
  },
  {
    number: '03',
    title: 'Handmade or Machine Production',
    description:
      'Orders are crafted either through traditional hand-hammering or consistent machine-made forming—supporting both artisanal character and scalable bulk orders.',
    image: MEDIA.machine,
    imageAlt: 'Neat rows of machine-made brass singing bowls undergoing production alignment',
  },
  {
    number: '04',
    title: 'Custom Artwork and Engraving',
    description:
      'Our in-house artist develops personalized motifs, while our engraving machines execute logos, names, borders, and private-label emblems.',
    image: MEDIA.engraving,
    imageAlt: 'Precision engraving head etching custom detailing onto a singing bowl',
  },
  {
    number: '05',
    title: 'Finishing and Polishing',
    description:
      'Each bowl receives its specified aesthetic treatment—such as antique patina, dark forged texture, satin brushed brass, or polished gold.',
    image: MEDIA.machineGallery,
    imageAlt: 'Comparison of mirror gold, satin brass, and champagne surface finishes',
  },
  {
    number: '06',
    title: 'Quality Inspection',
    description:
      'Finished pieces are reviewed in-house for surface consistency, engraving crispness, artwork fidelity, and overall visual condition.',
    image: MEDIA.engravingLogo,
    imageAlt: 'Inspecting finished geometric emblem engraving on a satin brass singing bowl',
  },
  {
    number: '07',
    title: 'Packaging and Dispatch',
    description:
      'Wholesale orders and custom sets are packed protectively for international export from Nepal to global destinations.',
    image: MEDIA.specialtyBowl,
    imageAlt: 'Oversized finished bronze singing bowl prepared beside protective cotton export bags',
  },
];

export const CRAFT_COMPARISON = [
  {
    aspect: 'Production Method',
    handmade: 'Traditional forging and hand-hammering by Nepalese artisans',
    machine: 'Precision machine spinning and controlled lathe finishing',
  },
  {
    aspect: 'Surface Character',
    handmade: 'Individual hammer textures and organic aged patina tones',
    machine: 'Clean, uniform satin, brushed, champagne, or mirror surfaces',
  },
  {
    aspect: 'Consistency Across Batches',
    handmade: 'Each piece retains subtle handcrafted variation',
    machine: 'Uniform silhouette and dimensional consistency across bulk runs',
  },
  {
    aspect: 'Artwork & Engraving',
    handmade: 'Suitable for bespoke artist work, patina infill, and base marks',
    machine: 'Ideal for repeatable logos, crests, borders, and private-label lines',
  },
  {
    aspect: 'Typical Buyer Fit',
    handmade: 'Sound healers, specialty boutiques, studios, and collectors',
    machine: 'Importers, multi-store retailers, wellness brands, and OEM programs',
  },
];

export const AUDIENCES = [
  {
    title: 'Importers and Wholesalers',
    description:
      'Direct-from-manufacturer supply across both handmade and machine-made lines with export coordination from Nepal.',
  },
  {
    title: 'Yoga and Meditation Studios',
    description:
      'Matched bowl sets, studio-branded engravings, and durable finishes prepared for daily classes and retreats.',
  },
  {
    title: 'Sound Healing Professionals',
    description:
      'Traditional handmade bowls, oversized specialty formats, and companion bronze gongs selected for practice.',
  },
  {
    title: 'Wellness and Lifestyle Brands',
    description:
      'OEM and private-label manufacturing featuring custom logos, exclusive artist designs, and consistent presentation.',
  },
  {
    title: 'Spiritual Product Retailers',
    description:
      'Complete wholesale breadth covering hammered bowls, engraved editions, chakra sets, and custom decorative series.',
  },
  {
    title: 'Home Décor and Specialty Stores',
    description:
      'Sculptural antique bronze, satin brass, and artist-illustrated singing bowls tailored for curated interior spaces.',
  },
];

export const INSTAGRAM_GALLERY = [
  {
    id: 'ig-1',
    title: 'Drafting Table Studies',
    caption: 'Original lotus mandala artwork sketched before brass etching.',
    category: 'In-House Artist',
    image: MEDIA.artistSketch,
    alt: 'Artist sketching lotus mandala artwork on cream paper beside a singing bowl',
  },
  {
    id: 'ig-2',
    title: 'Traditional Forging',
    caption: 'Hand-hammering heated brass over the iron anvil in Nepal.',
    category: 'Handmade Production',
    image: MEDIA.handmade,
    alt: 'Artisan hand-hammering a singing bowl over an anvil in Nepal',
  },
  {
    id: 'ig-3',
    title: 'Three Classic Finishes',
    caption: 'Mirror gold, satin brass, and warm champagne machine-made line.',
    category: 'Machine-Made',
    image: MEDIA.machineGallery,
    alt: 'Three uniform machine-spun brass singing bowls in gold, satin, and champagne',
  },
  {
    id: 'ig-4',
    title: 'Deep Navy Basin Etching',
    caption: 'Himalayan ridge and radial geometry inside an antique bronze bowl.',
    category: 'Custom Artwork',
    image: MEDIA.artworkMountain,
    alt: 'Top-down macro view of etched Himalayan mountains and navy infill in a singing bowl',
  },
  {
    id: 'ig-5',
    title: 'Private-Label Crest',
    caption: 'Clean side-wall emblem engraving prepared for OEM partner orders.',
    category: 'Machine Engraving',
    image: MEDIA.engravingLogo,
    alt: 'Minimalist circular geometric emblem engraved on a satin brass singing bowl',
  },
  {
    id: 'ig-6',
    title: 'Studio Statement Format',
    caption: 'Oversized bronze bowl rested beside cotton protective export bags.',
    category: 'Export Prep',
    image: MEDIA.specialtyBowl,
    alt: 'Oversized hand-hammered antique bronze singing bowl on a navy cushion beside cotton bags',
  },
];

export const SEO_BY_ROUTE: Record<string, { title: string; description: string }> = {
  '/': {
    title: 'Authentic Singing Bowl Nepal – Manufacturer & Wholesale Exporter',
    description:
      'Direct singing bowl manufacturer in Nepal offering handmade and machine-made singing bowls, custom artwork by our in-house artist, machine engraving, OEM, and worldwide wholesale supply.',
  },
  '/about': {
    title: 'About Us | Authentic Singing Bowl Nepal Manufacturer',
    description:
      'Learn about Authentic Singing Bowl Nepal: our manufacturing philosophy, handmade and machine-made capabilities, in-house artist studio, quality inspection, and global partnerships.',
  },
  '/products': {
    title: 'Wholesale Singing Bowl Catalog | Handmade, Machine-Made & Custom',
    description:
      'Explore wholesale singing bowl collections direct from our Nepal factory: handmade bowls, machine-made bowls, engraved editions, custom artwork, chakra sets, specialty bowls, and gongs.',
  },
  '/manufacturing': {
    title: 'Singing Bowl Manufacturing Process | From Nepal to the World',
    description:
      'See how Authentic Singing Bowl Nepal produces handmade and machine-made singing bowls—from design and material preparation to custom artwork, engraving, inspection, and export.',
  },
  '/custom-artwork': {
    title: 'Custom Artwork Singing Bowls | In-House Artist in Nepal',
    description:
      'Commission personalized singing bowl artwork directly with our in-house artist in Nepal. Mandalas, symbols, names, illustrations, and exclusive brand designs for wholesale and prior-arranged custom orders.',
  },
  '/oem-private-label': {
    title: 'OEM & Private Label Singing Bowls Manufacturer Nepal',
    description:
      'Partner directly with Authentic Singing Bowl Nepal for OEM production, custom product development, logo engraving, private labeling, and international wholesale orders.',
  },
  '/contact': {
    title: 'Request Wholesale Quote | Contact Authentic Singing Bowl Nepal',
    description:
      'Submit a wholesale, custom artwork, or OEM manufacturing inquiry to Authentic Singing Bowl Nepal. Upload reference artwork or connect directly via WhatsApp at +977 9860598458.',
  },
  '/portal': {
    title: 'Owner Portal | Authentic Singing Bowl Nepal',
    description: 'Manage wholesale inquiries and update the product catalog.',
  },
};
