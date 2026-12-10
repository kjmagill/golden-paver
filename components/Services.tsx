import React from 'react';
import FadeIn from './FadeIn';

interface ServiceStep {
  step: string;
  title: string;
  description: string;
  spec: string;
}

const serviceSteps: ServiceStep[] = [
  {
    step: '01',
    title: 'Deep Rotary Extraction',
    description:
      'High-flow rotary surface cleaning and targeted surfactants lift decades of embedded algae, moss, lichen, efflorescence, and driveway staining without etching paver edges.',
    spec: '200°F+ Surface Wash · Bio-Safe Stain Treatment',
  },
  {
    step: '02',
    title: 'Polymeric Joint Stabilization',
    description:
      'Once pavers are bone-dry, we sweep commercial-grade polymer-infused sand deep into every joint and activate it to lock stones in place and block weed roots.',
    spec: 'ASTM C144 Graded Sand · Washout Resistant',
  },
  {
    step: '03',
    title: 'Coastal UV & Salt-Air Sealing',
    description:
      'We apply a breathable silane/siloxane sealer engineered for barrier-island humidity, enriching stone pigment while shielding against salt crystallization and UV fade.',
    spec: 'Breathable Matte or Satin · Anti-Skid Finish',
  },
];

const Services: React.FC = () => {
  return (
    <section id="services" className="py-14 sm:py-20 lg:py-28 bg-brand-bg relative border-b border-slate-200/70">
      <div className="container mx-auto px-5 sm:px-6 xl:px-10">
        <FadeIn>
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4 sm:gap-6 mb-10 sm:mb-14 lg:mb-16">
            <div className="max-w-2xl">
              <div className="flex items-center gap-3 mb-3">
                <span className="h-px w-6 bg-brand-gold-text" aria-hidden="true" />
                <span className="text-brand-gold-text font-display font-bold text-xs tracking-[0.18em] uppercase">
                  Three-Step Restoration Process
                </span>
              </div>
              <h2 className="text-[1.75rem] sm:text-4xl lg:text-[2.65rem] font-bold font-display text-brand-oxford-blue tracking-tight leading-[1.15] text-balance">
                Engineered for South Jersey’s Coastal Climate
              </h2>
            </div>
            <p className="text-[15px] sm:text-base text-brand-slate-gray max-w-md leading-relaxed lg:text-right">
              Serving Cape May, Avalon, and Stone Harbor with an industrial three-stage workflow built to outlast salt air and freeze-thaw winters.
            </p>
          </div>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {serviceSteps.map((item, index) => (
            <FadeIn
              key={item.step}
              delay={index * 100}
              direction="up"
              className={index === 2 ? 'md:col-span-2 lg:col-span-1 h-full' : 'h-full'}
            >
              <article className="bg-white p-6 sm:p-8 lg:p-9 rounded-2xl border border-slate-200/80 transition-all duration-200 hover:border-brand-gold/50 hover:shadow-[0_16px_40px_-16px_rgba(17,31,58,0.12)] flex flex-col h-full">
                <div className="flex items-center justify-between mb-5 sm:mb-6">
                  <span className="font-display font-bold text-2xl sm:text-3xl text-brand-gold-text tabular-nums tracking-tight">
                    {item.step}
                  </span>
                  <span className="h-px flex-grow ml-4 bg-slate-200" aria-hidden="true" />
                </div>

                <h3 className="text-xl sm:text-[1.35rem] font-bold font-display text-brand-oxford-blue mb-2.5 sm:mb-3 tracking-tight">
                  {item.title}
                </h3>

                <p className="text-[15px] text-brand-slate-gray leading-relaxed flex-grow">
                  {item.description}
                </p>

                <div className="pt-4 sm:pt-5 mt-5 sm:mt-6 border-t border-slate-100">
                  <p className="text-xs font-display font-semibold text-brand-oxford-blue/80 tracking-wide">
                    {item.spec}
                  </p>
                </div>
              </article>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;