import { Star } from 'lucide-react';
import type { TestimonialItem } from '../data/services';

interface TestimonialCardProps {
  testimonial: TestimonialItem;
  variantIndex?: number;
}

const avatarPalettes = [
  { bg: '#DBEAFE', shirt: '#1E3A8A', skin: '#D99B72', hair: '#1E293B', isFemale: false },
  { bg: '#E0F2FE', shirt: '#0F766E', skin: '#E2A882', hair: '#271A14', isFemale: true },
  { bg: '#FEF3C7', shirt: '#1D4ED8', skin: '#C88961', hair: '#111827', isFemale: false },
];

export default function TestimonialCard({
  testimonial,
  variantIndex = 0,
}: TestimonialCardProps) {
  const palette = avatarPalettes[variantIndex % avatarPalettes.length];

  return (
    <article className="relative mt-9 flex h-full flex-col items-center justify-between rounded-2xl bg-white px-6 pt-12 pb-6 text-center border border-slate-100 card-shadow">
      {/* Circular Profile Avatar overlapping top edge matching reference */}
      <div className="absolute -top-9 left-1/2 -translate-x-1/2 h-18 w-18 overflow-hidden rounded-full border-4 border-white bg-sky-50 shadow-md">
        <svg viewBox="0 0 80 80" className="h-full w-full" aria-hidden="true">
          <rect width="80" height="80" fill={palette.bg} />
          {/* Shoulders / Shirt */}
          <path d="M12 80 C14 58, 66 58, 68 80 Z" fill={palette.shirt} />
          {/* Neck */}
          <rect x="33" y="45" width="14" height="14" rx="5" fill={palette.skin} />
          {/* Hair back for female */}
          {palette.isFemale && (
            <ellipse cx="40" cy="34" rx="20" ry="22" fill={palette.hair} />
          )}
          {/* Head */}
          <circle cx="40" cy="33" r="15" fill={palette.skin} />
          {/* Hair top */}
          <path
            d={
              palette.isFemale
                ? 'M24 32 C24 16, 56 16, 56 32 C50 23, 30 23, 24 32 Z'
                : 'M25 30 C25 14, 55 14, 55 29 C48 21, 32 22, 25 30 Z'
            }
            fill={palette.hair}
          />
          {/* Eyes & Smile */}
          <circle cx="34.5" cy="33" r="1.7" fill="#1E293B" />
          <circle cx="45.5" cy="33" r="1.7" fill="#1E293B" />
          <path
            d="M35 39 Q40 43.5 45 39"
            stroke="#7C2D12"
            strokeWidth="1.8"
            strokeLinecap="round"
            fill="none"
          />
        </svg>
      </div>

      {/* 5 Golden Stars */}
      <div
        className="flex items-center justify-center gap-1"
        aria-label={`${testimonial.rating} out of 5 stars`}
      >
        {Array.from({ length: testimonial.rating }).map((_, idx) => (
          <Star key={idx} className="h-4 w-4 fill-amber-400 text-amber-400" />
        ))}
      </div>

      {/* Quote */}
      <p className="mt-3 text-sm leading-relaxed text-slate-700 italic">
        “{testimonial.review}”
      </p>

      {/* Name & City */}
      <div className="mt-5 pt-3 border-t border-slate-100 w-full">
        <h4 className="font-display text-sm font-extrabold text-royal-950">{testimonial.name}</h4>
        <p className="text-xs font-medium text-slate-500">{testimonial.city}</p>
      </div>
    </article>
  );
}
