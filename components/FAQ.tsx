import React, { useState } from 'react';
import FadeIn from './FadeIn';

interface FAQItem {
  id: string;
  question: string;
  answer: string;
  takeaway: string;
}

const faqs: FAQItem[] = [
  {
    id: 'duration',
    question: 'How long does a paver restoration project take?',
    answer:
      'Most residential patio, walkway, and driveway restorations are completed in 1 to 2 business days, weather permitting. On Day 1, we perform deep rotary pressure cleaning, stain treatment, and joint preparation. Once the stone and joints are completely dry, we install commercial-grade polymeric sand and apply industrial paver sealer.',
    takeaway: 'Foot traffic in 4–6 hours · Vehicle parking in 48 hours',
  },
  {
    id: 'coastal-weather',
    question: 'Why is paver sealing especially critical in South Jersey?',
    answer:
      'Coastal Cape May, Avalon, Stone Harbor, and Wildwood experience severe salt air, relentless ocean humidity, and intense winter freeze-thaw cycles. Unprotected pavers absorb salty moisture that expands when frozen, leading to surface flaking, pitting, and faded colors. Our breathable industrial sealer shields pavers from salt crystallization and UV fading.',
    takeaway: 'Engineered for coastal barrier-island climates · Reseal every 3–5 years',
  },
  {
    id: 'polymeric-sand',
    question: 'Why is polymeric sand essential, and does it stop weeds?',
    answer:
      'Traditional loose sand easily washes away with heavy rain, allowing weed roots and ant colonies to take hold. Polymeric sand is infused with specialized polymers that activate with water, curing into an elastomeric, semi-solid joint. It stays flexible enough to handle ground movement while forming an impenetrable barrier against weeds and insects.',
    takeaway: 'Locks pavers structurally · Resists storm washouts and weed growth',
  },
  {
    id: 'slip-resistance',
    question: 'Will sealed pavers become slippery when wet?',
    answer:
      'No. We formulate our sealers with micronized anti-skid additives and penetrating silane/siloxane chemistry that binds into the stone rather than creating a hazardous glossy plastic film. You get rich color enhancement and deep moisture protection while retaining safe, barefoot-friendly traction around pools, patios, and walkways.',
    takeaway: 'Barefoot-friendly pool & patio traction · Meets ASTM wet-traction standards',
  },
  {
    id: 'stain-removal',
    question: 'Can you eliminate stubborn oil stains, rust, and white haze?',
    answer:
      'Yes. Our multi-stage cleaning process targets specific contaminants. We use specialized surfactants to lift vehicle oil and barbecue grease, mineral removers for rust and battery acid, and dedicated efflorescence wash to eliminate the chalky white salt haze that often rises to the surface of unsealed pavers.',
    takeaway: 'Targeted bio-safe cleansers matched to your stone and stain type',
  },
  {
    id: 'maintenance',
    question: 'How should I care for my pavers after they are sealed?',
    answer:
      'Maintenance is remarkably simple once properly sealed. Rinse periodically with a regular garden hose or use a leaf blower to clear seasonal pollen, pine needles, and sand. Avoid harsh acids or wire brushes, and during winter use calcium magnesium acetate (CMA) or pet-safe de-icers rather than rock salt.',
    takeaway: 'Simple garden-hose rinse · Avoid rock salt in winter months',
  },
];

