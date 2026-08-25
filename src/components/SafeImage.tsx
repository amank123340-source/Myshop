import React, { useState, useEffect } from 'react';
import { ImageIcon } from 'lucide-react';
import { sanitizeImageUrl, CATEGORY_FALLBACK_IMAGES } from '../utils/imageOptimizer';

interface SafeImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  src?: string;
  alt: string;
  category?: string;
  className?: string;
  fallbackSrc?: string;
}

export const SafeImage: React.FC<SafeImageProps> = ({
  src,
  alt,
  category = 'phones',
  className = '',
  fallbackSrc,
  ...props
}) => {
  const defaultFallback = fallbackSrc || CATEGORY_FALLBACK_IMAGES[category] || CATEGORY_FALLBACK_IMAGES.phones;
  const initialSanitized = sanitizeImageUrl(src, category);

  const [currentSrc, setCurrentSrc] = useState<string>(initialSanitized);
  const [hasError, setHasError] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const sanitized = sanitizeImageUrl(src, category);
    setCurrentSrc(sanitized);
    setHasError(false);
    setIsLoading(true);
  }, [src, category]);

  const handleError = () => {
    if (!hasError) {
      setHasError(true);
      setCurrentSrc(defaultFallback);
      setIsLoading(false);
    }
  };

  const handleLoad = () => {
    setIsLoading(false);
  };

  return (
    <div className="relative w-full h-full overflow-hidden flex items-center justify-center bg-slate-900/60">
      {/* Loading Skeleton Shimmer */}
      {isLoading && (
        <div className="absolute inset-0 bg-gradient-to-r from-slate-800 via-slate-700 to-slate-800 animate-pulse z-0" />
      )}

      {/* Fallback Graphic Overlay if error occurs and fallback image also fails */}
      {hasError && currentSrc === defaultFallback && (
        <div className="absolute top-2 right-2 px-1.5 py-0.5 rounded bg-black/70 backdrop-blur-xs text-[9px] text-amber-300 font-medium z-10 flex items-center gap-1">
          <ImageIcon className="w-2.5 h-2.5" />
          <span>Demo View</span>
        </div>
      )}

      <img
        src={currentSrc}
        alt={alt || 'Electronic Item'}
        loading="lazy"
        decoding="async"
        onError={handleError}
        onLoad={handleLoad}
        className={`${className} ${isLoading ? 'opacity-0' : 'opacity-100'} transition-opacity duration-300`}
        {...props}
      />
    </div>
  );
};
