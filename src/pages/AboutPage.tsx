import { ArrowRight } from 'lucide-react';
import { BRAND, MEDIA } from '../content/siteContent';
import type { InquiryPrefill } from '../components/InquiryForm';
import { ResilientImage } from '../components/ResilientImage';

interface AboutPageProps {
  onNavigate: (path: string, prefill?: InquiryPrefill) => void;
}

const PILLARS = [
  {
    title: 'Direct Manufacturing Philosophy',
    description:
      'We manufacture singing bowls directly in Nepal rather than acting as a reseller. Direct oversight aligns metal preparation, shaping, finishing, and final visual review with each international buyer’s brief.',
  },
  {
    title: 'Handmade & Machine-Made Production',
    description:
      'We operate across both traditional hand-hammered manufacturing and uniform machine-made production—giving wholesale partners the flexibility to source artisanal character, consistent bulk series, or both.',
  },
  {
    title: 'Dedicated In-House Artist',
    description:
      'Our in-house artist develops personalized artwork, traditional patterns, mandalas, spiritual symbols, and exclusive brand designs from customer concepts, sketches, or reference images.',
  },
  {
    title: 'Engraving & Private-Label Services',
    description:
      'In-house engraving machines apply business logos, custom crests, names, and ornamental borders cleanly across bulk OEM orders and custom requests arranged in advance.',
  },
  {
    title: 'In-House Quality Inspection',
    description:
      'Finished pieces are reviewed in-house for surface finish consistency, artwork fidelity, engraving crispness, and overall condition before protective export packing.',
  },
  {
    title: 'Global Wholesale Partnerships',
    description:
      'We work closely with importers, wholesalers, yoga and meditation studios, sound healing professionals, wellness brands, and specialty retailers across international markets.',
  },
];

export function AboutPage({ onNavigate }: AboutPageProps) {
  return (
    <div className="bg-white">
      {/* Intro */}
      <section className="bg-[#F8F6F0] border-b border-[#E5E0D5] py-16 md:py-24">
        <div className="max-w-[1360px] mx-auto px-5 md:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6">
            <div className="w-10 h-[2px] bg-[#C8102E] mb-5" aria-hidden="true" />
            <p className="text-xs font-semibold tracking-wider uppercase text-[#A67C37] mb-3">
              About {BRAND.name}
            </p>
            <h1 className="font-serif-display text-4xl md:text-6xl font-semibold text-[#1E2A5A] leading-[1.07] mb-6">
              Crafted Directly in Nepal for Global Wholesale Partners.
            </h1>
            <p className="text-base leading-relaxed text-[#475066] mb-5">
              {BRAND.name} is a Nepal-based singing bowl manufacturer, wholesale supplier, and
              exporter committed to uniting traditional craftsmanship, consistent modern
              production, and personalized artistic customization.
            </p>
            <p className="text-sm leading-relaxed text-[#475066]">
              We serve international importers, distributors, studios, practitioners, and brands
              seeking a transparent, direct manufacturing relationship from Nepal.
            </p>
          </div>
          <div className="lg:col-span-6">
            <div className="aspect-[4/3] overflow-hidden bg-white border border-[#E5E0D5]">
              <ResilientImage
                src={MEDIA.handmade}
                alt="Traditional singing bowl craftsmanship inside our workshop in Nepal"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Core Pillars */}
      <section className="py-20 md:py-28">
        <div className="max-w-[1360px] mx-auto px-5 md:px-8">
          <div className="divide-y divide-[#E5E0D5] border-y border-[#E5E0D5]">
            {PILLARS.map((pillar, idx) => (
              <div
                key={pillar.title}
                className="py-7 grid grid-cols-1 md:grid-cols-12 gap-4 items-baseline"
              >
                <span className="md:col-span-1 text-xs font-semibold text-[#C8102E] tabular-nums">
                  0{idx + 1}
                </span>
                <h2 className="md:col-span-4 font-serif-display text-2xl font-semibold text-[#1E2A5A]">
                  {pillar.title}
                </h2>
                <p className="md:col-span-7 text-sm leading-relaxed text-[#475066]">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Workshop & Export Summary */}
      <section className="py-16 md:py-24 bg-[#F8F6F0] border-t border-[#E5E0D5]">
        <div className="max-w-[1360px] mx-auto px-5 md:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-14">
            <figure>
              <div className="aspect-[4/3] overflow-hidden bg-white">
                <ResilientImage
                  src={MEDIA.machineGallery}
                  alt="Uniform machine-spun singing bowl finishes prepared in Nepal"
                  className="w-full h-full object-cover"
                />
              </div>
              <figcaption className="mt-2.5 text-xs text-[#475066]">
                Consistent machine-made finishing line
              </figcaption>
            </figure>
            <figure>
              <div className="aspect-[4/3] overflow-hidden bg-white">
                <ResilientImage
                  src={MEDIA.artistSketch}
                  alt="In-house artist preparing custom mandala illustration on cream cotton paper"
                  className="w-full h-full object-cover"
                />
              </div>
              <figcaption className="mt-2.5 text-xs text-[#475066]">
                Dedicated in-house artist drafting desk
              </figcaption>
            </figure>
            <figure>
              <div className="aspect-[4/3] overflow-hidden bg-white">
                <ResilientImage
                  src={MEDIA.specialtyBowl}
                  alt="Finished oversized antique bronze singing bowl beside protective cotton bags"
                  className="w-full h-full object-cover"
                />
              </div>
              <figcaption className="mt-2.5 text-xs text-[#475066]">
                Protective export preparation from Nepal
              </figcaption>
            </figure>
          </div>

          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pt-8 border-t border-[#DED8CA]">
            <p className="font-serif-display text-3xl font-semibold text-[#1E2A5A] max-w-xl">
              Ready to speak directly with our manufacturing and export team?
            </p>
            <button
              type="button"
              onClick={() => onNavigate('/contact')}
              className="inline-flex items-center gap-2 px-7 py-3.5 text-sm font-medium text-white bg-[#1E2A5A] hover:bg-[#141D40] transition-colors rounded-sm whitespace-nowrap self-start md:self-auto cursor-pointer"
            >
              <span>Request Wholesale Quote</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