const FAQ: React.FC = () => {
  const [openId, setOpenId] = useState<string | null>(faqs[0].id);

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  const scrollToContact = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const targetElement = document.getElementById('contact');
    if (targetElement) {
      targetElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="faq" className="py-14 sm:py-20 lg:py-28 bg-white relative">
      <div className="container mx-auto px-5 sm:px-6 xl:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 lg:grid-rows-[auto_1fr] gap-y-8 lg:gap-x-12 xl:gap-x-16 items-start">

          {/* Editorial Intro */}
          <div className="lg:col-span-5 lg:col-start-1 lg:row-start-1">
            <FadeIn>
              <div className="flex items-center gap-3 mb-3">
                <span className="h-px w-6 bg-brand-gold-text" aria-hidden="true" />
                <span className="text-brand-gold-text font-display font-bold text-xs tracking-[0.18em] uppercase">
                  Common Questions
                </span>
              </div>
              <h2 className="text-[1.75rem] sm:text-4xl lg:text-[2.5rem] font-bold font-display text-brand-oxford-blue tracking-tight leading-[1.15] mb-3.5 sm:mb-4">
                Paver Restoration FAQ
              </h2>
              <p className="text-[15px] sm:text-base text-brand-slate-gray leading-relaxed max-w-md">
                Everything South Jersey homeowners ask about project timelines, polymeric joint stabilization, slip resistance, and coastal salt-air protection.
              </p>
            </FadeIn>
          </div>

          {/* Right Column on Desktop, Second on Mobile/Tablet: Clean Hairline Accordion */}
          <div className="lg:col-span-7 lg:col-start-6 lg:row-start-1 lg:row-span-2">
            <FadeIn delay={100}>
              <div className="border-t border-slate-200 divide-y divide-slate-200">
                {faqs.map((faq) => {
                  const isOpen = openId === faq.id;
                  const panelId = `faq-panel-${faq.id}`;
                  const buttonId = `faq-button-${faq.id}`;

                  return (
                    <div key={faq.id}>
                      <h3>
                        <button
                          id={buttonId}
                          type="button"
                          onClick={() => toggleItem(faq.id)}
                          aria-expanded={isOpen}
                          aria-controls={panelId}
                          className="w-full flex items-start justify-between gap-4 sm:gap-6 text-left group cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold rounded-lg py-5 sm:py-6"
                        >
                          <span
                            className={`text-base sm:text-lg font-bold font-display leading-snug transition-colors duration-200 ${
                              isOpen ? 'text-brand-oxford-blue' : 'text-brand-oxford-blue/85 group-hover:text-brand-oxford-blue'
                            }`}
                          >
                            {faq.question}
                          </span>
                          <span
                            aria-hidden="true"
                            className={`mt-0.5 w-7 h-7 rounded-full border flex items-center justify-center shrink-0 transition-all duration-200 ${
                              isOpen
                                ? 'bg-brand-oxford-blue border-brand-oxford-blue text-brand-gold'
                                : 'bg-white border-slate-300 text-brand-oxford-blue group-hover:border-brand-gold'
                            }`}
                          >
                            <svg
                              className={`w-3.5 h-3.5 transition-transform duration-200 ${isOpen ? 'rotate-45' : ''}`}
                              fill="none"
                              viewBox="0 0 24 24"
                              stroke="currentColor"
                              strokeWidth={2.5}
                            >
                              <path strokeLinecap="round" strokeLinejoin="round" d="M12 5v14M5 12h14" />
                            </svg>
                          </span>
                        </button>
                      </h3>

                      <div
                        id={panelId}
                        role="region"
                        aria-labelledby={buttonId}
                        className={`grid transition-[grid-template-rows,opacity] duration-200 ease-out ${
                          isOpen ? 'grid-rows-[1fr] opacity-100 pb-5 sm:pb-6' : 'grid-rows-[0fr] opacity-0'
                        }`}
                      >
                        <div className="overflow-hidden">
                          <p className="text-[15px] text-brand-slate-gray leading-relaxed pr-2 sm:pr-10">
                            {faq.answer}
                          </p>
                          <p className="mt-3 text-xs font-display font-semibold text-brand-gold-text tracking-wide">
                            {faq.takeaway}
                          </p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </FadeIn>
          </div>

          {/* Specialist Prompt: Below FAQ on Mobile/Tablet, Sticky Left on Desktop */}
          <div className="lg:col-span-5 lg:col-start-1 lg:row-start-2 lg:sticky lg:top-28">
            <FadeIn>
              <div className="bg-brand-bg border border-slate-200/90 rounded-2xl p-6 sm:p-7">
                <p className="text-xs font-display font-bold uppercase tracking-[0.14em] text-brand-gold-text mb-2">
                  Have a Unique Stone Surface?
                </p>
                <h3 className="text-lg font-bold font-display text-brand-oxford-blue mb-2">
                  Speak Directly with a Specialist
                </h3>
                <p className="text-[15px] sm:text-sm text-brand-slate-gray leading-relaxed mb-5">
                  We provide complimentary on-site evaluations across Cape May County, Avalon, Stone Harbor, and Wildwood.
                </p>
                <div className="flex flex-col sm:flex-row lg:flex-col xl:flex-row gap-3">
                  <a
                    href="#contact"
                    onClick={scrollToContact}
                    className="inline-flex items-center justify-center gap-2 bg-brand-oxford-blue text-white font-display font-semibold text-xs uppercase tracking-wider min-h-[44px] py-3 px-5 rounded-lg hover:bg-brand-navy-deep transition-colors whitespace-nowrap shrink-0"
                  >
                    <span>Request Quote</span>
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-3.5 w-3.5 text-brand-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5} aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                    </svg>
                  </a>
                  <a
                    href="tel:609-408-5000"
                    className="inline-flex items-center justify-center gap-2 border border-slate-300 bg-white text-brand-oxford-blue font-display font-semibold text-xs tracking-wider min-h-[44px] py-3 px-5 rounded-lg hover:border-brand-gold transition-colors tabular-nums whitespace-nowrap shrink-0"
                  >
                    Call 609-408-5000
                  </a>
                </div>
              </div>
            </FadeIn>
          </div>

        </div>
      </div>
    </section>
  );
};

export default FAQ;
