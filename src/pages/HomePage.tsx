import { useState } from 'react';
import { ArrowRight, ArrowUpRight, Instagram, Maximize2 } from 'lucide-react';
import {
  ARTWORK_PORTFOLIO,
  AUDIENCES,
  BRAND,
  CATEGORIES,
  INSTAGRAM_GALLERY,
  MEDIA,
  buildWhatsAppLink,
} from '../content/siteContent';
import type { InquiryPrefill } from '../components/InquiryForm';
import { ResilientImage } from '../components/ResilientImage';
import { LightboxModal, type LightboxItem } from '../components/LightboxModal';

interface HomePageProps {
  onNavigate: (path: string, prefill?: InquiryPrefill) => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  const [lightboxItem, setLightboxItem] = useState<LightboxItem | null>(null);

  const openStudy = (studyId: string) => {
    const study = ARTWORK_PORTFOLIO.find((s) => s.id === studyId);
    if (!study) return;
    setLightboxItem({
      title: study.title,
      subtitle: study.discipline,
      description: study.summary,
      image: study.image,
      imageAlt: study.alt,
      specs: [
        { label: 'Placement', value: study.placement },
        { label: 'Surface Pairing', value: study.finishPairing },
        { label: 'Order Scope', value: 'Wholesale runs & prior-arranged custom orders' },
      ],
      ctaLabel: 'Commission a Similar Design',
      onCta: () =>
        onNavigate('/contact', {
          product: 'Custom Artwork Singing Bowls',
          artwork: true,
        }),
      whatsappUrl: buildWhatsAppLink(
        `Hello Authentic Singing Bowl Nepal, I would like to discuss a custom artwork design inspired by "${study.title}".`
      ),
    });
  };

