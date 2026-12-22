import { useState } from 'react';
import { Sun } from 'lucide-react';

type SiteImageProps = {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
};

/**
 * Renders a project or hero image with a clean architectural fallback
 * if the image fails to load.
 */
export function SiteImage({ src, alt, className = '', fallbackLabel }: SiteImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-2 bg-petrol-900 text-petrol-200 p-6 text-center ${className}`}
      >
        <Sun className="w-8 h-8 text-amber-solar" aria-hidden="true" />
        <span className="font-mono text-xs tracking-wide uppercase">
          {fallbackLabel || 'PV SOLAR • Natal/RN'}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
