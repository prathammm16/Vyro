import React from 'react';

interface LogoProps {
  variant?: 'full' | 'monogram' | 'wordmark';
  size?: 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
  theme?: 'dark' | 'light';
}

/**
 * Official VYRO Brand Logo Component
 * - Full Wordmark with "FOR BRANDS" descriptor
 * - Refined V Monogram secondary logo / brand mark
 * Asset: 'Vyro Logo (2).png' (bold geometric white V + neon-lime inverted triangular accent)
 * Strictly adheres to brand colors: #0B0D0F (Near-black), #F4F0E8 (Warm ivory), #B9ED45 (Neon lime)
 */
export const Logo: React.FC<LogoProps> = ({
  variant = 'full',
  size = 'md',
  className = '',
  theme = 'dark',
}) => {
  const isLight = theme === 'light';
  const textColor = isLight ? 'text-[#0B0D0F]' : 'text-[#F4F0E8]';
  const subtextColor = isLight ? 'text-[#0B0D0F]/70' : 'text-[#B7B7B7]';

  // Official Refined Secondary Logo / V Monogram Asset
  const monogramAsset = '/Vyro Logo (2).png';

  if (variant === 'monogram') {
    const dimensions = {
      sm: 'w-7 h-7',
      md: 'w-9 h-9',
      lg: 'w-12 h-12',
      xl: 'w-16 h-16',
    }[size];

    return (
      <div
        className={`inline-flex items-center justify-center select-none overflow-hidden rounded bg-[#0B0D0F] ${dimensions} ${className}`}
        aria-label="VYRO Monogram"
      >
        <img
          src={monogramAsset}
          alt="VYRO Monogram"
          className="w-full h-full object-contain"
          loading="eager"
        />
      </div>
    );
  }

  // Full Wordmark with "FOR BRANDS" descriptor
  const markSize = {
    sm: 'w-7 h-7',
    md: 'w-8 h-8',
    lg: 'w-10 h-10',
    xl: 'w-12 h-12',
  }[size];

  const wordmarkHeight = {
    sm: 'h-6',
    md: 'h-7 sm:h-8',
    lg: 'h-9 sm:h-10',
    xl: 'h-12 sm:h-14',
  }[size];

  if (variant === 'wordmark') {
    return (
      <div className={`inline-flex items-center select-none ${className}`} aria-label="VYRO — FOR BRANDS">
        <img
          src="/vyro-wordmark.png"
          alt="VYRO — FOR BRANDS"
          className={`w-auto object-contain ${wordmarkHeight}`}
          loading="eager"
        />
      </div>
    );
  }

  return (
    <div
      className={`inline-flex items-center gap-3 select-none group ${className}`}
      aria-label="VYRO — FOR BRANDS"
    >
      {/* Refined Geometric V Monogram Symbol */}
      <div
        className={`shrink-0 rounded bg-[#0B0D0F] border border-[#23272C] flex items-center justify-center p-0.5 overflow-hidden shadow-sm transition-transform group-hover:scale-105 ${markSize}`}
      >
        <img
          src={monogramAsset}
          alt="VYRO"
          className="w-full h-full object-contain"
          loading="eager"
        />
      </div>

      {/* Official Primary Wordmark Asset */}
      <img
        src="/vyro-wordmark.png"
        alt="VYRO — FOR BRANDS"
        className={`w-auto object-contain transition-opacity group-hover:opacity-95 ${wordmarkHeight}`}
        loading="eager"
      />
    </div>
  );
};
