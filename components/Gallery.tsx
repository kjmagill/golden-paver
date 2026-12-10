import React, { useState, useEffect, useRef, ReactNode } from 'react';
import BeforeAfterSlider from './BeforeAfterSlider';
import FadeIn from './FadeIn';

interface ModalProps {
  show: boolean;
  onClose: () => void;
  children: ReactNode;
}

const Modal: React.FC<ModalProps> = ({ show, onClose, children }) => {
  const modalRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    if (show) {
      document.addEventListener('keydown', handleKeyDown);
      closeButtonRef.current?.focus();
    }

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [show, onClose]);

  useEffect(() => {
    const handleFocusTrap = (event: KeyboardEvent) => {
      if (event.key !== 'Tab' || !modalRef.current) return;

      const focusableElements = modalRef.current.querySelectorAll<HTMLElement>(
        'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
      );

      if (focusableElements.length === 0) return;

      const firstElement = focusableElements[0];
      const lastElement = focusableElements[focusableElements.length - 1];

      if (event.shiftKey) {
        if (document.activeElement === firstElement) {
          lastElement.focus();
          event.preventDefault();
        }
      } else {
        if (document.activeElement === lastElement) {
          firstElement.focus();
          event.preventDefault();
        }
      }
    };

    if (show) {
      document.addEventListener('keydown', handleFocusTrap);
    }

    return () => {
      document.removeEventListener('keydown', handleFocusTrap);
    };
  }, [show]);

  if (!show) {
    return null;
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
    >
      <div
        className="fixed inset-0 bg-brand-oxford-blue/85 backdrop-blur-sm transition-opacity duration-200"
        onClick={onClose}
        aria-hidden="true"
      />

      <div
        ref={modalRef}
        className="relative z-10 w-full max-w-4xl max-h-[95svh] overflow-y-auto transition-all duration-200"
      >
        <div className="flex justify-end px-2 sm:px-4 mb-2">
          <button
            ref={closeButtonRef}
            onClick={onClose}
            className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center p-2.5 text-white bg-brand-oxford-blue/90 rounded-full border border-white/20 hover:bg-brand-oxford-blue hover:border-brand-gold/60 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold cursor-pointer"
            aria-label="Close expanded view"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 sm:h-6 sm:w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {children}
      </div>
    </div>
  );
};

interface GalleryItem {
  before: string;
  after: string;
  title: string;
  location: string;
  surface: string;
  scope: string;
  beforeAlt: string;
  afterAlt: string;
}

const galleryItems: GalleryItem[] = [
  {
    before: '/images/f1.jpg',
    after: '/images/f2.jpg',
    title: 'Patio Transformation',
    location: 'Stone Harbor, NJ',
    surface: 'Brick Paver Patio',
    scope: 'Rotary moss & grime extraction, polymeric joint stabilization, and UV matte sealing.',
    beforeAlt: 'A grimy, moss-covered brick paver patio in Stone Harbor before professional cleaning and restoration.',
    afterAlt: 'A clean and vibrant brick paver patio in Stone Harbor after polymeric sanding and sealing.',
  },
  {
    before: '/images/brick-before.jpg',
    after: '/images/brick-after.jpg',
    title: 'Driveway Revival',
    location: 'Avalon, NJ',
    surface: 'Interlocking Paver Driveway',
    scope: 'Weed removal, deep stain lift, structural joint lock, and color-enhancing satin sealer.',
    beforeAlt: 'A faded and stained paver driveway in Avalon with weeds growing in the joints before restoration.',
    afterAlt: 'A revived paver driveway in Avalon with rich color and clean joint lines after polymeric sanding and sealing.',
  },
  {
    before: '/images/h1.jpg',
    after: '/images/h2.jpg',
    title: 'Walkway Restoration',
    location: 'Cape May, NJ',
    surface: 'Herringbone Entry Walkway',
    scope: 'Efflorescence wash, joint re-sanding, and breathable salt-air protective seal.',
    beforeAlt: 'An aged entry paver walkway in Cape May discolored by surface grime and organic buildup before restoration.',
    afterAlt: 'A crisp, freshly restored paver walkway in Cape May after deep rotary cleaning and sealing.',
  },
];

