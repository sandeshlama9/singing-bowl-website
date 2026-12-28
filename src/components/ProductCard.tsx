import { ArrowRight, Maximize2 } from 'lucide-react';
import type { ProductItem } from '../types';
import { ResilientImage } from './ResilientImage';

interface ProductCardProps {
  product: ProductItem;
  onRequestQuote: (product: ProductItem) => void;
  onInspect?: (product: ProductItem) => void;
}

export function ProductCard({ product, onRequestQuote, onInspect }: ProductCardProps) {
  return (
    <article className="group flex flex-col bg-white border-b border-[#E5E0D5] pb-7 transition-colors">
      {/* Clean borderless 4:3 photograph */}
      <div className="relative aspect-[4/3] overflow-hidden bg-[#F8F6F0] mb-5">
        <button
          type="button"
          onClick={() => onInspect?.(product)}
          aria-label={`Inspect ${product.name}`}
          className="block w-full h-full text-left cursor-pointer"
        >
          <ResilientImage
            src={product.image}
            alt={product.imageAlt || product.name}
            fallbackTitle={product.name}
            className="w-full h-full object-cover"
            containerClassName="w-full h-full"
          />
          {onInspect && (
            <span className="absolute bottom-3 right-3 inline-flex items-center justify-center w-9 h-9 bg-white/95 text-[#1E2A5A] border border-[#E5E0D5] opacity-0 group-hover:opacity-100 focus-within:opacity-100 transition-opacity">
              <Maximize2 className="w-3.5 h-3.5" />
            </span>
          )}
        </button>
      </div>

      {/* Editorial unboxed metadata */}
      <div className="flex flex-col flex-1">
        <p className="text-[11.5px] tracking-wide text-[#A67C37] font-medium mb-1.5">
          {product.categoryLabel}
          <span aria-hidden="true" className="mx-2 text-[#C9C2B3]">
            /
          </span>
          <span className="text-[#475066] font-normal">{product.manufacturingType}</span>
        </p>

        <h3 className="font-serif-display text-[26px] font-semibold text-[#1E2A5A] leading-snug mb-2.5">
          <button
            type="button"
            onClick={() => (onInspect ? onInspect(product) : onRequestQuote(product))}
            className="text-left hover:text-[#141D40] transition-colors cursor-pointer"
          >
            {product.name}
          </button>
        </h3>

        <p className="text-sm leading-relaxed text-[#475066] mb-5 flex-1">
          {product.shortDescription}
        </p>

        <dl className="space-y-1.5 pt-4 mb-6 border-t border-[#F0ECE1] text-xs">
          <div className="flex justify-between gap-4">
            <dt className="text-[#475066] shrink-0">Size &amp; Weight</dt>
            <dd className="text-[#141926] font-medium text-right">{product.sizeWeightNote}</dd>
          </div>
          <div className="flex justify-between gap-4">
            <dt className="text-[#475066] shrink-0">Customization</dt>
            <dd className="text-[#141926] text-right">{product.customizationAvailability}</dd>
          </div>
        </dl>

        <div className="mt-auto flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => onRequestQuote(product)}
            className="inline-flex items-center justify-center gap-2 py-2.5 px-5 text-xs font-medium text-white bg-[#1E2A5A] hover:bg-[#141D40] transition-colors rounded-sm whitespace-nowrap cursor-pointer"
          >
            <span>Request a Quote</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
          {onInspect && (
            <button
              type="button"
              onClick={() => onInspect(product)}
              className="text-xs font-medium text-[#1E2A5A] hover:text-[#C8102E] underline underline-offset-4 transition-colors whitespace-nowrap cursor-pointer"
            >
              View Details
            </button>
          )}
        </div>
      </div>
    </article>
  );
}
