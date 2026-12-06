import { useState } from 'react';
import { Utensils } from 'lucide-react';

interface FoodImageProps {
  src?: string;
  alt: string;
  className?: string;
  variant?: 'default' | 'poha';
}

export function FoodImage({ src, alt, className = '', variant = 'default' }: FoodImageProps) {
  const [hasError, setHasError] = useState(false);

  if (!src || hasError) {
    if (variant === 'poha') {
      return (
        <div
          role="img"
          aria-label={alt}
          className={`bg-gradient-to-br from-[#FFE8D6] via-[#FFF3E6] to-[#F6F0EB] flex items-center justify-center relative overflow-hidden ${className}`}
        >
          <svg
            viewBox="0 0 80 80"
            className="w-full h-full p-2"
            aria-hidden="true"
          >
            <circle cx="40" cy="42" r="26" fill="#FFFFFF" stroke="#E7E1DD" strokeWidth="2" />
            <circle cx="40" cy="42" r="20" fill="#FDE68A" />
            <circle cx="34" cy="38" r="3" fill="#B45309" />
            <circle cx="45" cy="37" r="2.5" fill="#15803D" />
            <circle cx="41" cy="47" r="3" fill="#B45309" />
            <circle cx="32" cy="46" r="2" fill="#DC2626" />
            <circle cx="49" cy="44" r="2.2" fill="#15803D" />
            <path
              d="M27 39 Q40 31 53 39"
              fill="none"
              stroke="#F59E0B"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
          </svg>
        </div>
      );
    }

    return (
      <div
        role="img"
        aria-label={alt}
        className={`bg-gradient-to-br from-primary-container to-surface-container flex flex-col items-center justify-center gap-1.5 text-primary-text ${className}`}
      >
        <Utensils className="w-7 h-7" aria-hidden="true" />
        <span className="text-[11px] font-semibold px-2 text-center line-clamp-1">
          {alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
