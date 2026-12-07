import { Link } from 'react-router-dom';

interface BrandLogoProps {
  compact?: boolean;
}

export default function BrandLogo({ compact = false }: BrandLogoProps) {
  return (
    <Link to="/" className="flex items-center gap-2.5 group focus:outline-none">
      {/* Sleek Golden-Yellow Car Swoosh SVG matching reference */}
      <svg
        viewBox="0 0 64 36"
        className={compact ? 'h-7 w-11 shrink-0' : 'h-8 w-14 shrink-0'}
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M4 24C12 16 20 11 32 11C42 11 49 15 57 20C59 21 61 23 60 25C58 26 54 25 50 24C44 22 39 17 31 17C22 17 14 21 7 26C5 27 2 26 4 24Z"
          fill="#FACC15"
        />
        <path
          d="M16 16C21 10 29 7 38 8C44 9 49 12 52 15C46 13 40 11 33 11C26 11 20 13 16 16Z"
          fill="#FDE047"
        />
        <circle cx="17" cy="25" r="3.2" fill="#FACC15" />
        <circle cx="47" cy="25" r="3.2" fill="#FACC15" />
      </svg>

      <div className="leading-tight">
        <span className="block font-display text-base sm:text-lg font-extrabold tracking-tight text-white">
          Royal Horizon <span className="text-amber-400">Cabs</span>
        </span>
        <span className="block text-[10px] font-medium tracking-wider text-amber-300/95">
          Travel Smart. Travel Better.
        </span>
      </div>
    </Link>
  );
}
