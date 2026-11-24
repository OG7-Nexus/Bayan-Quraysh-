import { useState } from 'react';
import { Compass } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
}

export function ResilientImage({ src, alt, className = '', fallbackTitle }: ResilientImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`relative flex flex-col items-center justify-center bg-[#F3E6CC] border border-[#8C5E1A]/25 text-[#8C5E1A] overflow-hidden ${className}`}
        role="img"
        aria-label={alt}
      >
        <svg
          className="w-20 h-20 opacity-35 mb-3"
          viewBox="0 0 100 100"
          fill="none"
          aria-hidden="true"
        >
          <polygon
            points="50,6 62,38 94,50 62,62 50,94 38,62 6,50 38,38"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <circle cx="50" cy="50" r="24" stroke="currentColor" strokeWidth="1" />
        </svg>
        <Compass className="w-5 h-5 mb-1.5 opacity-80" />
        {fallbackTitle && (
          <span className="text-xs tracking-wide text-[#5A4630]">{fallbackTitle}</span>
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
