import { pharmacyConfig } from '../data/pharmacyConfig';

interface BrandLogoProps {
  variant?: 'light' | 'dark';
  showTagline?: boolean;
}

export function BrandLogo({ variant = 'light', showTagline = true }: BrandLogoProps) {
  const isDarkBg = variant === 'dark';

  return (
    <a
      href="#home"
      className="group inline-flex items-center gap-3 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0D7A7E]"
      aria-label={`${pharmacyConfig.businessName} — Home`}
    >
      <span
        className={`relative flex h-11 w-11 shrink-0 items-center justify-center rounded-xl transition-transform duration-200 group-hover:scale-[1.03] ${
          isDarkBg
            ? 'bg-white/10 ring-1 ring-white/20'
            : 'bg-[#0B1F3A] shadow-[0_6px_16px_-6px_rgba(11,31,58,0.45)]'
        }`}
        aria-hidden="true"
      >
        <svg viewBox="0 0 36 36" className="h-6 w-6" fill="none">
          <path
            d="M14.5 6.5h7v8h8v7h-8v8h-7v-8h-8v-7h8v-8z"
            fill={isDarkBg ? '#2DD4BF' : '#14B8A6'}
          />
          <rect x="14.5" y="14.5" width="7" height="7" rx="1" fill="#FFFFFF" fillOpacity="0.95" />
        </svg>
      </span>
      <span className="flex flex-col leading-tight">
        <span
          className={`font-display text-[1.06rem] font-bold tracking-[-0.02em] sm:text-[1.12rem] ${
            isDarkBg ? 'text-white' : 'text-[#0B1F3A]'
          }`}
        >
          {pharmacyConfig.businessName}
        </span>
        {showTagline && (
          <span
            className={`text-[0.72rem] font-medium tracking-[0.01em] ${
              isDarkBg ? 'text-teal-200/85' : 'text-[#0D7A7E]'
            }`}
          >
            {pharmacyConfig.tagline}
          </span>
        )}
      </span>
    </a>
  );
}
