import React from 'react';
import Logo from './Logo';

const canonicalUrl = 'https://www.goldenpaverrestorations.com/';
const socialImage = 'https://www.goldenpaverrestorations.com/images/gp-social.png';

const socialLinks = {
  facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(canonicalUrl)}`,
  x: `https://twitter.com/intent/tweet?url=${encodeURIComponent(canonicalUrl)}&text=${encodeURIComponent('Check out the amazing paver restoration work by Golden Paver Restorations!')}`,
  pinterest: `https://pinterest.com/pin/create/button/?url=${encodeURIComponent(canonicalUrl)}&media=${encodeURIComponent(socialImage)}&description=${encodeURIComponent('Check out the amazing paver restoration work by Golden Paver Restorations!')}`,
  linkedin: `https://www.linkedin.com/shareArticle?mini=true&url=${encodeURIComponent(canonicalUrl)}`,
  email: `mailto:?subject=${encodeURIComponent('Check Out Golden Paver Restorations')}&body=${encodeURIComponent(`I found this great paver restoration company, check out their work: ${canonicalUrl}`)}`,
};

const serviceAreas = [
  'Avalon',
  'Stone Harbor',
  'Cape May',
  'The Wildwoods',
  'Court House',
  'North Cape May',
];

const footerNav = [
  { href: '#services', label: 'Services' },
  { href: '#gallery', label: 'Portfolio' },
  { href: '#testimonials', label: 'Reviews' },
  { href: '#faq', label: 'FAQ' },
  { href: '#contact', label: 'Request Quote' },
];

const SocialLinksRow: React.FC<{ className: string }> = ({ className }) => (
  <div className={className}>
    <a href={socialLinks.facebook} target="_blank" rel="noopener noreferrer" aria-label="Share on Facebook" className="min-w-[44px] min-h-[44px] sm:min-w-0 sm:min-h-0 flex items-center justify-center sm:p-1 text-brand-powder-blue/75 hover:text-brand-gold-light transition-colors">
      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
      </svg>
    </a>
    <a href={socialLinks.x} target="_blank" rel="noopener noreferrer" aria-label="Share on X" className="min-w-[44px] min-h-[44px] sm:min-w-0 sm:min-h-0 flex items-center justify-center sm:p-1 text-brand-powder-blue/75 hover:text-brand-gold-light transition-colors">
      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.931L18.901 1.153ZM17.61 20.644h2.039L6.486 3.24H4.298l13.312 17.404Z" />
      </svg>
    </a>
    <a href={socialLinks.linkedin} target="_blank" rel="noopener noreferrer" aria-label="Share on LinkedIn" className="min-w-[44px] min-h-[44px] sm:min-w-0 sm:min-h-0 flex items-center justify-center sm:p-1 text-brand-powder-blue/75 hover:text-brand-gold-light transition-colors">
      <svg className="w-5 h-5" viewBox="0 -2 24 28" fill="currentColor" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <path d="M4.98 3.5c0 1.381-1.11 2.5-2.48 2.5s-2.48-1.119-2.48-2.5c0-1.38 1.11-2.5 2.48-2.5s2.48 1.12 2.48 2.5zm.02 4.5h-5v16h5v-16zm7.982 0h-4.968v16h4.969v-8.399c0-4.67 6.029-4.484 6.029 0v8.399h4.988v-10.131c0-7.88-8.922-7.593-11.018-3.714v-2.155z" />
      </svg>
    </a>
    <a href={socialLinks.pinterest} target="_blank" rel="noopener noreferrer" aria-label="Share on Pinterest" className="min-w-[44px] min-h-[44px] sm:min-w-0 sm:min-h-0 flex items-center justify-center sm:p-1 text-brand-powder-blue/75 hover:text-brand-gold-light transition-colors">
      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <path d="M12 2C6.477 2 2 6.477 2 12c0 4.237 2.636 7.855 6.356 9.312-.088-.791-.167-2.005.035-2.868.182-.78 1.172-4.97 1.172-4.97s-.299-.6-.299-1.486c0-1.39.806-2.428 1.81-2.428.852 0 1.264.64 1.264 1.408 0 .858-.545 2.14-.828 3.33-.236.995.5 1.807 1.48 1.807 1.778 0 3.144-1.874 3.144-4.58 0-2.393-1.72-4.068-4.177-4.068-2.845 0-4.515 2.135-4.515 4.34 0 .859.331 1.781.745 2.281a.3.3 0 01.069.288l-.278 1.133c-.044.183-.145.223-.335.134-1.249-.581-2.03-2.407-2.03-3.874 0-3.154 2.292-6.052 6.608-6.052 3.469 0 6.165 2.473 6.165 5.776 0 3.447-2.173 6.22-5.19 6.22-.979 0-1.916-.523-2.228-1.148l-.622 2.353c-.226.869-.835 1.958-1.244 2.621.937.29 1.931.446 2.96.446 5.523 0 10-4.477 10-10S17.523 2 12 2z" />
      </svg>
    </a>
    <a href={socialLinks.email} aria-label="Share via Email" className="min-w-[44px] min-h-[44px] sm:min-w-0 sm:min-h-0 flex items-center justify-center sm:p-1 text-brand-powder-blue/75 hover:text-brand-gold-light transition-colors">
      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <path d="M1.5 8.67v8.58a3 3 0 003 3h15a3 3 0 003-3V8.67l-8.928 5.493a3 3 0 01-3.144 0L1.5 8.67z" />
        <path d="M22.5 6.908V6.75a3 3 0 00-3-3h-15a3 3 0 00-3 3v.158l9.714 5.978a1.5 1.5 0 001.572 0L22.5 6.908z" />
      </svg>
    </a>
  </div>
);

