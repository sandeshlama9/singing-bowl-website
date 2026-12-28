import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { MEDIA, buildWhatsAppLink } from '../content/siteContent';
import type { InquiryPrefill } from '../components/InquiryForm';
import { ResilientImage } from '../components/ResilientImage';

interface OemPageProps {
  onNavigate: (path: string, prefill?: InquiryPrefill) => void;
}

const OEM_SERVICES = [
  {
    title: 'Custom Product Development',
    description:
      'Collaborate directly with our manufacturing team to align bowl shapes, finishes, and companion mallets for your exclusive product line.',
  },
  {
    title: 'Business Logo Customization',
    description:
      'Apply brand marks and studio emblems discreetly on the exterior wall, base rim, or interior basin across handmade or machine-made bowls.',
  },
  {
    title: 'Custom Engraving',
    description:
      'In-house engraving machines deliver consistent crests, geometric borders, symbols, and personalized names for repeatable wholesale orders.',
  },
  {
    title: 'Personalized Artwork',
    description:
      'Commission exclusive illustrations, mandalas, and decorative motifs created solely for your brand by our in-house artist.',
  },
  {
    title: 'Wholesale Manufacturing',
    description:
      'Source directly from Nepal without intermediary resellers—choosing traditional hand-hammered pieces, uniform machine-made lines, or both.',
  },
  {
    title: 'Private-Label Orders',
    description:
      'Consistent finish selection, tailored set assembly, and protective export packing aligned to your retail presentation.',
  },
  {
    title: 'Bulk Production Inquiries',
    description:
      'Discuss mixed category shipments, custom quantities, and worldwide export arrangements directly with our Nepal team.',
  },
];

const OEM_PATHWAY = [
  {
    step: '01',
    title: 'Brief & Brand Assets',
    detail: 'Share your logo, artwork reference, target bowl type, and estimated order quantity.',
  },
  {
    step: '02',
    title: 'Placement & Finish Review',
    detail: 'Confirm surface treatment, engraving position, or in-house artist layout prior to production.',
  },
  {
    step: '03',
    title: 'Production & Inspection',
    detail: 'In-house manufacturing, engraving or artwork execution, and visual inspection across every piece.',
  },
  {
    step: '04',
    title: 'Export Packing & Dispatch',
    detail: 'Protective packaging prepared for international dispatch from Nepal to your destination.',
  },
];

