import { useState } from 'react';
import { ImageOff } from 'lucide-react';
import { isSpecialtyCropImage } from '../content/siteContent';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  containerClassName?: string;
  loading?: 'lazy' | 'eager';
  fetchPriority?: 'high' | 'low' | 'auto';
  fallbackTitle?: string;
}

export function ResilientImage({
  src,
  alt,
  className = 'w-full h-full object-cover',
  containerClassName = '',
  loading = 'lazy',
  fetchPriority = 'auto',
  fallbackTitle,
}: ResilientImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-[#F8F6F0] border border-[#E5E0D5] text-[#475066] p-6 text-center ${containerClassName}`}
        role="img"
        aria-label={alt}
      >
        <ImageOff className="w-6 h-6 text-[#A67C37] mb-2" strokeWidth={1.5} />
        <p className="text-xs font-medium text-[#1E2A5A] max-w-[20ch]">
          {fallbackTitle || alt}
        </p>
      </div>
    );
  }

  // Cleanly frames the oversized bronze singing bowl and cotton bags while keeping
  // the right-edge wooden crates out of the composition.
  const specialtyFrameClass = isSpecialtyCropImage(src)
    ? 'w-[138%] max-w-none h-full object-cover object-left'
    : className;

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      decoding="async"
      fetchPriority={fetchPriority}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={specialtyFrameClass}
    />
  );
}
