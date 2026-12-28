import { useEffect } from 'react';
import { ArrowRight, ArrowUpRight, X } from 'lucide-react';
import { ResilientImage } from './ResilientImage';

export interface LightboxItem {
  title: string;
  subtitle: string;
  description: string;
  image: string;
  imageAlt: string;
  specs: Array<{ label: string; value: string }>;
  ctaLabel: string;
  onCta: () => void;
  whatsappUrl?: string;
}

interface LightboxModalProps {
  item: LightboxItem | null;
  onClose: () => void;
}

export function LightboxModal({ item, onClose }: LightboxModalProps) {
  useEffect(() => {
    if (!item) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [item, onClose]);

  if (!item) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#141D40]/80 p-4 md:p-8"
      role="dialog"
      aria-modal="true"
      aria-label={item.title}
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-5xl bg-white border border-[#E5E0D5] grid grid-cols-1 lg:grid-cols-12 overflow-hidden max-h-[90vh]"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close detail view"
          className="absolute top-4 right-4 z-10 inline-flex items-center justify-center w-10 h-10 bg-white/95 text-[#1E2A5A] border border-[#E5E0D5] hover:border-[#1E2A5A] transition-colors rounded-sm cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="lg:col-span-7 bg-[#F8F6F0] aspect-[4/3] lg:aspect-auto overflow-hidden">
          <ResilientImage
            src={item.image}
            alt={item.imageAlt}
            className="w-full h-full object-cover"
            containerClassName="w-full h-full"
          />
        </div>

        <div className="lg:col-span-5 p-6 md:p-8 lg:p-10 flex flex-col justify-between overflow-y-auto">
          <div>
            <p className="text-xs font-medium text-[#A67C37] mb-2">{item.subtitle}</p>
            <h2 className="font-serif-display text-3xl font-semibold text-[#1E2A5A] leading-tight mb-4">
              {item.title}
            </h2>
            <p className="text-sm leading-relaxed text-[#475066] mb-6">{item.description}</p>

            <dl className="divide-y divide-[#F0ECE1] border-y border-[#F0ECE1] text-xs mb-8">
              {item.specs.map((spec) => (
                <div key={spec.label} className="py-3 flex justify-between gap-4">
                  <dt className="text-[#475066] shrink-0">{spec.label}</dt>
                  <dd className="text-[#141926] font-medium text-right">{spec.value}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="space-y-3">
            <button
              type="button"
              onClick={() => {
                onClose();
                item.onCta();
              }}
              className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-5 text-sm font-medium text-white bg-[#1E2A5A] hover:bg-[#141D40] transition-colors rounded-sm cursor-pointer"
            >
              <span>{item.ctaLabel}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            {item.whatsappUrl && (
              <a
                href={item.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 py-3 px-5 text-xs font-medium text-[#1E2A5A] border border-[#D8D1C2] hover:border-[#1E2A5A] transition-colors rounded-sm"
              >
                <span>Discuss on WhatsApp</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