const Footer: React.FC = () => {
  const handleSmoothScroll = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const href = e.currentTarget.getAttribute('href');
    if (href?.startsWith('#')) {
      const targetElement = document.getElementById(href.substring(1));
      if (targetElement) {
        targetElement.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <footer className="bg-brand-navy-deep text-brand-powder-blue border-t border-white/10">
      <div className="container mx-auto px-5 sm:px-6 xl:px-10 pt-12 pb-16 sm:pt-16 sm:pb-12">
        {/* Structured 4-Column Directory */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:flex lg:items-start lg:justify-between gap-8 sm:gap-x-12 sm:gap-y-10 lg:gap-8 pb-10 sm:pb-12 border-b border-white/10">

          {/* Col 1: Brand & Mission */}
          <div className="lg:max-w-sm">
            <a href="/" className="inline-flex items-center gap-2.5 mb-4 text-brand-gold-light focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold rounded">
              <Logo className="w-7 h-7 sm:w-8 sm:h-8 shrink-0" />
              <span className="font-brand font-bold text-base sm:text-lg tracking-[0.04em] uppercase">
                Golden Paver Restorations
              </span>
            </a>
            <p className="text-sm text-brand-powder-blue/80 leading-relaxed max-w-sm mb-4 sm:mb-5">
              Precision rotary cleaning, ASTM-grade polymeric joint stabilization, and coastal paver sealing across South Jersey.
            </p>
            <a
              href="tel:609-408-5000"
              className="inline-flex items-center gap-2 min-h-[44px] sm:min-h-0 text-white hover:text-brand-gold-light font-display font-semibold text-sm tracking-wide transition-colors tabular-nums"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-brand-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              <span>609-408-5000</span>
            </a>
            {/* Mobile-only social links positioned between phone and Navigation */}
            <SocialLinksRow className="flex sm:hidden items-center gap-1 -ml-2.5 mt-2" />
          </div>

          {/* Col 2: Quick Navigation */}
          <div className="shrink-0">
            <h3 className="text-xs font-display font-bold uppercase tracking-[0.16em] text-white mb-4">
              Navigation
            </h3>
            <ul className="space-y-1.5 sm:space-y-2.5 text-sm">
              {footerNav.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={handleSmoothScroll}
                    className="inline-flex items-center py-1 sm:py-0 text-brand-powder-blue/80 hover:text-brand-gold-light transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Service Areas */}
          <div className="shrink-0">
            <h3 className="text-xs font-display font-bold uppercase tracking-[0.16em] text-white mb-4">
              Cape May County
            </h3>
            <ul className="grid grid-cols-2 gap-x-8 gap-y-2.5 text-sm text-brand-powder-blue/80">
              {serviceAreas.map((area) => (
                <li key={area}>{area}</li>
              ))}
            </ul>
          </div>

          {/* Col 4: Hours & Social Sharing */}
          <div className="shrink-0">
            <h3 className="text-xs font-display font-bold uppercase tracking-[0.16em] text-white mb-4">
              Hours<span className="hidden sm:inline"> &amp; Share</span>
            </h3>
            <div className="text-sm text-brand-powder-blue/80 space-y-1 mb-0 sm:mb-5 tabular-nums">
              <p>Mon – Sat: 8:00 AM – 6:00 PM</p>
              <p className="text-brand-powder-blue/60">Sunday: Closed</p>
            </div>
            <SocialLinksRow className="hidden sm:flex items-center gap-3.5 -ml-1" />
          </div>

        </div>

        {/* Bottom Legal & Partner Row */}
        <div className="pt-6 sm:pt-7 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-brand-powder-blue/65 text-center sm:text-left">
          <p className="text-[11px] min-[375px]:text-xs whitespace-nowrap sm:whitespace-normal">
            &copy; {new Date().getFullYear()} Golden Paver Restorations, LLC.<span className="hidden sm:inline"> All Rights Reserved.</span>
          </p>
          <p className="flex items-center gap-1.5">
            <span>Digital partner:</span>
            <a
              href="https://www.capemaywebdesign.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-brand-gold-light underline underline-offset-4 decoration-white/20 hover:decoration-brand-gold-light transition-colors font-medium"
            >
              Cape May Web Design
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;