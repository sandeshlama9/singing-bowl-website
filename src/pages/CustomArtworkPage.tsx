import { useState } from 'react';
import { ArrowRight, ArrowUpRight, Maximize2 } from 'lucide-react';
import {
  ARTWORK_PORTFOLIO,
  ARTWORK_PROCESS,
  CUSTOM_ARTWORK_CAPABILITIES,
  MEDIA,
  buildWhatsAppLink,
} from '../content/siteContent';
import type { InquiryPrefill } from '../components/InquiryForm';
import { ResilientImage } from '../components/ResilientImage';
import { LightboxModal, type LightboxItem } from '../components/LightboxModal';

interface CustomArtworkPageProps {
  onNavigate: (path: string, prefill?: InquiryPrefill) => void;
}

export function CustomArtworkPage({ onNavigate }: CustomArtworkPageProps) {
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
      ctaLabel: 'Request Custom Design Quote',
      onCta: () =>
        onNavigate('/contact', {
          product: 'Custom Artwork Singing Bowls',
          artwork: true,
        }),
      whatsappUrl: buildWhatsAppLink(
        `Hello Authentic Singing Bowl Nepal, I would like to discuss a custom design inspired by "${study.title}".`
      ),
    });
  };

  return (
    <div className="bg-white">
      {/* Studio Monograph Hero */}
      <section className="bg-[#F8F6F0] border-b border-[#E5E0D5] py-16 md:py-24">
        <div className="max-w-[1360px] mx-auto px-5 md:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6">
            <div className="w-10 h-[2px] bg-[#C8102E] mb-5" aria-hidden="true" />
            <p className="text-xs font-semibold tracking-wider uppercase text-[#A67C37] mb-3">
              Dedicated In-House Artist · Nepal
            </p>
            <h1 className="font-serif-display text-4xl md:text-6xl font-semibold text-[#1E2A5A] leading-[1.07] mb-6">
              Your Imagination. Our Artist’s Craft.
            </h1>
            <p className="text-base leading-relaxed text-[#475066] mb-8">
              Make every singing bowl unique. Our in-house artist transforms customer ideas into
              personalized artwork, intricate patterns and distinctive designs. Share your vision,
              reference images or concepts, and let us bring your ideas to life—for bulk brand
              collections and custom projects arranged in advance.
            </p>
            <div className="flex flex-wrap gap-4">
              <button
                type="button"
                onClick={() =>
                  onNavigate('/contact', {
                    product: 'Custom Artwork Singing Bowls',
                    artwork: true,
                  })
                }
                className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-medium text-white bg-[#1E2A5A] hover:bg-[#141D40] transition-colors rounded-sm whitespace-nowrap cursor-pointer"
              >
                <span>Create Your Custom Design</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <a
                href={buildWhatsAppLink(
                  'Hello Authentic Singing Bowl Nepal, I would like to discuss custom singing bowl artwork with your in-house artist.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-medium text-[#1E2A5A] bg-white border border-[#1E2A5A] hover:bg-[#1E2A5A] hover:text-white transition-colors rounded-sm whitespace-nowrap"
              >
                <span>Discuss Your Artwork on WhatsApp</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="aspect-[4/3] overflow-hidden bg-white border border-[#E5E0D5]">
              <ResilientImage
                src={MEDIA.artistSketch}
                alt="In-house artist drafting a detailed mandala illustration on cream cotton paper beside a singing bowl"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Portfolio Exhibition */}
      <section className="py-20 md:py-28">
        <div className="max-w-[1360px] mx-auto px-5 md:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 mb-14 border-b border-[#E5E0D5]">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-wider uppercase text-[#A67C37] mb-3">
                Selected Studio Portfolio
              </p>
              <h2 className="font-serif-display text-4xl font-semibold text-[#1E2A5A]">
                Custom Artwork &amp; Surface Studies
              </h2>
            </div>
            <p className="text-xs text-[#475066]">Select any piece to inspect close-up details</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-14">
            {ARTWORK_PORTFOLIO.map((study) => (
              <figure key={study.id} className="group flex flex-col border-b border-[#E5E0D5] pb-8">
                <button
                  type="button"
                  onClick={() => openStudy(study.id)}
                  aria-label={`Inspect ${study.title}`}
                  className="relative aspect-[4/3] overflow-hidden bg-[#F8F6F0] mb-5 block w-full text-left cursor-pointer"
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
                <figcaption>
                  <p className="text-[11.5px] font-medium text-[#A67C37] mb-1.5">
                    {study.discipline}
                  </p>
                  <h3 className="font-serif-display text-3xl font-semibold text-[#1E2A5A] mb-2">
                    <button
                      type="button"
                      onClick={() => openStudy(study.id)}
                      className="text-left hover:text-[#C8102E] transition-colors cursor-pointer"
                    >
                      {study.title}
                    </button>
                  </h3>
                  <p className="text-sm leading-relaxed text-[#475066] mb-4">{study.summary}</p>
                  <div className="flex flex-wrap gap-x-6 gap-y-1 text-xs text-[#475066]">
                    <span>
                      <strong className="text-[#141926] font-medium">Placement:</strong>{' '}
                      {study.placement}
                    </span>
                    <span>
                      <strong className="text-[#141926] font-medium">Finish:</strong>{' '}
                      {study.finishPairing}
                    </span>
                  </div>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* Capabilities Directory */}
      <section className="py-20 bg-[#F8F6F0] border-y border-[#E5E0D5]">
        <div className="max-w-[1360px] mx-auto px-5 md:px-8">
          <div className="max-w-2xl mb-14">
            <p className="text-xs font-semibold tracking-wider uppercase text-[#A67C37] mb-3">
              Bespoke Scope
            </p>
            <h2 className="font-serif-display text-4xl font-semibold text-[#1E2A5A]">
              Artwork Capabilities Available In-House
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-8">
            {CUSTOM_ARTWORK_CAPABILITIES.map((cap, idx) => (
              <div key={cap.title} className="pt-5 border-t border-[#DED8CA]">
                <p className="text-xs font-semibold text-[#C8102E] tabular-nums mb-2">
                  0{idx + 1}
                </p>
                <h3 className="font-serif-display text-2xl font-semibold text-[#1E2A5A] mb-2">
                  {cap.title}
                </h3>
                <p className="text-sm leading-relaxed text-[#475066]">{cap.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Commissioning Steps */}
      <section className="py-20 md:py-28">
        <div className="max-w-[1360px] mx-auto px-5 md:px-8">
          <div className="max-w-2xl mb-14">
            <p className="text-xs font-semibold tracking-wider uppercase text-[#A67C37] mb-3">
              Commissioning Process
            </p>
            <h2 className="font-serif-display text-4xl font-semibold text-[#1E2A5A]">
              From Initial Concept to Finished Brass
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
            {ARTWORK_PROCESS.map((item) => (
              <div key={item.step} className="pt-5 border-t border-[#E5E0D5]">
                <p className="text-xs font-semibold text-[#C8102E] tabular-nums mb-2">{item.step}</p>
                <h3 className="font-serif-display text-2xl font-semibold text-[#1E2A5A] mb-2.5">
                  {item.title}
                </h3>
                <p className="text-sm leading-relaxed text-[#475066]">{item.description}</p>
              </div>
            ))}
          </div>

          <div className="bg-[#1E2A5A] text-white p-8 md:p-12 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="max-w-xl">
              <h3 className="font-serif-display text-3xl font-semibold text-white mb-2">
                Wholesale Collections &amp; Prior-Arranged Custom Orders
              </h3>
              <p className="text-sm text-[#D7DCEB] leading-relaxed">
                Attach a sketch, logo, or reference photograph directly in our inquiry form, or
                start the conversation with our artist desk on WhatsApp.
              </p>
            </div>
            <button
              type="button"
              onClick={() =>
                onNavigate('/contact', {
                  product: 'Custom Artwork Singing Bowls',
                  artwork: true,
                })
              }
              className="inline-flex items-center gap-2 px-7 py-3.5 text-sm font-medium text-[#1E2A5A] bg-white hover:bg-[#F8F6F0] transition-colors rounded-sm whitespace-nowrap self-start md:self-auto cursor-pointer"
            >
              <span>Create Your Custom Design</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      <LightboxModal item={lightboxItem} onClose={() => setLightboxItem(null)} />
    </div>
  );
}
