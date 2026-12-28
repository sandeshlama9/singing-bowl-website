import 'dotenv/config';
import express, { type Request, type Response, type NextFunction } from 'express';
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT || 3000);
const DATA_DIR = path.resolve(__dirname, 'data');
const UPLOAD_DIR = path.resolve(DATA_DIR, 'uploads');
const CATALOG_FILE = path.resolve(DATA_DIR, 'catalog.json');
const INQUIRIES_FILE = path.resolve(DATA_DIR, 'inquiries.json');
const AUTH_FILE = path.resolve(DATA_DIR, 'auth.json');

const IMAGE_PATHS = {
  hero: '/src/assets/images/hero_singing_bowls_1798448504074.jpg',
  handmadeWorkshop: '/src/assets/images/artisan_handmade_workshop_1798448505882.jpg',
  handmadeGallery: '/src/assets/images/handmade_bowls_gallery_1798449064883.jpg',
  machineWorkshop: '/src/assets/images/machine_made_production_1798448507189.jpg',
  machineGallery: '/src/assets/images/machine_bowls_gallery_1798449065368.jpg',
  customArtLotus: '/src/assets/images/custom_artwork_bowl_1798448507038.jpg',
  artistSketch: '/src/assets/images/artwork_portfolio_sketch_1798449065783.jpg',
  artworkMountain: '/src/assets/images/artwork_portfolio_detail_1798449065866.jpg',
  engravingMachine: '/src/assets/images/laser_engraving_process_1798448507223.jpg',
  engravingLogo: '/src/assets/images/engraving_finished_logo_1798449065780.jpg',
  chakraGong: '/src/assets/images/chakra_gong_collection_1798448508193.jpg',
  specialtyBowl: '/src/assets/images/specialty_large_bowl_pack_1798449066704.jpg',
};

const VALID_CATEGORIES = [
  'handmade-singing-bowls',
  'machine-made-singing-bowls',
  'engraved-singing-bowls',
  'custom-artwork-singing-bowls',
  'chakra-singing-bowl-sets',
  'specialty-singing-bowls',
  'gongs-and-other-instruments',
] as const;

type ProductCategory = (typeof VALID_CATEGORIES)[number];

interface ProductItem {
  id: string;
  slug: string;
  name: string;
  category: ProductCategory;
  categoryLabel: string;
  shortDescription: string;
  manufacturingType: string;
  sizeWeightNote: string;
  customizationAvailability: string;
  image: string;
  imageAlt: string;
  featured: boolean;
  finishes: string[];
}

interface InquiryRecord {
  id: string;
  createdAt: string;
  fullName: string;
  companyName: string;
  country: string;
  email: string;
  whatsappNumber: string;
  productInterest: string;
  manufacturingPreference: string;
  orderQuantity: string;
  customArtworkRequired: string;
  logoOrEngravingRequired: string;
  message: string;
  artworkFileName: string | null;
  artworkStoredName: string | null;
  artworkMimeType: string | null;
  status: 'New' | 'In Review' | 'Quoted' | 'Archived';
  internalNote: string;
}

interface AuthStore {
  saltHex: string;
  hashHex: string;
  createdAt: string;
}

interface SessionRecord {
  createdAt: number;
  expiresAt: number;
}

const sessions = new Map<string, SessionRecord>();
const SESSION_TTL_MS = 24 * 60 * 60 * 1000;

