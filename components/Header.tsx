import React, { useState, useEffect } from 'react';
import Logo from './Logo';

const PhoneIcon = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
    <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
  </svg>
);

const navLinks = [
  { href: '#services', id: 'services', label: 'Services' },
  { href: '#gallery', id: 'gallery', label: 'Portfolio' },
  { href: '#testimonials', id: 'testimonials', label: 'Reviews' },
  { href: '#faq', id: 'faq', label: 'FAQ' },
  { href: '#contact', id: 'contact', label: 'Contact' },
];

const Header: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 24);

      const scrollPosition = window.scrollY + 140;
      let current = '';
      for (const link of navLinks) {
        const el = document.getElementById(link.id);
        if (el && el.offsetTop <= scrollPosition) {
          current = link.id;
        }
      }
      setActiveSection(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024 && isOpen) {
        setIsOpen(false);
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        setIsOpen(false);
      }
    };

    window.addEventListener('resize', handleResize);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('resize', handleResize);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : 'auto';
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, [isOpen]);

  const handleSmoothScroll = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const href = e.currentTarget.getAttribute('href');
    if (href?.startsWith('#')) {
      const targetId = href.substring(1);
      const targetElement = document.getElementById(targetId);
      if (targetElement) {
        targetElement.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <header
      className={`sticky top-0 z-50 border-b transition-all duration-300 backdrop-blur-md ${
        isScrolled
          ? 'bg-brand-oxford-blue/95 border-brand-gold/15 shadow-xl py-2.5 sm:py-3'
          : 'bg-brand-oxford-blue border-white/10 py-3 sm:py-4'
      }`}
    >
      <div className="container mx-auto px-4 sm:px-6 xl:px-10 flex justify-between items-center gap-4 lg:gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="/"
          className="flex items-center gap-2.5 sm:gap-3 text-brand-gold-light group transition-opacity duration-200 hover:opacity-90 whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold rounded-md"
        >
          <Logo className="w-8 h-8 sm:w-9 sm:h-9 transition-transform duration-300 group-hover:scale-105 shrink-0" />
          <span className="font-brand font-bold text-[15px] sm:text-lg xl:text-xl tracking-[0.04em] uppercase leading-none whitespace-nowrap">
            Golden Paver<span className="hidden sm:inline lg:hidden xl:inline text-brand-gold-light/85"> Restorations</span>
          </span>
        </a>

        {/* Zone 2: Clean Typographic Navigation */}
        <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-6 xl:gap-8 shrink-0">
          {navLinks.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.href}
                href={link.href}
                onClick={handleSmoothScroll}
                className={`relative text-[13px] font-display font-semibold tracking-[0.06em] transition-colors duration-200 py-1.5 whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold rounded ${
                  isActive ? 'text-white' : 'text-brand-powder-blue hover:text-white'
                }`}
              >
                {link.label}
                <span
                  className={`absolute bottom-0 left-0 h-[1.5px] bg-brand-gold transition-all duration-200 ${
                    isActive ? 'w-full' : 'w-0 group-hover:w-full'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Direct Contact & Primary Action */}
        <div className="hidden lg:flex items-center gap-5 shrink-0">
          <a
            href="tel:609-408-5000"
            className="inline-flex items-center gap-2 text-white/90 hover:text-brand-gold-light transition-colors duration-200 font-display text-[13px] font-semibold tracking-wide tabular-nums whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold rounded py-1"
            title="Call 609-408-5000"
          >
            <PhoneIcon className="w-3.5 h-3.5 text-brand-gold shrink-0" />
            <span>609-408-5000</span>
          </a>
          <a
            href="#contact"
            onClick={handleSmoothScroll}
            className="group inline-flex items-center justify-center gap-2 bg-brand-gold text-brand-oxford-blue font-display font-bold text-xs tracking-wider uppercase py-2.5 px-5 rounded-lg shadow-[0_4px_14px_rgba(202,151,3,0.25)] transition-all duration-200 hover:bg-brand-gold-light hover:-translate-y-0.5 active:translate-y-0 whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-brand-oxford-blue focus-visible:ring-brand-gold"
          >
            <span>Get a Quote</span>
            <svg xmlns="http://www.w3.org/2000/svg" className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5} aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </a>
        </div>

        {/* Mobile & Tablet Controls */}
        <div className="flex items-center gap-2 lg:hidden">
          <a
            href="tel:609-408-5000"
            className="inline-flex items-center justify-center gap-1.5 text-brand-gold-light hover:text-white font-display font-semibold text-xs px-2.5 min-h-[44px] rounded-md tabular-nums whitespace-nowrap"
            aria-label="Call 609-408-5000"
          >
            <PhoneIcon className="w-4 h-4 shrink-0" />
            <span className="hidden sm:inline">609-408-5000</span>
          </a>
          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            className="text-brand-powder-blue hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold rounded-md p-2 -mr-1 min-w-[44px] min-h-[44px] flex items-center justify-center cursor-pointer"
            aria-label="Toggle mobile menu"
            aria-expanded={isOpen}
            aria-controls="mobile-menu"
          >
            <div className="w-6 h-4.5 relative" aria-hidden="true">
              <span className={`block absolute h-0.5 w-full rounded-full bg-current transition-all duration-300 ease-in-out ${isOpen ? 'top-1/2 -translate-y-1/2 rotate-45' : 'top-0'}`} />
              <span className={`block absolute h-0.5 w-full rounded-full bg-current transition-opacity duration-300 ease-in-out top-1/2 -translate-y-1/2 ${isOpen ? 'opacity-0' : 'opacity-100'}`} />
              <span className={`block absolute h-0.5 w-full rounded-full bg-current transition-all duration-300 ease-in-out ${isOpen ? 'top-1/2 -translate-y-1/2 -rotate-45' : 'bottom-0'}`} />
            </div>
          </button>
        </div>
      </div>

      {/* Mobile & Tablet Menu Drawer */}
      <div
        id="mobile-menu"
        className={`absolute top-full left-0 right-0 bg-brand-oxford-blue border-b border-brand-gold/15 lg:hidden overflow-hidden transition-[max-height,opacity] duration-300 ease-in-out shadow-2xl ${
          isOpen ? 'max-h-[85vh] opacity-100' : 'max-h-0 opacity-0 pointer-events-none'
        }`}
      >
        <nav aria-label="Mobile navigation" className="px-6 py-6 flex flex-col items-center space-y-1">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => {
                handleSmoothScroll(e);
                setIsOpen(false);
              }}
              className="w-full max-w-sm min-h-[44px] flex items-center justify-center text-brand-powder-blue hover:text-white font-display font-semibold text-base tracking-wide transition-colors rounded-lg hover:bg-white/5"
            >
              {link.label}
            </a>
          ))}
          <div className="w-20 h-px bg-white/10 my-3" />
          <a
            href="tel:609-408-5000"
            className="w-full max-w-sm min-h-[44px] inline-flex items-center justify-center gap-2 text-white hover:text-brand-gold-light font-display font-semibold text-base tracking-wide tabular-nums"
          >
            <PhoneIcon className="w-4 h-4 text-brand-gold" />
            <span>609-408-5000</span>
          </a>
          <div className="w-full max-w-sm pt-3">
            <a
              href="#contact"
              onClick={(e) => {
                handleSmoothScroll(e);
                setIsOpen(false);
              }}
              className="w-full min-h-[48px] inline-flex items-center justify-center gap-2 bg-brand-gold text-brand-oxford-blue font-display font-bold text-xs tracking-wider uppercase py-3.5 px-6 rounded-xl shadow-lg"
            >
              <span>Request Free Quote</span>
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5} aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
};

export default Header;