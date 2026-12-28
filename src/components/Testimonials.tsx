import { Info, Quote, Star } from 'lucide-react';
import { pharmacyConfig } from '../data/pharmacyConfig';

function getInitials(name: string): string {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('');
}

export function Testimonials() {
  return (
    <section
      id="testimonials"
      tabIndex={-1}
      className="border-b border-[#DFE7EE]/70 bg-[#F5F8FA] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#0D7A7E]">
            Community Feedback
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-[-0.025em] text-[#0B1F3A] sm:text-4xl">
            {pharmacyConfig.testimonialsHeading}
          </h2>
          <p className="mt-4 text-[0.98rem] leading-relaxed text-[#475569]">
            {pharmacyConfig.testimonialsSubheading}
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {pharmacyConfig.testimonials.map((review, index) => (
            <figure
              key={review.id}
              className="premium-card flex h-full flex-col rounded-2xl border border-[#DFE7EE] bg-white p-7 shadow-[0_8px_24px_-16px_rgba(11,31,58,0.12)]"
            >
              <div className="flex items-center justify-between gap-2">
                <div
                  className="flex items-center gap-1 text-amber-500"
                  aria-label={`${review.rating} out of 5 stars`}
                >
                  {Array.from({ length: review.rating }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-current" aria-hidden="true" />
                  ))}
                </div>
                <Quote className="h-5 w-5 text-[#0D7A7E]/35" aria-hidden="true" />
              </div>

              <blockquote className="mt-5 flex-1 text-[0.96rem] leading-[1.7] text-[#334155]">
                “{review.quote}”
              </blockquote>

              <figcaption className="mt-6 flex items-center gap-3.5 border-t border-[#DFE7EE] pt-5">
                <span
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full font-display text-xs font-bold text-white ${
                    index % 2 === 0 ? 'bg-[#0B1F3A]' : 'bg-[#0D7A7E]'
                  }`}
                  aria-hidden="true"
                >
                  {getInitials(review.name)}
                </span>
                <div>
                  <p className="font-display text-sm font-bold text-[#0B1F3A]">{review.name}</p>
                  <p className="text-xs text-[#5A6B7F]">{review.area}</p>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>

        <p className="mx-auto mt-10 flex max-w-2xl items-center justify-center gap-2 text-center text-xs leading-relaxed text-[#5A6B7F]">
          <Info className="h-3.5 w-3.5 shrink-0 text-[#0D7A7E]" aria-hidden="true" />
          <span>{pharmacyConfig.testimonialsNote}</span>
        </p>
      </div>
    </section>
  );
}
