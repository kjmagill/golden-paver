import React from 'react';
import FadeIn from './FadeIn';

interface TestimonialItem {
  quote: string;
  name: string;
  projectContext: string;
}

const testimonials: TestimonialItem[] = [
  {
    quote:
      'Golden Paver Restorations completely transformed our backyard patio. It looks brand new! The team was professional, efficient, and the results exceeded our expectations.',
    name: 'Sarah & Tom L.',
    projectContext: 'Backyard Patio Restoration · Avalon, NJ',
  },
  {
    quote:
      'Our driveway was faded and full of weeds. After their restoration service, the color is vibrant again and the polymeric sand has kept it weed-free. Highly recommend!',
    name: 'Michael B.',
    projectContext: 'Driveway Sand & Seal · Erma, NJ',
  },
  {
    quote:
      'I was considering replacing my entire walkway, but they restored it for a fraction of the cost. The quality of work is outstanding. Thank you!',
    name: 'Jennifer P.',
    projectContext: 'Walkway Restoration · Cape May, NJ',
  },
];

const Testimonials: React.FC = () => {
  return (
    <section id="testimonials" className="py-14 sm:py-20 lg:py-28 bg-brand-bg relative border-b border-slate-200/70">
      <div className="container mx-auto px-5 sm:px-6 xl:px-10">
        <FadeIn>
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4 sm:gap-6 mb-10 sm:mb-14 lg:mb-16">
            <div className="max-w-2xl">
              <div className="flex items-center gap-3 mb-3">
                <span className="h-px w-6 bg-brand-gold-text" aria-hidden="true" />
                <span className="text-brand-gold-text font-display font-bold text-xs tracking-[0.18em] uppercase">
                  Client Reviews
                </span>
              </div>
              <h2 className="text-[1.75rem] sm:text-4xl lg:text-[2.65rem] font-bold font-display text-brand-oxford-blue tracking-tight leading-[1.15]">
                Trusted by South Jersey Homeowners
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-2 sm:gap-3 lg:text-right">
              <div className="flex text-brand-gold gap-0.5" aria-hidden="true">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} className="h-4 w-4 fill-current" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <span className="text-sm font-display font-semibold text-brand-oxford-blue tabular-nums">
                5.0 Average · Cape May County
              </span>
            </div>
          </div>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {testimonials.map((testimonial, index) => (
            <FadeIn
              key={testimonial.name}
              delay={index * 100}
              className={index === 2 ? 'md:col-span-2 lg:col-span-1 h-full' : 'h-full'}
            >
              <figure className="bg-white border border-slate-200/80 p-6 sm:p-8 rounded-2xl transition-all duration-200 hover:border-brand-gold/50 hover:shadow-[0_16px_40px_-16px_rgba(17,31,58,0.1)] flex flex-col h-full">
                <div className="flex text-brand-gold gap-1 mb-4 sm:mb-5" aria-label="5 out of 5 stars">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} className="h-4 w-4 fill-current" viewBox="0 0 20 20" aria-hidden="true">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>

                <blockquote className="flex-grow">
                  <p className="text-brand-oxford-blue/90 mb-6 sm:mb-7 text-[15px] sm:text-base leading-relaxed">
                    &ldquo;{testimonial.quote}&rdquo;
                  </p>
                </blockquote>

                <figcaption className="pt-4 sm:pt-5 border-t border-slate-100">
                  <p className="font-bold font-display text-brand-oxford-blue text-sm sm:text-base">
                    {testimonial.name}
                  </p>
                  <p className="text-xs text-brand-gold-text font-medium mt-1">
                    {testimonial.projectContext}
                  </p>
                </figcaption>
              </figure>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;