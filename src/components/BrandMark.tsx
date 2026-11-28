interface BrandMarkProps {
  variant?: 'light' | 'dark';
  compact?: boolean;
}

export function BrandMark({ variant = 'light', compact = false }: BrandMarkProps) {
  const isDark = variant === 'dark';

  return (
    <span className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0">
      <svg
        width={compact ? 32 : 38}
        height={compact ? 32 : 38}
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect
          width="64"
          height="64"
          rx="12"
          fill={isDark ? '#164688' : '#103568'}
        />
        <path
          d="M32 13C32 13 18 28 18 37.5C18 45.232 24.268 51.5 32 51.5C39.732 51.5 46 45.232 46 37.5C46 28 32 13 32 13Z"
          fill="#1479C9"
        />
        <path
          d="M32 21C32 21 24 30.5 24 37.5C24 41.918 27.582 45.5 32 45.5C36.418 45.5 40 41.918 40 37.5C40 30.5 32 21 32 21Z"
          fill="#27B8D5"
        />
        <circle cx="47" cy="17" r="5.5" fill="#F28A24" />
      </svg>

      <span className="flex flex-col leading-none">
        <span
          className={`font-display font-extrabold tracking-tight ${
            compact ? 'text-base sm:text-lg' : 'text-xl'
          } ${isDark ? 'text-white' : 'text-[#103568]'}`}
        >
          R.A.M
        </span>
        <span
          className={`font-display font-semibold tracking-[0.06em] uppercase ${
            compact ? 'text-[10px] sm:text-[11px]' : 'text-[11px]'
          } ${isDark ? 'text-[#27B8D5]' : 'text-[#1479C9]'}`}
        >
          Plumbing &amp; Heating Solutions
        </span>
      </span>
    </span>
  );
}