  return (
    <div>
      {/* 1. HERO — Calm, established export presence */}
      <section className="relative bg-[#141D40] text-white overflow-hidden">
        <div className="relative min-h-[580px] lg:min-h-[670px] flex items-center">
          <img
            src={MEDIA.hero}
            alt="Curated handmade and machine-made brass singing bowls with rosewood mallets crafted in Nepal"
            referrerPolicy="no-referrer"
            loading="eager"
            decoding="async"
            fetchPriority="high"
            className="absolute inset-0 w-full h-full object-cover object-center lg:object-right"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#141D40]/92 via-[#141D40]/72 to-[#141D40]/15"
          />

          <div className="relative z-10 w-full max-w-[1360px] mx-auto px-5 md:px-8 py-20 md:py-28">
            <div className="max-w-2xl">
              <div className="w-10 h-[2px] bg-[#C8102E] mb-6" aria-hidden="true" />
              <h1
                className="font-serif-display font-semibold text-white tracking-tight leading-[1.07] mb-6"
                style={{ fontSize: 'clamp(2.45rem, 4.5vw, 4.15rem)' }}
              >
                Authentic Singing Bowls, Crafted Your Way. Made in Nepal.
              </h1>
              <p className="text-base md:text-lg leading-relaxed text-[#E3E7F2] max-w-xl mb-10">
                From traditional handmade craftsmanship to precision machine production,
                personalized artwork and custom engraving — your trusted singing bowl
                manufacturing partner in Nepal.
              </p>

              <div className="flex flex-wrap items-center gap-4 mb-10">
                <button
                  type="button"
                  onClick={() => onNavigate('/products')}
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 text-sm font-medium text-[#1E2A5A] bg-white hover:bg-[#F8F6F0] transition-colors rounded-sm whitespace-nowrap cursor-pointer"
                >
                  <span>Explore Our Collection</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('/contact')}
                  className="inline-flex items-center justify-center px-7 py-3.5 text-sm font-medium text-white border border-white/55 hover:bg-white/10 transition-colors rounded-sm whitespace-nowrap cursor-pointer"
                >
                  Request Wholesale Quote
                </button>
              </div>

              <p className="text-xs md:text-[13px] tracking-wide text-[#D7DCEB] pt-6 border-t border-white/20">
                Direct Manufacturer
                <span aria-hidden="true" className="mx-2.5 text-[#C49B4E]">
                  |
                </span>
                Handmade &amp; Machine-Made
                <span aria-hidden="true" className="mx-2.5 text-[#C49B4E]">
                  |
                </span>
                Custom Designs
                <span aria-hidden="true" className="mx-2.5 text-[#C49B4E]">
                  |
                </span>
                Worldwide Supply
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. TWO CRAFTING METHODS — Open editorial spread */}
      <section className="py-20 md:py-28 bg-white">
        <div className="max-w-[1360px] mx-auto px-5 md:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 mb-14 border-b border-[#E5E0D5]">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-wider uppercase text-[#A67C37] mb-3">
                Manufacturer Direct · Nepal
              </p>
              <h2 className="font-serif-display text-4xl md:text-5xl font-semibold text-[#1E2A5A] leading-tight">
                Two Crafting Methods. One Commitment to Quality.
              </h2>
            </div>
            <p className="text-sm leading-relaxed text-[#475066] max-w-md">
              We manufacture singing bowls directly in Nepal rather than acting as a reseller.
              Select traditional handmade forging, uniform machine-made production, or combine both
              within one export shipment.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 xl:gap-16">
            {/* Handmade Column */}
            <article className="flex flex-col">
              <div className="grid grid-cols-12 gap-3 mb-7">
                <div className="col-span-7 aspect-[4/3] overflow-hidden bg-[#F8F6F0]">
                  <ResilientImage
                    src={MEDIA.handmade}
                    alt="Master craftsman hand-hammering a singing bowl over an iron anvil in Nepal"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="col-span-5 aspect-[4/3] sm:aspect-auto overflow-hidden bg-[#F8F6F0]">
                  <ResilientImage
                    src={MEDIA.handmadeGallery}
                    alt="Three hand-hammered antique bronze and burnished brass singing bowls"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
              <p className="text-xs font-medium text-[#A67C37] mb-2">01 · Traditional Workshop</p>
              <h3 className="font-serif-display text-3xl font-semibold text-[#1E2A5A] mb-3">
                Handmade Singing Bowls
              </h3>
              <p className="text-sm leading-relaxed text-[#475066] mb-7 max-w-lg">
                Shaped and hand-finished using traditional forging techniques in Nepal. Distinct
                hammer marks and warm aged patina surfaces suited for sound healing practitioners,
                studios, and boutique wholesale partners.
              </p>
              <div className="flex flex-wrap items-center gap-6 mt-auto pt-4 border-t border-[#F0ECE1]">
                <button
                  type="button"
                  onClick={() => onNavigate('/products/handmade-singing-bowls')}
                  className="inline-flex items-center gap-2 text-xs font-semibold text-[#1E2A5A] hover:text-[#C8102E] transition-colors whitespace-nowrap cursor-pointer"
                >
                  <span>Explore Handmade Collection</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    onNavigate('/contact', {
                      product: 'Handmade Singing Bowls',
                      method: 'Handmade',
                    })
                  }
                  className="text-xs text-[#475066] hover:text-[#1E2A5A] underline underline-offset-4 transition-colors whitespace-nowrap cursor-pointer"
                >
                  Request Handmade Quote
                </button>
              </div>
            </article>