const DEFAULT_PRODUCTS: ProductItem[] = [
  {
    id: 'prod-hm-01',
    slug: 'traditional-hand-hammered-singing-bowl',
    name: 'Traditional Hand-Hammered Singing Bowl',
    category: 'handmade-singing-bowls',
    categoryLabel: 'Handmade Singing Bowls',
    shortDescription:
      'Individually forged and hand-hammered by Nepalese artisans using traditional metalworking techniques, finished for wholesale and practitioner supply.',
    manufacturingType: 'Handmade',
    sizeWeightNote: 'Multiple diameters upon inquiry',
    customizationAvailability: 'Custom engraving, patina finish, and private labeling',
    image: IMAGE_PATHS.handmadeGallery,
    imageAlt: 'Three traditional hand-hammered singing bowls in antique bronze, burnished brass, and dark patina on travertine',
    featured: true,
    finishes: ['Antique Patina', 'Burnished Brass', 'Dark Forged'],
  },
  {
    id: 'prod-hm-02',
    slug: 'antique-finish-handmade-meditation-bowl',
    name: 'Workshop Forged Heritage Bowl',
    category: 'handmade-singing-bowls',
    categoryLabel: 'Handmade Singing Bowls',
    shortDescription:
      'Directly forged over the anvil with distinctive hand-finished hammer texture suited for studios, sound healing professionals, and specialty importers.',
    manufacturingType: 'Handmade',
    sizeWeightNote: 'Assorted sizes upon inquiry',
    customizationAvailability: 'Base emblem engraving, custom patina, and artwork',
    image: IMAGE_PATHS.handmadeWorkshop,
    imageAlt: 'Master artisan in Nepal hand-hammering a heated brass singing bowl on an iron anvil',
    featured: false,
    finishes: ['Aged Bronze', 'Natural Hammered'],
  },
  {
    id: 'prod-mm-01',
    slug: 'precision-spun-satin-brass-bowl',
    name: 'Precision-Spun Satin Brass Singing Bowl',
    category: 'machine-made-singing-bowls',
    categoryLabel: 'Machine-Made Singing Bowls',
    shortDescription:
      'Clean-profile machine-made singing bowls finished in mirror gold, satin brushed brass, and champagne tones for consistent bulk retail supply.',
    manufacturingType: 'Machine-Made',
    sizeWeightNote: 'Uniform sizing across bulk orders',
    customizationAvailability: 'Machine logo engraving and custom finish matching',
    image: IMAGE_PATHS.machineGallery,
    imageAlt: 'Three uniform machine-spun brass singing bowls in mirror gold, satin brass, and champagne finish',
    featured: true,
    finishes: ['Mirror Gold', 'Satin Brass', 'Warm Champagne'],
  },
  {
    id: 'prod-mm-02',
    slug: 'uniform-wholesale-retail-bowl-series',
    name: 'Wholesale Production Line Series',
    category: 'machine-made-singing-bowls',
    categoryLabel: 'Machine-Made Singing Bowls',
    shortDescription:
      'Repeatable machine-produced series aligned for international distributors, curated wellness retail programs, and private-label collections.',
    manufacturingType: 'Machine-Made',
    sizeWeightNote: 'Made to order per project brief',
    customizationAvailability: 'OEM branding, private-label engraving, and uniform batches',
    image: IMAGE_PATHS.machineWorkshop,
    imageAlt: 'Uniform rows of machine-made brass singing bowls lined up for finishing inspection in Nepal',
    featured: false,
    finishes: ['Satin Brass', 'Mirror Gold'],
  },
  {
    id: 'prod-en-01',
    slug: 'precision-logo-engraved-singing-bowl',
    name: 'Private-Label Logo Engraved Bowl',
    category: 'engraved-singing-bowls',
    categoryLabel: 'Engraved Singing Bowls',
    shortDescription:
      'Refined exterior or base-rim emblem engraving executed cleanly in-house for wellness brands, yoga studios, and wholesale private labels.',
    manufacturingType: 'Handmade or Machine-Made · In-House Engraving',
    sizeWeightNote: 'Custom placement upon inquiry',
    customizationAvailability: 'Brand logos, studio crests, names, and fine line borders',
    image: IMAGE_PATHS.engravingLogo,
    imageAlt: 'Close-up of a minimalist circular emblem engraved on the exterior wall of a satin brass singing bowl',
    featured: true,
    finishes: ['Satin Brass', 'Antique Gold', 'Brushed Bronze'],
  },
  {
    id: 'prod-en-02',
    slug: 'geometric-border-engraved-bowl',
    name: 'Machine-Etched Ornamental Edition',
    category: 'engraved-singing-bowls',
    categoryLabel: 'Engraved Singing Bowls',
    shortDescription:
      'Crisp machine-engraved crests and continuous rim borders prepared directly in our workshop for repeatable corporate and retail runs.',
    manufacturingType: 'Handmade or Machine-Made · In-House Engraving',
    sizeWeightNote: 'Confirmed during quotation',
    customizationAvailability: 'Custom vector geometry, borders, and inscriptions',
    image: IMAGE_PATHS.engravingMachine,
    imageAlt: 'Precision industrial engraving machine etching a geometric emblem onto a brass singing bowl',
    featured: false,
    finishes: ['Satin Brass', 'Antique Gold'],
  },
  {
    id: 'prod-ca-01',
    slug: 'bespoke-in-house-artist-mandala-bowl',
    name: 'Lotus & Mandala Artist Edition Bowl',
    category: 'custom-artwork-singing-bowls',
    categoryLabel: 'Custom Artwork Singing Bowls',
    shortDescription:
      'Hand-drawn and finely etched interior and exterior botanical lotus compositions created directly by our in-house artist.',
    manufacturingType: 'Handmade or Machine-Made · In-House Artist',
    sizeWeightNote: 'Individual & bulk runs available',
    customizationAvailability: 'Original studio concepts or customer reference designs',
    image: IMAGE_PATHS.customArtLotus,
    imageAlt: 'Custom artwork brass singing bowl featuring intricately carved botanical lotus and mandala details',
    featured: true,
    finishes: ['Antique Gold & Charcoal', 'Etched Brass'],
  },
  {
    id: 'prod-ca-02',
    slug: 'himalayan-navy-enamel-artist-bowl',
    name: 'Himalayan Basin Custom Artwork Bowl',
    category: 'custom-artwork-singing-bowls',
    categoryLabel: 'Custom Artwork Singing Bowls',
    shortDescription:
      'Deeply etched interior basin artwork pairing Himalayan mountain silhouettes and radial geometry with subtle deep navy patina infill.',
    manufacturingType: 'Handmade · In-House Artist',
    sizeWeightNote: 'Custom diameters upon inquiry',
    customizationAvailability: 'Custom motifs, meaningful messages, and color infill options',
    image: IMAGE_PATHS.artworkMountain,
    imageAlt: 'Top-down macro view of a custom brass singing bowl interior with Himalayan mountain and navy enamel artwork',
    featured: true,
    finishes: ['Antique Brass & Deep Navy', 'Dark Patina'],
  },
  {
    id: 'prod-ch-01',
    slug: 'seven-piece-chakra-singing-bowl-set',
    name: 'Graduated Seven-Bowl Chakra Set',
    category: 'chakra-singing-bowl-sets',
    categoryLabel: 'Chakra Singing Bowl Sets',
    shortDescription:
      'Coordinated multi-bowl sets assembled for sound healing centers, retreat spaces, yoga studios, and wholesale wellness assortments.',
    manufacturingType: 'Handmade or Machine-Made Set',
    sizeWeightNote: 'Set configurations upon inquiry',
    customizationAvailability: 'Matched set engraving, custom artwork, and private labeling',
    image: IMAGE_PATHS.chakraGong,
    imageAlt: 'Graduated set of seven brass singing bowls beside a suspended bronze gong and suede mallets',
    featured: true,
    finishes: ['Antique Gold', 'Forged Bronze', 'Brushed Satin'],
  },
  {
    id: 'prod-sp-01',
    slug: 'oversized-studio-and-foot-standing-bowl',
    name: 'Oversized Studio Statement Bowl',
    category: 'specialty-singing-bowls',
    categoryLabel: 'Specialty Singing Bowls',
    shortDescription:
      'Large-format hand-hammered antique bronze bowls crafted to order for sound bath studios, retreat centers, and architectural interiors.',
    manufacturingType: 'Handmade',
    sizeWeightNote: 'Custom large diameters upon inquiry',
    customizationAvailability: 'Bespoke patina, interior artwork, and cushion/mallet pairing',
    image: IMAGE_PATHS.specialtyBowl,
    imageAlt: 'Oversized hand-hammered antique bronze singing bowl resting on a deep navy cushion beside cotton bags',
    featured: true,
    finishes: ['Deep Antique Bronze', 'Hammered Gold'],
  },
  {
    id: 'prod-gg-01',
    slug: 'hand-finished-bronze-gong-and-accessories',
    name: 'Hand-Finished Bronze Gong & Mallets',
    category: 'gongs-and-other-instruments',
    categoryLabel: 'Gongs and Other Instruments',
    shortDescription:
      'Traditional hammered bronze gongs and complementary rosewood or suede-wrapped mallets supplied alongside wholesale singing bowl shipments.',
    manufacturingType: 'Handmade · Acoustic Instrument',
    sizeWeightNote: 'Dimensions and accessory pairing upon inquiry',
    customizationAvailability: 'Custom emblem etching and bundled wholesale orders',
    image: IMAGE_PATHS.chakraGong,
    imageAlt: 'Hand-finished bronze gong suspended on a dark walnut stand beside mallets and bowls',
    featured: true,
    finishes: ['Dark Hammered Bronze', 'Burnished Center'],
  },
];

