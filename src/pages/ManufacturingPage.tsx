import { ArrowRight } from 'lucide-react';
import { CRAFT_COMPARISON, MANUFACTURING_STAGES } from '../content/siteContent';
import type { InquiryPrefill } from '../components/InquiryForm';
import { ResilientImage } from '../components/ResilientImage';

interface ManufacturingPageProps {
  onNavigate: (path: string, prefill?: InquiryPrefill) => void;
}

export function ManufacturingPage({ onNavigate }: ManufacturingPageProps) {
  return (
    <div className="bg-white">
      {/* Header */}
      <section className="bg-[#1E2A5A] text-white py-16 md:py-24">
        <div className="max-w-[1360px] mx-auto px-5 md:px-8">
          <div className="w-10 h-[2px] bg-[#C8102E] mb-5" aria-hidden="true" />
          <p className="text-xs font-semibold tracking-wider uppercase text-[#C49B4E] mb-3">
            In-House Production &amp; Quality Inspection
          </p>
          <h1 className="font-serif-display text-4xl md:text-6xl font-semibold text-white leading-[1.07] max-w-3xl mb-6">
            From Our Workshop in Nepal to the World.
          </h1>
          <p className="text-base md:text-lg leading-relaxed text-[#D7DCEB] max-w-2xl">
            Every singing bowl we export is manufactured under our direct oversight in
            Nepal—uniting traditional handmade forging, consistent machine-made production, in-house
            artistic customization, machine engraving, and final visual inspection.
          </p>
        </div>
      </section>

      {/* Honest B2B Comparison Table: Handmade vs Machine-Made */}
      <section className="py-16 md:py-24 bg-[#F8F6F0] border-b border-[#E5E0D5]">
        <div className="max-w-[1360px] mx-auto px-5 md:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <p className="text-xs font-semibold tracking-wider uppercase text-[#A67C37] mb-2">
                Buyer Procurement Guide
              </p>
              <h2 className="font-serif-display text-3xl md:text-4xl font-semibold text-[#1E2A5A]">
                Handmade vs. Machine-Made Comparison
              </h2>
            </div>
            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => onNavigate('/products/handmade-singing-bowls')}
                className="px-4 py-2 text-xs font-medium text-[#1E2A5A] bg-white border border-[#D8D1C2] hover:border-[#1E2A5A] rounded-sm cursor-pointer"
              >
                Handmade Gallery
              </button>
              <button
                type="button"
                onClick={() => onNavigate('/products/machine-made-singing-bowls')}
                className="px-4 py-2 text-xs font-medium text-[#1E2A5A] bg-white border border-[#D8D1C2] hover:border-[#1E2A5A] rounded-sm cursor-pointer"
              >
                Machine-Made Gallery
              </button>
            </div>
          </div>

          <div className="overflow-x-auto bg-white border border-[#E5E0D5]">
            <table className="w-full min-w-[680px] text-left border-collapse">
              <thead>
                <tr className="border-b border-[#E5E0D5] bg-[#FAF9F5]">
                  <th className="py-4 px-6 text-xs font-semibold uppercase tracking-wider text-[#475066] w-[22%]">
                    Specification
                  </th>
                  <th className="py-4 px-6 font-serif-display text-xl font-semibold text-[#1E2A5A] w-[39%]">
                    Handmade Singing Bowls
                  </th>
                  <th className="py-4 px-6 font-serif-display text-xl font-semibold text-[#1E2A5A] w-[39%]">
                    Machine-Made Singing Bowls
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F0ECE1] text-sm">
                {CRAFT_COMPARISON.map((row) => (
                  <tr key={row.aspect}>
                    <td className="py-4 px-6 font-medium text-[#141926] align-top">
                      {row.aspect}
                    </td>
                    <td className="py-4 px-6 text-[#475066] leading-relaxed align-top">
                      {row.handmade}
                    </td>
                    <td className="py-4 px-6 text-[#475066] leading-relaxed align-top">
                      {row.machine}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 7-Stage Manufacturing Timeline */}
      <section className="py-20 md:py-28">
        <div className="max-w-[1360px] mx-auto px-5 md:px-8">
          <div className="max-w-2xl mb-16">
            <p className="text-xs font-semibold tracking-wider uppercase text-[#A67C37] mb-3">
              Seven Production Stages
            </p>
            <h2 className="font-serif-display text-4xl font-semibold text-[#1E2A5A]">
              How Every Order Moves Through Our Workshop
            </h2>
          </div>

          <div className="space-y-16">
            {MANUFACTURING_STAGES.map((stage, idx) => {
              const reversed = idx % 2 === 1;
              return (
                <article
                  key={stage.number}
                  className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center pb-16 border-b border-[#E5E0D5] last:border-b-0 last:pb-0"
                >
                  <div className={`lg:col-span-5 ${reversed ? 'lg:order-2' : ''}`}>
                    <div className="aspect-[4/3] overflow-hidden bg-[#F8F6F0]">
                      <ResilientImage
                        src={stage.image}
                        alt={stage.imageAlt}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </div>
                  <div className={`lg:col-span-7 ${reversed ? 'lg:order-1' : ''}`}>
                    <p className="text-xs font-semibold text-[#C8102E] tabular-nums mb-2">
                      Stage {stage.number}
                    </p>
                    <h3 className="font-serif-display text-3xl md:text-4xl font-semibold text-[#1E2A5A] mb-4">
                      {stage.title}
                    </h3>
                    <p className="text-base leading-relaxed text-[#475066] max-w-xl">
                      {stage.description}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>

          <div className="mt-20 pt-10 border-t border-[#E5E0D5] flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <p className="font-serif-display text-3xl font-semibold text-[#1E2A5A] max-w-xl">
              Planning a wholesale or private-label manufacturing run?
            </p>
            <button
              type="button"
              onClick={() => onNavigate('/contact')}
              className="inline-flex items-center gap-2 px-7 py-3.5 text-sm font-medium text-white bg-[#1E2A5A] hover:bg-[#141D40] transition-colors rounded-sm whitespace-nowrap self-start sm:self-auto cursor-pointer"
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
