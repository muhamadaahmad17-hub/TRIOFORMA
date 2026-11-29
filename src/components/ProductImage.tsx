import { useState } from 'react';
import { Layers } from 'lucide-react';

interface ProductImageProps {
  src: string;
  alt: string;
  className?: string;
  loading?: 'eager' | 'lazy';
}

export function ProductImage({
  src,
  alt,
  className = 'w-full h-full object-cover',
  loading = 'lazy',
}: ProductImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className="w-full h-full bg-[#ECECE7] flex flex-col items-center justify-center p-6 text-center text-[#5A6066]"
      >
        <Layers className="w-6 h-6 mb-2 text-[#1B3B36]" aria-hidden="true" />
        <span className="text-xs font-medium leading-snug max-w-[16ch]">{alt}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