function ensureDirectories() {
  fs.mkdirSync(DATA_DIR, { recursive: true });
  fs.mkdirSync(UPLOAD_DIR, { recursive: true });
  if (!fs.existsSync(CATALOG_FILE)) {
    fs.writeFileSync(CATALOG_FILE, JSON.stringify(DEFAULT_PRODUCTS, null, 2), 'utf8');
  }
  if (!fs.existsSync(INQUIRIES_FILE)) {
    fs.writeFileSync(INQUIRIES_FILE, JSON.stringify([], null, 2), 'utf8');
  }
}

function readJson<T>(filePath: string, fallback: T): T {
  try {
    const raw = fs.readFileSync(filePath, 'utf8');
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function writeJson(filePath: string, data: unknown) {
  const tmpPath = `${filePath}.${crypto.randomUUID()}.tmp`;
  fs.writeFileSync(tmpPath, JSON.stringify(data, null, 2), 'utf8');
  fs.renameSync(tmpPath, filePath);
}

function hashPasscode(passcode: string, saltHex?: string): { saltHex: string; hashHex: string } {
  const salt = saltHex ? Buffer.from(saltHex, 'hex') : crypto.randomBytes(16);
  const derived = crypto.scryptSync(passcode, salt, 64);
  return { saltHex: salt.toString('hex'), hashHex: derived.toString('hex') };
}

function verifyPasscodeEqual(a: string, b: string): boolean {
  const bufA = Buffer.from(a);
  const bufB = Buffer.from(b);
  if (bufA.length !== bufB.length) return false;
  return crypto.timingSafeEqual(bufA, bufB);
}

function sanitizeText(val: unknown, maxLen: number): string {
  if (typeof val !== 'string') return '';
  return val.trim().slice(0, maxLen);
}

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) && email.length <= 200;
}

