import React, { useState } from 'react';

interface SmartImageProps {
  src: string;
  alt: string;
  className?: string;
  containerClassName?: string;
  imgStyle?: React.CSSProperties;
  loading?: 'eager' | 'lazy';
  fallbackLabel?: string;
}

export const SmartImage: React.FC<SmartImageProps> = ({
  src,
  alt,
  className = '',
  containerClassName = '',
  imgStyle,
  loading = 'lazy',
  fallbackLabel = 'MILKE',
}) => {
  const [errored, setErrored] = useState(false);

  if (errored || !src) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-[#E9E2D4] text-[#6B6762] select-none ${containerClassName}`}
        role="img"
        aria-label={alt}
      >
        <span className="font-serif text-2xl tracking-[0.22em] text-[#1C1B1A]/70">
          {fallbackLabel}
        </span>
        <span className="mt-2 text-xs tracking-wide text-[#6B6762]">
          Image unavailable
        </span>
      </div>
    );
  }

  const { transform, ...restStyle } = imgStyle || {};

  return (
    <div className={`overflow-hidden bg-[#E9E2D4] ${containerClassName}`}>
      {/* Separate crop scale wrapper so hover scale classes animate smoothly without resetting focal crop */}
      <div
        className="w-full h-full"
        style={transform ? { transform, transformOrigin: restStyle.objectPosition || '50% 50%' } : undefined}
      >
        <img
          src={src}
          alt={alt}
          loading={loading}
          referrerPolicy="no-referrer"
          onError={() => setErrored(true)}
          style={restStyle}
          className={`w-full h-full object-cover ${className}`}
        />
      </div>
    </div>
  );
};
