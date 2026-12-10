import React, { useState, useRef } from 'react';
import FadeIn from './FadeIn';

type FormStatus = 'idle' | 'submitting' | 'success' | 'error';

interface FormData {
  name: string;
  address: string;
  phone: string;
  service: string;
  message: string;
  hp: string;
}

const serviceOptions = [
  'Deep Cleaning',
  'Polymeric Sanding',
  'Paver Sealing',
  'Other / Not Sure',
];

const nextSteps = [
  {
    step: '01',
    title: 'On-Site Surface Assessment',
    detail: 'We inspect drainage, joint wear, and stone type in person across Cape May County.',
  },
  {
    step: '02',
    title: 'Clear Written Estimate',
    detail: 'Receive a straightforward scope and itemized pricing within 24 hours.',
  },
  {
    step: '03',
    title: '1–2 Day Restoration',
    detail: 'Precision rotary wash, polymeric joint lock, and coastal UV protective sealing.',
  },
];

const Contact: React.FC = () => {
  const [formData, setFormData] = useState<FormData>({
    name: '',
    address: '',
    phone: '',
    service: '',
    message: '',
    hp: '',
  });
  const [status, setStatus] = useState<FormStatus>('idle');
  const [errors, setErrors] = useState<Partial<Record<keyof FormData, string>>>({});
  const [touched, setTouched] = useState<Partial<Record<keyof FormData, boolean>>>({});
  const [formError, setFormError] = useState<string | null>(null);
  const formRef = useRef<HTMLFormElement>(null);

  const validateForm = (data: FormData): Partial<Record<keyof FormData, string>> => {
    const newErrors: Partial<Record<keyof FormData, string>> = {};

    if (!data.name.trim()) {
      newErrors.name = 'Name is required';
    } else if (data.name.trim().length > 50) {
      newErrors.name = 'Name must be 50 characters or less.';
    }

    if (!data.address.trim()) newErrors.address = 'Address is required';

    const phoneRegex = /^(\+?1\s*[-\/\.]?)?(\(?\d{3}\)?)[-\s\/\.]?(\d{3})[-\s\/\.]?(\d{4})\s?((?:#|x\.?|ext\.?|extension)\s*\d+)?$/;
    if (!data.phone.trim()) {
      newErrors.phone = 'Phone number is required';
    } else if (!phoneRegex.test(data.phone)) {
      newErrors.phone = 'Please enter a valid US phone number (e.g., 609-555-0142)';
    }

    if (!data.service) {
      newErrors.service = 'Please select a service';
    } else if (!serviceOptions.includes(data.service)) {
      newErrors.service = 'Please select a valid service';
    }

    if (!data.message.trim()) {
      newErrors.message = 'Message is required';
    } else if (data.message.trim().length > 1000) {
      newErrors.message = 'Message must be 1000 characters or less.';
    }

    return newErrors;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target as { name: keyof FormData; value: string };
    const updatedFormData = { ...formData, [name]: value };
    setFormData(updatedFormData);
    setErrors(validateForm(updatedFormData));
  };

  const handleRadioChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target as { name: keyof FormData; value: string };
    const updatedFormData = { ...formData, [name]: value };
    setFormData(updatedFormData);
    setErrors(validateForm(updatedFormData));
  };

  const handleBlur = (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name } = e.target as { name: keyof FormData };
    setTouched((prev) => ({ ...prev, [name]: true }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validateForm(formData);
    setErrors(validationErrors);
    setTouched({ name: true, address: true, phone: true, service: true, message: true });

    if (Object.keys(validationErrors).length > 0) {
      setFormError('Please correct the highlighted fields below.');
      setTimeout(() => {
        const firstErrorField = Object.keys(validationErrors)[0] as keyof FormData;
        const elementToFocus = formRef.current?.querySelector<HTMLElement>(`[name="${firstErrorField}"]`);
        elementToFocus?.focus();
      }, 100);
      return;
    }
    setFormError(null);

    if (formData.hp) {
      setStatus('success');
      return;
    }

    setStatus('submitting');

    const spreadsheetEndpoint =
      'https://script.google.com/macros/s/AKfycbysxAfpNJmd1IpIVTDur3t9UrEwGgPPXg9Pg5hxqY08SaLZ2n6zv3G80b5YVh-I1x-R/exec';

    const { hp, ...payload } = formData;
    const formBody = new URLSearchParams(payload as Record<string, string>);

    try {
      await fetch(spreadsheetEndpoint, {
        method: 'POST',
        mode: 'no-cors',
        body: formBody,
      });

      setStatus('success');
      setFormData({ name: '', address: '', phone: '', service: '', message: '', hp: '' });
      setTouched({});
    } catch (error) {
      console.error('Submission failed due to a network error:', error);
      setStatus('error');
    }
  };

  const resetForm = () => {
    setStatus('idle');
  };

  const renderStatusMessage = () => {
    if (status === 'success') {
      return (
        <div className="text-center py-12 flex flex-col items-center" role="alert">
          <div className="mb-5">
            <svg className="w-16 h-16 text-brand-gold" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 52 52">
              <circle
                className="animate-scale-in opacity-0 scale-50 origin-center"
                cx="26"
                cy="26"
                r="25"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              />
              <path
                className="animate-draw-check"
                fill="none"
                stroke="currentColor"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M14 27l5 5 15-15"
              />
            </svg>
          </div>
          <h3 className="text-2xl font-bold font-display text-brand-oxford-blue mb-2">Request Received</h3>
          <p className="text-brand-slate-gray max-w-md mb-7 leading-relaxed">
            Thank you for reaching out. One of our owners will review your project details and follow up within 24 hours.
          </p>
          <button
            onClick={resetForm}
            className="font-display bg-brand-gold text-brand-oxford-blue font-bold text-xs uppercase tracking-wider py-3 px-6 rounded-xl shadow-md hover:bg-brand-gold-light transition-colors cursor-pointer"
          >
            Send Another Message
          </button>
        </div>
      );
    }

    if (status === 'error') {
      return (
        <div className="text-center py-12" role="alert">
          <h3 className="text-2xl font-bold font-display mb-2 text-red-700">Submission Failed</h3>
          <p className="text-brand-slate-gray max-w-md mx-auto mb-7 leading-relaxed">
            We could not send your request right now—this can occasionally happen when ad blockers interfere with form requests. Please try again or call us directly at 609-408-5000.
          </p>
          <button
            onClick={resetForm}
            className="font-display bg-brand-gold text-brand-oxford-blue font-bold text-xs uppercase tracking-wider py-3 px-6 rounded-xl shadow-md hover:bg-brand-gold-light transition-colors cursor-pointer"
          >
            Try Again
          </button>
        </div>
      );
    }

    return null;
  };

  return (
    <section id="contact" className="py-14 sm:py-20 lg:py-28 bg-brand-oxford-blue text-brand-powder-blue relative overflow-hidden">
      <div className="container mx-auto px-5 sm:px-6 xl:px-10">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 xl:gap-16 items-start">

          {/* Left Column: Trust Anchors, Next Steps & Direct Contact */}
          <div className="lg:col-span-5">
            <FadeIn>
              <div className="flex items-center gap-3 mb-3">
                <span className="h-px w-6 bg-brand-gold" aria-hidden="true" />
                <span className="text-brand-gold-light font-display font-bold text-xs tracking-[0.18em] uppercase">
                  Free Estimate
                </span>
              </div>

              <h2 className="text-[1.75rem] sm:text-4xl lg:text-[2.65rem] font-bold font-display text-white tracking-tight leading-[1.12] mb-4">
                Ready to Transform Your Space?
              </h2>

              <p className="text-[15px] sm:text-base text-brand-powder-blue/90 leading-relaxed mb-7 sm:mb-9">
                Tell us a bit about your patio, driveway, or walkway. One of our owners will inspect the surface and deliver a clear, no-obligation quote within 24 hours.
              </p>

              {/* What Happens Next */}
              <div className="mb-7 sm:mb-9">
                <h3 className="text-xs font-display font-bold uppercase tracking-[0.16em] text-white/75 mb-4 sm:mb-5">
                  What Happens Next
                </h3>
                <ol className="space-y-4 sm:space-y-5">
                  {nextSteps.map((item) => (
                    <li key={item.step} className="flex items-start gap-4">
                      <span className="font-display font-bold text-sm text-brand-gold-light tabular-nums pt-0.5 shrink-0">
                        {item.step}
                      </span>
                      <div>
                        <p className="font-display font-semibold text-white text-sm sm:text-[15px]">
                          {item.title}
                        </p>
                        <p className="text-sm text-brand-powder-blue/80 leading-relaxed mt-0.5">
                          {item.detail}
                        </p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>

              {/* Direct Contact & Hours */}
              <div className="border-t border-white/10 pt-6 sm:pt-7 grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6">
                <div>
                  <p className="text-xs font-display font-semibold uppercase tracking-wider text-brand-powder-blue/70 mb-1.5">
                    Call Directly
                  </p>
                  <a
                    href="tel:609-408-5000"
                    className="inline-flex items-center min-h-[44px] sm:min-h-0 font-display font-bold text-lg text-brand-gold-light hover:text-white transition-colors tabular-nums"
                  >
                    609-408-5000
                  </a>
                </div>
                <div>
                  <p className="text-xs font-display font-semibold uppercase tracking-wider text-brand-powder-blue/70 mb-1.5">
                    Hours of Operation
                  </p>
                  <p className="text-sm font-medium text-white tabular-nums">
                    Mon – Sat · 8:00 AM – 6:00 PM
                  </p>
                </div>
              </div>
            </FadeIn>
          </div>

          {/* Right Column: Quote Form Card */}
          <div className="lg:col-span-7">
            <FadeIn delay={100}>
              <div className="bg-white text-brand-oxford-blue p-5 sm:p-8 lg:p-10 rounded-2xl shadow-2xl border border-white/10">
                {status === 'success' || status === 'error' ? (
                  renderStatusMessage()
                ) : (
                  <form ref={formRef} onSubmit={handleSubmit} noValidate>
                    {formError && (
                      <div role="alert" className="bg-red-50 border border-red-200 text-red-700 p-4 mb-6 rounded-xl text-sm font-medium">
                        <p>{formError}</p>
                      </div>
                    )}

                    <div className="flex items-center justify-between gap-4 mb-6 pb-4 border-b border-slate-100">
                      <h3 className="text-lg sm:text-xl font-bold font-display text-brand-oxford-blue">
                        Project Details
                      </h3>
                      <span className="text-xs text-slate-500">
                        <span className="text-red-500 font-bold">*</span> Required
                      </span>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-5">
                      <div>
                        <label htmlFor="name" className="block text-xs font-display font-bold uppercase tracking-wider text-brand-oxford-blue mb-2">
                          Full Name <span className="text-red-500">*</span>
                        </label>
                        <input
                          type="text"
                          id="name"
                          name="name"
                          autoComplete="name"
                          placeholder="Jane Doe"
                          value={formData.name}
                          onChange={handleChange}
                          onBlur={handleBlur}
                          maxLength={50}
                          className={`w-full px-4 py-3 text-base border rounded-xl transition-colors focus:outline-none focus:ring-2 ${
                            touched.name && errors.name
                              ? 'border-red-500 focus:ring-red-400'
                              : 'border-slate-300 focus:border-brand-gold focus:ring-brand-gold/20'
                          }`}
                          required
                          aria-invalid={!!(touched.name && errors.name)}
                          aria-describedby={touched.name && errors.name ? 'name-error' : undefined}
                        />
                        {touched.name && errors.name && (
                          <p id="name-error" className="text-red-600 text-xs mt-1.5">
                            {errors.name}
                          </p>
                        )}
                      </div>

                      <div>
                        <label htmlFor="phone" className="block text-xs font-display font-bold uppercase tracking-wider text-brand-oxford-blue mb-2">
                          Phone Number <span className="text-red-500">*</span>
                        </label>
                        <input
                          type="tel"
                          id="phone"
                          name="phone"
                          autoComplete="tel"
                          inputMode="tel"
                          placeholder="609-555-0142"
                          value={formData.phone}
                          onChange={handleChange}
                          onBlur={handleBlur}
                          className={`w-full px-4 py-3 text-base border rounded-xl transition-colors focus:outline-none focus:ring-2 ${
                            touched.phone && errors.phone
                              ? 'border-red-500 focus:ring-red-400'
                              : 'border-slate-300 focus:border-brand-gold focus:ring-brand-gold/20'
                          }`}
                          required
                          aria-invalid={!!(touched.phone && errors.phone)}
                          aria-describedby={touched.phone && errors.phone ? 'phone-error' : undefined}
                        />
                        {touched.phone && errors.phone && (
                          <p id="phone-error" className="text-red-600 text-xs mt-1.5">
                            {errors.phone}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="mb-5">
                      <label htmlFor="address" className="block text-xs font-display font-bold uppercase tracking-wider text-brand-oxford-blue mb-2">
                        Service Address <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        id="address"
                        name="address"
                        autoComplete="street-address"
                        placeholder="124 Ocean Ave, Avalon, NJ"
                        value={formData.address}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        className={`w-full px-4 py-3 text-base border rounded-xl transition-colors focus:outline-none focus:ring-2 ${
                          touched.address && errors.address
                            ? 'border-red-500 focus:ring-red-400'
                            : 'border-slate-300 focus:border-brand-gold focus:ring-brand-gold/20'
                        }`}
                        required
                        aria-invalid={!!(touched.address && errors.address)}
                        aria-describedby={touched.address && errors.address ? 'address-error' : undefined}
                      />
                      {touched.address && errors.address && (
                        <p id="address-error" className="text-red-600 text-xs mt-1.5">
                          {errors.address}
                        </p>
                      )}
                    </div>

                    <div className="mb-5">
                      <fieldset aria-describedby={touched.service && errors.service ? 'service-error' : undefined}>
                        <legend className="block text-xs font-display font-bold uppercase tracking-wider text-brand-oxford-blue mb-2">
                          Service of Interest <span className="text-red-500">*</span>
                        </legend>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-1.5">
                          {serviceOptions.map((option) => {
                            const optionId = option.replace(/[\s/&]+/g, '-').toLowerCase();
                            const isChecked = formData.service === option;
                            return (
                              <label
                                key={option}
                                htmlFor={optionId}
                                className={`flex items-center gap-3 min-h-[48px] px-3.5 py-3 rounded-xl border transition-all cursor-pointer ${
                                  isChecked
                                    ? 'border-brand-gold bg-brand-gold/5 text-brand-oxford-blue font-semibold'
                                    : 'border-slate-200 hover:border-brand-gold/40 text-slate-700 bg-white'
                                }`}
                              >
                                <input
                                  type="radio"
                                  id={optionId}
                                  name="service"
                                  value={option}
                                  checked={isChecked}
                                  onChange={handleRadioChange}
                                  onBlur={handleBlur}
                                  className="h-4 w-4 text-brand-gold focus:ring-brand-gold/30 border-slate-300 accent-[#CA9703] shrink-0"
                                />
                                <span className="text-[15px] sm:text-sm font-medium">{option}</span>
                              </label>
                            );
                          })}
                        </div>
                      </fieldset>
                      {touched.service && errors.service && (
                        <p id="service-error" className="text-red-600 text-xs mt-1.5">
                          {errors.service}
                        </p>
                      )}
                    </div>

                    <div className="mb-6">
                      <label htmlFor="message" className="block text-xs font-display font-bold uppercase tracking-wider text-brand-oxford-blue mb-2">
                        Tell Us About Your Project <span className="text-red-500">*</span>
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        placeholder="Approximate square footage, patio/driveway/walkway condition, or preferred timeline..."
                        value={formData.message}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        rows={4}
                        maxLength={1000}
                        className={`w-full px-4 py-3 text-base border rounded-xl transition-colors focus:outline-none focus:ring-2 ${
                          touched.message && errors.message
                            ? 'border-red-500 focus:ring-red-400'
                            : 'border-slate-300 focus:border-brand-gold focus:ring-brand-gold/20'
                        }`}
                        required
                        aria-invalid={!!(touched.message && errors.message)}
                        aria-describedby={touched.message && errors.message ? 'message-error' : undefined}
                      />
                      {touched.message && errors.message && (
                        <p id="message-error" className="text-red-600 text-xs mt-1.5">
                          {errors.message}
                        </p>
                      )}
                    </div>

                    {/* Honeypot Field */}
                    <div style={{ position: 'absolute', left: '-5000px' }} aria-hidden="true">
                      <input type="text" name="hp" value={formData.hp} onChange={handleChange} tabIndex={-1} autoComplete="off" />
                    </div>

                    <div className="pt-1">
                      <button
                        type="submit"
                        disabled={status === 'submitting'}
                        className="w-full group inline-flex items-center justify-center gap-3 bg-brand-gold text-brand-oxford-blue font-display font-bold py-4 px-8 rounded-xl shadow-lg transition-all duration-200 hover:bg-brand-gold-light hover:-translate-y-0.5 active:translate-y-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-white focus-visible:ring-brand-gold disabled:bg-slate-300 disabled:cursor-not-allowed disabled:transform-none cursor-pointer"
                      >
                        {status === 'submitting' ? (
                          <>
                            <svg className="animate-spin h-5 w-5 text-brand-oxford-blue" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" role="status" aria-label="Loading">
                              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                            </svg>
                            <span className="uppercase tracking-wider text-xs sm:text-sm">Sending...</span>
                          </>
                        ) : (
                          <>
                            <span className="uppercase tracking-widest text-xs sm:text-sm">Submit Quote Request</span>
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5} aria-hidden="true">
                              <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                            </svg>
                          </>
                        )}
                      </button>
                      <p className="text-center text-xs text-slate-500 mt-3.5">
                        Direct owner follow-up within 24 hours · No call centers or spam
                      </p>
                    </div>
                  </form>
                )}
              </div>
            </FadeIn>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Contact;