function isSafeImagePath(url: string): boolean {
  if (!url) return false;
  if (url.startsWith('/src/assets/images/') && !url.includes('..')) return true;
  try {
    const parsed = new URL(url);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

function detectImageExtension(buffer: Buffer): { ext: string; mime: string } | null {
  if (buffer.length < 12) return null;
  // PNG magic bytes: 89 50 4E 47 0D 0A 1A 0A
  if (
    buffer[0] === 0x89 &&
    buffer[1] === 0x50 &&
    buffer[2] === 0x4e &&
    buffer[3] === 0x47
  ) {
    return { ext: '.png', mime: 'image/png' };
  }
  // JPEG magic bytes: FF D8 FF
  if (buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff) {
    return { ext: '.jpg', mime: 'image/jpeg' };
  }
  // WEBP: RIFF....WEBP
  if (
    buffer.subarray(0, 4).toString('ascii') === 'RIFF' &&
    buffer.subarray(8, 12).toString('ascii') === 'WEBP'
  ) {
    return { ext: '.webp', mime: 'image/webp' };
  }
  return null;
}

function cleanupExpiredSessions() {
  const now = Date.now();
  for (const [token, session] of sessions.entries()) {
    if (session.expiresAt <= now) {
      sessions.delete(token);
    }
  }
}

function extractBearerToken(req: Request): string | null {
  const header = req.headers.authorization;
  if (!header || !header.startsWith('Bearer ')) return null;
  return header.slice(7).trim() || null;
}

function requireAdmin(req: Request, res: Response, next: NextFunction) {
  cleanupExpiredSessions();
  const token = extractBearerToken(req);
  if (!token) {
    res.status(401).json({ error: 'Authentication required.' });
    return;
  }
  const session = sessions.get(token);
  if (!session || session.expiresAt <= Date.now()) {
    sessions.delete(token);
    res.status(401).json({ error: 'Session expired. Please sign in again.' });
    return;
  }
  next();
}

function buildCategoryLabel(category: ProductCategory): string {
  const map: Record<ProductCategory, string> = {
    'handmade-singing-bowls': 'Handmade Singing Bowls',
    'machine-made-singing-bowls': 'Machine-Made Singing Bowls',
    'engraved-singing-bowls': 'Engraved Singing Bowls',
    'custom-artwork-singing-bowls': 'Custom Artwork Singing Bowls',
    'chakra-singing-bowl-sets': 'Chakra Singing Bowl Sets',
    'specialty-singing-bowls': 'Specialty Singing Bowls',
    'gongs-and-other-instruments': 'Gongs and Other Instruments',
  };
  return map[category];
}

function slugify(input: string): string {
  return input
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 80);
}

ensureDirectories();

const app = express();
app.disable('x-powered-by');
app.set('trust proxy', 1);

app.use((_req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  next();
});

app.use('/api/inquiries', express.json({ limit: '8mb' }));
app.use(express.json({ limit: '1mb' }));

// Public Health
app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', service: 'Authentic Singing Bowl Nepal' });
});

