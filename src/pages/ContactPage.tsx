import { ArrowUpRight, Instagram, MapPin, MessageCircle } from 'lucide-react';
import { BRAND, buildWhatsAppLink } from '../content/siteContent';
import { InquiryForm, type InquiryPrefill } from '../components/InquiryForm';

interface ContactPageProps {
  prefill?: InquiryPrefill;
}

export function ContactPage({ prefill }: ContactPageProps) {
  return (
    <div className="bg-white">
      {/* Header */}
      <section className="bg-[#F8F6F0] border-b border-[#E5E0D5] py-16 md:py-20">
        <div className="max-w-[1360px] mx-auto px-5 md:px-8">
          <div className="w-10 h-[2px] bg-[#C8102E] mb-5" aria-hidden="true" />
          <p className="text-xs font-semibold tracking-wider uppercase text-[#A67C37] mb-3">
            Wholesale, OEM &amp; Custom Artwork Desk
          </p>
          <h1 className="font-serif-display text-4xl md:text-5xl font-semibold text-[#1E2A5A] leading-tight mb-4 max-w-3xl">
            Request a Wholesale Quote or Custom Design Consultation
          </h1>
          <p className="text-base leading-relaxed text-[#475066] max-w-2xl">
            Share your product interest, preferred manufacturing method, quantity, and any artwork
            or engraving requirements. You may also attach a reference image directly for our
            in-house artist.
          </p>
        </div>
      </section>

      {/* Main Grid */}
      <section className="py-16 md:py-24">
        <div className="max-w-[1360px] mx-auto px-5 md:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Inquiry Form */}
          <div className="lg:col-span-8">
            <InquiryForm prefill={prefill} />
          </div>

          {/* Direct Contact Sidebar */}
          <aside className="lg:col-span-4 space-y-8">
            <div className="border-t-2 border-[#1E2A5A] pt-6">
              <h2 className="font-serif-display text-2xl font-semibold text-[#1E2A5A] mb-5">
                Direct Export Desk
              </h2>

              <div className="space-y-6 text-sm">
                <div>
                  <p className="text-xs font-semibold text-[#A67C37] mb-1.5 flex items-center gap-1.5">
                    <MessageCircle className="w-3.5 h-3.5" />
                    <span>WhatsApp</span>
                  </p>
                  <a
                    href={buildWhatsAppLink()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-[#141926] font-medium hover:text-[#1E2A5A] tabular-nums"
                  >
                    <span>{BRAND.whatsappNumber}</span>
                    <ArrowUpRight className="w-4 h-4 text-[#A67C37]" />
                  </a>
                  <p className="text-xs text-[#475066] mt-1 leading-relaxed">
                    Connect directly for custom artwork sketches, logo engraving review, and
                    wholesale order discussions.
                  </p>
                  <a
                    href={buildWhatsAppLink()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 inline-flex items-center gap-2 px-4 py-2 text-xs font-medium text-white bg-[#1E2A5A] hover:bg-[#141D40] rounded-sm transition-colors"
                  >
                    <span>Start WhatsApp Chat</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>

                <div className="pt-5 border-t border-[#E5E0D5]">
                  <p className="text-xs font-semibold text-[#A67C37] mb-1.5 flex items-center gap-1.5">
                    <Instagram className="w-3.5 h-3.5" />
                    <span>Instagram</span>
                  </p>
                  <a
                    href={BRAND.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-[#141926] font-medium hover:text-[#1E2A5A]"
                  >
                    <span>{BRAND.instagramHandle}</span>
                    <ArrowUpRight className="w-4 h-4 text-[#A67C37]" />
                  </a>
                  <p className="text-xs text-[#475066] mt-1 leading-relaxed">
                    Workshop photography, machine engraving updates, and finished singing bowls.
                  </p>
                </div>

                <div className="pt-5 border-t border-[#E5E0D5]">
                  <p className="text-xs font-semibold text-[#A67C37] mb-1.5 flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5" />
                    <span>Location</span>
                  </p>
                  <p className="text-[#141926] font-medium">{BRAND.location}</p>
                  <p className="text-xs text-[#475066] mt-1 leading-relaxed">
                    Direct singing bowl manufacturing, in-house artist studio, and international
                    wholesale export.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-[#F8F6F0] border border-[#E5E0D5] p-6">
              <h3 className="font-serif-display text-xl font-semibold text-[#1E2A5A] mb-2">
                Worldwide Shipping &amp; Export
              </h3>
              <p className="text-xs leading-relaxed text-[#475066]">
                We supply international importers, wholesalers, studios, and brands worldwide from
                Nepal. Packaging and shipping options are confirmed directly with each quotation
                based on destination country and order volume.
              </p>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
