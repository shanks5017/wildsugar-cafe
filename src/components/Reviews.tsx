import { Star, Quote } from 'lucide-react';
import { TESTIMONIALS } from '../data';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

export default function Reviews() {
  const prefersReduced = usePrefersReducedMotion();

  // Create a duplicated array of testimonials for seamless marquee loop
  const marqueeItems = [...TESTIMONIALS, ...TESTIMONIALS, ...TESTIMONIALS];

  return (
    <section className="py-24 bg-cream-dark/20 border-y border-rose/10 overflow-hidden relative">
      {/* Background quotes ornament */}
      <div className="absolute -top-12 -left-6 text-rose/5 select-none font-serif text-[240px] pointer-events-none">
        &ldquo;
      </div>

      <div className="max-w-7xl mx-auto px-6 relative">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center space-y-3 mb-16">
          <Quote className="w-8 h-8 text-rose" />
          <h2 className="font-serif text-3xl sm:text-4xl font-light text-cocoa leading-tight">
            Voices from <span className="italic font-normal text-rose">Our Tables</span>
          </h2>
          <div className="flex items-center space-x-1.5 py-1">
            <Star className="w-4 h-4 fill-gold text-gold" />
            <span className="text-sm font-bold text-cocoa">4.3★ Rating</span>
            <span className="text-xs text-cocoa-light/60">based on 687 Google reviews</span>
          </div>
        </div>

        {/* Marquee Body */}
        {prefersReduced ? (
          // ACCESSIBLE STATIC GRID (when reduced motion is enabled)
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {TESTIMONIALS.map((review) => (
              <div 
                key={review.id}
                className="bg-paper p-8 border border-rose/10 flex flex-col justify-between space-y-6 shadow-sm"
              >
                <div className="space-y-4">
                  <div className="flex items-center space-x-1">
                    {[...Array(review.rating)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-gold text-gold" />
                    ))}
                  </div>
                  <p className="font-serif text-lg italic text-cocoa font-light leading-relaxed">
                    &ldquo;{review.quote}&rdquo;
                  </p>
                </div>
                <div className="border-t border-rose/10 pt-4 flex items-center justify-between">
                  <div>
                    <cite className="not-italic font-sans text-xs font-bold uppercase tracking-widest text-cocoa block">
                      {review.name}
                    </cite>
                    <span className="text-[10px] text-rose uppercase tracking-widest block font-medium mt-0.5">
                      {review.source}
                    </span>
                  </div>
                  <div className="w-6 h-[1px] bg-gold" />
                </div>
              </div>
            ))}
          </div>
        ) : (
          // LUXURIOUS INFINITE HORIZONTAL MARQUEE
          <div className="relative w-full overflow-hidden py-4">
            {/* Ambient gradients to fade the edges smoothly */}
            <div className="absolute left-0 top-0 bottom-0 w-16 sm:w-32 bg-gradient-to-r from-cream/90 to-transparent z-10 pointer-events-none" />
            <div className="absolute right-0 top-0 bottom-0 w-16 sm:w-32 bg-gradient-to-l from-cream/90 to-transparent z-10 pointer-events-none" />

            <div className="flex w-[300%] sm:w-[200%] md:w-[150%] lg:w-[120%] animate-marquee hover:[animation-play-state:paused] gap-6">
              {marqueeItems.map((review, idx) => (
                <div 
                  key={`${review.id}-${idx}`}
                  className="flex-shrink-0 w-[300px] sm:w-[380px] bg-paper p-8 border border-rose/10 flex flex-col justify-between space-y-6 shadow-sm hover:border-gold transition-colors duration-300 group"
                >
                  <div className="space-y-4">
                    <div className="flex items-center space-x-1">
                      {[...Array(review.rating)].map((_, i) => (
                        <Star key={i} className="w-3.5 h-3.5 fill-gold text-gold" />
                      ))}
                    </div>
                    <p className="font-serif text-base sm:text-lg italic text-cocoa font-light leading-relaxed">
                      &ldquo;{review.quote}&rdquo;
                    </p>
                  </div>
                  <div className="border-t border-rose/10 pt-4 flex items-center justify-between">
                    <div>
                      <cite className="not-italic font-sans text-xs font-bold uppercase tracking-widest text-cocoa block">
                        {review.name}
                      </cite>
                      <span className="text-[10px] text-rose uppercase tracking-widest block font-medium mt-0.5">
                        {review.source}
                      </span>
                    </div>
                    {/* Golden accent hover expansion */}
                    <div className="w-6 h-[1.5px] bg-rose group-hover:bg-gold group-hover:w-12 transition-all duration-300" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Informational Callout */}
        <div className="text-[10px] text-cocoa-light/50 tracking-wider uppercase text-center pt-8">
          Verified Reviews from Local Guests & Guides
        </div>

      </div>
    </section>
  );
}