// Public Product Catalog
app.get('/api/products', (req, res) => {
  const products = readJson<ProductItem[]>(CATALOG_FILE, DEFAULT_PRODUCTS);
  const category = typeof req.query.category === 'string' ? req.query.category.trim() : '';
  if (category && category !== 'all') {
    const filtered = products.filter((p) => p.category === category);
    res.json({ products: filtered });
    return;
  }
  res.json({ products });
});

// Public Wholesale & Custom Inquiry Submission
app.post('/api/inquiries', (req, res) => {
  try {
    const body = req.body as Record<string, unknown>;
    const fullName = sanitizeText(body.fullName, 120);
    const companyName = sanitizeText(body.companyName, 160);
    const country = sanitizeText(body.country, 100);
    const email = sanitizeText(body.email, 200);
    const whatsappNumber = sanitizeText(body.whatsappNumber, 40);
    const productInterest = sanitizeText(body.productInterest, 200);
    const manufacturingPreference = sanitizeText(body.manufacturingPreference, 60);
    const orderQuantity = sanitizeText(body.orderQuantity, 100);
    const customArtworkRequired = sanitizeText(body.customArtworkRequired, 10);
    const logoOrEngravingRequired = sanitizeText(body.logoOrEngravingRequired, 10);
    const message = sanitizeText(body.message, 4000);

    if (!fullName || !companyName || !country || !email || !whatsappNumber || !productInterest || !orderQuantity || !message) {
      res.status(400).json({ error: 'Please complete all required inquiry fields.' });
      return;
    }

    if (!isValidEmail(email)) {
      res.status(400).json({ error: 'Please enter a valid business email address.' });
      return;
    }

    let artworkFileName: string | null = null;
    let artworkStoredName: string | null = null;
    let artworkMimeType: string | null = null;

    if (body.artworkUpload && typeof body.artworkUpload === 'object') {
      const upload = body.artworkUpload as Record<string, unknown>;
      const rawName = sanitizeText(upload.fileName, 120).replace(/[^a-zA-Z0-9._-]/g, '_');
      const rawBase64 = typeof upload.dataBase64 === 'string' ? upload.dataBase64 : '';

      if (rawBase64) {
        const cleanedBase64 = rawBase64.includes(',') ? rawBase64.split(',').pop() || '' : rawBase64;
        const decoded = Buffer.from(cleanedBase64, 'base64');
        if (decoded.length > 5 * 1024 * 1024) {
          res.status(400).json({ error: 'Reference artwork must be 5 MB or smaller.' });
          return;
        }
        const detected = detectImageExtension(decoded);
        if (!detected) {
          res.status(400).json({
            error: 'Reference artwork must be a valid PNG, JPG, or WEBP image file.',
          });
          return;
        }
        const storedName = `${crypto.randomUUID()}${detected.ext}`;
        const targetPath = path.resolve(UPLOAD_DIR, storedName);
        if (!targetPath.startsWith(UPLOAD_DIR + path.sep)) {
          res.status(400).json({ error: 'Invalid upload destination.' });
          return;
        }
        fs.writeFileSync(targetPath, decoded);
        artworkFileName = rawName || `artwork${detected.ext}`;
        artworkStoredName = storedName;
        artworkMimeType = detected.mime;
      }
    }

    const year = new Date().getFullYear();
    const randomCode = crypto.randomBytes(3).toString('hex').toUpperCase();
    const inquiryId = `ASBN-${year}-${randomCode}`;

    const record: InquiryRecord = {
      id: inquiryId,
      createdAt: new Date().toISOString(),
      fullName,
      companyName,
      country,
      email,
      whatsappNumber,
      productInterest,
      manufacturingPreference: manufacturingPreference || 'Not Specified',
      orderQuantity,
      customArtworkRequired: customArtworkRequired === 'Yes' ? 'Yes' : 'No',
      logoOrEngravingRequired: logoOrEngravingRequired === 'Yes' ? 'Yes' : 'No',
      message,
      artworkFileName,
      artworkStoredName,
      artworkMimeType,
      status: 'New',
      internalNote: '',
    };

    const existing = readJson<InquiryRecord[]>(INQUIRIES_FILE, []);
    existing.unshift(record);
    writeJson(INQUIRIES_FILE, existing);

    const waSummary = [
      `Hello Authentic Singing Bowl Nepal,`,
      `I just submitted a wholesale inquiry (${inquiryId}).`,
      `Company: ${companyName} (${country})`,
      `Product: ${productInterest}`,
      `Type: ${record.manufacturingPreference}`,
      `Quantity: ${orderQuantity}`,
      `Custom Artwork: ${record.customArtworkRequired} | Engraving: ${record.logoOrEngravingRequired}`,
    ].join('\n');

    res.status(201).json({
      success: true,
      referenceId: inquiryId,
      receivedAt: record.createdAt,
      hasArtwork: Boolean(artworkStoredName),
      artworkFileName,
      whatsappUrl: `https://wa.me/9779860598458?text=${encodeURIComponent(waSummary)}`,
    });
  } catch (err) {
    console.error('Failed to process inquiry:', err);
    res.status(500).json({ error: 'Unable to save inquiry right now. Please try again or reach us on WhatsApp.' });
  }
});