export function OemPage({ onNavigate }: OemPageProps) {
  return (
    <div className="bg-white">
      {/* Hero */}
      <section className="bg-[#1E2A5A] text-white py-16 md:py-24">
        <div className="max-w-[1360px] mx-auto px-5 md:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6">
            <div className="w-10 h-[2px] bg-[#C8102E] mb-5" aria-hidden="true" />
            <p className="text-xs font-semibold tracking-wider uppercase text-[#C49B4E] mb-3">
              OEM &amp; Private-Label Services
            </p>
            <h1 className="font-serif-display text-4xl md:text-6xl font-semibold text-white leading-[1.07] mb-6">
              Your Brand. Our Manufacturing Expertise.
            </h1>
            <p className="text-base leading-relaxed text-[#D7DCEB] mb-8">
              Authentic Singing Bowl Nepal partners with international brands, importers, yoga
              studios, and specialty retailers to manufacture bespoke singing bowl lines under their
              own label—with engraving and custom artwork completed in-house.
            </p>
            <div className="flex flex-wrap gap-4">
              <button
                type="button"
                onClick={() =>
                  onNavigate('/contact', {
                    product: 'OEM / Private Label / Mixed Wholesale Order',
                    engraving: true,
                  })
                }
                className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-medium text-[#1E2A5A] bg-white hover:bg-[#F8F6F0] transition-colors rounded-sm whitespace-nowrap cursor-pointer"
              >
                <span>Start Your Custom Manufacturing Project</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <a
                href={buildWhatsAppLink(
                  'Hello Authentic Singing Bowl Nepal, I would like to discuss an OEM and private-label singing bowl project.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-medium text-white border border-white/50 hover:bg-white/10 transition-colors rounded-sm whitespace-nowrap"
              >
                <span>WhatsApp Our OEM Desk</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-6 grid grid-cols-2 gap-3">
            <div className="aspect-[4/3] overflow-hidden border border-white/15">
              <ResilientImage
                src={MEDIA.engraving}
                alt="Precision machine engraving equipment inside our workshop"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="aspect-[4/3] overflow-hidden border border-white/15">
              <ResilientImage
                src={MEDIA.engravingLogo}
                alt="Finished minimalist crest engraved onto a satin brass singing bowl"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="col-span-2 aspect-[16/9] overflow-hidden border border-white/15">
              <ResilientImage
                src={MEDIA.machineGallery}
                alt="Mirror gold, satin brass, and champagne finishes available for private-label production"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Deliverables Grid */}
      <section className="py-20 md:py-28">
        <div className="max-w-[1360px] mx-auto px-5 md:px-8">
          <div className="max-w-2xl mb-14">
            <p className="text-xs font-semibold tracking-wider uppercase text-[#A67C37] mb-3">
              Private-Label Scope
            </p>
            <h2 className="font-serif-display text-4xl font-semibold text-[#1E2A5A] leading-tight">
              Direct Manufacturing Services for Global Brands
            </h2>
          </div>

          <div className="divide-y divide-[#E5E0D5] border-y border-[#E5E0D5]">
            {OEM_SERVICES.map((srv, idx) => (
              <div
                key={srv.title}
                className="py-6 grid grid-cols-1 md:grid-cols-12 gap-4 items-baseline"
              >
                <span className="md:col-span-1 text-xs font-semibold text-[#C8102E] tabular-nums">
                  0{idx + 1}
                </span>
                <h3 className="md:col-span-4 font-serif-display text-2xl font-semibold text-[#1E2A5A]">
                  {srv.title}
                </h3>
                <p className="md:col-span-7 text-sm leading-relaxed text-[#475066]">
                  {srv.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* OEM Pathway */}
      <section className="py-20 bg-[#F8F6F0] border-y border-[#E5E0D5]">
        <div className="max-w-[1360px] mx-auto px-5 md:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-xs font-semibold tracking-wider uppercase text-[#A67C37] mb-2">
              How Projects Proceed
            </p>
            <h2 className="font-serif-display text-4xl font-semibold text-[#1E2A5A]">
              Four-Step OEM Collaboration
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {OEM_PATHWAY.map((item) => (
              <div key={item.step} className="pt-5 border-t border-[#DED8CA]">
                <p className="text-xs font-semibold text-[#C8102E] tabular-nums mb-2">{item.step}</p>
                <h3 className="font-serif-display text-2xl font-semibold text-[#1E2A5A] mb-2">
                  {item.title}
                </h3>
                <p className="text-sm leading-relaxed text-[#475066]">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="py-20 md:py-24 bg-white">
        <div className="max-w-[1360px] mx-auto px-5 md:px-8 text-center">
          <h2 className="font-serif-display text-4xl md:text-5xl font-semibold text-[#1E2A5A] mb-5 max-w-2xl mx-auto">
            Start Your Custom Manufacturing Project.
          </h2>
          <p className="text-base text-[#475066] max-w-xl mx-auto mb-9">
            Send your brand emblem, artwork concept, preferred crafting method, and estimated
            quantity. Our Nepal export desk will respond with direct manufacturing guidance.
          </p>
          <button
            type="button"
            onClick={() =>
              onNavigate('/contact', {
                product: 'OEM / Private Label / Mixed Wholesale Order',
                engraving: true,
              })
            }
            className="inline-flex items-center gap-2 px-8 py-4 text-sm font-medium text-white bg-[#1E2A5A] hover:bg-[#141D40] transition-colors rounded-sm whitespace-nowrap cursor-pointer"
          >
            <span>Request OEM Quotation</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </section>
    </div>
  );
}
