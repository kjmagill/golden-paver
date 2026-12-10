import React from 'react';
import { motion } from 'motion/react';
import BeforeAfterSlider from './BeforeAfterSlider';

const PhoneIcon = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
    <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
  </svg>
);

const Hero: React.FC = () => {
  const scrollToContact = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const targetElement = document.getElementById('contact');
    if (targetElement) {
      targetElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="relative bg-brand-oxford-blue text-white pt-10 pb-12 sm:pt-14 sm:pb-16 lg:py-16 xl:py-20 lg:min-h-[min(calc(100svh-68px),920px)] lg:flex lg:items-center min-[1921px]:min-h-0 min-[1921px]:py-32 overflow-hidden">
      {/* Subtle architectural radial glow */}
      <div className="absolute top-0 right-0 -translate-y-1/3 translate-x-1/4 w-[640px] h-[640px] bg-brand-gold/10 rounded-full blur-[150px] pointer-events-none opacity-60" aria-hidden="true" />
      <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/4 w-[480px] h-[480px] bg-brand-powder-blue/5 rounded-full blur-[130px] pointer-events-none opacity-50" aria-hidden="true" />

      <div className="container mx-auto px-5 sm:px-6 xl:px-10 relative z-10">
        <div className="grid lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-12 xl:gap-16 items-center">

          {/* Left Column: Editorial Headline & Value Proposition */}
          <div className="lg:col-span-7 text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            >
              {/* Hairline Architectural Kicker (replaces pulsing SaaS pill) */}
              <div className="inline-flex items-center justify-center lg:justify-start gap-3 mb-4 sm:mb-6 lg:mb-7 max-w-full">
                <span className="hidden sm:block h-px w-8 bg-brand-gold shrink-0" aria-hidden="true" />
                <span className="text-brand-gold-light font-display font-semibold text-[10.5px] min-[375px]:text-[11px] sm:text-[13px] tracking-[0.11em] min-[375px]:tracking-[0.13em] sm:tracking-[0.18em] uppercase whitespace-nowrap">
                  Cape May County · <span className="hidden sm:inline">Coastal </span>Hardscape Care
                </span>
              </div>

              <h1 className="text-[clamp(2rem,6.5vw,3.25rem)] lg:text-[clamp(2.3rem,4.3vw,4rem)] font-bold font-display leading-[1.09] mb-4 sm:mb-6 lg:mb-7 tracking-tight text-balance">
                The <span className="text-brand-gold-light italic font-semibold">Golden Standard</span>
                <br className="hidden sm:block" /> in Paver Restoration
              </h1>

              <p className="text-[15px] sm:text-lg lg:text-[1.2rem] text-brand-powder-blue/90 mb-7 sm:mb-9 lg:mb-10 max-w-xl mx-auto lg:mx-0 leading-relaxed font-normal tracking-[0.01em]">
                Precision rotary extraction, polymeric joint stabilization, and breathable coastal sealing for South Jersey driveways, patios, and walkways.
              </p>

              {/* Action Row */}
              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5 sm:gap-4 lg:gap-5 mb-8 sm:mb-10 lg:mb-12">
                <a
                  href="#contact"
                  onClick={scrollToContact}
                  className="group w-full sm:w-auto inline-flex items-center justify-center gap-3 bg-brand-gold text-brand-oxford-blue font-display font-bold py-3.5 sm:py-4 px-8 rounded-xl shadow-[0_10px_30px_-8px_rgba(202,151,3,0.45)] transition-all duration-200 hover:bg-brand-gold-light hover:-translate-y-0.5 active:translate-y-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-brand-oxford-blue focus-visible:ring-brand-gold whitespace-nowrap shrink-0"
                >
                  <span className="tracking-[0.1em] uppercase text-xs sm:text-[13px]">Request Free Quote</span>
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5} aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </a>

                <a
                  href="tel:609-408-5000"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 border border-white/15 bg-white/[0.04] px-7 py-3.5 sm:py-4 rounded-xl font-display font-semibold text-white/95 transition-all duration-200 hover:bg-white/[0.09] hover:border-brand-gold/40 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold whitespace-nowrap shrink-0"
                >
                  <PhoneIcon className="w-4 h-4 text-brand-gold shrink-0" />
                  <span className="text-xs sm:text-[13px] tracking-[0.08em] tabular-nums">Call 609-408-5000</span>
                </a>
              </div>

              {/* Grounded Trust Baseline */}
              <div className="border-t border-white/10 pt-4 sm:pt-7 lg:pt-8 max-w-xl mx-auto lg:mx-0">
                {/* Mobile: compact single-line summary preserving above-the-fold space */}
                <p className="sm:hidden flex items-center justify-center gap-2 min-[375px]:gap-2.5 text-[11px] min-[375px]:text-xs font-display font-medium text-brand-powder-blue/90 tracking-[0.02em] whitespace-nowrap">
                  <span className="text-white font-semibold tabular-nums">5.0 Rated</span>
                  <span className="text-brand-gold" aria-hidden="true">·</span>
                  <span>3-Step System</span>
                  <span className="text-brand-gold" aria-hidden="true">·</span>
                  <span>Licensed &amp; Insured</span>
                </p>

                {/* Tablet & Desktop: full 3-column architectural baseline */}
                <div className="hidden sm:grid sm:grid-cols-3 gap-6 text-left">
                  <div className="text-center lg:text-left">
                    <p className="text-white font-display font-bold text-sm sm:text-base tabular-nums">5.0 Rated</p>
                    <p className="text-xs text-brand-powder-blue/80 mt-0.5">Cape May County Reviews</p>
                  </div>
                  <div className="text-center lg:text-left sm:border-l sm:border-white/10 sm:pl-6">
                    <p className="text-white font-display font-bold text-sm sm:text-base">3-Step System</p>
                    <p className="text-xs text-brand-powder-blue/80 mt-0.5">Clean · Sand · Seal</p>
                  </div>
                  <div className="text-center lg:text-left sm:border-l sm:border-white/10 sm:pl-6">
                    <p className="text-white font-display font-bold text-sm sm:text-base">Licensed &amp; Insured</p>
                    <p className="text-xs text-brand-powder-blue/80 mt-0.5">Residential &amp; Marina Estates</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Interactive Before & After Showcase */}
          <div className="lg:col-span-5 relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.75, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="relative mx-auto lg:ml-auto lg:mr-0 max-w-lg sm:max-w-xl lg:max-w-lg xl:max-w-xl w-full"
            >
              {/* Subtle Architectural Framing */}
              <div className="bg-brand-navy-deep/80 p-2 rounded-2xl shadow-[0_24px_60px_rgba(0,0,0,0.5)] border border-white/10">
                <BeforeAfterSlider
                  before="/images/canyonclub-before.jpg"
                  after="/images/canyonclub-after.jpg"
                  beforeAlt="Weathered and moss-stained marina pavers before restoration at Canyon Club Resort Marina."
                  afterAlt="Clean, richly toned brick pavers with stabilized polymeric sand joints after restoration at Canyon Club Resort Marina."
                  loading="eager"
                  fetchpriority="high"
                  aspectRatio="aspect-[4/3] lg:aspect-[1/1]"
                />
              </div>

              {/* Clean Project Attribution + Interaction Cue */}
              <div className="mt-3.5 sm:mt-4 flex flex-col sm:flex-row items-center justify-between gap-1.5 sm:gap-2 px-1">
                <div className="flex items-center gap-2.5 text-xs font-display">
                  <span className="h-px w-5 bg-brand-gold" aria-hidden="true" />
                  <span className="font-semibold text-white">Canyon Club Resort Marina</span>
                  <span className="text-white/30" aria-hidden="true">·</span>
                  <span className="text-brand-gold-light">Cape May, NJ</span>
                </div>
                <span className="text-[11px] font-display text-brand-powder-blue/75 tracking-wide">
                  Drag slider to compare
                </span>
              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Hero;