// Owner Portal Auth Status
app.get('/api/auth/status', (req, res) => {
  cleanupExpiredSessions();
  const envPasscode = (process.env.ADMIN_PASSCODE || '').trim();
  const authFileExists = fs.existsSync(AUTH_FILE);
  const token = extractBearerToken(req);
  const session = token ? sessions.get(token) : undefined;
  res.json({
    configured: Boolean(envPasscode) || authFileExists,
    isEnvManaged: Boolean(envPasscode),
    authenticated: Boolean(session && session.expiresAt > Date.now()),
  });
});

// One-time Owner Portal setup when ADMIN_PASSCODE is unset and not yet claimed
app.post('/api/auth/setup', (req, res) => {
  const envPasscode = (process.env.ADMIN_PASSCODE || '').trim();
  if (envPasscode) {
    res.status(409).json({ error: 'Passcode is already managed via server environment.' });
    return;
  }
  if (fs.existsSync(AUTH_FILE)) {
    res.status(409).json({ error: 'Owner passcode has already been claimed.' });
    return;
  }
  const body = req.body as Record<string, unknown>;
  const passcode = typeof body.passcode === 'string' ? body.passcode.trim() : '';
  if (passcode.length < 8 || passcode.length > 128) {
    res.status(400).json({ error: 'Choose a passcode between 8 and 128 characters.' });
    return;
  }
  const hashed = hashPasscode(passcode);
  const authRecord: AuthStore = {
    saltHex: hashed.saltHex,
    hashHex: hashed.hashHex,
    createdAt: new Date().toISOString(),
  };
  writeJson(AUTH_FILE, authRecord);

  const token = crypto.randomBytes(32).toString('hex');
  sessions.set(token, { createdAt: Date.now(), expiresAt: Date.now() + SESSION_TTL_MS });
  res.status(201).json({ success: true, token });
});