            {/* Machine-Made Column */}
            <article className="flex flex-col">
              <div className="grid grid-cols-12 gap-3 mb-7">
                <div className="col-span-7 aspect-[4/3] overflow-hidden bg-[#F8F6F0]">
                  <ResilientImage
                    src={MEDIA.machine}
                    alt="Neat rows of machine-made brass singing bowls undergoing inspection in Nepal"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="col-span-5 aspect-[4/3] sm:aspect-auto overflow-hidden bg-[#F8F6F0]">
                  <ResilientImage
                    src={MEDIA.machineGallery}
                    alt="Three uniform machine-spun bowls in mirror gold, satin brass, and champagne finish"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
              <p className="text-xs font-medium text-[#A67C37] mb-2">02 · Precision Production</p>
              <h3 className="font-serif-display text-3xl font-semibold text-[#1E2A5A] mb-3">
                Machine-Made Singing Bowls
              </h3>
              <p className="text-sm leading-relaxed text-[#475066] mb-7 max-w-lg">
                Produced with consistent profiles and clean brushed, champagne, or mirror finishes
                for international importers, multi-location retailers, and private-label brands
                requiring repeatable bulk output.
              </p>
              <div className="flex flex-wrap items-center gap-6 mt-auto pt-4 border-t border-[#F0ECE1]">
                <button
                  type="button"
                  onClick={() => onNavigate('/products/machine-made-singing-bowls')}
                  className="inline-flex items-center gap-2 text-xs font-semibold text-[#1E2A5A] hover:text-[#C8102E] transition-colors whitespace-nowrap cursor-pointer"
                >
                  <span>Explore Machine-Made Collection</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    onNavigate('/contact', {
                      product: 'Machine-Made Singing Bowls',
                      method: 'Machine-Made',
                    })
                  }
                  className="text-xs text-[#475066] hover:text-[#1E2A5A] underline underline-offset-4 transition-colors whitespace-nowrap cursor-pointer"
                >
                  Request Machine-Made Quote
                </button>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* 3. IN-HOUSE ARTIST PORTFOLIO — Distinct centerpiece */}
      <section className="py-20 md:py-28 bg-[#F8F6F0] border-y border-[#E5E0D5]">
        <div className="max-w-[1360px] mx-auto px-5 md:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end mb-14">
            <div className="lg:col-span-7">
              <div className="w-10 h-[2px] bg-[#C8102E] mb-5" aria-hidden="true" />
              <p className="text-xs font-semibold tracking-wider uppercase text-[#A67C37] mb-3">
                In-House Artist Studio
              </p>
              <h2 className="font-serif-display text-4xl md:text-5xl font-semibold text-[#1E2A5A] leading-tight">
                Your Imagination. Our Artist’s Craft.
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-sm leading-relaxed text-[#475066] mb-5">
                Our dedicated in-house artist transforms customer ideas, sketches, mandalas, symbols,
                and brand motifs into bespoke singing bowl artwork—for both individual pieces and
                bulk custom orders.
              </p>
              <div className="flex flex-wrap items-center gap-5">
                <button
                  type="button"
                  onClick={() => onNavigate('/custom-artwork')}
                  className="inline-flex items-center gap-2 text-xs font-semibold text-[#1E2A5A] hover:text-[#C8102E] transition-colors whitespace-nowrap cursor-pointer"
                >
                  <span>View Full Artwork Studio</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
                <a
                  href={buildWhatsAppLink(
                    'Hello Authentic Singing Bowl Nepal, I would like to discuss custom singing bowl artwork with your in-house artist.'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[#475066] hover:text-[#1E2A5A] underline underline-offset-4 whitespace-nowrap"
                >
                  <span>Discuss on WhatsApp</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {ARTWORK_PORTFOLIO.slice(0, 3).map((study) => (
              <figure key={study.id} className="group flex flex-col">
                <button
                  type="button"
                  onClick={() => openStudy(study.id)}
                  aria-label={`Inspect ${study.title}`}
                  className="relative aspect-[4/3] overflow-hidden bg-white mb-4 block w-full text-left cursor-pointer"
                >
                  <ResilientImage
                    src={study.image}
                    alt={study.alt}
                    className="w-full h-full object-cover"
                  />
                  <span className="absolute bottom-3 right-3 inline-flex items-center justify-center w-9 h-9 bg-white/95 text-[#1E2A5A] border border-[#E5E0D5] opacity-0 group-hover:opacity-100 transition-opacity">
                    <Maximize2 className="w-3.5 h-3.5" />
                  </span>
                </button>
                <figcaption className="border-t border-[#DED8CA] pt-3">
                  <p className="text-[11px] font-medium text-[#A67C37] mb-1">{study.discipline}</p>
                  <h3 className="font-serif-display text-2xl font-semibold text-[#1E2A5A] mb-1">
                    <button
                      type="button"
                      onClick={() => openStudy(study.id)}
                      className="text-left hover:text-[#C8102E] transition-colors cursor-pointer"
                    >
                      {study.title}
                    </button>
                  </h3>
                  <p className="text-xs text-[#475066]">{study.placement}</p>
                </figcaption>
              </figure>
            ))}
          </div>

          <div className="mt-12 pt-8 border-t border-[#DED8CA] flex flex-wrap items-center justify-between gap-6">
            <p className="text-xs text-[#475066]">
              Process: <span className="text-[#141926] font-medium">01 Share Your Idea</span> ·{' '}
              <span className="text-[#141926] font-medium">02 Artist Develops Design</span> ·{' '}
              <span className="text-[#141926] font-medium">03 Customer Approval</span> ·{' '}
              <span className="text-[#141926] font-medium">04 Production &amp; Inspection</span>
            </p>
            <button
              type="button"
              onClick={() =>
                onNavigate('/contact', {
                  product: 'Custom Artwork Singing Bowls',
                  artwork: true,
                })
              }
              className="inline-flex items-center gap-2 px-6 py-3 text-xs font-medium text-white bg-[#1E2A5A] hover:bg-[#141D40] transition-colors rounded-sm whitespace-nowrap cursor-pointer"
            >
              <span>Create Your Custom Design</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </section>

      {/* 4. PRODUCT COLLECTIONS — Clean architectural gallery */}
      <section className="py-20 md:py-28 bg-white">
        <div className="max-w-[1360px] mx-auto px-5 md:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 mb-14 border-b border-[#E5E0D5]">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-wider uppercase text-[#A67C37] mb-3">
                Wholesale Product Catalog
              </p>
              <h2 className="font-serif-display text-4xl md:text-5xl font-semibold text-[#1E2A5A] leading-tight">
                Our Collections
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/products')}
              className="inline-flex items-center gap-2 text-sm font-medium text-[#1E2A5A] hover:text-[#C8102E] transition-colors whitespace-nowrap cursor-pointer self-start md:self-auto"
            >
              <span>Browse Full Catalog</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
            {CATEGORIES.slice(0, 6).map((cat) => (
              <a
                key={cat.slug}
                href={`/products/${cat.slug}`}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(`/products/${cat.slug}`);
                }}
                className="group flex flex-col border-b border-[#E5E0D5] pb-6"
              >
                <div className="aspect-[4/3] overflow-hidden bg-[#F8F6F0] mb-4">
                  <ResilientImage
                    src={cat.coverImage}
                    alt={cat.coverAlt}
                    className="w-full h-full object-cover"
                  />
                </div>
                <p className="text-[11px] font-medium text-[#A67C37] mb-1">
                  {cat.manufacturingNote}
                </p>
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="font-serif-display text-2xl font-semibold text-[#1E2A5A] group-hover:text-[#C8102E] transition-colors">
                    {cat.title}
                  </h3>
                  <ArrowRight className="w-4 h-4 text-[#1E2A5A] shrink-0 group-hover:translate-x-0.5 transition-transform" />
                </div>
              </a>
            ))}
          </div>

          {/* 7th Category Horizontal Editorial Feature */}
          {(() => {
            const gongCat = CATEGORIES[6];
            return (
              <a
                href={`/products/${gongCat.slug}`}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(`/products/${gongCat.slug}`);
                }}
                className="group mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center pb-12 border-b border-[#E5E0D5]"
              >
                <div className="lg:col-span-5 aspect-[4/3] overflow-hidden bg-[#F8F6F0]">
                  <ResilientImage
                    src={gongCat.coverImage}
                    alt={gongCat.coverAlt}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="lg:col-span-7">
                  <p className="text-[11px] font-medium text-[#A67C37] mb-2">
                    {gongCat.manufacturingNote}
                  </p>
                  <h3 className="font-serif-display text-3xl md:text-4xl font-semibold text-[#1E2A5A] group-hover:text-[#C8102E] transition-colors mb-3">
                    {gongCat.title}
                  </h3>
                  <p className="text-sm md:text-base leading-relaxed text-[#475066] max-w-xl mb-5">
                    {gongCat.description}
                  </p>
                  <span className="inline-flex items-center gap-2 text-xs font-semibold text-[#1E2A5A] group-hover:text-[#C8102E] transition-colors">
                    <span>Explore Gongs &amp; Companion Instruments</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </a>
            );
          })()}
        </div>
      </section>

      {/* 5. ENGRAVING, OEM & PRIVATE LABEL — Process + Finished Proof */}
      <section className="py-20 md:py-28 bg-[#1E2A5A] text-white">
        <div className="max-w-[1360px] mx-auto px-5 md:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold tracking-wider uppercase text-[#C49B4E] mb-3">
                Engraving &amp; Private Label
              </p>
              <h2 className="font-serif-display text-4xl md:text-5xl font-semibold text-white leading-tight mb-6">
                Make Your Brand Part of Our Craft.
              </h2>
              <p className="text-sm md:text-base leading-relaxed text-[#D7DCEB] mb-8">
                In-house machine engraving lets international brands, yoga studios, and wholesale
                importers place clean logos, emblems, names, and decorative borders directly onto
                finished bowls—ready for OEM and private-label supply.
              </p>

              <ul className="divide-y divide-white/15 border-y border-white/15 text-sm text-[#EEF0F7] mb-9">
                {[
                  'Logo & emblem engraving on exterior or base',
                  'Custom borders, symbols & personalized names',
                  'Exclusive artwork by our in-house artist',
                  'Wholesale OEM & private-label runs',
                ].map((item) => (
                  <li key={item} className="py-3">
                    {item}
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => onNavigate('/oem-private-label')}
                  className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-medium text-[#1E2A5A] bg-white hover:bg-[#F8F6F0] transition-colors rounded-sm whitespace-nowrap cursor-pointer"
                >
                  <span>OEM &amp; Private Label</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    onNavigate('/contact', {
                      product: 'Engraved Singing Bowls',
                      engraving: true,
                    })
                  }
                  className="text-xs font-medium text-white hover:text-[#C49B4E] underline underline-offset-4 transition-colors cursor-pointer"
                >
                  Request Engraving Quote
                </button>
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <figure>
                <div className="aspect-[4/3] overflow-hidden border border-white/15">
                  <ResilientImage
                    src={MEDIA.engraving}
                    alt="Machine engraving process etching geometry onto a brass singing bowl"
                    className="w-full h-full object-cover"
                  />
                </div>
                <figcaption className="mt-2.5 text-xs text-[#C7CEE2]">
                  In-house precision engraving machine
                </figcaption>
              </figure>
              <figure>
                <div className="aspect-[4/3] overflow-hidden border border-white/15">
                  <ResilientImage
                    src={MEDIA.engravingLogo}
                    alt="Finished geometric crest engraved on a satin brass singing bowl for private-label branding"
                    className="w-full h-full object-cover"
                  />
                </div>
                <figcaption className="mt-2.5 text-xs text-[#C7CEE2]">
                  Finished private-label side-wall emblem
                </figcaption>
              </figure>
            </div>
          </div>
        </div>
      </section>

      {/* 6. WHO WE SERVE + EXPORT — Quiet structured list */}
      <section className="py-20 md:py-28 bg-white">
        <div className="max-w-[1360px] mx-auto px-5 md:px-8 grid grid-cols-1 lg:grid-cols-12 gap-14 items-start">
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold tracking-wider uppercase text-[#A67C37] mb-3">
              From Nepal to the World
            </p>
            <h2 className="font-serif-display text-4xl md:text-5xl font-semibold text-[#1E2A5A] leading-tight mb-5">
              International Wholesale Partnerships
            </h2>
            <p className="text-sm md:text-base leading-relaxed text-[#475066] mb-8">
              We supply singing bowls directly from Nepal to importers, wholesalers, and specialty
              buyers worldwide. Connect with our export desk to discuss bulk requirements, custom
              branding, and international shipping arrangements.
            </p>
            <div className="flex flex-wrap gap-4">
              <button
                type="button"
                onClick={() => onNavigate('/contact')}
                className="inline-flex items-center gap-2 px-6 py-3 text-xs font-medium text-white bg-[#1E2A5A] hover:bg-[#141D40] transition-colors rounded-sm whitespace-nowrap cursor-pointer"
              >
                <span>Start an Export Inquiry</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('/manufacturing')}
                className="inline-flex items-center gap-2 px-5 py-3 text-xs font-medium text-[#1E2A5A] border border-[#D8D1C2] hover:border-[#1E2A5A] transition-colors rounded-sm whitespace-nowrap cursor-pointer"
              >
                <span>Manufacturing Process</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-7 divide-y divide-[#E5E0D5] border-y border-[#E5E0D5]">
            {AUDIENCES.map((aud, i) => (
              <div key={aud.title} className="py-5 grid grid-cols-12 gap-4 items-baseline">
                <span className="col-span-2 sm:col-span-1 text-xs font-semibold text-[#C8102E] tabular-nums">
                  0{i + 1}
                </span>
                <div className="col-span-10 sm:col-span-4">
                  <h3 className="font-serif-display text-xl font-semibold text-[#1E2A5A]">
                    {aud.title}
                  </h3>
                </div>
                <p className="col-span-12 sm:col-span-7 text-xs sm:text-sm leading-relaxed text-[#475066] sm:pl-2">
                  {aud.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. INSTAGRAM SHOWCASE */}
      <section className="py-20 md:py-24 bg-[#F8F6F0] border-t border-[#E5E0D5]">
        <div className="max-w-[1360px] mx-auto px-5 md:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <p className="text-xs font-semibold tracking-wider uppercase text-[#A67C37] mb-2">
                Inside the Workshop
              </p>
              <h2 className="font-serif-display text-4xl font-semibold text-[#1E2A5A] leading-tight">
                {BRAND.instagramHandle}
              </h2>
            </div>
            <a
              href={BRAND.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-medium text-[#1E2A5A] bg-white border border-[#1E2A5A] hover:bg-[#1E2A5A] hover:text-white transition-colors rounded-sm whitespace-nowrap self-start md:self-auto"
            >
              <Instagram className="w-4 h-4" />
              <span>Follow Us on Instagram</span>
            </a>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-6 gap-4">
            {INSTAGRAM_GALLERY.map((post) => (
              <a
                key={post.id}
                href={BRAND.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group block"
              >
                <div className="aspect-square overflow-hidden bg-white mb-2.5">
                  <ResilientImage
                    src={post.image}
                    alt={post.alt}
                    className="w-full h-full object-cover"
                  />
                </div>
                <p className="text-[11px] font-medium text-[#A67C37]">{post.category}</p>
                <p className="text-xs text-[#1E2A5A] font-medium leading-snug group-hover:text-[#C8102E] transition-colors">
                  {post.title}
                </p>
              </a>
            ))}
          </div>
        </div>
      </section>

      <LightboxModal item={lightboxItem} onClose={() => setLightboxItem(null)} />
    </div>
  );
}