const Gallery: React.FC = () => {
  const [selectedItem, setSelectedItem] = useState<GalleryItem | null>(null);

  return (
    <section id="gallery" className="py-14 sm:py-20 lg:py-28 bg-white relative border-b border-slate-200/70">
      <div className="container mx-auto px-5 sm:px-6 xl:px-10">
        <FadeIn>
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4 sm:gap-6 mb-10 sm:mb-14 lg:mb-16">
            <div className="max-w-2xl">
              <div className="flex items-center gap-3 mb-3">
                <span className="h-px w-6 bg-brand-gold-text" aria-hidden="true" />
                <span className="text-brand-gold-text font-display font-bold text-xs tracking-[0.18em] uppercase">
                  Selected Case Studies
                </span>
              </div>
              <h2 className="text-[1.75rem] sm:text-4xl lg:text-[2.65rem] font-bold font-display text-brand-oxford-blue tracking-tight leading-[1.15]">
                Proven Results Across Cape May County
              </h2>
            </div>
            <p className="text-[15px] sm:text-base text-brand-slate-gray max-w-md leading-relaxed lg:text-right">
              Drag any divider to inspect the surface restoration directly, or expand a project for full-scale detail.
            </p>
          </div>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 xl:gap-10">
          {galleryItems.map((item, index) => (
            <FadeIn
              key={item.title}
              delay={index * 100}
              direction="up"
              className={index === 2 ? 'md:col-span-2 lg:col-span-1 h-full' : 'h-full'}
            >
              <article className="bg-white rounded-2xl border border-slate-200/90 overflow-hidden transition-all duration-200 hover:border-brand-gold/50 hover:shadow-[0_18px_45px_-18px_rgba(17,31,58,0.14)] flex flex-col h-full">
                <div className="relative">
                  <BeforeAfterSlider
                    before={item.before}
                    after={item.after}
                    beforeAlt={item.beforeAlt}
                    afterAlt={item.afterAlt}
                    loading="lazy"
                    aspectRatio={index === 2 ? 'aspect-[4/3] md:aspect-[16/9] lg:aspect-[4/3]' : 'aspect-[4/3]'}
                    roundedClassName="rounded-none"
                  />
                  {/* Dedicated bottom-right Zoom button leaving slider arrows unobstructed */}
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedItem(item);
                    }}
                    onMouseDown={(e) => e.stopPropagation()}
                    onTouchStart={(e) => e.stopPropagation()}
                    className="absolute bottom-3 right-3 z-20 flex items-center gap-1.5 px-3.5 py-2 min-h-[36px] bg-brand-oxford-blue/90 hover:bg-brand-oxford-blue text-white text-xs font-display font-semibold rounded-lg backdrop-blur-md border border-white/15 shadow-md transition-all duration-200 hover:scale-[1.03] active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold cursor-pointer"
                    aria-label={`Expand ${item.title} comparison`}
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-3.5 w-3.5 text-brand-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />
                    </svg>
                    <span>Expand</span>
                  </button>
                </div>

                <div className="p-5 sm:p-7 flex flex-col flex-grow">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-brand-gold-text text-xs font-display font-semibold tracking-wide mb-2">
                    <span>{item.location}</span>
                    <span aria-hidden="true">·</span>
                    <span className="text-brand-slate-gray font-medium">{item.surface}</span>
                  </div>
                  <h3 className="text-xl font-bold font-display text-brand-oxford-blue mb-2 tracking-tight">
                    {item.title}
                  </h3>
                  <p className="text-[15px] sm:text-sm text-brand-slate-gray leading-relaxed">
                    {item.scope}
                  </p>
                </div>
              </article>
            </FadeIn>
          ))}
        </div>
      </div>

      <Modal show={!!selectedItem} onClose={() => setSelectedItem(null)}>
        {selectedItem && (
          <div className="w-full max-w-4xl mx-auto px-2 pb-2 sm:px-4 sm:pb-4">
            <BeforeAfterSlider
              before={selectedItem.before}
              after={selectedItem.after}
              beforeAlt={selectedItem.beforeAlt}
              afterAlt={selectedItem.afterAlt}
              loading="eager"
              roundedClassName="rounded-xl"
            />
            <div className="bg-brand-oxford-blue/95 backdrop-blur-md p-4 sm:p-6 mt-3 sm:mt-3.5 rounded-xl border border-white/10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2.5 sm:gap-3">
              <div>
                <p className="text-xs font-display font-semibold text-brand-gold-light uppercase tracking-wider mb-1">
                  {selectedItem.location} · {selectedItem.surface}
                </p>
                <h4 id="modal-title" className="text-lg sm:text-xl font-bold font-display text-white">
                  {selectedItem.title}
                </h4>
              </div>
              <p className="text-brand-powder-blue text-sm max-w-md sm:text-right">
                {selectedItem.scope}
              </p>
            </div>
          </div>
        )}
      </Modal>
    </section>
  );
};

export default Gallery;