app.post('/api/auth/login', (req, res) => {
  const body = req.body as Record<string, unknown>;
  const passcode = typeof body.passcode === 'string' ? body.passcode.trim() : '';
  if (!passcode) {
    res.status(400).json({ error: 'Please enter the owner passcode.' });
    return;
  }

  const envPasscode = (process.env.ADMIN_PASSCODE || '').trim();
  let isValid = false;

  if (envPasscode) {
    const a = crypto.createHash('sha256').update(passcode).digest('hex');
    const b = crypto.createHash('sha256').update(envPasscode).digest('hex');
    isValid = verifyPasscodeEqual(a, b);
  } else if (fs.existsSync(AUTH_FILE)) {
    const stored = readJson<AuthStore | null>(AUTH_FILE, null);
    if (stored && stored.saltHex && stored.hashHex) {
      const candidate = hashPasscode(passcode, stored.saltHex);
      isValid = verifyPasscodeEqual(candidate.hashHex, stored.hashHex);
    }
  } else {
    res.status(400).json({ error: 'Owner portal is not yet configured. Please set an initial passcode.' });
    return;
  }

  if (!isValid) {
    res.status(401).json({ error: 'Invalid passcode.' });
    return;
  }

  const token = crypto.randomBytes(32).toString('hex');
  sessions.set(token, { createdAt: Date.now(), expiresAt: Date.now() + SESSION_TTL_MS });
  res.json({ success: true, token });
});

app.post('/api/auth/logout', (req, res) => {
  const token = extractBearerToken(req);
  if (token) sessions.delete(token);
  res.json({ success: true });
});

// Protected: List inquiries
app.get('/api/admin/inquiries', requireAdmin, (_req, res) => {
  const inquiries = readJson<InquiryRecord[]>(INQUIRIES_FILE, []);
  res.json({
    inquiries: inquiries.map(({ artworkStoredName, ...safe }) => ({
      ...safe,
      hasArtwork: Boolean(artworkStoredName),
    })),
  });
});

// Protected: Download inquiry reference artwork safely
app.get('/api/admin/inquiries/:id/artwork', requireAdmin, (req, res) => {
  const inquiries = readJson<InquiryRecord[]>(INQUIRIES_FILE, []);
  const record = inquiries.find((i) => i.id === req.params.id);
  if (!record || !record.artworkStoredName) {
    res.status(404).json({ error: 'Artwork file not found.' });
    return;
  }
  const safeBase = path.basename(record.artworkStoredName);
  const resolvedPath = path.resolve(UPLOAD_DIR, safeBase);
  if (!resolvedPath.startsWith(UPLOAD_DIR + path.sep) || !fs.existsSync(resolvedPath)) {
    res.status(404).json({ error: 'Artwork file missing.' });
    return;
  }
  const downloadName = (record.artworkFileName || safeBase).replace(/[^a-zA-Z0-9._-]/g, '_');
  res.setHeader('Content-Type', record.artworkMimeType || 'application/octet-stream');
  res.setHeader('Content-Disposition', `attachment; filename="${downloadName}"`);
  fs.createReadStream(resolvedPath).pipe(res);
});

