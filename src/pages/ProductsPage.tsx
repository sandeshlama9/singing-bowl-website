import { useMemo, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { CATEGORIES, buildWhatsAppLink, getCategoryBySlug } from '../content/siteContent';
import type { ProductItem } from '../types';
import { ProductCard } from '../components/ProductCard';
import type { InquiryPrefill } from '../components/InquiryForm';
import { LightboxModal, type LightboxItem } from '../components/LightboxModal';

interface ProductsPageProps {
  products: ProductItem[];
  loading: boolean;
  error: string;
  activeCategorySlug?: string;
  onNavigate: (path: string, prefill?: InquiryPrefill) => void;
}

export function ProductsPage({
  products,
  loading,
  error,
  activeCategorySlug,
  onNavigate,
}: ProductsPageProps) {
  const [lightboxItem, setLightboxItem] = useState<LightboxItem | null>(null);
  const activeMeta = activeCategorySlug ? getCategoryBySlug(activeCategorySlug) : undefined;

  const filteredProducts = useMemo(() => {
    if (!activeCategorySlug) return products;
    return products.filter((p) => p.category === activeCategorySlug);
  }, [products, activeCategorySlug]);

  const handleRequestQuote = (product: ProductItem) => {
    const isArtwork = product.category === 'custom-artwork-singing-bowls';
    const isEngraved = product.category === 'engraved-singing-bowls';
    const method =
      product.manufacturingType.toLowerCase().includes('machine-made') &&
      !product.manufacturingType.toLowerCase().includes('handmade')
        ? 'Machine-Made'
        : product.manufacturingType.toLowerCase().includes('handmade') &&
          !product.manufacturingType.toLowerCase().includes('machine-made')
        ? 'Handmade'
        : 'Open to Both (Handmade & Machine-Made)';

    onNavigate('/contact', {
      product: `${product.name} (${product.categoryLabel})`,
      artwork: isArtwork,
      engraving: isEngraved,
      method,
    });
  };

  const handleInspect = (product: ProductItem) => {
    setLightboxItem({
      title: product.name,
      subtitle: `${product.categoryLabel} · ${product.manufacturingType}`,
      description: product.shortDescription,
      image: product.image,
      imageAlt: product.imageAlt || product.name,
      specs: [
        { label: 'Manufacturing', value: product.manufacturingType },
        { label: 'Size & Weight', value: product.sizeWeightNote },
        { label: 'Customization', value: product.customizationAvailability },
        ...(product.finishes && product.finishes.length > 0
          ? [{ label: 'Finishes', value: product.finishes.join(', ') }]
          : []),
      ],
      ctaLabel: 'Request Wholesale Quote',
      onCta: () => handleRequestQuote(product),
      whatsappUrl: buildWhatsAppLink(
        `Hello Authentic Singing Bowl Nepal, I would like to inquire about "${product.name}" (${product.manufacturingType}).`
      ),
    });
  };

  const groupedSections = useMemo(() => {
    if (activeCategorySlug) return [];
    const handmade = products.filter((p) => p.category === 'handmade-singing-bowls');
    const machine = products.filter((p) => p.category === 'machine-made-singing-bowls');
    const customEngraved = products.filter(
      (p) =>
        p.category === 'engraved-singing-bowls' ||
        p.category === 'custom-artwork-singing-bowls'
    );
    const setsSpecialty = products.filter(
      (p) =>
        p.category === 'chakra-singing-bowl-sets' ||
        p.category === 'specialty-singing-bowls' ||
        p.category === 'gongs-and-other-instruments'
    );
    return [
      {
        id: 'sec-handmade',
        kicker: '01 · Traditional Workshop',
        title: 'Handmade Singing Bowls',
        subtitle:
          'Individually forged and hand-finished in Nepal with distinctive hammer textures and aged patina options.',
        categorySlug: 'handmade-singing-bowls',
        items: handmade,
      },
      {
        id: 'sec-machine',
        kicker: '02 · Precision Production',
        title: 'Machine-Made Singing Bowls',
        subtitle:
          'Uniform machine-spun singing bowls tailored for repeatable bulk orders and private-label collections.',
        categorySlug: 'machine-made-singing-bowls',
        items: machine,
      },
      {
        id: 'sec-custom',
        kicker: '03 · In-House Artist & Engraving',
        title: 'Engraved & Custom Artwork Editions',
        subtitle:
          'Machine-engraved logos and bespoke artwork developed directly by our in-house artist studio.',
        categorySlug: 'custom-artwork-singing-bowls',
        items: customEngraved,
      },
      {
        id: 'sec-sets',
        kicker: '04 · Sets, Specialty & Percussion',
        title: 'Chakra Sets, Specialty Bowls & Gongs',
        subtitle:
          'Graduated sets, large-format statement bowls, and hand-finished bronze gongs prepared for wholesale supply.',
        categorySlug: 'chakra-singing-bowl-sets',
        items: setsSpecialty,
      },
    ].filter((g) => g.items.length > 0);
  }, [activeCategorySlug, products]);

  return (
    <div className="bg-white">
      {/* Header Band */}
      <section className="bg-[#F8F6F0] border-b border-[#E5E0D5] py-16 md:py-20">
        <div className="max-w-[1360px] mx-auto px-5 md:px-8">
          <div className="w-10 h-[2px] bg-[#C8102E] mb-5" aria-hidden="true" />
          <p className="text-xs font-semibold tracking-wider uppercase text-[#A67C37] mb-3">
            {activeMeta ? activeMeta.manufacturingNote : 'Direct Manufacturer Catalog'}
          </p>
          <h1 className="font-serif-display text-4xl md:text-5xl font-semibold text-[#1E2A5A] leading-tight mb-4 max-w-3xl">
            {activeMeta ? activeMeta.title : 'Wholesale Singing Bowl Collections'}
          </h1>
          <p className="text-base leading-relaxed text-[#475066] max-w-2xl">
            {activeMeta
              ? activeMeta.description
              : 'Explore our separate handmade, machine-made, engraved, custom artwork, and instrument lines. Every item operates on an inquiry-based wholesale quotation model directly from Nepal.'}
          </p>
        </div>
      </section>

      {/* Interactive Category Filter Tabs */}
      <section className="border-b border-[#E5E0D5] bg-white">
        <div className="max-w-[1360px] mx-auto px-5 md:px-8 py-4 overflow-x-auto">
          <div className="flex items-center gap-2 min-w-max" role="tablist" aria-label="Product Categories">
            <button
              type="button"
              role="tab"
              aria-selected={!activeCategorySlug}
              onClick={() => onNavigate('/products')}
              className={`px-4 py-2 text-xs font-medium rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                !activeCategorySlug
                  ? 'bg-[#1E2A5A] text-white'
                  : 'bg-[#F8F6F0] text-[#475066] hover:text-[#1E2A5A]'
              }`}
            >
              All Collections
            </button>
            {CATEGORIES.map((cat) => {
              const active = activeCategorySlug === cat.slug;
              return (
                <button
                  key={cat.slug}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => onNavigate(`/products/${cat.slug}`)}
                  className={`px-4 py-2 text-xs font-medium rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[#1E2A5A] text-white'
                      : 'bg-[#F8F6F0] text-[#475066] hover:text-[#1E2A5A]'
                  }`}
                >
                  {cat.shortTitle}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Catalog Content */}
      <section className="py-16 md:py-24">
        <div className="max-w-[1360px] mx-auto px-5 md:px-8">
          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[1, 2, 3].map((n) => (
                <div key={n} className="bg-[#F8F6F0] h-[440px]" />
              ))}
            </div>
          ) : error ? (
            <div className="p-8 border border-[#E5E0D5] bg-[#F8F6F0] text-center">
              <p className="text-sm text-[#8F0C22] mb-4">{error}</p>
              <button
                type="button"
                onClick={() => onNavigate('/contact')}
                className="px-5 py-2.5 text-xs font-medium text-white bg-[#1E2A5A] rounded-sm cursor-pointer"
              >
                Contact Our Wholesale Desk
              </button>
            </div>
          ) : !activeCategorySlug ? (
            <div className="space-y-20">
              {groupedSections.map((group) => (
                <div key={group.id}>
                  <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-5 mb-10 border-b border-[#E5E0D5]">
                    <div>
                      <p className="text-xs font-semibold text-[#C8102E] mb-1.5">{group.kicker}</p>
                      <h2 className="font-serif-display text-3xl md:text-4xl font-semibold text-[#1E2A5A]">
                        {group.title}
                      </h2>
                      <p className="text-sm text-[#475066] mt-1.5 max-w-xl">{group.subtitle}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => onNavigate(`/products/${group.categorySlug}`)}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1E2A5A] hover:text-[#C8102E] whitespace-nowrap self-start sm:self-auto cursor-pointer"
                    >
                      <span>Category View</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
                    {group.items.map((product) => (
                      <ProductCard
                        key={product.id}
                        product={product}
                        onRequestQuote={handleRequestQuote}
                        onInspect={handleInspect}
                      />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          ) : filteredProducts.length === 0 ? (
            <div className="p-12 border border-[#E5E0D5] bg-[#F8F6F0] text-center max-w-xl mx-auto">
              <h2 className="font-serif-display text-3xl font-semibold text-[#1E2A5A] mb-3">
                Custom Orders Available
              </h2>
              <p className="text-sm text-[#475066] mb-6">
                No standard listings are currently shown in this category. Contact us to manufacture
                to your custom specifications.
              </p>
              <button
                type="button"
                onClick={() => onNavigate('/contact', { product: activeMeta?.title })}
                className="inline-flex items-center gap-2 px-6 py-3 text-xs font-medium text-white bg-[#1E2A5A] hover:bg-[#141D40] rounded-sm cursor-pointer"
              >
                <span>Request a Quote</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
              {filteredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onRequestQuote={handleRequestQuote}
                  onInspect={handleInspect}
                />
              ))}
            </div>
          )}

          {/* Custom Note */}
          <div className="mt-20 p-8 md:p-12 bg-[#1E2A5A] text-white flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="max-w-2xl">
              <h2 className="font-serif-display text-3xl font-semibold text-white mb-2">
                Custom Dimensions, Artwork, or Private Labeling
              </h2>
              <p className="text-sm text-[#D7DCEB] leading-relaxed">
                Every singing bowl collection can be tailored directly in Nepal with custom logos,
                bespoke artwork from our in-house artist, or coordinated wholesale export packing.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/contact', { product: activeMeta?.title })}
              className="inline-flex items-center gap-2 px-7 py-3.5 text-sm font-medium text-[#1E2A5A] bg-white hover:bg-[#F8F6F0] transition-colors rounded-sm whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Request Custom Quote</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      <LightboxModal item={lightboxItem} onClose={() => setLightboxItem(null)} />
    </div>
  );
}
