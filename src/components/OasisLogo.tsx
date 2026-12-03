interface OasisLogoProps {
  variant?: 'dark' | 'light';
  showMarkOnly?: boolean;
  className?: string;
}

export function OasisLogo({ variant = 'dark', showMarkOnly = false, className = '' }: OasisLogoProps) {
  const textColor = variant === 'light' ? 'text-white' : 'text-[#0B462D]';

  return (
    <span className={`inline-flex items-center gap-2 sm:gap-2.5 select-none ${className}`}>
      <svg
        width="36"
        height="36"
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="w-8 h-8 sm:w-9 sm:h-9 shrink-0"
      >
        {/* African continent silhouette */}
        <path
          d="M27.5 6C22.4 6 17.5 8.1 13.8 11.4C10.9 14 9.5 18 10.6 22.1C11.3 24.8 14.3 26.8 17.6 27.6C20.2 28.2 22.3 29.8 23.2 32.5C24.4 36.1 24.7 41.3 26.9 47.4C28.7 52.3 31.3 57.5 34.4 57.5C37.1 57.5 39.2 52.7 41.4 47.7C42.9 44.3 44.6 41.9 46.8 39.8C49.9 36.8 53.5 32.4 54.4 27.5C55 24.3 52.1 22.2 49.4 20.6C46.8 19 45.2 16.5 43.9 13.5C41.8 8.7 35.1 6 27.5 6Z"
          fill={variant === 'light' ? '#186F4B' : '#0B462D'}
        />
        {/* Warm gold protective arc */}
        <path
          d="M11 35.5C18.5 40.5 31.5 41.8 48.5 33.5C52.6 31.5 56.2 28.8 59 25.5C55.8 32.6 48.7 38.6 39.4 42.1C28.8 46.1 17.8 43.8 11 35.5Z"
          fill="#E2B340"
        />
        {/* White medical cross */}
        <rect x="30.5" y="16" width="5.5" height="16.5" rx="1.2" fill="#FFFFFF" />
        <rect x="25" y="21.5" width="16.5" height="5.5" rx="1.2" fill="#FFFFFF" />
      </svg>
      {!showMarkOnly && (
        <span className={`font-serif text-lg sm:text-xl font-bold tracking-tight whitespace-nowrap shrink-0 ${textColor}`}>
          Oasis Africa
        </span>
      )}
    </span>
  );
}