// Protected: Update inquiry status / note
app.patch('/api/admin/inquiries/:id', requireAdmin, (req, res) => {
  const inquiries = readJson<InquiryRecord[]>(INQUIRIES_FILE, []);
  const idx = inquiries.findIndex((i) => i.id === req.params.id);
  if (idx === -1) {
    res.status(404).json({ error: 'Inquiry not found.' });
    return;
  }
  const body = req.body as Record<string, unknown>;
  const allowedStatuses = ['New', 'In Review', 'Quoted', 'Archived'] as const;
  if (typeof body.status === 'string' && allowedStatuses.includes(body.status as (typeof allowedStatuses)[number])) {
    inquiries[idx].status = body.status as InquiryRecord['status'];
  }
  if (typeof body.internalNote === 'string') {
    inquiries[idx].internalNote = sanitizeText(body.internalNote, 2000);
  }
  writeJson(INQUIRIES_FILE, inquiries);
  res.json({ success: true });
});

// Protected: Create product
app.post('/api/admin/products', requireAdmin, (req, res) => {
  const body = req.body as Record<string, unknown>;
  const name = sanitizeText(body.name, 140);
  const category = sanitizeText(body.category, 60) as ProductCategory;
  const shortDescription = sanitizeText(body.shortDescription, 600);
  const manufacturingType = sanitizeText(body.manufacturingType, 120);
  const sizeWeightNote = sanitizeText(body.sizeWeightNote, 140) || 'Available upon inquiry';
  const customizationAvailability = sanitizeText(body.customizationAvailability, 200) || 'Custom options upon inquiry';
  const image = sanitizeText(body.image, 500) || IMAGE_PATHS.hero;
  const imageAlt = sanitizeText(body.imageAlt, 200) || name;
  const featured = Boolean(body.featured);
  const finishes = Array.isArray(body.finishes)
    ? body.finishes.map((f) => sanitizeText(f, 50)).filter(Boolean).slice(0, 6)
    : [];

  if (!name || !VALID_CATEGORIES.includes(category) || !shortDescription || !manufacturingType) {
    res.status(400).json({ error: 'Please fill in product name, category, description, and manufacturing type.' });
    return;
  }
  if (!isSafeImagePath(image)) {
    res.status(400).json({ error: 'Image URL must be a valid https/http link or local gallery asset.' });
    return;
  }

  const products = readJson<ProductItem[]>(CATALOG_FILE, DEFAULT_PRODUCTS);
  const newItem: ProductItem = {
    id: `prod-${crypto.randomBytes(4).toString('hex')}`,
    slug: slugify(name),
    name,
    category,
    categoryLabel: buildCategoryLabel(category),
    shortDescription,
    manufacturingType,
    sizeWeightNote,
    customizationAvailability,
    image,
    imageAlt,
    featured,
    finishes,
  };
  products.unshift(newItem);
  writeJson(CATALOG_FILE, products);
  res.status(201).json({ product: newItem });
});

// Protected: Delete product
app.delete('/api/admin/products/:id', requireAdmin, (req, res) => {
  const products = readJson<ProductItem[]>(CATALOG_FILE, DEFAULT_PRODUCTS);
  const next = products.filter((p) => p.id !== req.params.id);
  if (next.length === products.length) {
    res.status(404).json({ error: 'Product not found.' });
    return;
  }
  writeJson(CATALOG_FILE, next);
  res.json({ success: true });
});

async function startServer() {
  const isProd = process.env.NODE_ENV === 'production';

  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (req, res) => {
      if (req.path.startsWith('/api/')) {
        res.status(404).json({ error: 'API route not found.' });
        return;
      }
      res.sendFile(path.resolve(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Authentic Singing Bowl Nepal running at http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Server failed to start:', err);
  process.exit(1);
});
