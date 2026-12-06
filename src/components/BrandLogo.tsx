import { useState } from 'react';
import { BRAND_INFO } from '../data/siteConfig';

interface BrandLogoProps {
  className?: string;
  fallbackClassName?: string;
}

export function BrandLogo({
  className = 'h-10 w-auto object-contain',
  fallbackClassName = 'font-display text-lg font-semibold tracking-wider text-white uppercase sm:text-xl',
}: BrandLogoProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return <span className={fallbackClassName}>{BRAND_INFO.name}</span>;
  }

  return (
    <img
      src={BRAND_INFO.logoSrc}
      alt={BRAND_INFO.logoAlt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={`mix-blend-lighten select-none ${className}`}
    />
  );
}
