export type RoutePath =
  | '/'
  | '/about'
  | '/products'
  | `/products/${string}`
  | '/manufacturing'
  | '/custom-artwork'
  | '/oem-private-label'
  | '/contact'
  | '/portal';

export type ProductCategory =
  | 'handmade-singing-bowls'
  | 'machine-made-singing-bowls'
  | 'engraved-singing-bowls'
  | 'custom-artwork-singing-bowls'
  | 'chakra-singing-bowl-sets'
  | 'specialty-singing-bowls'
  | 'gongs-and-other-instruments';

export interface ProductItem {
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

export interface CategoryMeta {
  slug: ProductCategory;
  title: string;
  shortTitle: string;
  description: string;
  manufacturingNote: string;
  coverImage: string;
  coverAlt: string;
}

export interface InquiryPayload {
  fullName: string;
  companyName: string;
  country: string;
  email: string;
  whatsappNumber: string;
  productInterest: string;
  manufacturingPreference: string;
  orderQuantity: string;
  customArtworkRequired: 'Yes' | 'No';
  logoOrEngravingRequired: 'Yes' | 'No';
  message: string;
  artworkUpload?: {
    fileName: string;
    dataBase64: string;
  };
}

export interface InquirySubmissionResponse {
  success: boolean;
  referenceId: string;
  receivedAt: string;
  hasArtwork: boolean;
  artworkFileName: string | null;
  whatsappUrl: string;
}

export interface AdminInquiryRecord {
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
  artworkMimeType: string | null;
  hasArtwork: boolean;
  status: 'New' | 'In Review' | 'Quoted' | 'Archived';
  internalNote: string;
}
